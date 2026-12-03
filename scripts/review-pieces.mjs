#!/usr/bin/env node
/**
 * review-pieces.mjs — corpus review: do the rendered pieces match the descriptions?
 *
 * Strong checks (fail = real defect):
 *   1. Every `FEN:` line (fence or prose) names a position that (a) some rendered
 *      board carries EXACTLY piece-for-piece, (b) is chess-legal, (c) has both kings.
 *   2. Every `White:/Black:` piece-list fence describes a piece set that some
 *      rendered board carries exactly (squares exact; pawn file-shorthands allowed).
 *   3. Fence/FEN dual descriptions of the same position must agree piece-for-piece.
 *
 * Informational (not failures): setup diagrams without kings in the early "piece
 * anatomy" lessons — those are teaching shapes the prose describes intentionally.
 */
import fs from 'fs';
import path from 'path';
import { Chess } from 'chess.js';
import { getLessonContent } from '../src/lib/lesson-content.js';

const LESSON_DIR = path.resolve('content/lessons');

function parsePieceList(line) {
  const isWhite = /^White:/i.test(line);
  const body = line.replace(/^White:|^Black:/i, '').trim();
  const pieces = [];
  let lastType = null;
  for (const rawTok of body.split(/[,;]/)) {
    const tok = rawTok.trim().replace(/\.$/, '');
    let m;
    if (!tok) continue;
    if ((m = tok.match(/^(kings?|queens?|rooks?|bishops?|knights?|pawns?)\s+(?:on\s+)?(.+)$/i))) {
      const word = m[1].toLowerCase();
      const type = word.startsWith('king') ? 'K' : word.startsWith('queen') ? 'Q'
        : word.startsWith('rook') ? 'R' : word.startsWith('bishop') ? 'B'
        : word.startsWith('knight') ? 'N' : 'P';
      const sqs = m[2].match(/[a-h][1-8]/g) || [];
      for (const sq of sqs) pieces.push({ key: isWhite ? `w${type}` : `b${type}`, sq });
      lastType = type; // bare squares that may follow belong to this group
      if (!sqs.length) {
        // file shorthand: "pawns on f, g, h"
        const files = (m[2].match(/(?:^|\b)([a-h])(?=\b|,|$)/g) || []).map(s => s.trim().slice(0, 1));
        for (const f of files) pieces.push({ key: isWhite ? `w${type}` : `b${type}`, file: f });
      }
    } else if ((m = tok.match(/^king\s+on?\s*([a-h][1-8])$/i))) {
      pieces.push({ key: isWhite ? 'wK' : 'bK', sq: m[1] });
    } else if ((m = tok.match(/^([KQRBNP])\s*([a-h][1-8])$/))) {
      pieces.push({ key: isWhite ? `w${m[1]}` : `b${m[1]}`, sq: m[2] });
      lastType = m[1]; // letter-coded tokens may begin a group ("Ra1, h1")
    } else if ((m = tok.match(/^([a-h][1-8])$/))) {
      // bare square: belongs to the piece-type declared by the most recent group token (rooks a1, h1 …)
      if (lastType) pieces.push({ key: isWhite ? `w${lastType}` : `b${lastType}`, sq: m[1] });
    } else {
      lastType = null; // prose chunk clears the piece context
    }
  }
  return pieces;
}

function signatureOf(pieces) {
  const byKey = {};
  const byKeyFiles = {};
  const parsedSides = { w: false, b: false };
  for (const p of pieces) {
    parsedSides[p.key[0]] = true;
    if (p.file) (byKeyFiles[p.key] ||= []).push(p.file);
    else (byKey[p.key] ||= []).push(p.sq);
  }
  for (const k of Object.keys(byKey)) byKey[k].sort();
  for (const k of Object.keys(byKeyFiles)) byKeyFiles[k].sort();
  return { byKey, byKeyFiles, parsedSides };
}

function boardSignature(fenPlacement) {
  const rows = fenPlacement.split(' ')[0].split('/');
  const files = 'abcdefgh';
  const byKey = {};
  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const ch of rows[r] || '') {
      if (/[1-8]/.test(ch)) { f += +ch; continue; }
      const color = ch === ch.toUpperCase() ? 'w' : 'b';
      const key = `${color}${ch.toUpperCase()}`;
      (byKey[key] ||= []).push(`${files[f]}${8 - r}`);
      f++;
    }
  }
  for (const k of Object.keys(byKey)) byKey[k].sort();
  return { byKey, byKeyFiles: {}, parsedSides: { w: true, b: true } };
}

