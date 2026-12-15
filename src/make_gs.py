import json, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from schema import FIELDS, TABLES, START, START_COLS, MATCHES, FOLD, OLD_TABLES, OLD_NAMES, OLD_PREFIX, start_rows, tab_name

fold = [k for k, _ in FOLD]
schema = {
    "fields": [{"tab": t, "rows": [[label, default] for _, label, default in rows]} for k, (t, rows) in FIELDS.items() if k not in fold],
    "tables": [{"tab": t, "cols": [h for _, h in cols], "rows": rows} for k, (t, cols, rows) in TABLES.items() if k not in OLD_TABLES],
    "matches": [h for _, h in MATCHES[1]],
    # settings on the Start tab; "tab" is the old tab they used to live on
    "settings": [{"tab": FIELDS[k][0], "pre": p, "rows": [[label, default] for _, label, default in FIELDS[k][1]]} for k, p in FOLD],
    "renamed": {"graphics": {o: n for n, o in OLD_NAMES.items()}, "prefix": {o: n for n, o in OLD_PREFIX.items()}},
    "start": {"cols": [h for _, h in START_COLS], "rows": [[r[1], r[2], r[3], [tab_name(k) for k in ks], [dict(FOLD)[f] for f in fs]] for r, (_, _, ks, fs) in zip(start_rows(), START)]},
}

HOWTO = """NA REPORT — HOW TO

EVERY EPISODE
1. NA Report menu (top of this Sheet) > New episode. It clears finished matches, scores and picks. Upcoming matches stay.
2. Start tab: tick the graphics this episode uses, and check the settings next to them. Tabs you don't need hide by themselves.
3. Matches tab: one row per match. Type the teams, and the score once it's over.
4. Fill in the other tabs you can see. Where a tab has a Match cell, pick the match from the dropdown.
5. Open the kit and follow its three steps: Preview, Check, Go live. It keeps up with the Sheet by itself.

TAB COLORS
• Red: start here, every episode.
• Green: fill in if you can see it.
• Blue: names, logos and photos. Set up once, then add new ones.
• Grey: leave alone.
Labels and headers are protected. If the Sheet warns you about editing one, press Cancel. The kit finds things by those names.

MATCHES
• Each match is typed once. Results, Schedule, Recap, Highlight, Game to Watch, Predictions and Pick Board all use it.
• No score yet: the match shows on Schedule. Once it has a score, it moves to Results.
• Leave Status blank for a finished match, or pick FINAL OT or LIVE.
• The first column numbers the matches by itself. Don't type in it.
• More than 12 results or 10 upcoming matches get a second screen. Pick it with the Copy picker.

TEAMS AND PLAYERS
• Teams tab: each team's name, logo and record, once.
• Players tab: each player's name, photo and team, once.
• Pick names from the dropdowns so they always match. Not in the list? Add it to the Teams or Players tab. You can still type any name; the cell just gets a small red corner. TBD and BYE are fine.

THE KIT WORKS THESE OUT (leave them blank)
• Host Picks: the consensus, from the picks on the Hosts tab.
• Recap: the Player of the Match's team, from the Players tab. The number of maps, from the Matches tab.
• Ten Mans: Rank, from the order of the rows. Round Robin: Number of Teams.
Anything you type yourself is used instead.

PHOTOS AND LOGOS
• Upload images to the images folder on GitHub. In the Sheet type just the file name, like host1.png. A web link to an image also works.
• Empty photo or logo cells show initials instead.
• To crop: in the kit press Photo…, drag to move, scroll to zoom, then Copy for Sheet and paste into that cell.

BRACKETS (SINGLE ELIM, DOUBLE ELIM, SWISS, UP TO 64 TEAMS)
• Start tab: set Bracket: Format and Bracket: Number of Teams. Then NA Report menu > Set up bracket. It lists every match on the Bracket tab.
• Type teams in round one and final scores as matches finish. Winners move on by themselves. A name you type always wins over the automatic one.
• Type scores only when a match is over, because the higher score moves on.
• Fewer teams than 8, 16, 32 or 64: type BYE in the empty spots.
• Double elim: the kit picks where losers drop. If your event does it differently, type the right names into the L rows.
• Swiss: type each round's matchups yourself. The kit works out records, who advanced and who is out.
• Don't change the Slot names (like QF1-A or CHAMP).

MORE THAN ONE OF A GRAPHIC
• Recap, Highlight, Game to Watch, Predictions: type Value 2 in the top cell next to Value, then Value 3 and so on. Pick a different match in each column.
• Bracket, Standings, Pick Board, RR Standings, Stat Leaders: right-click the tab > Duplicate and rename it with a number, like "Bracket 2". Its settings go in a Value 2 column on the Start tab.

PICK'EM BOARD
• Pick Board tab: pick the match, one per row, up to 8. Poll A % and Poll B % come from the poll on X.
• Picks A and Picks B: who picked that team, separated by commas. Or let a form do it: NA Report menu > Create predictor form, send the link, then Pull form picks into Pick Board.

ROUND ROBIN AND STAT LEADERS
• RR Standings tab: Group blank for one table, or GROUP A, GROUP B (up to 4). Form like WWLWL. Status QUALIFIED or ELIMINATED.
• Stat Leaders tab: top 5, best first. Row 1 gets the big photo.

TICKER
• Rows with the same League crawl together. Only the first row needs Tab, Header and Color.
• Color: red, blue or green. Wrap text in **double stars** to highlight it.
• Detail: grey extra info. Tag: LIVE, FINAL, UPSET, NEW or any word. Trend: up, down or same.

MOVING PIECES
• In the kit: Settings > Open layout tools. Drag a piece on the preview to move it. Click its name to hide or show it.
• Press Copy positions for Sheet, then click cell B2 on the Layout tab and paste. OBS uses the Layout tab.

IF SOMETHING BREAKS
• Don't rename tabs, header rows or the labels in column A. The kit finds things by those names.
• Can't find a tab: tick its graphic on the Start tab, or NA Report menu > Show all tabs. Show, Results, Schedule and a few others are old tabs that moved to Start and Matches.
• Kit can't read the Sheet: Share > General access must be "Anyone with the link > Viewer". NA Report menu > Set up tabs fixes this.
• A graphic is blank in OBS: right-click the source > Refresh.
• Fonts look plain: the PC needs internet."""

