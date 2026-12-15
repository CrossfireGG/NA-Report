/* ---------- event bracket: single elim, double elim and swiss, up to 64 teams ---------- */
const brKnown = t => !!String(t||'').trim() && !/^tbd$/i.test(String(t).trim());
const brBye = t => /^bye$/i.test(String(t||'').trim());
const BRC = ['#D52B1E','#0A3161','#006847','#A8ADB8'];
/* Works out every match. A team typed in the Sheet always wins; an empty or TBD spot fills from the match before it. */
function brModel(rows, info){
  const I = brInfo_(info), S = {}, memo = {}, K = Math.log2(I.N);
  for (const r of rows) S[String(r.slot||'').trim().toUpperCase()] = r;
  const spot = (slot, feed) => { const r = S[slot] || {}, sc = String(r.score ?? '').trim();
    if (brKnown(r.team)) return {seed: r.seed || '', team: r.team, logo: r.logo || '', score: sc};
    const f = feed && feed(); return f ? {...f, score: sc} : {seed: r.seed || '', team: 'TBD', logo: '', score: sc}; };
  const mk = (id, fa, fb) => memo[id] = memo[id] || (() => { const a = spot(id + '-A', fa), b = spot(id + '-B', fb);
    const w = brBye(b.team) && brKnown(a.team) ? 1 : brBye(a.team) && brKnown(b.team) ? 2 : (brKnown(a.team) && brKnown(b.team) ? winner(a.score, b.score) : 0);
    return {id, a, b, w}; })();
  const out = t => ({seed: t.seed, team: t.team, logo: t.logo});
  const win = m => m.w ? out(m.w === 1 ? m.a : m.b) : null, lose = m => m.w ? out(m.w === 1 ? m.b : m.a) : null;
  const E = (size, m) => size === I.N ? mk(brName_(size, m)) : mk(brName_(size, m), () => win(E(size * 2, 2 * m - 1)), () => win(E(size * 2, 2 * m)));
  const U = (r, m) => r === 1 ? mk('U1-' + m) : mk(`U${r}-${m}`, () => win(U(r - 1, 2 * m - 1)), () => win(U(r - 1, 2 * m)));
  const lc = r => I.N / 2 ** (Math.ceil(r / 2) + 1), LR = 2 * (K - 1);
  const Lo = (r, m) => r === 1 ? mk('L1-' + m, () => lose(U(1, 2 * m - 1)), () => lose(U(1, 2 * m)))
    : r % 2 ? mk(`L${r}-${m}`, () => win(Lo(r - 1, 2 * m - 1)), () => win(Lo(r - 1, 2 * m)))
    : mk(`L${r}-${m}`, () => lose(U(r / 2 + 1, lc(r) + 1 - m)), () => win(Lo(r - 1, m)));   // reversed, so round-one opponents don't meet again straight away
  const GF = () => mk('GF', () => win(U(K, 1)), () => win(Lo(LR, 1)));
  const GF2 = () => mk('GF2', () => GF().w === 2 ? out(GF().a) : null, () => GF().w === 2 ? out(GF().b) : null);
  const champ = () => spot('CHAMP', () => I.fmt === 'single' ? win(E(2, 1)) : I.reset && GF().w === 2 ? win(GF2()) : win(GF()));
  return {I, K, LR, E, U, Lo, lc, GF, GF2, champ, mk};
}
/* Swiss: each team's record going into every round, and the final table */
function brSwiss(M){
  const I = M.I, rec = new Map(), R0 = [], key = t => String(t).trim().toLowerCase(), exp = brPools_(I), elim = !!(I.W || I.L);
  for (let r = 1; r <= brSwissRounds_(I); r++){
    const list = []; for (let m = 1; m <= brSwissCount_(I, r); m++) list.push(M.mk(`S${r}-${m}`));
    const left = elim ? exp[r - 1].map(p => ({...p})) : [], groups = new Map(), open = [];
    const put = (w, l, m) => { const k = w + '-' + l; if (!groups.has(k)) groups.set(k, {w, l, list: []}); groups.get(k).list.push(m); };
    for (const m of list){ const t = [m.a, m.b].find(x => brKnown(x.team) && !brBye(x.team)); if (!t){ open.push(m); continue; }
      const q = rec.get(key(t.team)) || {w: 0, l: 0}; put(q.w, q.l, m); const p = left.find(p => p.w === q.w && p.l === q.l); if (p) p.n--; }
    for (const m of open){ const p = left.find(p => p.n > 0); if (p){ p.n--; put(p.w, p.l, m); } else if (r === 1) put(0, 0, m); else put('', '', m); }
    R0.push([...groups.values()].sort((a, b) => (b.w === '' ? -1 : b.w) - (a.w === '' ? -1 : a.w) || a.l - b.l));
    for (const m of list) for (const [t, won] of [[m.a, m.w === 1], [m.b, m.w === 2]]){ if (!brKnown(t.team) || brBye(t.team)) continue;
      const k = key(t.team); if (!rec.has(k)) rec.set(k, {team: t.team, logo: t.logo, w: 0, l: 0}); const q = rec.get(k); if (t.logo && !q.logo) q.logo = t.logo; if (m.w) won ? q.w++ : q.l++; }
  }
  const table = [...rec.values()].map(t => ({...t, st: I.W && t.w >= I.W ? 'Q' : I.L && t.l >= I.L ? 'E' : ''})).sort((a, b) => b.w - a.w || a.l - b.l);
  return {rounds: R0, table};
}
/* Screens for one bracket. Order never changes, so OBS links keep pointing at the same screen. wide = 16:9 only, tall = 9:16 only. */
const brShows = p => V_() ? !p.wide : !p.tall;
function brPages(n){
  const at = (k) => DATA[k][Math.max(0, Math.min(n, DATA[k].length - 1))], I = brInfo_(at('brset')), P = [], N = I.N;
  const add = (label, kind, o = {}) => P.push({label, kind, ...o});
  if (I.fmt === 'swiss'){ const T = brSwissRounds_(I);
    for (let r = 1; r <= T; r++) add('Round ' + r, 'round', {r});
    add('Standings', 'table'); if (N <= 16 && T <= 5) add('Overview', 'swissall', {wide: true}); }
  else if (I.fmt === 'single'){
    if (N <= 16) add('', 'final', {from: N});
    else { const q = N / 16; for (let s = 0; s < q; s++) add(`Section ${s + 1} of ${q}`, 'section', {s}); add('Finals', 'final', {from: 8}); add('Full bracket', 'full', {wide: true}); } }
  else { if (N > 8){ const q = N / 16; for (let s = 0; s < q; s++) add(q > 1 ? `Upper ${s + 1} of ${q}` : 'Upper bracket', 'section', {s}); }
    const LR = 2 * (Math.log2(N) - 1);
    for (let r = 1; r <= LR - 4; r += 4){ const q = N / 2 ** (Math.ceil(r / 2) + 1) > 8 ? 2 : 1;
      for (let s = 0; s < q; s++) add(`Lower rounds ${r}–${r + 3}${q > 1 ? ` · ${s + 1} of ${q}` : ''}`, 'lower', {r, s, q}); }
    add(N > 8 ? 'Finals' : '', 'dfinal', {wide: true}); add('Upper finals', 'dfinal', {tall: true, half: 'U'}); add('Lower finals', 'dfinal', {tall: true, half: 'L'}); }
  return P;
}
const brCard = (m, rh) => { const fs = Math.round(rh * .7), pad = Math.max(5, Math.round(rh * .3)), sw = Math.round(fs * .84);
  const row = (t, won) => { const c = m.w && !won ? '#8C909A' : '#fff'; return `<div class="row" style="height:${rh}px;padding:0 ${pad}px;gap:${Math.round(pad * .7)}px">${m.id[0] === 'S' && /^S\d+-/.test(m.id) ? '' : `<p class="lb" style="margin:0;flex:none;width:${sw}px;font-size:${Math.max(9, Math.round(fs * .45))}px;letter-spacing:.04em">${esc(t.seed)}</p>`}<p class="bb" style="margin:0;flex:1;padding-top:2px;font-size:${fs}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${c}">${esc(t.team)}</p><p class="bb" style="margin:0;flex:none;padding-top:2px;font-size:${fs + 2}px;color:${c}">${esc(t.score === '' ? '–' : t.score)}</p></div>`; };
  return `<div class="mc" style="flex:none">${row(m.a, m.w === 1)}${row(m.b, m.w === 2)}</div>`; };