function sigMatches(boardSig, textSig) {
  for (const [key, wanted] of Object.entries(textSig.byKey)) {
    const got = boardSig.byKey[key] || [];
    if (wanted.length !== got.length) return false;
    for (const sq of wanted) if (!got.includes(sq)) return false;
  }
  for (const [key, files] of Object.entries(textSig.byKeyFiles)) {
    const gotSquares = boardSig.byKey[key] || [];
    if (gotSquares.length !== files.length) return false;
    for (const f of files) if (!gotSquares.some(sq => sq[0] === f)) return false;
  }
  // kinds specified by the text must match board counts (no extras/shortages)
  for (const [key, got] of Object.entries(boardSig.byKey)) {
    if (textSig.parsedSides[key[0]]) {
      const wanted = textSig.byKey[key];
      const wantedFiles = textSig.byKeyFiles[key];
      if (!wanted && !wantedFiles && got.length > 0) return false;
      if (wanted && wanted.length !== got.length) return false;
    }
  }
  return true;
}

function diffVs(boardSig, textSig) {
  const d = [];
  for (const k of new Set([...Object.keys(boardSig.byKey), ...Object.keys(textSig.byKey)])) {
    const g = boardSig.byKey[k] || [], w2 = textSig.byKey[k] || [];
    if (g.length !== w2.length) { d.push(`${k}: board=${g.length} text=${w2.length}`); continue; }
    for (const sq of w2) if (!g.includes(sq)) d.push(`${k} not on ${sq}`);
  }
  return d.slice(0, 8);
}

