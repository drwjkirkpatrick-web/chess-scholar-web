import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { Chess } from 'chess.js';

/**
 * Build-time lesson content pipeline.
 * Reads the lesson markdown from content/lessons/<slug>.md, renders it to
 * HTML segments, and converts board material into interactive board specs:
 *  - ASCII board diagrams  -> FEN (validated with chess.js)
 *  - ```pgn fenced games   -> replayable PGN
 *  - bare move sequences   -> replayable PGN (original text kept below)
 *  - everything else      -> styled text (prose-chess / <pre>)
 * Lessons with no board material get a starting-position board so every
 * lesson page has a chessboard to explore.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content', 'lessons');

const FENCE_RE = /```(\w*)\n([\s\S]*?)```/g;
const RANK_ROW_RE = /^[ \t]*([1-8])[ \t]*\|[ \t]*(.+?)[ \t]*$/;
const PIECE_CHARS = new Set('kqrbnpKQRBNP'.split(''));

function parsePgn(text) {
  const tryLoad = (t) => {
    try {
      const chess = new Chess();
      // chess.js 1.x loadPgn returns undefined (it throws on failure),
      // so rely on the parsed history instead of a return value.
      chess.loadPgn(t);
      const history = chess.history();
      return history.length > 0 ? history : null;
    } catch {
      return null;
    }
  };
  // normalize zero-castling (0-0 -> O-O) — common notation variant, text stays as authored
  const normalized = text.replace(/\b0-0-0\b/g, 'O-O-O').replace(/\b0-0\b/g, 'O-O');
  let history = tryLoad(normalized);
  if (history) return { history, caption: null };
  // a leading non-move title line ("Italian Game — Main Line") can break the parse:
  // retry without it, and use it as the board caption
  const firstBreak = normalized.indexOf('\n');
  if (firstBreak > 0) {
    const title = normalized.slice(0, firstBreak).trim();
    history = tryLoad(normalized.slice(firstBreak));
    if (history && title && !/^1\./.test(title)) return { history, caption: title.slice(0, 120) };
  }
  return history ? { history, caption: null } : null;
}

function tryFenLine(body) {
  const line = body.trim().split('\n')[0];
  if (line.split(/\s+/).length < 2 || !line.includes('/')) return null;
  try {
    new Chess(line);
    return line;
  } catch {
    return null;
  }
}

/**
 * ASCII diagrams come in two shapes:
 *   8 | r . b q k b n r          (compact: cells space-separated)
 *   8 |   |   | Q |   | k | ...  (table: cells pipe-separated)
 * Rows are prefixed with the rank number and a pipe; a column header line
 * (a b c d e f g h) may precede them, plus a caption line.
 */
