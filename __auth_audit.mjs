
import { Chess } from 'chess.js';
import fs from 'fs';

const dir = '/home/walker/projects/chess-scholar/lessons/';
const files = fs.readdirSync(dir).filter(f => /^lesson-\d+-/.test(f)).sort();
let mismatches = 0, rebuilt = 0, clean = 0;
for (const f of files) {
  const p = dir + f;
  const text = fs.readFileSync(p, 'utf8');
  const fence = [...text.matchAll(/```pgn\n([\s\S]*?)```/g)][0];
  if (!fence) continue;
  const body = fence[1];
  const parts = body.split(/\n\s*\n/);
  const headers = parts[0];
  const movetext = parts.length > 1 ? parts.slice(1).join('\n\n') : '';
  // authored tokens (strip any number-prefix style; skip results)
  const toks = [];
  for (const tok of movetext.replace(/\{[^}]*\}/g, ' ').trim().split(/\s+/)) {
    const x = tok.replace(/^\d+\.{1,4}/, '').replace(/^\.+/, '');
    if (!x || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(x)) continue;
    toks.push(x);
  }
  let ok = true, hist = null;
  try { const c = new Chess(); c.loadPgn(body); hist = c.history(); ok = true; } catch { ok = false; }
  const drifted = !ok || !hist || hist.length !== toks.length;
  if (!drifted) { clean++; continue; }
  mismatches++;
  // rebuild from authored token order; truncate at first loadPgn failure
  let c = new Chess(), good = 0;
  try {
    for (const x of toks) { c.move(x, { strict: false }); good++; }
  } catch {
    // strict=false succeeded everywhere; use loadPgn-based cut instead
  }
  // exact cut via loadPgn binary check
  let last = -1;
  let mt0 = '';
  for (let i = 0; i < toks.length; i++) {
    mt0 += i % 2 === 0 ? `${i / 2 + 1}. ` : '';
    mt0 += toks[i] + ' ';
    try { const c2 = new Chess(); c2.loadPgn(headers + '\n\n' + mt0.trim()); last = i; }
    catch { break; }
  }
  const res = (body.match(/\[Result "([^"]*)"\]/) || [])[1];
  let mt = '';
  toks.slice(0, last + 1).forEach((x, i) => { mt += i % 2 === 0 ? `${i / 2 + 1}. ` : ''; mt += x + ' '; });
  const newBody = headers + '\n\n' + mt.trim() + '\n```';
  let newText = text.replace(fence[1], newBody.slice(0, newBody.length - 4) + '\n```');
  // simpler: replace precisely
  newText = text.replace(fence[1], headers + '\n\n' + mt.trim() + '\n');
  fs.writeFileSync(p, newText);
  console.log(`REBUILT ${f}: authored ${toks.length}, loadPgn gave ${hist ? hist.length : 'ERR'} | kept ${last + 1} plies | result ${res}${last + 1 < toks.length ? ' (truncated)' : ''}`);
}
console.log(`AUDIT: clean ${clean}, mismatches ${mismatches}, rebuilt ${rebuilt || mismatches}`);
