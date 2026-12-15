import json, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from schema import FIELDS, TABLES

schema = {
    "fields": [{"tab": t, "rows": [[label, default] for _, label, default in rows]} for _, (t, rows) in FIELDS.items()],
    "tables": [{"tab": t, "cols": [h for _, h in cols], "rows": rows,
                "multi": k in ("standings", "bracket", "picks", "rr", "results", "leaders", "sched")} for k, (t, cols, rows) in TABLES.items()],
}

HOWTO = """NA REPORT — HOW TO

WHAT YOU NEED
• This Google Sheet (you type the episode info here)
• NA Report Graphics Kit.html (open it in Chrome or Edge)
• OBS

FIRST TIME ONLY
1. Save NA Report Graphics Kit.html in a folder that won't move, like Documents\\NA Report. Don't rename or move it later.
2. Make a folder called images in that same folder for photos and logos.
3. Open the kit and press Load from Sheet. You should see a green "Loaded" message.
4. In the kit, press Copy program link. In OBS add Source > Browser named "NA Report", untick Local file, paste the link in URL, set 1920 x 1080. Put it at the top of every scene.
5. In the kit, press Copy dock link. In OBS open Docks > Custom Browser Docks, name it "NA Report", paste the link, Apply. Drag the panel next to your preview.

EVERY EPISODE
1. NA Report menu (top of this Sheet) > New episode, to clear last week's scores and picks.
2. Fill in the tabs. Team logos and player photos fill in by themselves from the Teams and Players tabs.
3. Optional: NA Report menu > Create predictor form, send the link to your predictors, then NA Report menu > Pull form picks into Pick Board.
4. Open the kit, press Load from Sheet, then Check episode. Fix anything it lists.
5. In OBS, click graphics and lower thirds in the NA Report panel to put them on screen. Record.
Editing in Premiere or CapCut instead? In the kit press Download all PNGs.

RULES
• Don't rename tabs.
• Don't change the labels in column A or the header rows.
• Bracket: don't change the Slot names (like QF1-A or CHAMP).
• Empty photo or logo cells show initials instead.

TEAMS AND PLAYERS
• Teams tab: each team's name and logo, once. Anywhere you type that team name, its logo shows.
• Players tab: each player's name and photo. Used for Player of the Match and predictor pictures.
• Names must match exactly (capitals don't matter).

PHOTOS AND LOGOS
• Put images in the images folder next to the kit. In the Sheet type just the file name, like host1.png. A web link to an image also works.
• To crop: in the kit press Photo…, drag to move, scroll to zoom, then Copy for Sheet and paste into that cell.

BRACKETS (SINGLE ELIM, DOUBLE ELIM, SWISS, UP TO 64 TEAMS)
• Bracket Info tab: set the Format and Number of Teams. Then NA Report menu > Set up bracket. It lists every match on the Bracket tab.
• Type teams in round one and final scores as matches finish. Winners move on by themselves. A name you type always wins over the automatic one.
• Type scores only when a match is over, because the higher score moves on.
• Fewer teams than 8, 16, 32 or 64: type BYE in the empty spots.
• Double elim: the kit picks where losers drop. If your event does it differently, type the right names into the L rows.
• Swiss: type each round's matchups yourself. The kit works out records, who advanced and who is out.
• Big brackets are split into screens. Pick one with the Copy picker in the kit or the OBS panel.

COPIES (more than one of a segment)
• Recap, Highlight, Game to Watch, Predictions, Predictions 2, Round Robin, Bracket Info, Stat Leaders Info, Schedule Info: add a column next to Value called Value 2, Value 3 and so on.
• Bracket, Standings, Pick Board, RR Standings, Results, Stat Leaders, Schedule: right-click the tab > Duplicate and rename it with a number, like "Bracket 2".

TICKER
• Rows with the same League crawl together. Only the first row needs Tab, Header and Color.
• Color: red, blue or green. Wrap text in **double stars** to highlight it.
• Detail: grey extra info. Tag: LIVE, FINAL, UPSET, NEW or any word. Trend: up, down or same.

PREDICTIONS 2 (PICK'EM BOARD)
• Pick Board tab: one row per match, up to 8. Poll A % and Poll B % come from the poll on X.
• Picks A and Picks B: names of key predictors who picked that team, separated by commas.

ROUND ROBIN STANDINGS
• Round Robin tab: Number of Teams from 2 to 10. Empty spots show as TBD.
• RR Standings tab: Group blank for one table, or GROUP A, GROUP B (up to 4). Form like WWLWL. Status QUALIFIED or ELIMINATED.

RESULTS, STAT LEADERS, SCHEDULE
• Results tab: one row per match, up to 12. Status: FINAL, FINAL OT or LIVE.
• Stat Leaders Info: the stat name, like K/D RATIO. Stat Leaders tab: top 5, best first. Row 1 gets the big photo.
• Schedule Info: title, like UP NEXT. Schedule tab: one row per match. Rows with the same Day are grouped.

MOVING LOWER THIRDS
• In the kit, drag a lower third or the ticker on the preview to move it. It stays there on every screen.
• Press Copy positions for Sheet, then click cell B2 on the Layout tab and paste. OBS uses the Layout tab.
• Built-in parts (like the Player of the Match bar or the score bug on the NC overlay) can be dragged too. Click their name under Built-in parts to hide or show them.
• Reset this screen puts everything back. Empty Layout cells mean the normal spot. A cell with hide in it hides that part.

VERTICAL (SHORTS, TIKTOK, REELS)
• In the kit, switch the preview to 9:16 Vertical. Download PNG, Download all PNGs and Copy OBS link then make vertical versions.
• For OBS, use a 1080 x 1920 canvas and set browser sources to 1080 x 1920.

IF SOMETHING BREAKS
• Kit can't read the Sheet: Share > General access must be "Anyone with the link > Viewer". NA Report menu > Set up tabs fixes this.
• A graphic is blank in OBS: make sure the kit file hasn't moved or been renamed. Right-click the source > Refresh.
• Fonts look plain: the PC needs internet.
• Got a new kit file: replace the old one with the same name in the same folder."""

