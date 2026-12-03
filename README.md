# ♟️ Chess Scholar Web

The interactive home of the [Chess Scholar](https://github.com/drwjkirkpatrick-web/chess-scholar) curriculum — **100 complete lesson plans, machine-verified board by board**, from a pawn's first step to tournament preparation.

**Live:** https://chess-scholar-web.vercel.app

## What's on the site

- **All 100 lessons, fully built out** — every page carries the complete plan: piece persona, resources, lesson development, assessments, differentiation, teacher reflection, and the Elo cross-reference.
- **An interactive board wherever chess happens.** Diagrams become real boards you can drag pieces on; famous games replay move by move (⏮ ◀ ▶ ⏭); every board carries a **⟳ reset control** so students can blunder freely and start over.
- **Positions that match the words.** The corpus is gated by a piece-for-piece review (below): the knight the lesson writes about is the knight on the board.
- **Six tiers, one journey** — Pawn through King, Volume 1 (Foundations, 1–50) and Volume 2 (Opening Encyclopedia, 51–100).

## How boards are born

The build pipeline (`src/lib/lesson-content.js`) reads each lesson's markdown at build time and turns its chess material into components:

- ASCII board diagrams → draggable position boards (setup mode for informal diagrams)
- ` ```pgn ` games → replay boards with move stepping
- Annotated move lists → replay board **plus** the original commentary
- Inline `FEN:` lines in prose → position boards of their own
- Lessons that teach without a diagram still get a starting position to follow along with

## The piece-vs-description review

`scripts/review-pieces.mjs` is the corpus referee. For every lesson it checks that:

- every piece-list fence describes a set of pieces a rendered board carries **exactly**;
- every `FEN:` line is chess-legal, carries both kings, and renders as written;
- no board carries a piece the text never claims — no ghost inventory.

Run it any time:

```bash
node scripts/review-pieces.mjs   # → REVIEW: ALL CLEAN
```

Current coverage: 100 lessons · 467 position boards · 104 piece-fences · 29 FEN lines — **all clean** (87 tiny one-piece teaching diagrams in the early lessons are the intended kingless shapes, reported informationally).

## Content source

Lesson markdown lives in `content/lessons/` — a mirror of the [chess-scholar curriculum repo](https://github.com/drwjkirkpatrick-web/chess-scholar), which is the source of truth. Re-sync by copying `lessons/*.md` from that repo and rebuilding.

## Tech

Next.js 14 (static export) · Tailwind CSS · react-chessboard · chess.js · marked

## Develop & deploy

```bash
npm install
npm run dev        # local dev at http://localhost:3000
npm run build      # static export, 105/105 pages
node scripts/review-pieces.mjs   # corpus gate — expect ALL CLEAN
vercel --prod      # deploy to production
```

## License

MIT — same as the curriculum.
