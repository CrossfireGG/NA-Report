/**
 * NA Report — Sheet tools.
 * Adds an "NA Report" menu: Set up tabs, New episode, Create predictor form, Pull form picks into Pick Board.
 */
const SCHEMA = {"fields": [{"tab": "Show", "rows": [["League", "ESEA MAIN"], ["Week / Stage", "WEEK 1"], ["Event Name", "NA REPORT CUP"], ["Standings Through", "WEEK 1"], ["Grand Final Info", "SUN · 8 PM CT · BO5"], ["Topic Bar Segment", "MATCH RECAP"], ["Topic Bar Headline", "TEAM A STAYS PERFECT"]]}, {"tab": "Recap", "rows": [["League (blank = Show tab)", ""], ["Week / Stage (blank = Show tab)", ""], ["Team A", "TEAM A"], ["Team A Record", "0-0"], ["Team A Logo URL", ""], ["Team B", "TEAM B"], ["Team B Record", "0-0"], ["Team B Logo URL", ""], ["Score A", "0"], ["Score B", "0"], ["Maps Shown (1-3)", "3"], ["Map 1", "MAP 1"], ["Map 1 Score", "0-0"], ["Map 2", "MAP 2"], ["Map 2 Score", "0-0"], ["Map 3", "MAP 3"], ["Map 3 Score", "0-0"], ["Player of the Match", "PLAYER"], ["POTM Team", "TEAM A"], ["POTM Photo", ""], ["POTM K/D/A", "0 / 0 / 0"], ["POTM ADR", "0"], ["POTM Multi-Kills", "0"], ["POTM KAST%", "0%"]]}, {"tab": "Highlight", "rows": [["Team A", "TEAM A"], ["Team B", "TEAM B"], ["Score A", "0"], ["Score B", "0"], ["Map", "MAP"], ["Round", "ROUND 1"], ["Callout", "PLAYER · 4K CLUTCH"], ["Platform", "TWITCH"], ["Platform Logo", ""], ["Stream User", "STREAMER"]]}, {"tab": "Game to Watch", "rows": [["League (blank = Show tab)", ""], ["Week / Stage (blank = Show tab)", ""], ["Team A", "TEAM A"], ["Team A Record", "0-0"], ["Team A Seed / Rank", "#1 SEED"], ["Team A Key Stat", "WON LAST 5 MAPS"], ["Team A Logo URL", ""], ["Team B", "TEAM B"], ["Team B Record", "0-0"], ["Team B Seed / Rank", "#2 SEED"], ["Team B Key Stat", "BEST K/D IN LEAGUE"], ["Team B Logo URL", ""], ["Day and Time", "SAT · 7 PM CT"], ["Where to Watch", "TWITCH.TV/YOURCHANNEL"]]}, {"tab": "Layout", "rows": [["Host ID (TV)", ""], ["Host ID (Vertical)", ""], ["Topic bar (TV)", ""], ["Topic bar (Vertical)", ""], ["Score bar (TV)", ""], ["Score bar (Vertical)", ""], ["Player stat line (TV)", ""], ["Player stat line (Vertical)", ""], ["Prediction tag (TV)", ""], ["Prediction tag (Vertical)", ""], ["League ticker (TV)", ""], ["League ticker (Vertical)", ""], ["Match Recap - Map scores (TV)", ""], ["Match Recap - Map scores (Vertical)", ""], ["Match Recap - Player of the Match bar (TV)", ""], ["Match Recap - Player of the Match bar (Vertical)", ""], ["Match Recap - Logo bar (TV)", ""], ["Match Recap - Logo bar (Vertical)", ""], ["NC overlay - Match Recap tag (TV)", ""], ["NC overlay - Match Recap tag (Vertical)", ""], ["NC overlay - Score bug (TV)", ""], ["NC overlay - Score bug (Vertical)", ""], ["NC overlay - NA Report logo (TV)", ""], ["NC overlay - NA Report logo (Vertical)", ""], ["NC overlay - Round callout (TV)", ""], ["NC overlay - Round callout (Vertical)", ""], ["NC overlay v2 - Platform and stream user (TV)", ""], ["NC overlay v2 - Platform and stream user (Vertical)", ""], ["Game to Watch - Watch live bar (TV)", ""], ["Game to Watch - Watch live bar (Vertical)", ""], ["Predictions - Consensus bar (TV)", ""], ["Predictions - Consensus bar (Vertical)", ""], ["Predictions 2 - Poll bar (TV)", ""], ["Predictions 2 - Poll bar (Vertical)", ""], ["Round Robin - Legend bar (TV)", ""], ["Round Robin - Legend bar (Vertical)", ""], ["Bracket - Logo bar (TV)", ""], ["Bracket - Logo bar (Vertical)", ""], ["Results - Logo bar (TV)", ""], ["Results - Logo bar (Vertical)", ""], ["Stat Leaders - Stat bar (TV)", ""], ["Stat Leaders - Stat bar (Vertical)", ""], ["Schedule - Logo bar (TV)", ""], ["Schedule - Logo bar (Vertical)", ""]]}, {"tab": "Round Robin", "rows": [["Number of Teams (2-10)", "6"]]}, {"tab": "Stat Leaders Info", "rows": [["Stat", "K/D RATIO"], ["Subtitle", "TEN MANS · WEEK 1"]]}, {"tab": "Schedule Info", "rows": [["Title", "UP NEXT"], ["Subtitle", "THIS WEEK"]]}, {"tab": "Predictions 2", "rows": [["Title", "PREDICTIONS"], ["Subtitle", "WEEK 1 PICK'EM"], ["Poll Note", "VOTE IN THE POLL ON X · @NAREPORT"]]}, {"tab": "Predictions", "rows": [["Team A", "TEAM A"], ["Team B", "TEAM B"], ["Consensus", "2 OF 3 PICK TEAM A"]]}], "tables": [{"tab": "Standings", "cols": ["Rank", "Player", "W-L", "Win %", "K/D", "Streak"], "rows": [["1", "PLAYER 1", "0-0", "0%", "0.00", "W0"], ["2", "PLAYER 2", "0-0", "0%", "0.00", "W0"], ["3", "PLAYER 3", "0-0", "0%", "0.00", "W0"], ["4", "PLAYER 4", "0-0", "0%", "0.00", "W0"], ["5", "PLAYER 5", "0-0", "0%", "0.00", "W0"], ["6", "PLAYER 6", "0-0", "0%", "0.00", "W0"], ["7", "PLAYER 7", "0-0", "0%", "0.00", "W0"], ["8", "PLAYER 8", "0-0", "0%", "0.00", "W0"], ["9", "PLAYER 9", "0-0", "0%", "0.00", "W0"], ["10", "PLAYER 10", "0-0", "0%", "0.00", "W0"]], "multi": true}, {"tab": "Bracket", "cols": ["Slot", "Seed", "Team", "Score", "Logo"], "rows": [["QF1-A", "1", "TEAM 1", "0"], ["QF1-B", "8", "TEAM 8", "0"], ["QF2-A", "4", "TEAM 4", "0"], ["QF2-B", "5", "TEAM 5", "0"], ["QF3-A", "2", "TEAM 2", "0"], ["QF3-B", "7", "TEAM 7", "0"], ["QF4-A", "3", "TEAM 3", "0"], ["QF4-B", "6", "TEAM 6", "0"], ["SF1-A", "", "TBD", ""], ["SF1-B", "", "TBD", ""], ["SF2-A", "", "TBD", ""], ["SF2-B", "", "TBD", ""], ["F-A", "", "TBD", ""], ["F-B", "", "TBD", ""], ["CHAMP", "", "TBD", ""]], "multi": true}, {"tab": "Hosts", "cols": ["Host", "Handle", "Pick", "Predicted Score", "Photo"], "rows": [["HOST 1", "@HOST1", "TEAM A", "2-1"], ["HOST 2", "@HOST2", "TEAM B", "2-0"], ["HOST 3", "@HOST3", "TEAM A", "2-1"]], "multi": false}, {"tab": "Pick Board", "cols": ["Team A", "Team A Logo", "Team B", "Team B Logo", "Poll A %", "Poll B %", "Picks A", "Picks B", "Info"], "rows": [["TEAM A", "", "TEAM B", "", "62", "38", "PREDICTOR 1, PREDICTOR 2", "PREDICTOR 3", "SAT 7 PM CT"], ["TEAM C", "", "TEAM D", "", "45", "55", "PREDICTOR 3", "PREDICTOR 1, PREDICTOR 2", "SAT 8 PM CT"], ["TEAM E", "", "TEAM F", "", "71", "29", "PREDICTOR 1, PREDICTOR 2, PREDICTOR 3", "", "SUN 7 PM CT"], ["TEAM G", "", "TEAM H", "", "50", "50", "PREDICTOR 2", "PREDICTOR 1, PREDICTOR 3", "SUN 8 PM CT"]], "multi": true}, {"tab": "RR Standings", "cols": ["Group", "Rank", "Team", "Logo", "Matches W-L", "Maps W-L", "Round Diff", "Points", "Form", "Status"], "rows": [["", "1", "TEAM 1", "", "5-0", "10-1", "+48", "15", "WWWWW", "QUALIFIED"], ["", "2", "TEAM 2", "", "4-1", "8-3", "+30", "12", "WWLWW", "QUALIFIED"], ["", "3", "TEAM 3", "", "3-2", "7-5", "+9", "9", "LWWLW", ""], ["", "4", "TEAM 4", "", "2-3", "5-7", "-6", "6", "WLLWL", ""], ["", "5", "TEAM 5", "", "1-4", "3-8", "-31", "3", "LLWLL", "ELIMINATED"], ["", "6", "TEAM 6", "", "0-5", "1-10", "-50", "0", "LLLLL", "ELIMINATED"]], "multi": true}, {"tab": "Predictors", "cols": ["Name", "Photo"], "rows": [["PREDICTOR 1", ""], ["PREDICTOR 2", ""], ["PREDICTOR 3", ""]], "multi": false}, {"tab": "Results", "cols": ["League", "Team A", "Score A", "Team B", "Score B", "Detail", "Status"], "rows": [["ESEA", "TEAM A", "2", "TEAM B", "0", "MIRAGE · ANCIENT", "FINAL"], ["ESEA", "TEAM C", "1", "TEAM D", "2", "BO3", "FINAL"], ["CROSSFIRE", "TEAM E", "13", "TEAM F", "11", "INFERNO", "FINAL OT"], ["CROSSFIRE", "TEAM G", "", "TEAM H", "", "SAT 8 PM CT", "LIVE"]], "multi": true}, {"tab": "Stat Leaders", "cols": ["Player", "Team", "Value", "Photo"], "rows": [["PLAYER 1", "TEAM A", "1.42", ""], ["PLAYER 2", "TEAM B", "1.31", ""], ["PLAYER 3", "TEAM C", "1.28", ""], ["PLAYER 4", "TEAM D", "1.19", ""], ["PLAYER 5", "TEAM E", "1.12", ""]], "multi": true}, {"tab": "Schedule", "cols": ["Day", "Time", "Team A", "Team B", "League", "Info"], "rows": [["SATURDAY", "7 PM CT", "TEAM A", "TEAM B", "ESEA", "BO3"], ["SATURDAY", "8 PM CT", "TEAM C", "TEAM D", "ESEA", "BO3"], ["SUNDAY", "7 PM CT", "TEAM E", "TEAM F", "CROSSFIRE", "GRAND FINAL · BO5"]], "multi": true}, {"tab": "Teams", "cols": ["Team", "Logo"], "rows": [["TEAM A", ""], ["TEAM B", ""]], "multi": false}, {"tab": "Players", "cols": ["Player", "Photo", "Team"], "rows": [["PLAYER", "", "TEAM A"]], "multi": false}, {"tab": "Ticker", "cols": ["League", "Tab", "Header", "Color (red/blue/green or #hex)", "Item", "Detail", "Tag", "Trend"], "rows": [["ESEA", "MAIN", "ESEA MAIN STANDINGS", "red", "1. TEAM A **9-1**", "4 STRAIGHT WINS", "", "up"], ["ESEA", "MAIN", "ESEA MAIN STANDINGS", "red", "2. TEAM B **8-2**", "", "", "down"], ["CROSSFIRE", "RESULTS", "CROSSFIRE WEEK 1 RESULTS", "blue", "TEAM A **13**, TEAM B 9", "MIRAGE", "FINAL", ""], ["CROSSFIRE", "RESULTS", "CROSSFIRE WEEK 1 RESULTS", "blue", "TEAM C **2**, TEAM D 1", "BO3", "UPSET", ""], ["TEN MANS", "LEADERS", "TEN MANS LEADERBOARD", "green", "1. PLAYER 1 **14-3**", "1.42 K/D", "", "up"], ["TEN MANS", "LEADERS", "TEN MANS LEADERBOARD", "green", "QUEUE OPENS 8 PM CT", "", "LIVE", ""]], "multi": false}]};
const HOWTO = "NA REPORT — HOW TO\n\nWHAT YOU NEED\n• This Google Sheet (you type the episode info here)\n• NA Report Graphics Kit.html (open it in Chrome or Edge)\n• OBS\n\nFIRST TIME ONLY\n1. Save NA Report Graphics Kit.html in a folder that won't move, like Documents\\NA Report. Don't rename or move it later.\n2. Make a folder called images in that same folder for photos and logos.\n3. Open the kit and press Load from Sheet. You should see a green \"Loaded\" message.\n4. In the kit, press Copy program link. In OBS add Source > Browser named \"NA Report\", untick Local file, paste the link in URL, set 1920 x 1080. Put it at the top of every scene.\n5. In the kit, press Copy dock link. In OBS open Docks > Custom Browser Docks, name it \"NA Report\", paste the link, Apply. Drag the panel next to your preview.\n\nEVERY EPISODE\n1. NA Report menu (top of this Sheet) > New episode, to clear last week's scores and picks.\n2. Fill in the tabs. Team logos and player photos fill in by themselves from the Teams and Players tabs.\n3. Optional: NA Report menu > Create predictor form, send the link to your predictors, then NA Report menu > Pull form picks into Pick Board.\n4. Open the kit, press Load from Sheet, then Check episode. Fix anything it lists.\n5. In OBS, click graphics and lower thirds in the NA Report panel to put them on screen. Record.\nEditing in Premiere or CapCut instead? In the kit press Download all PNGs.\n\nRULES\n• Don't rename tabs.\n• Don't change the labels in column A or the header rows.\n• Bracket: keep the Slot names (QF1-A to F-B, CHAMP).\n• Empty photo or logo cells show initials instead.\n\nTEAMS AND PLAYERS\n• Teams tab: each team's name and logo, once. Anywhere you type that team name, its logo shows.\n• Players tab: each player's name and photo. Used for Player of the Match and predictor pictures.\n• Names must match exactly (capitals don't matter).\n\nPHOTOS AND LOGOS\n• Put images in the images folder next to the kit. In the Sheet type just the file name, like host1.png. A web link to an image also works.\n• To crop: in the kit press Photo…, drag to move, scroll to zoom, then Copy for Sheet and paste into that cell.\n\nCOPIES (more than one of a segment)\n• Recap, Highlight, Game to Watch, Predictions, Predictions 2, Round Robin, Stat Leaders Info, Schedule Info: add a column next to Value called Value 2, Value 3 and so on.\n• Bracket, Standings, Pick Board, RR Standings, Results, Stat Leaders, Schedule: right-click the tab > Duplicate and rename it with a number, like \"Bracket 2\".\n\nTICKER\n• Rows with the same League crawl together. Only the first row needs Tab, Header and Color.\n• Color: red, blue or green. Wrap text in **double stars** to highlight it.\n• Detail: grey extra info. Tag: LIVE, FINAL, UPSET, NEW or any word. Trend: up, down or same.\n\nPREDICTIONS 2 (PICK'EM BOARD)\n• Pick Board tab: one row per match, up to 8. Poll A % and Poll B % come from the poll on X.\n• Picks A and Picks B: names of key predictors who picked that team, separated by commas.\n\nROUND ROBIN STANDINGS\n• Round Robin tab: Number of Teams from 2 to 10. Empty spots show as TBD.\n• RR Standings tab: Group blank for one table, or GROUP A, GROUP B (up to 4). Form like WWLWL. Status QUALIFIED or ELIMINATED.\n\nRESULTS, STAT LEADERS, SCHEDULE\n• Results tab: one row per match, up to 12. Status: FINAL, FINAL OT or LIVE.\n• Stat Leaders Info: the stat name, like K/D RATIO. Stat Leaders tab: top 5, best first. Row 1 gets the big photo.\n• Schedule Info: title, like UP NEXT. Schedule tab: one row per match. Rows with the same Day are grouped.\n\nMOVING LOWER THIRDS\n• In the kit, drag a lower third or the ticker on the preview to move it. It stays there on every screen.\n• Press Copy positions for Sheet, then click cell B2 on the Layout tab and paste. OBS uses the Layout tab.\n• Built-in parts (like the Player of the Match bar or the score bug on the NC overlay) can be dragged too. Click their name under Built-in parts to hide or show them.\n• Reset this screen puts everything back. Empty Layout cells mean the normal spot. A cell with hide in it hides that part.\n\nVERTICAL (SHORTS, TIKTOK, REELS)\n• In the kit, switch the preview to 9:16 Vertical. Download PNG, Download all PNGs and Copy OBS link then make vertical versions.\n• For OBS, use a 1080 x 1920 canvas and set browser sources to 1080 x 1920.\n\nIF SOMETHING BREAKS\n• Kit can't read the Sheet: Share > General access must be \"Anyone with the link > Viewer\". NA Report menu > Set up tabs fixes this.\n• A graphic is blank in OBS: make sure the kit file hasn't moved or been renamed. Right-click the source > Refresh.\n• Fonts look plain: the PC needs internet.\n• Got a new kit file: replace the old one with the same name in the same folder.";
const RENAMES = {'Recap': {'potm hs%': 'POTM Multi-Kills', 'potm rating': 'POTM KAST%'}};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('NA Report')
    .addItem('Set up tabs (run once, safe to re-run)', 'setupTabs')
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