const failures = [];
const files = fs.readdirSync(LESSON_DIR).filter(f => f.endsWith('.md')).sort();
let lessonCount = 0, boardCount = 0, fenceCount = 0, fenCount = 0, kinglessSetup = 0;

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const md = fs.readFileSync(path.join(LESSON_DIR, file), 'utf8');
  const content = getLessonContent(slug);
  lessonCount += 1;

  const boards = [];
  const boardSegs = (content?.segments || []).filter(s => s.type === 'board');
  for (const s of boardSegs) {
    if (s.fen || s.freePosition) boards.push(s.fen || s.freePosition);
    else if (s.pgn) {
      // replay board: its START position is the described diagram
      try {
        const c = new Chess();
        c.loadPgn(s.pgn);
        boards.push(c.fen());
      } catch { /* unusable pgn — count only */ }
    }
  }
  boardCount += boards.length;
  const boardSigs = boards.map(boardSignature);

  // text side: FEN lines anywhere in the markdown (fenced or prose), fences as before
  const fenLines = [...md.matchAll(/^\s*(?:[-*]\s*)?FEN:\s*`?\s*([^\s`][^`]*)`?\s*$/gim)]
    .map(m => m[1].trim().replace(/`/g, '').trim())
    .filter(v => /^[rnbqkpRNBQKP1-8/]+(\s|$)/.test(v))
    .map(raw => ({ raw, sig: boardSignature(raw) }));
  fenCount += fenLines.length;

  const pieceLists = [];
  for (const body of [...md.matchAll(/```([\s\S]*?)```/g)].map(m => m[1])) {
    const lines = body.split('\n').map(l => l.trim());
    // merge wrapped continuation lines into their White:/Black: entries (skip FEN/grid rows);
    // 'Pawns: a2, b2' lines inherit the side of the preceding army line
    const merged = [];
    let currentSide = null;
    for (const l of lines) {
      if (/^White:/i.test(l)) { currentSide = 'White:'; merged.push(l); continue; }
      if (/^Black:/i.test(l)) { currentSide = 'Black:'; merged.push(l); continue; }
      if (!l || l.startsWith('FEN') || l.includes('|')) continue;
      if (/^Pawns?:/i.test(l) && currentSide) {
        merged[merged.length - 1] += ', ' + l.replace(/^Pawns?:/i, 'pawns on'); continue; // same army line, comma-joined
      }
      if (/^Pawns?:/i.test(l)) continue; // stray Pawns: with no army yet
      // wrap-continuation only while the previous entry ended mid-list (trailing comma)
      if (merged.length && currentSide && /[a-h][1-8]/.test(l) && /,\s*$/.test(merged[merged.length - 1])) {
        merged[merged.length - 1] += ' ' + l; continue;
      }
    }
    if (merged.some(l => /^White:/i.test(l)) && merged.some(l => /^Black:/i.test(l))) {
      const w = merged.find(l => /^White:/i.test(l)).replace(/\s+and\s+/gi, ', ');
      const b = merged.find(l => /^Black:/i.test(l)).replace(/\s+and\s+/gi, ', ');
      pieceLists.push(signatureOf([...parsePieceList(w), ...parsePieceList(b)]));
      if (process.env.REVIEW_DEBUG === slug) {
        console.log('  [debug] merged White:', JSON.stringify(w));
        console.log('  [debug] merged Black:', JSON.stringify(b));
        console.log('  [debug] parsed:', JSON.stringify([...parsePieceList(w), ...parsePieceList(b)]));
      }
    }
  }
  fenceCount += pieceLists.length;

  const problems = [];

  // 1+3: FEN lines
  fenLines.forEach((f, i) => {
    const rowsRow = f.raw.split(' ')[0];
    if (!/[K]/.test(rowsRow) || !/[k]/.test(rowsRow)) {
      problems.push(`FEN #${i + 1} "${rowsRow.slice(0, 30)}" has no ${/[K]/.test(rowsRow) ? 'black' : 'white'} king`);
    } else {
      let legal = null;
      const padTail = (fenStr) => {
        const parts = fenStr.trim().split(/\s+/);
        const defaults = ['w', '-', '-', '0', '1'];
        const base = [parts[0]];
        for (let k = 1; k < 6; k += 1) base.push(parts[k] || defaults[k - 1]);
        return base.join(' ');
      };
      const padded = padTail(f.raw);
      try { new Chess(f.raw); legal = true; }
      catch (e) {
        try { new Chess(padded); legal = 'padded'; }
        catch (e2) { legal = false; }
      }
      if (legal === false) problems.push(`FEN #${i + 1} "${f.raw.slice(0, 30)}" not chess-legal`);
    }
    if (!boardSigs.some(bs => sigMatches(bs, f.sig))) {
      const cand = boardSigs.map((bs, bi) => ({ bi, d: diffVs(bs, f.sig) }))
        .filter(c => c.d.length && c.d.length <= 4)
        .sort((a, b) => a.d.length - b.d.length)[0];
      problems.push(`FEN #${i + 1} "${rowsRow.slice(0, 26)}…" rendered pieces differ${cand ? ` — closest b#${cand.bi + 1}: ${cand.d.join(', ')}` : ' (no near board)'}`);
    }
  });

  // 2: piece-list fences
  pieceLists.forEach((sig, i) => {
    if (!boardSigs.some(bs => sigMatches(bs, sig))) {
      const cand = boardSigs.map((bs, bi) => ({ bi, d: diffVs(bs, sig) }))
        .filter(c => c.d.length && c.d.length <= 4)
        .sort((a, b) => a.d.length - b.d.length)[0];
      problems.push(`piece-fence #${i + 1} rendered pieces differ${cand ? ` — closest b#${cand.bi + 1}: ${cand.d.join(', ')}` : ' (no near board)'}`);
    }
  });

  if (problems.length) failures.push({ slug, problems });

  // informational: intentional kingless setup diagrams
  for (const s of (content?.segments || []).filter(s => s.type === 'board' && s.freePosition)) {
    const row = s.freePosition.split(' ')[0];
    if (!/[K]/.test(row) || !/[k]/.test(row)) kinglessSetup += 1;
  }
}

console.log(`reviewed ${lessonCount} lessons · ${boardCount} position boards · ${fenceCount} piece-fences · ${fenCount} FEN lines · ${kinglessSetup} intentional kingless setup diagrams (informational)`);
if (failures.length === 0) {
  console.log('REVIEW: ALL CLEAN — every rendered board carries exactly the pieces its text describes');
} else {
  console.log(`REVIEW: ${failures.length} lessons with piece/description mismatches:`);
  for (const f of failures) {
    console.log(`\n${f.slug}`);
    for (const p of f.problems) console.log(`  - ${p}`);
  }
  process.exit(1);
}