const brTitle = (t, c) => `<p class="lb" style="margin:0;font-size:${V_() ? 17 : 18}px;border-bottom:3px solid ${c};padding-bottom:8px;white-space:nowrap">${esc(t)}</p>`;
const brSize = s => s === 8 ? 'Quarterfinals' : s === 4 ? 'Semifinals' : s === 2 ? 'Grand final' : 'Round of ' + s;
const brFit = (h, n, max = 52) => Math.max(17, Math.min(max, Math.floor((h / n - (n > 8 ? 5 : 12)) / 2)));
/* Columns of matches (16:9) or stacked groups, two matches wide (9:16) */
function brCols(cols, h){
  if (!V_()){ const rh = brFit(h - 44, Math.max(...cols.map(c => c.m.length)));
    return cols.map(c => `<div style="display:flex;flex-direction:column;gap:14px">${brTitle(c.t, c.c)}<div style="flex:1;display:flex;flex-direction:column;justify-content:${c.m.length === 1 ? 'center' : 'space-around'};gap:4px">${c.m.map(m => brCard(m, rh)).join('')}${c.after || ''}</div></div>`).join(''); }
  const G = []; for (const c of cols){ const p = G[G.length - 1]; if (c.m.length === 1 && !c.after && p && p.length === 1 && p[0].m.length === 1 && !p[0].after) p.push(c); else G.push([c]); }
  const lines = G.reduce((a, g) => a + (g.length > 1 ? 1 : Math.ceil(g[0].m.length / 2)), 0), rh = brFit(h - G.length * 64, lines);
  const one = c => `<div style="display:flex;flex-direction:column;gap:12px">${brTitle(c.t, c.c)}<div style="display:grid;grid-template-columns:repeat(${c.m.length > 1 ? 2 : 1},minmax(0,1fr));gap:12px 14px">${c.m.map(m => brCard(m, rh)).join('')}</div>${c.after || ''}</div>`;
  return G.map(g => g.length > 1 ? `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">${g.map(one).join('')}</div>` : one(g[0])).join('');
}
const brChamp = (t, big) => V_() ? `<div class="cB" style="padding:${big ? 28 : 18}px 30px;display:flex;align-items:center;gap:28px">${badge(t.team, t.logo, big ? 150 : 110)}<div style="min-width:0"><p class="lb" style="margin:0;font-size:18px;color:#C8CBD2">Champion</p><p class="bb" style="margin:0;font-size:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.team)}</p></div></div>`
  : `<div class="cB" style="padding:${big ? 32 : 24}px 24px;display:flex;flex-direction:column;align-items:center;gap:16px">${badge(t.team, t.logo, big ? 170 : 130)}<p class="bb" style="margin:0;font-size:${big ? 60 : 50}px;text-align:center;max-width:100%;overflow-wrap:anywhere">${esc(t.team)}</p></div>`;
