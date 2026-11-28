const { Chess } = require('chess.js');
const c = new Chess('r1b2b1r/pp1k2p1/2pq3p/3nP3/2B5/2N2Q2/PPP2PPP/2KRR3 b - - 0 14');
console.log('Black legal moves:', c.moves().join(' '));
const line = ['Qxe5','Qf7+','Be7','Rxe5','Bf6','Qxg7','Bxe5','Qxh8'];
for (const m of line) {
  const r = c.move(m);
  if (!r) { console.log('ILLEGAL:', m, 'FEN:', c.fen()); process.exit(1); }
  console.log('ok:', r.san);
}
console.log('final FEN:', c.fen());
const pieces = c.board().flat().filter(Boolean).map(p => p.color + p.type);
console.log('material:', pieces.join(','));
