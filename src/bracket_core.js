/* Bracket sizes and slot names. Shared by the kit and the Sheet script, so both always match. */
function brInfo_(i) {
  const n = (v, d) => { const x = parseInt(String(v == null ? '' : v).replace(/[^\d]/g, ''), 10); return isNaN(x) ? d : x; };
  const f = String((i && i.fmt) || ''), fmt = /swiss/i.test(f) ? 'swiss' : (/doub/i.test(f) ? 'double' : 'single');
  let N = Math.max(4, Math.min(64, n(i && i.teams, 8)));
  if (fmt === 'swiss') N += N % 2; else { let p = 4; while (p < N) p *= 2; N = p; }
  return {fmt: fmt, N: N, reset: /^\s*y/i.test(String((i && i.reset) || '')), W: Math.min(9, n(i && i.wins, 0)), L: Math.min(9, n(i && i.losses, 0)), rounds: Math.max(1, Math.min(9, n(i && i.rounds, 5)))};
}
/* Single elimination match names by round size: R64-1, R32-1, R16-1, QF1, SF1, F */
function brName_(size, m) { return size >= 16 ? 'R' + size + '-' + m : (size === 8 ? 'QF' + m : (size === 4 ? 'SF' + m : 'F')); }
/* Swiss: the record groups in each round, best record first */
function brPools_(I) {
  const out = []; let pools = [{w: 0, l: 0, t: I.N}];
  for (let r = 1; r <= I.rounds && pools.length; r++) {
    out.push(pools.map(p => ({w: p.w, l: p.l, n: Math.ceil(p.t / 2)})));
    const next = {};
    pools.forEach(p => [[p.w + 1, p.l, Math.ceil(p.t / 2)], [p.w, p.l + 1, Math.floor(p.t / 2)]].forEach(x => {
      if ((I.W && x[0] >= I.W) || (I.L && x[1] >= I.L) || !x[2]) return;
      const k = x[0] + '-' + x[1]; if (!next[k]) next[k] = {w: x[0], l: x[1], t: 0}; next[k].t += x[2]; }));
    pools = Object.keys(next).map(k => next[k]).sort((a, b) => b.w - a.w);
  }
  return out;
}
const brSwissCount_ = (I, r) => (I.W || I.L) ? (brPools_(I)[r - 1] || []).reduce((a, p) => a + p.n, 0) : I.N / 2;
const brSwissRounds_ = I => (I.W || I.L) ? brPools_(I).length : I.rounds;
/* Every match in the order it is listed on the Bracket tab */
function brMatches_(I) {
  const out = [];
  if (I.fmt === 'swiss') { for (let r = 1; r <= brSwissRounds_(I); r++) for (let m = 1; m <= brSwissCount_(I, r); m++) out.push('S' + r + '-' + m); return out; }
  if (I.fmt === 'single') { for (let s = I.N; s >= 2; s /= 2) for (let m = 1; m <= s / 2; m++) out.push(brName_(s, m)); return out; }
  const K = Math.log2(I.N);
  for (let r = 1; r <= K; r++) for (let m = 1; m <= I.N / Math.pow(2, r); m++) out.push('U' + r + '-' + m);
  for (let r = 1; r <= 2 * (K - 1); r++) for (let m = 1; m <= I.N / Math.pow(2, Math.ceil(r / 2) + 1); m++) out.push('L' + r + '-' + m);
  out.push('GF'); if (I.reset) out.push('GF2');
  return out;
}
/* Seeds for round one, so 1 and 2 can only meet in the final: 1 v 8, 4 v 5, 2 v 7, 3 v 6 */
function brSeeds_(N) { let s = [1]; while (s.length < N) { const t = s.length * 2 + 1; s = [].concat.apply([], s.map(x => [x, t - x])); } return s; }