function parseDiagram(body) {
  const ranks = {};
  const captions = [];
  for (const rawLine of body.split('\n')) {
    const line = rawLine.replace(/\r$/, '');
    const m = line.match(RANK_ROW_RE);
    if (m) {
      const rank = parseInt(m[1], 10);
      if (rank < 1 || rank > 8 || ranks[rank]) continue;
      const rest = m[2];
      let cells;
      if (rest.includes('|')) {
        // "8 |   |   | Q | ..." — cells sit BETWEEN the pipes; a trailing
        // pipe yields one extra empty element, so slice(0, 8) keeps files a-h.
        cells = rest.split('|').map((c) => c.trim()).slice(0, 8);
      } else {
        cells = rest.trim().split(/\s+/);
      }
      const row = [];
      for (let i = 0; i < 8; i += 1) {
        const cell = cells[i] || '';
        const pieceChars = cell.split('').filter((c) => PIECE_CHARS.has(c));
        if (pieceChars.length === 1 && cell.replace(/[^a-zA-Z]/g, '').length === 1) {
          row.push(cell);
        } else if (pieceChars.length === 1 && cell.length <= 3) {
          row.push(pieceChars[0]);
        } else {
          row.push('');
        }
      }
      ranks[rank] = row;
    } else {
      const t = line.trim();
      if (!t) continue;
      if (/^[a-h](\s+[a-h]){5,}/.test(t)) continue; // column header
      if (t.length <= 220) captions.push(t);
    }
  }

  const rankNums = Object.keys(ranks).map(Number);
  if (rankNums.length < 8) return null;

  let totalPieces = 0;
  const fenRanks = [];
  for (let r = 8; r >= 1; r -= 1) {
    const row = ranks[r] || new Array(8).fill('');
    let fenRow = '';
    let empty = 0;
    for (const cell of row) {
      if (cell) {
        totalPieces += 1;
        if (empty) {
          fenRow += String(empty);
          empty = 0;
        }
        fenRow += cell;
      } else {
        empty += 1;
      }
    }
    if (empty) fenRow += String(empty);
    fenRanks.push(fenRow);
  }
  if (totalPieces === 0) return null;

  const placement = fenRanks.join('/');
  let caption = captions.join(' ').trim() || null;
  if (caption && caption.length > 220) caption = `${caption.slice(0, 217)}...`;

  // chess.js rejects positions without both kings (common in tactic
  // diagrams) — those still render as free-setup boards.
  try {
    const fen = `${placement} w - - 0 1`;
    new Chess(fen); // throws if the position is invalid for play
    return { fen, caption };
  } catch {
    return { freePosition: placement, caption };
  }
}

/** map {square: pieceChar} -> FEN placement field (run-length encoded) */
function mapToPlacement(board) {
  const files = 'abcdefgh';
  const rows = [];
  for (let r = 8; r >= 1; r -= 1) {
    let row = '';
    let empty = 0;
    for (let f = 0; f < 8; f += 1) {
      const p = board[`${files[f]}${r}`];
      if (p) {
        if (empty) {
          row += String(empty);
          empty = 0;
        }
        row += p;
      } else {
        empty += 1;
      }
    }
    if (empty) row += String(empty);
    rows.push(row);
  }
  return rows.join('/');
}

/**
 * Position descriptions in plain prose fences, e.g.:
 *   "White Pawn on e2. Black Pawns on d3 and f3."
 *   "White pieces on their starting squares: Ra1, Nb1, Bc1, Qd1, Ke1, Bf1, Ng1, Rh1"
 *   "White: King on e1, Queen on d1, Rooks on a1/h1, Knights on b1/g1, Bishops on c1/f1"
 * Handles several piece words per sentence ("King on e8, Pawns on f7, g7, h7"),
 * color switches mid-sentence, slash/comma square lists, and analysis text
 * (verbs like "attacks", "controls", "can capture" terminate piece claims so
 * narrated move targets never become pieces).
 * A fence may narrate several positions ("Position 1: ... Position 2: ...") —
 * each becomes its own board. Returns an array of { placement, caption, count }
 * (one entry per position that yielded at least 2 placed pieces), or null.
 */
const PIECE_WORD_RE = /\b(kings?|queens?|rooks?|bishops?|knights?|pawns?)\b/gi;
const COLOR_WORD_RE = /\b(white|black)\b/gi;
const SQUARE_RE = /\b([a-h][1-8])\b/g;
const COMPACT_RE = /\b([KQRBN])([a-h][1-8])\b/g;
// words allowed between a piece word and its squares; anything else ends the claim
const DESC_FILLERS = new Set([
  'on', 'at', 'of', 'the', 'a', 'an', 'is', 'are', 'was', 'were', 'has', 'have',
  'had', 'with', 'to', 'and', 'or', 'sits', 'sit', 'stands', 'stand', 'located',
  'placed', 'still', 'now', 'then', 'only', 'just', 'their', 'his', 'her', 'its',
  's', '2',
]);