const brRound = (r, K, side) => side === 'U' ? (r === K ? 'Upper final' : r === K - 1 ? 'Upper semifinals' : 'Upper round ' + r) : (r === K ? 'Lower final' : r === K - 1 ? 'Lower semifinal' : 'Lower round ' + r);
R.bracket = () => {
  const n = D.copyN || 0, pages = brPages(n), M = brModel(D.bracket, D.brset), {I, K} = M;
  let p = pages[Math.min(D.page || 0, pages.length - 1)]; if (!brShows(p)) p = pages.find(brShows);
  const seq = (c, f, from = 0) => Array.from({length: c}, (_, i) => f(from + i + 1)), v = V_(), H = v ? 1230 : 820;
  const info = D.show.finalInfo ? `<p class="lb" style="margin:0;font-size:${v ? 18 : 16}px;line-height:1.4${v ? '' : ';margin-top:10px'}">${esc(D.show.finalInfo)}</p>` : '';
  const grid = (c, body, gap = 48) => v ? `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px;min-height:0">${body}</div>` : `<div style="flex:1;display:grid;grid-template-columns:repeat(${c},minmax(0,1fr));gap:${gap}px;min-height:0">${body}</div>`;
  const champCol = big => v ? brChamp(M.champ(), big) : `<div style="display:flex;flex-direction:column;gap:14px">${brTitle('Champion', BRC[3])}<div style="flex:1;display:flex;flex-direction:column;justify-content:center">${brChamp(M.champ(), big)}</div></div>`;
  let body = '';
  if (p.kind === 'final'){ const cols = [];
    for (let s = p.from; s >= 2; s /= 2) cols.push({t: brSize(s), c: s === 2 ? BRC[2] : BRC[cols.length % 2], m: seq(s / 2, m => M.E(s, m)), after: s === 2 ? info || ' ' : ''});
    if (v) body = grid(1, brCols(cols, H - 240) + champCol(p.from <= 8));
    else if (p.from > 8){ const ch = M.champ(); cols[cols.length - 1].after = info + `<div style="margin-top:26px;display:flex;flex-direction:column;gap:14px">${brTitle('Champion', BRC[3])}${brChamp(ch)}</div>`; body = grid(cols.length, brCols(cols, H), 40); }
    else body = grid(cols.length + 1, brCols(cols, H) + champCol(true)); }
  else if (p.kind === 'section'){ const dbl = I.fmt === 'double';
    body = grid(4, brCols(seq(4, r => { const c = 8 / 2 ** (r - 1), s = I.N / 2 ** (r - 1);
      return {t: dbl ? brRound(r, K, 'U') : brSize(s), c: BRC[r - 1], m: seq(c, m => dbl ? M.U(r, m) : M.E(s, m), p.s * c)}; }), H)); }
  else if (p.kind === 'lower') body = grid(4, brCols(seq(4, i => { const r = p.r + i - 1, c = M.lc(r) / p.q; return {t: brRound(r, M.LR, 'L'), c: BRC[i - 1], m: seq(c, m => M.Lo(r, m), p.s * c)}; }), H));
  else if (p.kind === 'dfinal'){
    const ur = Math.max(1, K - 2), lr = Math.max(1, M.LR - 3);
    const up = seq(K - ur + 1, i => { const r = ur + i - 1; return {t: brRound(r, K, 'U'), c: BRC[0], m: seq(I.N / 2 ** r, m => M.U(r, m))}; });
    const lo = seq(M.LR - lr + 1, i => { const r = lr + i - 1; return {t: brRound(r, M.LR, 'L'), c: BRC[1], m: seq(M.lc(r), m => M.Lo(r, m))}; });
    const gf = [{t: 'Grand final', c: BRC[2], m: [M.GF()], after: I.reset ? '' : info || ' '}]; if (I.reset) gf.push({t: 'Bracket reset', c: BRC[2], m: [M.GF2()]});
    if (v) body = grid(1, p.half === 'L' ? brCols(lo, H) : brCols(up, H - 390) + brCols(gf, 190) + brChamp(M.champ()));
    else { const a = up[0].m.length, b = lo[0].m.length, hs = H - 28, part = x => Math.round(hs * (x + .4) / (a + b + .8)), w = Math.max(up.length, lo.length);
      const band = (cols, h) => `<div style="height:${h}px;display:grid;grid-template-columns:repeat(${w},minmax(0,1fr));gap:28px">${brCols(cols, h)}</div>`;
      body = `<div style="flex:1;display:grid;grid-template-columns:${w}fr 1.1fr;gap:36px;min-height:0"><div style="display:flex;flex-direction:column;justify-content:center;gap:28px">${band(up, part(a))}${band(lo, part(b))}</div>
        <div style="display:flex;flex-direction:column;justify-content:center;gap:28px">${brCols(gf, 160).replace(/flex:1;display:flex/g, 'display:flex')}<div style="display:flex;flex-direction:column;gap:14px">${brTitle('Champion', BRC[3])}${brChamp(M.champ())}</div></div></div>`; } }
  else if (p.kind === 'full'){ const sizes = []; for (let s = I.N; s >= 4; s /= 2) sizes.push(s); const rh = brFit(H - 30, I.N / 4, 34);
    const col = (s, right) => { const c = s / 4; return `<div style="display:flex;flex-direction:column;gap:8px"><p class="lb" style="margin:0;font-size:12px;letter-spacing:.1em;border-bottom:3px solid ${BRC[sizes.indexOf(s) % 2]};padding-bottom:5px;white-space:nowrap">${s === 8 ? 'Quarters' : s === 4 ? 'Semis' : 'Rd of ' + s}</p><div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${seq(c, m => brCard(M.E(s, m), rh), right ? c : 0).join('')}</div></div>`; };
    const ch = M.champ(), f = sizes.length > 4 ? '1.25fr' : '1.15fr';
    body = `<div style="flex:1;display:grid;grid-template-columns:repeat(${sizes.length},minmax(0,1fr)) minmax(0,${f}) repeat(${sizes.length},minmax(0,1fr));gap:10px;margin:0 -50px;min-height:0">${sizes.map(s => col(s)).join('')}
      <div style="display:flex;flex-direction:column;justify-content:center;gap:14px"><div class="cB" style="padding:16px 10px;display:flex;flex-direction:column;align-items:center;gap:10px">${badge(ch.team, ch.logo, 100)}<p class="lb" style="margin:0;font-size:12px;color:#C8CBD2">Champion</p><p class="bb" style="margin:0;font-size:34px;text-align:center;max-width:100%;overflow-wrap:anywhere">${esc(ch.team)}</p></div>
      <p class="lb" style="margin:0;font-size:12px;letter-spacing:.1em;border-bottom:3px solid ${BRC[2]};padding-bottom:5px">Grand final</p>${brCard(M.E(2, 1), 34)}</div>${[...sizes].reverse().map(s => col(s, true)).join('')}</div>`; }
  else { const W = brSwiss(M), pc = g => g.w === '' ? '#3A3A40' : g.w > g.l ? BRC[2] : g.w < g.l ? BRC[0] : BRC[1], pt = g => g.w === '' ? 'To be decided' : `${g.w}–${g.l}`;
    const stc = {Q: BRC[2], E: BRC[0]};
    const line = (t, h) => `<div class="pn" style="flex:none;height:${h}px;display:flex;align-items:center;gap:${Math.round(h * .25)}px;padding:0 ${Math.round(h * .3)}px 0 ${Math.round(h * .22)}px;box-shadow:inset 6px 0 0 ${stc[t.st] || '#3A3A40'};padding-left:${Math.round(h * .22) + 8}px;${t.st === 'E' ? 'opacity:.6' : ''}">${badge(t.team, t.logo, Math.round(h * .74)).replace('border-radius:16px', 'border-radius:6px')}<p class="bb" style="margin:0;flex:1;padding-top:2px;font-size:${Math.round(h * .6)}px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.team)}</p><p class="bb" style="margin:0;flex:none;padding-top:2px;font-size:${Math.round(h * .62)}px">${t.w}–${t.l}</p></div>`;
    if (p.kind === 'round'){ const G = W.rounds[p.r - 1], tot = G.reduce((a, g) => a + g.list.length, 0), c = v ? (tot > 1 ? 2 : 1) : tot > 16 ? 4 : tot > 6 ? 3 : 2;
      const lines = G.reduce((a, g) => a + Math.ceil(g.list.length / c), 0), rh = brFit(H - G.length * 66, lines, 56);
      body = `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;min-height:0">${G.map(g => `<div style="display:flex;flex-direction:column;gap:12px">${brTitle((g.w === '' ? '' : 'Record ') + pt(g), pc(g))}<div style="display:grid;grid-template-columns:repeat(${c},minmax(0,1fr));gap:${lines > 8 ? 5 : 12}px 20px">${g.list.map(m => brCard(m, rh)).join('')}</div></div>`).join('')}</div>`; }
    else if (p.kind === 'table'){ const T = W.table.length ? W.table : seq(I.N, () => ({team: 'TBD', logo: '', w: 0, l: 0, st: ''})), c = v ? (T.length > 16 ? 2 : 1) : T.length > 32 ? 4 : T.length > 16 ? 3 : 2, per = Math.ceil(T.length / c), gap = per > 16 ? 4 : 8, h = Math.max(28, Math.min(84, Math.floor(H / per) - gap));
      body = `<div style="flex:1;display:grid;grid-template-columns:repeat(${c},minmax(0,1fr));gap:24px;align-content:center;min-height:0">${seq(c, i => `<div style="display:flex;flex-direction:column;gap:${gap}px">${T.slice((i - 1) * per, i * per).map(t => line(t, h)).join('')}</div>`).join('')}</div>`; }
    else { const q = W.table.filter(t => t.st === 'Q'), e = W.table.filter(t => t.st === 'E'), rh = Math.min(...W.rounds.map(G => brFit(H - 44 - G.length * 34, G.reduce((a, g) => a + g.list.length, 0), 40)));
      const res = (t, list, c) => `<div style="display:flex;flex-direction:column;gap:5px"><p class="lb" style="margin:0;font-size:15px;color:#fff;background:${c};padding:5px 10px">${t}</p>${list.length ? list.map(x => line(x, 36)).join('') : '<p class="lb" style="margin:0;font-size:14px;padding:6px 10px">None yet</p>'}</div>`;
      body = `<div style="flex:1;display:grid;grid-template-columns:repeat(${W.rounds.length + (I.W || I.L ? 1 : 0)},minmax(0,1fr));gap:20px;min-height:0">${W.rounds.map((G, i) => `<div style="display:flex;flex-direction:column;gap:12px">${brTitle('Round ' + (i + 1), BRC[3])}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px">${G.map(g => `<p class="lb" style="margin:0;font-size:15px;color:#fff;background:${pc(g)};padding:4px 10px">${pt(g)}</p>${g.list.map(m => brCard(m, rh)).join('')}`).join('')}</div></div>`).join('')}
        ${I.W || I.L ? `<div style="display:flex;flex-direction:column;gap:12px">${brTitle('Results', BRC[3])}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px">${I.W ? res('Advanced', q, BRC[2]) : ''}${I.L ? res('Eliminated', e, BRC[0]) : ''}</div></div>` : ''}</div>`; } }
  const stage = String(D.brset.stage || '').trim();
  return `<div class="g full"><div class="pad">${head(I.fmt === 'swiss' ? 'SWISS STAGE' : 'EVENT BRACKET', [D.show.event, stage, p.label].filter(Boolean).join(' · '))}${body}${v ? vBug() : ''}</div></div>`; };