GS = r"""/**
 * NA Report — Sheet tools.
 * The Start tab picks which graphics this episode uses and hides the tabs it doesn't need.
 * Each match is typed once on the Matches tab; the other tabs pick it from a dropdown.
 * Adds an "NA Report" menu: Set up tabs, Set up bracket, New episode, Create predictor form, Pull form picks into Pick Board.
 */
const SCHEMA = __SCHEMA__;
const HOWTO = __HOWTO__;
__BRACKET_CORE__const ASK_START_ = {'league (blank = show tab)': 'League (blank = Start tab)', 'week / stage (blank = show tab)': 'Week / Stage (blank = Start tab)'};
const RENAMES = {'Game to Watch': ASK_START_, 'Recap': {'league (blank = show tab)': ASK_START_['league (blank = show tab)'], 'week / stage (blank = show tab)': ASK_START_['week / stage (blank = show tab)'], 'potm hs%': 'POTM Multi-Kills', 'potm rating': 'POTM KAST%'}};

function onOpen() {
  try { writeLinks_(SpreadsheetApp.getActiveSpreadsheet()); } catch (e) {}
  ui_().createMenu('NA Report')
    .addItem('Set up tabs (run once, safe to re-run)', 'setupTabs')
    .addItem('Set up bracket (after changing the Bracket settings)', 'setupBracket')
    .addSeparator()
    .addItem('Show only the tabs ticked on Start', 'showTicked')
    .addItem('Show all tabs', 'showAllTabs')
    .addSeparator()
    .addItem('New episode (clear scores and picks)', 'newEpisode')
    .addSeparator()
    .addItem('Create predictor form', 'createPredictorForm')
    .addItem('Pull form picks into Pick Board', 'pullFormPicks')
    .addToUi();
}

/* ---------- helpers ---------- */
function ui_() {
  try { return SpreadsheetApp.getUi(); } catch (e) { throw new Error('Run this from the NA Report menu in the Sheet, not from the Apps Script page.'); }
}
function styleHeader_(sh, width) {
  const r = sh.getRange(1, 1, 1, width);
  r.setFontWeight('bold').setFontColor('#ffffff').setBackground('#111111');
  sh.setFrozenRows(1);
}
function plain_(sh) { sh.getRange(1, 1, Math.max(sh.getMaxRows(), 200), Math.max(sh.getMaxColumns(), 12)).setNumberFormat('@'); }
function tabsLike_(ss, base) {
  return ss.getSheets().filter(s => s.getName() === base || new RegExp('^' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\d+$').test(s.getName()));
}
function headerIndex_(sh) {
  const w = Math.max(sh.getLastColumn(), 1);
  const head = sh.getRange(1, 1, 1, w).getValues()[0].map(h => String(h).trim().toLowerCase());
  return name => head.indexOf(String(name).toLowerCase()) + 1;   // 0 = missing
}

/* ---------- small things used below ---------- */
const bare_ = v => !String(v == null ? '' : v).trim();
const same_ = (a, b) => !bare_(a) && String(a).trim().toLowerCase() === String(b == null ? '' : b).trim().toLowerCase();
const short_ = l => String(l).trim().toLowerCase().split(' (')[0];
const SAMPLE_ = /^(tbd|bye|team [a-h]|team \d+|player( \d+)?)$/i;
const real_ = v => !bare_(v) && !SAMPLE_.test(String(v).trim());
function grid_(sh) { return sh.getLastRow() < 1 ? [] : sh.getRange(1, 1, sh.getLastRow(), Math.max(sh.getLastColumn(), 2)).getDisplayValues(); }
function col_(sh, c) { const n = sh.getLastRow() - 1; return n < 1 ? [] : sh.getRange(2, c, n, 1).getDisplayValues().map(r => r[0]); }
const lastFull_ = list => list.reduce((a, v, i) => bare_(v) ? a : i + 1, 0);

/* ---------- Start tab: tick graphics, hide the tabs they don't need ---------- */
const OLD_TABS = SCHEMA.settings.map(s => s.tab).concat(['Results', 'Schedule']);   // moved to Start and Matches
const PICKERS = {   // rows a picked match fills in
  'Recap': ['League', 'Team A', 'Team A Record', 'Team A Logo URL', 'Team B', 'Team B Record', 'Team B Logo URL', 'Score A', 'Score B', 'Maps Shown', 'Map 1', 'Map 1 Score', 'Map 2', 'Map 2 Score', 'Map 3', 'Map 3 Score'],
  'Highlight': ['Team A', 'Team B'],
  'Game to Watch': ['League', 'Team A', 'Team A Record', 'Team A Logo URL', 'Team B', 'Team B Record', 'Team B Logo URL', 'Day and Time'],
  'Predictions': ['Team A', 'Team B'],
};
const pickerTabs_ = ss => ss.getSheets().filter(s => PICKERS[s.getName()] || /^Pick Board( \d+)?$/.test(s.getName()));
function onEdit(e) {
  const sh = e && e.range && e.range.getSheet(); if (!sh) return;
  const ss = sh.getParent(), name = sh.getName(), r = e.range.getRow(), c = e.range.getColumn();
  if (name === 'Start' && c === 1) applyStart_(ss);
  else if (name === 'Matches' && r > 1) numberMatches_(sh);
  else if (r === 1) dropdowns_(ss, sh);   // a new Value column gets its dropdowns
  else if (PICKERS[name] || /^Pick Board( \d+)?$/.test(name)) hideFilled_(sh);
}
function startRows_(ss) {
  const sh = ss.getSheetByName('Start'); if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().map(r => ({on: r[0] === true || /^true$/i.test(String(r[0])), name: String(r[1]).trim().toLowerCase()}));
}
function setHidden_(sh, hide) { if (sh.isSheetHidden() !== hide) { if (hide) sh.hideSheet(); else sh.showSheet(); } }
function applyStart_(ss) {
  const rows = startRows_(ss).filter(r => r.name), any = rows.some(r => r.on), need = {}, all = {}, pre = {};
  if (!rows.length) return;
  SCHEMA.start.rows.forEach(([name, , , tabs, fs]) => { const r = rows.find(x => x.name === name.toLowerCase()), on = !any || !r || r.on;
    tabs.concat(name === 'Results Board' ? ['Results'] : name === 'Schedule' ? ['Schedule'] : []).forEach(t => { all[t] = true; if (on) need[t] = true; }); if (on) fs.forEach(f => pre[f] = true); });
  Object.keys(all).forEach(t => tabsLike_(ss, t).forEach(sh => { if (OLD_TABS.indexOf(sh.getName()) < 0) setHidden_(sh, !need[t]); }));
  const st = ss.getSheetByName('Start'), c = headerIndex_(st)('Setting'); if (!c) return;
  OLD_TABS.forEach(t => { const sh = ss.getSheetByName(t); if (sh) setHidden_(sh, true); });
  const labels = col_(st, c), n = lastFull_(labels); if (!n) return;   // grey out settings nothing ticked uses
  st.getRange(2, c, n, 1).setFontColors(labels.slice(0, n).map(l => { const p = SCHEMA.settings.map(s => s.pre).find(x => x && String(l).indexOf(x) === 0) || ''; return [!p || pre[p] ? '#000000' : '#b7b7b7']; }));
}
function showTicked() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), st = ss.getSheetByName('Start');
  if (!st) { ui_().alert('Run NA Report › Set up tabs first.'); return; }
  ss.setActiveSheet(st); applyStart_(ss);
}
function showAllTabs() { SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach(sh => setHidden_(sh, false)); }
function writeLinks_(ss) {   // lets the kit's Edit in Sheet buttons open the right tab
  const sh = ss.getSheetByName('Start'); if (!sh) return;
  const col = headerIndex_(sh)('Links (automatic)'); if (!col) return;
  const txt = ss.getSheets().map(s => s.getName() + '=' + s.getSheetId()).join('|'), cell = sh.getRange(2, col);
  if (String(cell.getValue()) !== txt) cell.setValue(txt);
}
function startTab_(ss, added) {
  let sh = ss.getSheetByName('Start');
  const C = SCHEMA.start.cols;
  if (!sh) { sh = ss.insertSheet('Start', 0); added.push('Start'); }
  sh.getRange(1, 1, 1, C.length).setValues([C]);
  renameOld_(sh);
  const have = startRows_(ss).map(r => r.name), miss = SCHEMA.start.rows.filter(r => have.indexOf(r[0].toLowerCase()) < 0);
  SCHEMA.start.rows.forEach(r => { const i = have.indexOf(r[0].toLowerCase()); if (i >= 0) sh.getRange(i + 2, 4).setValue(r[2]); });
  if (miss.length) {
    const at = lastFull_(have) + 2;
    sh.getRange(at, 1, miss.length, 4).setValues(miss.map(r => [true, r[0], r[1], r[2]]));
    sh.getRange(at, 1, miss.length, 1).insertCheckboxes();
    sh.getRange(at, 2, miss.length, 1).setFontWeight('bold');
  }
  // settings, next to the list. The first time, they come over from their old tabs.
  let sc = headerIndex_(sh)('Setting');
  if (!sc) { sc = C.length + 1; sh.getRange(1, sc, 1, 2).setValues([['Setting', 'Value']]); sh.getRange(2, sc, sh.getMaxRows() - 1, 8).setNumberFormat('@'); added.push('Start: settings from the old Show and Info tabs'); }
  const now = col_(sh, sc).map(short_), add = [];
  SCHEMA.settings.forEach(s => {
    const old = ss.getSheetByName(s.tab), g = old ? grid_(old) : [], width = g.reduce((a, r) => Math.max(a, lastFull_(r) - 1), 1);
    s.rows.forEach(([label, def]) => { if (now.indexOf(short_(s.pre + label)) >= 0) return;
      const r = g.find(x => short_(x[0]) === short_(label)); add.push([s.pre + label].concat(r ? r.slice(1, 1 + width) : [def])); });
  });
  if (add.length) {
    const w = add.reduce((a, r) => Math.max(a, r.length), 2), at = lastFull_(now) + 2;
    sh.getRange(at, sc, add.length, w).setNumberFormat('@').setValues(add.map(r => r.concat(Array(w - r.length).fill(''))));
    sh.getRange(at, sc, add.length, 1).setFontWeight('bold');
    for (let i = 2; i < w; i++) sh.getRange(1, sc + i).setValue('Value ' + i);
  }
  styleHeader_(sh, Math.max(sh.getLastColumn(), sc + 1));
  [50, 230, 90, 260, 24, 320, 240].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.getRange(1, 5, sh.getLastRow(), 1).setFontColor('#999999').setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  sh.getRange(1, 1).setNote('Tick the graphics this episode uses. The tabs you do not need hide by themselves, and the kit lists only the ticked graphics. Nothing is deleted.');
  ss.setActiveSheet(sh); ss.moveActiveSheet(1);
}

/* graphics and settings that got a clearer name: change them on an existing Start tab, keeping ticks and values */
function renameOld_(sh) {
  const R = SCHEMA.renamed, fix = (c, f) => { if (c) col_(sh, c).forEach((v, i) => { const to = f(String(v).trim()); if (to && to !== v) sh.getRange(i + 2, c).setValue(to); }); };
  fix(headerIndex_(sh)('Graphic'), v => R.graphics[v]);
  fix(headerIndex_(sh)('Setting'), v => { const p = Object.keys(R.prefix).find(x => v.indexOf(x) === 0); return p ? R.prefix[p] + v.slice(p.length) : ''; });
}

/* ---------- tab colors, and a warning before anyone changes a label the kit needs ---------- */
function colorTabs_(ss) {
  const blue = ['Teams', 'Players', 'Predictors'], grey = OLD_TABS.concat(['Layout', 'How To']), green = SCHEMA.fields.map(f => f.tab).concat(SCHEMA.tables.map(t => t.tab));
  ss.getSheets().forEach(sh => { const n = sh.getName(), base = n.replace(/ \d+$/, '');
    const c = n === 'Start' || n === 'Matches' ? '#d52b1e' : grey.indexOf(n) >= 0 ? '#9e9e9e' : blue.indexOf(n) >= 0 ? '#1a73e8' : green.indexOf(n) >= 0 || green.indexOf(base) >= 0 ? '#188038' : '';
    if (c) sh.setTabColor(c); });
}
const GUARD_ = 'NA Report: the kit needs these names';
function protectLabels_(ss) {
  ss.getProtections(SpreadsheetApp.ProtectionType.RANGE).filter(p => p.getDescription() === GUARD_).forEach(p => p.remove());
  const guard = r => r.protect().setDescription(GUARD_).setWarningOnly(true);
  ss.getSheets().forEach(sh => { const n = sh.getName(), base = n.replace(/ \d+$/, ''); if (OLD_TABS.indexOf(n) >= 0 || !sh.getLastRow()) return;
    const rows = sh.getLastRow(), field = SCHEMA.fields.some(f => f.tab === n);
    if (n === 'Start') { const c = headerIndex_(sh)('Setting'); guard(sh.getRange(1, 1, 1, c + 1)); guard(sh.getRange(2, 2, rows - 1, c - 1)); }
    else if (field) guard(sh.getRange(1, 1, rows, 1));
    else if (n === 'Matches' || SCHEMA.tables.some(t => t.tab === n || t.tab === base)) {
      guard(sh.getRange(1, 1, 1, sh.getLastColumn()));
      const slot = base === 'Bracket' && headerIndex_(sh)('Slot'); if (slot && rows > 1) guard(sh.getRange(2, slot, rows - 1, 1)); }
  });
}

/* ---------- Matches tab ---------- */
const matchFormula_ = r => '=IF(AND(B' + r + '="",E' + r + '=""),"",ROW()-1&" · "&B' + r + '&" vs "&E' + r + ')';
function numberMatches_(sh) {   // column A: "3 · TEAM A vs TEAM B"
  const n = sh.getLastRow() - 1; if (n < 1) return;
  const f = sh.getRange(2, 1, n, 1).getFormulas();
  if (f.some(r => !r[0])) sh.getRange(2, 1, n, 1).setNumberFormat('General').setFormulas(f.map((_, i) => [matchFormula_(i + 2)]));
}
/* [{row, no, label, a, b, ...every column by its header}] */
function matchList_(ss) {
  const sh = ss.getSheetByName('Matches'); if (!sh || sh.getLastRow() < 2) return [];
  const g = grid_(sh), H = g[0].map(h => String(h).trim());
  return g.slice(1).map((r, i) => { const o = {row: i + 2, no: i + 1}; H.forEach((h, j) => { if (h) o[h] = String(r[j]).trim(); }); o.a = o['Team A'] || ''; o.b = o['Team B'] || ''; o.label = o.no + ' · ' + o.a + ' vs ' + o.b; return o; }).filter(o => o.a || o.b);
}
function findMatch_(list, v) {
  if (bare_(v)) return null;
  const s = String(v).trim(), nm = s.replace(/^\d+\s*·\s*/, '');
  return list.find(m => same_(m.label, s)) || list.find(m => same_(m.a + ' vs ' + m.b, nm)) || null;
}
const clean_ = v => /^(map( \d)?|0-0)$/i.test(String(v == null ? '' : v).trim()) ? '' : v;
/* first time only: bring over real matches already typed on the old tabs, and point those tabs at them */
function importMatches_(ss, sh) {
  const H = SCHEMA.matches, out = [];
  const put = o => { if (!real_(o['Team A']) || !real_(o['Team B'])) return;
    const x = out.find(m => same_(m['Team A'], o['Team A']) && same_(m['Team B'], o['Team B']));
    if (!x) out.push(o); else H.forEach(h => { if (bare_(x[h]) && !bare_(o[h])) x[h] = o[h]; }); };
  const rows = t => { const s = ss.getSheetByName(t); if (!s) return []; const g = grid_(s); return g.slice(1).map(r => { const o = {}; (g[0] || []).forEach((h, j) => o[String(h).trim()] = r[j]); return o; }); };
  const copies = t => { const s = ss.getSheetByName(t); if (!s) return []; const g = grid_(s), n = g.reduce((a, r) => Math.max(a, lastFull_(r) - 1), 0);
    return Array.from({length: n}, (_, j) => { const o = {}; g.slice(1).forEach(r => o[String(r[0]).trim().split(' (')[0]] = r[j + 1]); return o; }); };
  rows('Results').forEach(r => put(Object.assign({}, r, {'Info': r['Detail']})));
  copies('Recap').forEach(r => put({'Team A': r['Team A'], 'Team B': r['Team B'], 'Score A': r['Score A'], 'Score B': r['Score B'], 'League': r['League'],
    'Map 1': clean_(r['Map 1']), 'Map 1 Score': clean_(r['Map 1 Score']), 'Map 2': clean_(r['Map 2']), 'Map 2 Score': clean_(r['Map 2 Score']), 'Map 3': clean_(r['Map 3']), 'Map 3 Score': clean_(r['Map 3 Score'])}));
  rows('Schedule').forEach(put);
  copies('Game to Watch').forEach(r => put({'Team A': r['Team A'], 'Team B': r['Team B'], 'League': r['League'], 'Day': r['Day and Time']}));
  ['Highlight', 'Predictions'].forEach(t => copies(t).forEach(r => put({'Team A': r['Team A'], 'Team B': r['Team B']})));
  tabsLike_(ss, 'Pick Board').forEach(s => rows(s.getName()).forEach(r => put({'Team A': r['Team A'], 'Team B': r['Team B']})));
  if (out.length) sh.getRange(2, 2, out.length, H.length - 1).setValues(out.map(o => H.slice(1).map(h => o[h] == null ? '' : String(o[h]))));
  // point the tabs at their matches
  const label = (a, b) => { const i = out.findIndex(m => same_(m['Team A'], a) && same_(m['Team B'], b)); return i < 0 ? '' : (i + 1) + ' · ' + out[i]['Team A'] + ' vs ' + out[i]['Team B']; };
  Object.keys(PICKERS).forEach(t => { const s = ss.getSheetByName(t); if (!s) return; const g = grid_(s), at = l => g.findIndex(r => short_(r[0]) === l), m = at('match'), a = at('team a'), b = at('team b');
    if (m > 0 && a > 0 && b > 0) for (let j = 1; j < g[a].length; j++) { const v = label(g[a][j], g[b][j]); if (v && bare_(g[m][j])) s.getRange(m + 1, j + 1).setValue(v); } });
  tabsLike_(ss, 'Pick Board').forEach(s => { const m = headerIndex_(s)('Match'); rows(s.getName()).forEach((r, i) => { const v = label(r['Team A'], r['Team B']); if (m && v && bare_(r['Match'])) s.getRange(i + 2, m).setValue(v); }); });
  return out.length;
}
function matchesTab_(ss, added) {
  let sh = ss.getSheetByName('Matches'); const H = SCHEMA.matches;
  if (!sh) {
    sh = ss.insertSheet('Matches', 0); plain_(sh);
    sh.getRange(1, 1, 1, H.length).setNumberFormat('@').setValues([H]); styleHeader_(sh, H.length);
    sh.getRange(2, 2, 200, H.length - 1).setNumberFormat('@');
    const n = importMatches_(ss, sh);
    added.push('Matches' + (n ? ' (with ' + n + ' match' + (n > 1 ? 'es' : '') + ' you already typed)' : ''));
    sh.getRange(2, 1, 200, 1).setNumberFormat('General').setFontColor('#777777').setFormulas(Array.from({length: 200}, (_, i) => [matchFormula_(i + 2)]));
    [250, 190, 65, 65, 190, 90, 110, 100, 110, 90, 90, 90, 90, 90, 90, 180].forEach((w, i) => sh.setColumnWidth(i + 1, w));
    sh.getRange(1, 1).setNote('Fills in by itself. Type each match once, starting at Team A.');
  } else {
    H.forEach(c => { if (!headerIndex_(sh)(c)) { sh.getRange(1, sh.getLastColumn() + 1).setValue(c); added.push('Matches: ' + c); } });
    numberMatches_(sh); styleHeader_(sh, sh.getLastColumn());
  }
  ss.setActiveSheet(sh); ss.moveActiveSheet(1);
}
/* puts the Match cell at the top of a tab that does not have it yet */
function addPicker_(sh, added) {
  if (PICKERS[sh.getName()]) {
    if (!col_(sh, 1).some(l => short_(l) === 'match')) {
      sh.insertRowBefore(2);
      sh.getRange(2, 1, 1, Math.max(sh.getLastColumn(), 2)).clearDataValidations().setNumberFormat('@').setFontWeight('normal').setFontColor('#000000').setBackground(null);
      sh.getRange(2, 1).setValue('Match (pick from the Matches tab)').setFontWeight('bold');
      added.push(sh.getName() + ': Match');
    }
    sh.getRange(col_(sh, 1).findIndex(l => short_(l) === 'match') + 2, 2, 1, Math.max(sh.getLastColumn() - 1, 1)).setBackground('#fff2cc');
  } else if (!headerIndex_(sh)('Match')) {
    sh.insertColumnBefore(1);
    sh.getRange(1, 1, sh.getMaxRows(), 1).clearDataValidations().setNumberFormat('@');
    sh.getRange(1, 1).setValue('Match'); sh.setColumnWidth(1, 250); styleHeader_(sh, sh.getLastColumn());
    added.push(sh.getName() + ': Match');
  }
}
/* hides the cells the Matches tab fills in, unless someone typed teams there without picking a match */
function hideFilled_(sh) {
  const g = grid_(sh); if (!g.length) return;
  if (PICKERS[sh.getName()]) {
    const at = l => g.findIndex(r => short_(r[0]) === short_(l)), m = at('Match'), a = at('Team A'); if (m < 0) return;
    const hide = !g[m].some((v, j) => j > 0 && bare_(v) && a > 0 && real_(g[a][j]));
    PICKERS[sh.getName()].forEach(l => { const i = at(l); if (i > 0) { if (hide) sh.hideRows(i + 1); else sh.showRows(i + 1); } });
  } else {
    const idx = headerIndex_(sh), m = idx('Match') - 1, a = idx('Team A') - 1; if (m < 0 || a < 0) return;
    const hide = !g.slice(1).some(r => bare_(r[m]) && real_(r[a]));
    ['Team A', 'Team A Logo', 'Team B', 'Team B Logo'].forEach(h => { const c = idx(h); if (c) { if (hide) sh.hideColumns(c); else sh.showColumns(c); } });
  }
}

/* ---------- dropdowns ---------- */
const TEAMS_ = 'Teams', PLAYERS_ = 'Players', MATCHES_ = 'Matches';   // these use the names on that tab; the rest are fixed lists
const DROPS = {
  'Start': {'Bracket: Format': ['SINGLE', 'DOUBLE', 'SWISS'], 'Bracket: Number of Teams': ['4', '8', '16', '32', '64'], 'Bracket: Double: Grand Final Reset': ['YES', 'NO'], 'Round Robin: Number of Teams': ['2', '3', '4', '5', '6', '7', '8', '9', '10']},
  'Matches': {'Team A': TEAMS_, 'Team B': TEAMS_, 'Status': ['FINAL', 'FINAL OT', 'LIVE']},
  'Recap': {'Match': MATCHES_, 'Team A': TEAMS_, 'Team B': TEAMS_, 'POTM Team': TEAMS_, 'Player of the Match': PLAYERS_, 'Maps Shown': ['1', '2', '3']},
  'Highlight': {'Match': MATCHES_, 'Team A': TEAMS_, 'Team B': TEAMS_},
  'Game to Watch': {'Match': MATCHES_, 'Team A': TEAMS_, 'Team B': TEAMS_},
  'Predictions': {'Match': MATCHES_, 'Team A': TEAMS_, 'Team B': TEAMS_},
  'Standings': {'Player': PLAYERS_},
  'Bracket': {'Team': TEAMS_},
  'Hosts': {'Pick': TEAMS_},
  'Pick Board': {'Match': MATCHES_, 'Team A': TEAMS_, 'Team B': TEAMS_},
  'RR Standings': {'Team': TEAMS_, 'Status': ['QUALIFIED', 'ELIMINATED']},
  'Stat Leaders': {'Player': PLAYERS_, 'Team': TEAMS_},
  'Players': {'Team': TEAMS_},
  'Ticker': {'Trend': ['up', 'down', 'same']},
};
/* every range that has a dropdown on one sheet: [{range, list}] */
function dropRanges_(sh) {
  const base = sh.getName().replace(/ \d+$/, ''), tab = DROPS[sh.getName()] ? sh.getName() : base, D = DROPS[tab]; if (!D) return [];
  const isField = SCHEMA.fields.some(f => f.tab === tab), out = [];
  if (isField || tab === 'Start') {
    const c = isField ? 1 : headerIndex_(sh)('Setting'); if (!c) return out;
    const labels = col_(sh, c).map(short_), w = Math.max(sh.getLastColumn() - c, 1);
    Object.keys(D).forEach(l => { const i = labels.indexOf(short_(l)); if (i >= 0) out.push({range: sh.getRange(i + 2, c + 1, 1, w), list: D[l]}); });
  } else {
    const idx = headerIndex_(sh), n = sh.getMaxRows() - 1; if (n < 1) return out;
    Object.keys(D).forEach(h => { const c = idx(h); if (c) out.push({range: sh.getRange(2, c, n, 1), list: D[h]}); });
  }
  return out;
}
/* a name that is not on the list is still allowed; it only gets a small red corner */
function dropdowns_(ss, only) {
  const src = {}; [['Teams', 'Team'], ['Players', 'Player'], ['Matches', 'Match']].forEach(([t, h]) => { const s = ss.getSheetByName(t), c = s ? headerIndex_(s)(h) : 0; if (c && s.getMaxRows() > 1) src[t] = s.getRange(2, c, s.getMaxRows() - 1, 1); });
  (only ? [only] : ss.getSheets()).forEach(sh => dropRanges_(sh).forEach(d => {
    const b = SpreadsheetApp.newDataValidation().setAllowInvalid(true);
    if (Array.isArray(d.list)) b.requireValueInList(d.list, true); else if (src[d.list]) b.requireValueInRange(src[d.list], true); else return;
    d.range.setDataValidation(b.build());
  }));
}
/* names already typed on other tabs that are not on the Teams or Players tab yet */
function offerNames_(ss) {
  const ui = ui_();
  [['Teams', 'Team'], ['Players', 'Player']].forEach(([t, h]) => {
    const sh = ss.getSheetByName(t), col = sh ? headerIndex_(sh)(h) : 0; if (!col) return;
    const now = sh.getLastRow() > 1 ? sh.getRange(2, col, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim()) : [];
    const seen = {}, add = []; now.forEach(n => { if (n) seen[n.toLowerCase()] = true; });
    ss.getSheets().forEach(s => dropRanges_(s).filter(d => d.list === t).forEach(d => d.range.getValues().forEach(r => r.forEach(v => {
      const n = String(v).trim(), k = n.toLowerCase(); if (real_(n) && !seen[k]) { seen[k] = true; add.push(n); } }))));
    if (!add.length) return;
    if (ui.alert('Add names to the ' + t + ' tab?', 'These are already typed on other tabs. Adding them puts them in the dropdowns. Fix any misspelled ones on the ' + t + ' tab afterwards.\n\n• ' + add.join('\n• '), ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
    let at = 2; now.forEach((n, i) => { if (n) at = i + 3; });
    const need = at + add.length - 1; if (sh.getMaxRows() < need) sh.insertRowsAfter(sh.getMaxRows(), need - sh.getMaxRows());
    sh.getRange(at, col, add.length, 1).setNumberFormat('@').setValues(add.map(n => [n]));
  });
}

/* ---------- set up tabs ---------- */
function setupTabs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const added = [];

  // How To first
  let how = ss.getSheetByName('How To');
  if (!how && ss.getSheetByName('Read Me')) { how = ss.getSheetByName('Read Me'); how.setName('How To'); }
  if (!how) how = ss.insertSheet('How To', 0);
  how.clear();
  const lines = HOWTO.split('\n');
  how.getRange(1, 1, lines.length, 1).setNumberFormat('@').setValues(lines.map(l => [l])).setWrap(true);
  how.setColumnWidth(1, 900);
  how.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  lines.forEach((l, i) => { if (l && l === l.toUpperCase() && !/^[•\d]/.test(l)) how.getRange(i + 1, 1).setFontWeight('bold'); });
  ss.setActiveSheet(how); ss.moveActiveSheet(1);

  // Field / Value tabs
  SCHEMA.fields.forEach(f => {
    let sh = ss.getSheetByName(f.tab);
    if (!sh) {
      sh = ss.insertSheet(f.tab); plain_(sh);
      sh.getRange(1, 1, 1, 2).setValues([['Field', 'Value']]);
      sh.getRange(2, 1, f.rows.length, 2).setValues(f.rows);
      sh.getRange(2, 1, f.rows.length, 1).setFontWeight('bold');
      sh.setColumnWidth(1, 240); sh.setColumnWidth(2, 320);
      added.push(f.tab);
    } else {
      const last = Math.max(sh.getLastRow(), 1);
      const labels = sh.getRange(1, 1, last, 1).getValues().map(r => String(r[0]).trim());
      const ren = RENAMES[f.tab] || {};
      labels.forEach((l, i) => { const to = ren[l.toLowerCase()]; if (to) { sh.getRange(i + 1, 1).setValue(to); labels[i] = to; } });
      const have = labels.map(l => l.toLowerCase().split(' (')[0]);
      f.rows.filter(([label]) => short_(label) !== 'match').forEach(([label, def]) => {   // addPicker_ puts Match at the top
        if (have.indexOf(label.toLowerCase().split(' (')[0]) < 0) {
          const r = sh.getLastRow() + 1;
          sh.getRange(r, 1, 1, 2).setNumberFormat('@').setValues([[label, def]]);
          sh.getRange(r, 1).setFontWeight('bold');
          added.push(f.tab + ': ' + label);
        }
      });
    }
    styleHeader_(sh, Math.max(sh.getLastColumn(), 2));
  });

  // table tabs (and their numbered copies)
  SCHEMA.tables.forEach(t => {
    const sheets = tabsLike_(ss, t.tab);
    if (!sheets.length) {
      const sh = ss.insertSheet(t.tab); plain_(sh);
      sh.getRange(1, 1, 1, t.cols.length).setValues([t.cols]);
      if (t.rows.length) sh.getRange(2, 1, t.rows.length, t.cols.length).setValues(t.rows.map(r => t.cols.map((_, i) => r[i] || '')));
      styleHeader_(sh, t.cols.length);
      added.push(t.tab);
      return;
    }
    sheets.forEach(sh => {
      const idx = headerIndex_(sh);
      t.cols.forEach(c => {
        if (c !== 'Match' && !idx(c)) {
          const col = Math.max(sh.getLastColumn(), 0) + 1;
          sh.getRange(1, col).setNumberFormat('@').setValue(c);
          added.push(sh.getName() + ': ' + c);
        }
      });
      styleHeader_(sh, sh.getLastColumn());
    });
  });

  pickerTabs_(ss).forEach(s => addPicker_(s, added));
  matchesTab_(ss, added);
  startTab_(ss, added);
  dropdowns_(ss);
  pickerTabs_(ss).forEach(hideFilled_);
  colorTabs_(ss);
  protectLabels_(ss);
  writeLinks_(ss);
  applyStart_(ss);

  // the kit and OBS read the Sheet by link
  let shared = '';
  try { DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); shared = '\nSharing set to Anyone with the link · Viewer.'; }
  catch (e) { shared = '\nCould not change sharing. Set Share > General access to Anyone with the link · Viewer.'; }

  const done = ('Set up done.\n\n' + (added.length ? 'Added:\n• ' + added.join('\n• ') : 'Nothing was missing.') + shared);
  let ui = null; try { ui = SpreadsheetApp.getUi(); } catch (e) {}   // no pop-ups when run from the Apps Script page
  if (!ui) { console.log(done + '\n\nGo back to the Sheet and reload it.'); return; }
  offerNames_(ss);   // last, because it waits for an answer
  ui.alert(done);
}

/* ---------- set up bracket: one row per team spot, for the format and size on Bracket Info ---------- */
function setupBracket() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = ui_(), st = ss.getSheetByName('Start'), sc = st ? headerIndex_(st)('Setting') : 0;
  const tabs = tabsLike_(ss, 'Bracket');
  if (!sc || !tabs.length) { ui.alert('Run NA Report › Set up tabs first.'); return; }
  const B = SCHEMA.settings.find(s => s.tab === 'Bracket Info'), F = B.rows, KEYS = ['fmt', 'teams', 'stage', 'reset', 'wins', 'losses', 'rounds'];
  const grid = grid_(st).map(r => r.slice(sc - 1)).filter(r => String(r[0]).indexOf(B.pre) === 0);
  let cols = 1; grid.forEach(r => r.forEach((v, j) => { if (j > cols && String(v).trim()) cols = j; }));
  const infoFor = n => { const o = {}; F.forEach((f, i) => { const r = grid.find(g => short_(g[0]) === short_(B.pre + f[0])); o[KEYS[i]] = r ? r[Math.min(n, cols)] : f[1]; }); return brInfo_(o); };
  const norm = v => String(v).trim().toUpperCase(), sample = v => !norm(v) || /^(TBD|TEAM \d+)$/.test(norm(v));
  const plans = tabs.map(sh => {
    const n = parseInt((sh.getName().match(/ (\d+)$/) || [0, 1])[1], 10), I = infoFor(n), idx = headerIndex_(sh), w = Math.max(sh.getLastColumn(), 1);
    const c = {}; ['Slot', 'Seed', 'Team', 'Score'].forEach(h => c[h] = idx(h) - 1);
    if (Object.keys(c).some(h => c[h] < 0)) return {sh: sh, bad: true};
    const old = {}, last = sh.getLastRow();
    if (last > 1) sh.getRange(2, 1, last - 1, w).getDisplayValues().forEach(r => { if (norm(r[c.Slot])) old[norm(r[c.Slot])] = r; });
    const ids = brMatches_(I), slots = [], seeds = I.fmt === 'swiss' ? [] : brSeeds_(I.N);
    ids.forEach(id => slots.push(id + '-A', id + '-B')); if (I.fmt !== 'swiss') slots.push('CHAMP');
    const keep = !!old[slots[0]];   // a bigger or different bracket starts fresh, so old names can't block winners moving on
    const rows = slots.map((s, i) => { const r = keep && old[s] ? old[s].slice() : Array(w).fill(''); r[c.Slot] = s;
      if (i < seeds.length && !String(r[c.Seed]).trim() && sample(r[c.Team])) r[c.Seed] = String(seeds[i]); return r; });
    const lost = Object.keys(old).filter(s => (!keep || slots.indexOf(s) < 0) && !sample(old[s][c.Team]));
    return {sh: sh, I: I, w: w, rows: rows, last: last, lost: lost};
  });
  const bad = plans.filter(p => p.bad);
  if (bad.length) { ui.alert('These tabs are missing a Slot, Seed, Team or Score column: ' + bad.map(p => p.sh.getName()).join(', ') + '. Run NA Report › Set up tabs first.'); return; }
  const kind = {single: 'single elimination', double: 'double elimination', swiss: 'Swiss'};
  const say = plans.map(p => p.sh.getName() + ': ' + p.I.N + ' teams, ' + kind[p.I.fmt] + (p.lost.length ? '. WARNING: ' + p.lost.length + ' typed team name(s) do not fit this bracket and will be removed' : '')).join('\n');
  if (ui.alert('Set up bracket', say + '\n\nEverything else stays as it is. Continue?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  plans.forEach(p => {
    const need = p.rows.length + 1; if (p.sh.getMaxRows() < need) p.sh.insertRowsAfter(p.sh.getMaxRows(), need - p.sh.getMaxRows());
    p.sh.getRange(2, 1, p.rows.length, p.w).setNumberFormat('@').setValues(p.rows);
    if (p.last > need) p.sh.getRange(need + 1, 1, p.last - need, p.w).clearContent();
  });
  plans.forEach(p => dropdowns_(ss, p.sh));
  protectLabels_(ss);
  ui.alert('Bracket ready. Type the teams in round one, and the kit picks them up by itself.');
}

/* ---------- new episode ---------- */
function newEpisode() {
  const ui = ui_();
  if (ui.alert('New episode', 'Remove finished matches and clear scores, stats, polls and picks on every tab? Upcoming matches, teams, hosts, players, standings and settings stay.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const CLEAR_FIELDS = {
    'Recap': ['Match', 'Team A', 'Team A Record', 'Team A Logo URL', 'Team B', 'Team B Record', 'Team B Logo URL', 'Map 1', 'Map 2', 'Map 3', 'Score A', 'Score B', 'Map 1 Score', 'Map 2 Score', 'Map 3 Score', 'Player of the Match', 'POTM Team', 'POTM Photo', 'POTM K/D/A', 'POTM ADR', 'POTM Multi-Kills', 'POTM KAST%'],
    'Highlight': ['Match', 'Team A', 'Team B', 'Map', 'Score A', 'Score B', 'Round', 'Callout'],
    'Game to Watch': ['Match', 'Team A', 'Team A Record', 'Team A Logo URL', 'Team B', 'Team B Record', 'Team B Logo URL'],
    'Predictions': ['Match', 'Team A', 'Team B', 'Consensus'],
  };
  Object.keys(CLEAR_FIELDS).forEach(tab => {
    const sh = ss.getSheetByName(tab); if (!sh || sh.getLastRow() < 2) return;
    const f = SCHEMA.fields.find(x => x.tab === tab);
    const defs = {}; f.rows.forEach(([l, d]) => defs[short_(l)] = d);
    const labels = col_(sh, 1).map(short_);
    const width = Math.max(sh.getLastColumn() - 1, 1);
    CLEAR_FIELDS[tab].forEach(l => { const i = labels.indexOf(l.toLowerCase()); if (i >= 0) sh.getRange(i + 2, 2, 1, width).setValue(defs[l.toLowerCase()] ?? ''); });
  });
  const CLEAR_COLS = {'Hosts': ['Pick', 'Predicted Score'], 'Pick Board': ['Match', 'Team A', 'Team A Logo', 'Team B', 'Team B Logo', 'Info', 'Poll A %', 'Poll B %', 'Picks A', 'Picks B'], 'Bracket': ['Score']};
  Object.keys(CLEAR_COLS).forEach(base => tabsLike_(ss, base).forEach(sh => {
    if (sh.getLastRow() < 2) return;
    const idx = headerIndex_(sh);
    CLEAR_COLS[base].forEach(c => { const col = idx(c); if (col) sh.getRange(2, col, sh.getLastRow() - 1, 1).clearContent(); });
  }));
  const ms = ss.getSheetByName('Matches');
  if (ms && ms.getLastRow() > 1) {   // keep only matches that have not been played
    const w = SCHEMA.matches.length - 1, n = ms.getLastRow() - 1, vals = ms.getRange(2, 2, n, w).getDisplayValues();
    const rows = matchList_(ss).filter(m => bare_(m['Score A']) && bare_(m['Score B']) && !/final|live/i.test(m['Status'] || '')).map(m => vals[m.row - 2]);
    ms.getRange(2, 2, n, w).setValues(rows.concat(Array.from({length: n - rows.length}, () => Array(w).fill(''))));
  }
  pickerTabs_(ss).forEach(hideFilled_);
  ui.alert('Cleared. Start with the Start tab, then Matches.');
}

/* ---------- predictor form ---------- */
function matches_(ss) {
  const sh = ss.getSheetByName('Pick Board'); if (!sh || sh.getLastRow() < 2) return [];
  const idx = headerIndex_(sh), list = matchList_(ss), at = (r, h) => idx(h) ? String(r[idx(h) - 1] || '').trim() : '';
  return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getDisplayValues().map((r, i) => { const m = findMatch_(list, at(r, 'Match')); return {row: i + 2, picked: !!m, a: m ? m.a : at(r, 'Team A'), b: m ? m.b : at(r, 'Team B')}; })
    .filter(m => m.a && m.b && (m.picked || real_(m.a) || real_(m.b))).slice(0, 8);
}
function names_(ss) {
  const out = [];
  ['Predictors', 'Hosts'].forEach(tab => { const sh = ss.getSheetByName(tab); if (!sh || sh.getLastRow() < 2) return;
    sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().forEach(r => { const n = String(r[0]).trim(); if (n && out.indexOf(n) < 0) out.push(n); }); });
  return out;
}
function createPredictorForm() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = ui_();
  const M = matches_(ss), N = names_(ss);
  if (!M.length) { ui.alert('Pick matches on the Pick Board tab first.'); return; }
  if (!N.length) { ui.alert('Add names to the Predictors or Hosts tab first.'); return; }
  const st = ss.getSheetByName('Start'), sc = st ? headerIndex_(st)('Setting') : 0, sr = sc ? grid_(st).find(r => short_(r[sc - 1]) === "pick'em board: subtitle") : null, sub = sr && !bare_(sr[sc]) ? ' — ' + sr[sc] : '';
  const form = FormApp.create('NA Report picks' + sub);
  form.setDescription('Pick a winner for each match. One answer per person; your latest answer counts.');
  form.addListItem().setTitle('Your name').setChoiceValues(N).setRequired(true);
  M.forEach(m => form.addMultipleChoiceItem().setTitle(m.a + ' vs ' + m.b).setChoiceValues([m.a, m.b]).setRequired(true));
  PropertiesService.getDocumentProperties().setProperty('predictorFormId', form.getId());
  const url = form.getPublishedUrl();
  ui.showModalDialog(HtmlService.createHtmlOutput(
    '<p style="font-family:Arial">Send this link to your predictors:</p><p><input style="width:100%;font-size:14px" value="' + url + '" onclick="this.select()"></p>' +
    '<p style="font-family:Arial">When they have answered, use NA Report › Pull form picks into Pick Board.</p>').setWidth(520).setHeight(200), 'Predictor form ready');
}
function pullFormPicks() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = ui_();
  const id = PropertiesService.getDocumentProperties().getProperty('predictorFormId');
  if (!id) { ui.alert('Create the predictor form first (NA Report › Create predictor form).'); return; }
  const form = FormApp.openById(id), latest = {};
  form.getResponses().forEach(resp => {
    const ans = {}; let who = '';
    resp.getItemResponses().forEach(ir => { const t = ir.getItem().getTitle(); if (t === 'Your name') who = String(ir.getResponse()); else ans[t] = String(ir.getResponse()); });
    if (who) latest[who] = ans;   // responses come oldest first, so the newest wins
  });
  const sh = ss.getSheetByName('Pick Board'), idx = headerIndex_(sh);
  const ca = idx('Picks A'), cb = idx('Picks B');
  if (!ca || !cb) { ui.alert('Run NA Report › Set up tabs first, so Pick Board has Picks A and Picks B columns.'); return; }
  let n = 0;
  matches_(ss).forEach(m => {
    const a = [], b = [];
    Object.keys(latest).forEach(who => { const pick = latest[who][m.a + ' vs ' + m.b]; if (pick === m.a) a.push(who); else if (pick === m.b) b.push(who); });
    sh.getRange(m.row, ca).setValue(a.join(', ')); sh.getRange(m.row, cb).setValue(b.join(', ')); n++;
  });
  ui.alert('Filled Picks A and Picks B for ' + n + ' matches from ' + Object.keys(latest).length + ' predictors.');
}
"""

out = GS.replace("__SCHEMA__", json.dumps(schema, ensure_ascii=False)).replace("__HOWTO__", json.dumps(HOWTO, ensure_ascii=False))
out = out.replace("__BRACKET_CORE__", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bracket_core.js"), encoding="utf-8").read())
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sheet", "NA Report Sheet Tools.gs"), "w", encoding="utf-8", newline="\n").write(out)
print(len(out))