GS = r"""/**
 * NA Report — Sheet tools.
 * Adds an "NA Report" menu: Set up tabs, Set up bracket, New episode, Create predictor form, Pull form picks into Pick Board.
 */
const SCHEMA = __SCHEMA__;
const HOWTO = __HOWTO__;
__BRACKET_CORE__const RENAMES = {'Recap': {'potm hs%': 'POTM Multi-Kills', 'potm rating': 'POTM KAST%'}};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('NA Report')
    .addItem('Set up tabs (run once, safe to re-run)', 'setupTabs')
    .addItem('Set up bracket (after changing Bracket Info)', 'setupBracket')
    .addSeparator()
    .addItem('New episode (clear scores and picks)', 'newEpisode')
    .addSeparator()
    .addItem('Create predictor form', 'createPredictorForm')
    .addItem('Pull form picks into Pick Board', 'pullFormPicks')
    .addToUi();
}

/* ---------- helpers ---------- */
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
      f.rows.forEach(([label, def]) => {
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
        if (!idx(c)) {
          const col = Math.max(sh.getLastColumn(), 0) + 1;
          sh.getRange(1, col).setNumberFormat('@').setValue(c);
          added.push(sh.getName() + ': ' + c);
        }
      });
      styleHeader_(sh, sh.getLastColumn());
    });
  });

  // the kit and OBS read the Sheet by link
  let shared = '';
  try { DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); shared = '\nSharing set to Anyone with the link · Viewer.'; }
  catch (e) { shared = '\nCould not change sharing. Set Share > General access to Anyone with the link · Viewer.'; }

  SpreadsheetApp.getUi().alert('Set up done.\n\n' + (added.length ? 'Added:\n• ' + added.join('\n• ') : 'Nothing was missing.') + shared);
}

/* ---------- set up bracket: one row per team spot, for the format and size on Bracket Info ---------- */
function setupBracket() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = SpreadsheetApp.getUi(), info = ss.getSheetByName('Bracket Info');
  const tabs = tabsLike_(ss, 'Bracket');
  if (!info || !tabs.length) { ui.alert('Run NA Report › Set up tabs first.'); return; }
  const F = SCHEMA.fields.find(f => f.tab === 'Bracket Info').rows, KEYS = ['fmt', 'teams', 'stage', 'reset', 'wins', 'losses', 'rounds'];
  const grid = info.getDataRange().getDisplayValues(), short = l => String(l).trim().toLowerCase().split(' (')[0];
  let cols = 1; grid.forEach(r => r.forEach((v, j) => { if (j > cols && String(v).trim()) cols = j; }));
  const infoFor = n => { const o = {}; F.forEach((f, i) => { const r = grid.find(g => short(g[0]) === short(f[0])); o[KEYS[i]] = r ? r[Math.min(n, cols)] : f[1]; }); return brInfo_(o); };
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
  ui.alert('Bracket ready. Type the teams in round one, then press Load from Sheet in the kit.');
}

/* ---------- new episode ---------- */
function newEpisode() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('New episode', 'Clear scores, stats, polls and picks on every tab? Teams, hosts, players, standings and settings stay.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const CLEAR_FIELDS = {
    'Recap': ['Score A', 'Score B', 'Map 1 Score', 'Map 2 Score', 'Map 3 Score', 'Player of the Match', 'POTM Team', 'POTM Photo', 'POTM K/D/A', 'POTM ADR', 'POTM Multi-Kills', 'POTM KAST%'],
    'Highlight': ['Score A', 'Score B', 'Round', 'Callout'],
    'Predictions': ['Consensus'],
  };
  Object.keys(CLEAR_FIELDS).forEach(tab => {
    const sh = ss.getSheetByName(tab); if (!sh || sh.getLastRow() < 2) return;
    const f = SCHEMA.fields.find(x => x.tab === tab);
    const defs = {}; f.rows.forEach(([l, d]) => defs[l.toLowerCase()] = d);
    const labels = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim().toLowerCase());
    const width = Math.max(sh.getLastColumn() - 1, 1);
    CLEAR_FIELDS[tab].forEach(l => { const i = labels.indexOf(l.toLowerCase()); if (i >= 0) sh.getRange(i + 2, 2, 1, width).setValue(defs[l.toLowerCase()] ?? ''); });
  });
  const CLEAR_COLS = {'Hosts': ['Pick', 'Predicted Score'], 'Pick Board': ['Poll A %', 'Poll B %', 'Picks A', 'Picks B'], 'Bracket': ['Score'], 'Results': ['Score A', 'Score B', 'Status']};
  Object.keys(CLEAR_COLS).forEach(base => tabsLike_(ss, base).forEach(sh => {
    if (sh.getLastRow() < 2) return;
    const idx = headerIndex_(sh);
    CLEAR_COLS[base].forEach(c => { const col = idx(c); if (col) sh.getRange(2, col, sh.getLastRow() - 1, 1).clearContent(); });
  }));
  ui.alert('Cleared. Fill in the new episode, then press Load from Sheet in the kit.');
}

/* ---------- predictor form ---------- */
function matches_(ss) {
  const sh = ss.getSheetByName('Pick Board'); if (!sh || sh.getLastRow() < 2) return [];
  const idx = headerIndex_(sh), rows = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
  return rows.map((r, i) => ({row: i + 2, a: String(r[idx('Team A') - 1] || '').trim(), b: String(r[idx('Team B') - 1] || '').trim()}))
             .filter(m => m.a && m.b).slice(0, 8);
}
function names_(ss) {
  const out = [];
  ['Predictors', 'Hosts'].forEach(tab => { const sh = ss.getSheetByName(tab); if (!sh || sh.getLastRow() < 2) return;
    sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().forEach(r => { const n = String(r[0]).trim(); if (n && out.indexOf(n) < 0) out.push(n); }); });
  return out;
}
function createPredictorForm() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = SpreadsheetApp.getUi();
  const M = matches_(ss), N = names_(ss);
  if (!M.length) { ui.alert('Add matches to the Pick Board tab first (Team A and Team B).'); return; }
  if (!N.length) { ui.alert('Add names to the Predictors or Hosts tab first.'); return; }
  const sub = (() => { const sh = ss.getSheetByName('Predictions 2'); if (!sh) return ''; const v = sh.getRange(1, 1, sh.getLastRow(), 2).getValues().find(r => String(r[0]).trim().toLowerCase() === 'subtitle'); return v ? ' — ' + v[1] : ''; })();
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
  const ss = SpreadsheetApp.getActiveSpreadsheet(), ui = SpreadsheetApp.getUi();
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