function stripMoveNotation(text) {
  return text.split('\n').map((line) => {
    // truncate at the first numbered move ("1. Kd4", "2.Qxe2", "1...Ra6"):
    // everything from there on is a move sequence or its narration, never a
    // placement. The move number must be followed by a SAN token — a plain
    // "e1." at sentence end is punctuation, not a move number.
    const num = line.search(/\d+\.{1,3}\s*(?:[KQRBN][a-h]?x?[a-h]?[1-8]|[a-h]x?[a-h]?[1-8]|[O0]-[O0])/);
    const head = num === -1 ? line : line.slice(0, num);
    return head
      .replace(/\b\d+\.{1,3}\s*([KQRBN]?[a-h]?x?[a-h]?[1-8](?:=?[QRBN])?|[O0]-[O0](?:-[O0])?)[+#]?\b/g, ' ')
      .replace(/\b([KQRBN][a-h]?x?[a-h]?[1-8])[+#!]\b/g, ' ')
      .replace(/\b[a-h][1-8]\s*[-–]\s*[a-h][1-8]\b/g, ' ');
  }).join('\n');
}

function parsePositionDescription(body) {
  if (/^\s*\d+\./.test(body)) return null;
  // Split into position segments at "Position N" / "Drill Position N" marker lines
  const segments = [];
  const lines = body.split('\n');
  let current = { header: null, lines: [] };
  for (const line of lines) {
    const isMarker = /^[ \t]*(?:drill|practice|puzzle|example|setup|challenge|candidate|final|revised)?[ \t]*position[ \t]*\d+/i.test(line)
      || /^[ \t]*(?:drill|practice|puzzle|example|setup|challenge|candidate|final|revised)[ \t]*(?:position)?[ \t]*\d+/i.test(line);
    if (isMarker) {
      if (current.header || current.lines.some((l) => l.trim())) segments.push(current);
      current = { header: line.trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  segments.push(current);
  if (segments.length === 1 && !segments[0].header) {
    segments[0] = { header: null, lines: body.split('\n') };
  }

  const results = [];
  for (const seg of segments) {
    const segText = (seg.header ? `${seg.header}\n` : '') + seg.lines.join('\n');
    const board = {};
    let lastColor = null;
    // strip move notation BEFORE sentence-splitting: a sentence split on "."
    // would orphan "2. Kb2" into a bare "Kb2" that parses as a placement claim
    const strippedText = stripMoveNotation(segText);
    for (const rawSentence of strippedText.split(/[.\n]/)) {
      const sentence = rawSentence.trim();
      if (!sentence) continue;
      if (/^\d/.test(sentence)) continue; // move-notation analysis line
      const claims = []; // [square, pieceLetter]
      const claimMap = {}; // square -> piece, for within-sentence conflicts
      let piece = null;
      let conflict = false;
      let lastClaimIdx = -1;
      const colorMatches = [];
      const cm = [...sentence.matchAll(COLOR_WORD_RE)];
      if (cm.length) lastColor = cm[0][1].toLowerCase() === 'white' ? 'w' : 'b';
      // token order matters: compact tokens ("Ra1", "Pd5") and squares ("e2") before
      // bare letters, or "e2" tokenizes as the word "e" + digit "2"
      const tokens = sentence.match(/[KQRBPN][a-h][1-8]|[a-h][1-8]|\(|\)|[A-Za-z']+|\d+/g) || [];
      let parenDepth = 0;
      let parenHasSquare = false;
      let parenText = '';
      for (const tok of tokens) {
        if (tok === '(') { parenDepth += 1; parenText = ''; continue; }
        if (tok === ')') {
          parenDepth -= 1;
          if (parenDepth === 0) {
            if (parenHasSquare) piece = null; // "(behind d4-e5 chain)" — annotation squares are not pieces
            if (/exchang|captur|gone|missing|removed|off the board|promot/i.test(parenText) && lastClaimIdx >= 0) {
              // "Queen on d8 (exchanged)" — the claimed piece is not on the board
              const removed = claims.splice(lastClaimIdx, 1)[0];
              if (removed) delete claimMap[removed[0]];
              lastClaimIdx = -1;
              piece = null;
            }
            parenHasSquare = false;
            parenText = '';
          }
          continue;
        }
        if (parenDepth > 0) {
          parenText += `${tok} `;
          if (/^[a-h][1-8]$/.test(tok)) parenHasSquare = true;
          continue;
        }
        const lower = tok.toLowerCase();
        if (lower === 'white' || lower === 'black') {
          lastColor = lower === 'white' ? 'w' : 'b';
          continue;
        }
        if (/^[a-h][1-8]$/.test(tok)) {
          if (piece && lastColor) {
            const letter = lastColor === 'w' ? piece : piece.toLowerCase();
            if (claimMap[tok] && claimMap[tok] !== letter) conflict = true; // "King on e8, Rooks on a8/e8"
            if (board[tok] && board[tok] !== letter) conflict = true;
            claimMap[tok] = letter;
            claims.push([tok, letter]);
            lastClaimIdx = claims.length - 1;
          }
          continue;
        }
        if (/^[KQRBPN]$/.test(tok[0]) && /^[a-h][1-8]$/.test(tok.slice(1))) {
          // compact token "Ra1" / "Pd5" — piece letter carries its own color
          if (!lastColor) continue;
          const letter = lastColor === 'w' ? tok[0] : tok[0].toLowerCase();
          const sq = tok.slice(1);
          if (claimMap[sq] && claimMap[sq] !== letter) conflict = true;
          if (board[sq] && board[sq] !== letter) conflict = true;
          claimMap[sq] = letter;
          claims.push([sq, letter]);
          lastClaimIdx = claims.length - 1;
          continue;
        }
        const pw = lower.replace(/s$/, '') === 'k' || lower.replace(/s$/, '') === 'kings' ? 'K'
          : { king: 'K', queen: 'Q', rook: 'R', bishop: 'B', knight: 'N', pawn: 'P' }[lower.replace(/'/g, '').replace(/s$/, '')];
        if (pw) { piece = pw; continue; }
        if (DESC_FILLERS.has(lower) || /^\d+$/.test(tok)) continue; // keep current piece context
        piece = null; // any other word (verb, "attacks", "controls"…) ends the claim
      }
      if (!conflict) {
        for (const [sq, letter] of claims) board[sq] = letter;
      }
    }
    const count = Object.keys(board).length;
    if (count < 2) continue;
    let caption = segText.replace(/\s+/g, ' ').trim();
    if (caption.length > 220) caption = `${caption.slice(0, 217)}...`;
    results.push({ placement: mapToPlacement(board), caption, count });
  }
  if (results.length === 0) return null;
  return results;
}

/** Full 6-field FENs in inline code spans (prose teaching examples). */
const INLINE_FEN_RE =
  /`((?:[1-8kqrbnpKQRBNP]{1,8}\/){7}[1-8kqrbnpKQRBNP]{1,8} [wb] [KQkq-]+ [a-h36-]+ \d+ \d+)`/g;

function extractInlineFens(text) {
  const fens = [];
  for (const m of text.matchAll(INLINE_FEN_RE)) {
    if (fens.includes(m[1])) continue;
    try {
      new Chess(m[1]);
      fens.push(m[1]);
    } catch {
      /* not a legal position — leave as text only */
    }
  }
  return fens;
}

export function getLessonContent(slug) {
  if (!/^lesson-\d{2,3}-[a-z0-9-]+$/.test(slug || '')) return null;
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  let md = fs.readFileSync(file, 'utf8');

  // Tagline: first "*...*" blockquote line in the file header
  const headerLines = md.split('\n').slice(0, 15).join('\n');
  const leadMatch = headerLines.match(/^>[ \t]*\*(.+?)\*[ \t]*$/m);
  const lead = leadMatch ? leadMatch[1].trim() : null;

  // The page hero already renders the title, metadata, Learning Outcomes and
  // Key Inquiry Question (from lessons.json) — start the body at the first
  // h2 section that is not one of those duplicated blocks.
  let cut = -1;
  for (const h of md.matchAll(/^## (.+)$/gm)) {
    const t = h[1].trim().toLowerCase();
    if (t !== 'learning outcomes' && t !== 'key inquiry question') {
      cut = h.index;
      break;
    }
  }
  if (cut > 0) md = md.slice(cut);
  else md = md.replace(/^#\s.*\n/, '');

  const segments = [];
  let boardIdx = 0;
  let cursor = 0;
  let mdBuffer = '';

  const flushMd = () => {
    if (mdBuffer.trim()) {
      segments.push({ type: 'html', html: marked.parse(mdBuffer) });
      // inline-code FEN examples in the prose get boards right after the text
      for (const fen of extractInlineFens(mdBuffer)) {
        segments.push({ type: 'board', fen, caption: 'This position in the lesson', id: boardIdx });
        boardIdx += 1;
      }
    }
    mdBuffer = '';
  };

  FENCE_RE.lastIndex = 0;
  let m;
  while ((m = FENCE_RE.exec(md)) !== null) {
    mdBuffer += md.slice(cursor, m.index);
    cursor = m.index + m[0].length;
    const lang = (m[1] || '').toLowerCase();
    const body = m[2].replace(/\n+$/, '');
    const fenceText = `\`\`\`${m[1] || ''}\n${body}\n\`\`\``;

    let board = null;
    let keepText = false;

    if (lang === 'pgn') {
      const res = parsePgn(body);
      if (res) board = { pgn: body, caption: res.caption, moveCount: res.history.length };
    } else {
      const rankRows = (body.match(/^[ \t]*[1-8][ \t]*\|/gm) || []).length;
      const fenLine = body.trim() && !body.includes('\n') ? tryFenLine(body) : null;
      if (fenLine) {
        board = { fen: fenLine };
      } else if (rankRows >= 6) {
        const parsed = parseDiagram(body);
        if (parsed) {
          board = { ...parsed };
        } else {
          keepText = true; // diagram could not be parsed — keep the ASCII art
        }
      } else {
        // Bare move lists classify BEFORE prose position descriptions (the
        // skill pipeline order): a mixed "prose + opening moves" fence must
        // replay as a game board, not be mangled into a piece-placement board.
        const res = parsePgn(body);
        if (res && res.history.length >= 4) {
          board = { pgn: body, caption: res.caption, moveCount: res.history.length };
          keepText = true; // annotated move lists keep their commentary text
        } else {
          const positions = parsePositionDescription(body);
          if (positions) {
            // one board per narrated position ("Position 1: … Position 2: …")
            board = positions.map((p) => ({ freePosition: p.placement, caption: p.caption }));
            keepText = true; // the description IS the notation — keep it under the board
          }
        }
      }
    }

    if (board) {
      flushMd();
      for (const b of (Array.isArray(board) ? board : [board])) {
        segments.push({ type: 'board', ...b, id: boardIdx });
        boardIdx += 1;
      }
    }
    if (!board || keepText) {
      mdBuffer += `${fenceText}\n\n`;
    }
  }
  mdBuffer += md.slice(cursor);
  flushMd();

  // Every lesson page gets at least one board: lessons that describe
  // positions in prose still get a starting position to explore.
  if (boardIdx === 0) {
    segments.push({
      type: 'board',
      fen: null,
      caption: 'Starting position — drag the pieces to follow along with the lesson.',
    });
  }

  return { lead, segments };
}

export function hasLessonContent(slug) {
  if (!/^lesson-\d{2,3}-[a-z0-9-]+$/.test(slug || '')) return false;
  return fs.existsSync(path.join(CONTENT_DIR, `${slug}.md`));
}
