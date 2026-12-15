/**
 * NA Report — Sheet tools.
 * The Start tab picks which graphics this episode uses and hides the tabs it doesn't need.
 * Each match is typed once on the Matches tab; the other tabs pick it from a dropdown.
 * Adds an "NA Report" menu: Set up tabs, Set up bracket, New episode, Create predictor form, Pull form picks into Pick Board.
 */
const SCHEMA = {"fields": [{"tab": "Recap", "rows": [["Match (pick from the Matches tab)", ""], ["League (blank = Start tab)", ""], ["Week / Stage (blank = Start tab)", ""], ["Team A", "TEAM A"], ["Team A Record", "0-0"], ["Team A Logo URL", ""], ["Team B", "TEAM B"], ["Team B Record", "0-0"], ["Team B Logo URL", ""], ["Score A", "0"], ["Score B", "0"], ["Maps Shown (1-3)", "3"], ["Map 1", "MAP 1"], ["Map 1 Score", "0-0"], ["Map 2", "MAP 2"], ["Map 2 Score", "0-0"], ["Map 3", "MAP 3"], ["Map 3 Score", "0-0"], ["Player of the Match", "PLAYER"], ["POTM Team (blank = from the Players tab)", ""], ["POTM Photo", ""], ["POTM K/D/A", "0 / 0 / 0"], ["POTM ADR", "0"], ["POTM Multi-Kills", "0"], ["POTM KAST%", "0%"]]}, {"tab": "Highlight", "rows": [["Match (pick from the Matches tab)", ""], ["Team A", "TEAM A"], ["Team B", "TEAM B"], ["Score A", "0"], ["Score B", "0"], ["Map", "MAP"], ["Round", "ROUND 1"], ["Callout", "PLAYER · 4K CLUTCH"], ["Platform", "TWITCH"], ["Platform Logo", ""], ["Stream User", "STREAMER"]]}, {"tab": "Game to Watch", "rows": [["Match (pick from the Matches tab)", ""], ["League (blank = Start tab)", ""], ["Week / Stage (blank = Start tab)", ""], ["Team A", "TEAM A"], ["Team A Record", "0-0"], ["Team A Seed / Rank", "#1 SEED"], ["Team A Key Stat", "WON LAST 5 MAPS"], ["Team A Logo URL", ""], ["Team B", "TEAM B"], ["Team B Record", "0-0"], ["Team B Seed / Rank", "#2 SEED"], ["Team B Key Stat", "BEST K/D IN LEAGUE"], ["Team B Logo URL", ""], ["Day and Time", "SAT · 7 PM CT"], ["Where to Watch", "TWITCH.TV/YOURCHANNEL"]]}, {"tab": "Layout", "rows": [["Host ID (TV)", ""], ["Host ID (Vertical)", ""], ["Topic bar (TV)", ""], ["Topic bar (Vertical)", ""], ["Score bar (TV)", ""], ["Score bar (Vertical)", ""], ["Player stat line (TV)", ""], ["Player stat line (Vertical)", ""], ["Prediction tag (TV)", ""], ["Prediction tag (Vertical)", ""], ["League ticker (TV)", ""], ["League ticker (Vertical)", ""], ["Match Recap - Map scores (TV)", ""], ["Match Recap - Map scores (Vertical)", ""], ["Match Recap - Player of the Match bar (TV)", ""], ["Match Recap - Player of the Match bar (Vertical)", ""], ["Match Recap - Logo bar (TV)", ""], ["Match Recap - Logo bar (Vertical)", ""], ["NC overlay - Match Recap tag (TV)", ""], ["NC overlay - Match Recap tag (Vertical)", ""], ["NC overlay - Score bug (TV)", ""], ["NC overlay - Score bug (Vertical)", ""], ["NC overlay - NA Report logo (TV)", ""], ["NC overlay - NA Report logo (Vertical)", ""], ["NC overlay - Round callout (TV)", ""], ["NC overlay - Round callout (Vertical)", ""], ["NC overlay v2 - Platform and stream user (TV)", ""], ["NC overlay v2 - Platform and stream user (Vertical)", ""], ["Game to Watch - Watch live bar (TV)", ""], ["Game to Watch - Watch live bar (Vertical)", ""], ["Predictions - Consensus bar (TV)", ""], ["Predictions - Consensus bar (Vertical)", ""], ["Predictions 2 - Poll bar (TV)", ""], ["Predictions 2 - Poll bar (Vertical)", ""], ["Round Robin - Legend bar (TV)", ""], ["Round Robin - Legend bar (Vertical)", ""], ["Bracket - Logo bar (TV)", ""], ["Bracket - Logo bar (Vertical)", ""], ["Results - Logo bar (TV)", ""], ["Results - Logo bar (Vertical)", ""], ["Stat Leaders - Stat bar (TV)", ""], ["Stat Leaders - Stat bar (Vertical)", ""], ["Schedule - Logo bar (TV)", ""], ["Schedule - Logo bar (Vertical)", ""]]}, {"tab": "Predictions", "rows": [["Match (pick from the Matches tab)", ""], ["Team A", "TEAM A"], ["Team B", "TEAM B"], ["Consensus (blank = worked out from the Hosts tab)", ""]]}], "tables": [{"tab": "Standings", "cols": ["Rank", "Player", "W-L", "Win %", "K/D", "Streak"], "rows": [["1", "PLAYER 1", "0-0", "0%", "0.00", "W0"], ["2", "PLAYER 2", "0-0", "0%", "0.00", "W0"], ["3", "PLAYER 3", "0-0", "0%", "0.00", "W0"], ["4", "PLAYER 4", "0-0", "0%", "0.00", "W0"], ["5", "PLAYER 5", "0-0", "0%", "0.00", "W0"], ["6", "PLAYER 6", "0-0", "0%", "0.00", "W0"], ["7", "PLAYER 7", "0-0", "0%", "0.00", "W0"], ["8", "PLAYER 8", "0-0", "0%", "0.00", "W0"], ["9", "PLAYER 9", "0-0", "0%", "0.00", "W0"], ["10", "PLAYER 10", "0-0", "0%", "0.00", "W0"]]}, {"tab": "Bracket", "cols": ["Slot", "Seed", "Team", "Score", "Logo"], "rows": [["QF1-A", "1", "TEAM 1", "0"], ["QF1-B", "8", "TEAM 8", "0"], ["QF2-A", "4", "TEAM 4", "0"], ["QF2-B", "5", "TEAM 5", "0"], ["QF3-A", "2", "TEAM 2", "0"], ["QF3-B", "7", "TEAM 7", "0"], ["QF4-A", "3", "TEAM 3", "0"], ["QF4-B", "6", "TEAM 6", "0"], ["SF1-A", "", "TBD", ""], ["SF1-B", "", "TBD", ""], ["SF2-A", "", "TBD", ""], ["SF2-B", "", "TBD", ""], ["F-A", "", "TBD", ""], ["F-B", "", "TBD", ""], ["CHAMP", "", "TBD", ""]]}, {"tab": "Hosts", "cols": ["Host", "Handle", "Pick", "Predicted Score", "Photo"], "rows": [["HOST 1", "@HOST1", "TEAM A", "2-1"], ["HOST 2", "@HOST2", "TEAM B", "2-0"], ["HOST 3", "@HOST3", "TEAM A", "2-1"]]}, {"tab": "Pick Board", "cols": ["Match", "Team A", "Team A Logo", "Team B", "Team B Logo", "Poll A %", "Poll B %", "Picks A", "Picks B", "Info"], "rows": [["", "TEAM A", "", "TEAM B", "", "62", "38", "PREDICTOR 1, PREDICTOR 2", "PREDICTOR 3", "SAT 7 PM CT"], ["", "TEAM C", "", "TEAM D", "", "45", "55", "PREDICTOR 3", "PREDICTOR 1, PREDICTOR 2", "SAT 8 PM CT"], ["", "TEAM E", "", "TEAM F", "", "71", "29", "PREDICTOR 1, PREDICTOR 2, PREDICTOR 3", "", "SUN 7 PM CT"], ["", "TEAM G", "", "TEAM H", "", "50", "50", "PREDICTOR 2", "PREDICTOR 1, PREDICTOR 3", "SUN 8 PM CT"]]}, {"tab": "RR Standings", "cols": ["Group", "Rank", "Team", "Logo", "Matches W-L", "Maps W-L", "Round Diff", "Points", "Form", "Status"], "rows": [["", "1", "TEAM 1", "", "5-0", "10-1", "+48", "15", "WWWWW", "QUALIFIED"], ["", "2", "TEAM 2", "", "4-1", "8-3", "+30", "12", "WWLWW", "QUALIFIED"], ["", "3", "TEAM 3", "", "3-2", "7-5", "+9", "9", "LWWLW", ""], ["", "4", "TEAM 4", "", "2-3", "5-7", "-6", "6", "WLLWL", ""], ["", "5", "TEAM 5", "", "1-4", "3-8", "-31", "3", "LLWLL", "ELIMINATED"], ["", "6", "TEAM 6", "", "0-5", "1-10", "-50", "0", "LLLLL", "ELIMINATED"]]}, {"tab": "Predictors", "cols": ["Name", "Photo"], "rows": [["PREDICTOR 1", ""], ["PREDICTOR 2", ""], ["PREDICTOR 3", ""]]}, {"tab": "Stat Leaders", "cols": ["Player", "Team", "Value", "Photo"], "rows": [["PLAYER 1", "TEAM A", "1.42", ""], ["PLAYER 2", "TEAM B", "1.31", ""], ["PLAYER 3", "TEAM C", "1.28", ""], ["PLAYER 4", "TEAM D", "1.19", ""], ["PLAYER 5", "TEAM E", "1.12", ""]]}, {"tab": "Teams", "cols": ["Team", "Logo", "Record"], "rows": [["TEAM A", "", ""], ["TEAM B", "", ""]]}, {"tab": "Players", "cols": ["Player", "Photo", "Team"], "rows": [["PLAYER", "", "TEAM A"]]}, {"tab": "Ticker", "cols": ["League", "Tab", "Header", "Color (red/blue/green or #hex)", "Item", "Detail", "Tag", "Trend"], "rows": [["ESEA", "MAIN", "ESEA MAIN STANDINGS", "red", "1. TEAM A **9-1**", "4 STRAIGHT WINS", "", "up"], ["ESEA", "MAIN", "ESEA MAIN STANDINGS", "red", "2. TEAM B **8-2**", "", "", "down"], ["CROSSFIRE", "RESULTS", "CROSSFIRE WEEK 1 RESULTS", "blue", "TEAM A **13**, TEAM B 9", "MIRAGE", "FINAL", ""], ["CROSSFIRE", "RESULTS", "CROSSFIRE WEEK 1 RESULTS", "blue", "TEAM C **2**, TEAM D 1", "BO3", "UPSET", ""], ["TEN MANS", "LEADERS", "TEN MANS LEADERBOARD", "green", "1. PLAYER 1 **14-3**", "1.42 K/D", "", "up"], ["TEN MANS", "LEADERS", "TEN MANS LEADERBOARD", "green", "QUEUE OPENS 8 PM CT", "", "LIVE", ""]]}], "matches": ["Match", "Team A", "Score A", "Score B", "Team B", "Status", "Day", "Time", "League", "Map 1", "Map 1 Score", "Map 2", "Map 2 Score", "Map 3", "Map 3 Score", "Info"], "settings": [{"tab": "Show", "pre": "", "rows": [["League", "ESEA MAIN"], ["Week / Stage", "WEEK 1"], ["Event Name", "NA REPORT CUP"], ["Standings Through", "WEEK 1"], ["Grand Final Info", "SUN · 8 PM CT · BO5"], ["Topic Bar Segment", "MATCH RECAP"], ["Topic Bar Headline", "TEAM A STAYS PERFECT"]]}, {"tab": "Bracket Info", "pre": "Bracket: ", "rows": [["Format (SINGLE, DOUBLE or SWISS)", "SINGLE"], ["Number of Teams (4-64)", "8"], ["Stage Name", "Playoffs"], ["Double: Grand Final Reset (YES or NO)", "NO"], ["Swiss: Wins to Advance (blank = none)", "3"], ["Swiss: Losses to Go Out (blank = none)", "3"], ["Swiss: Number of Rounds", "5"]]}, {"tab": "Round Robin", "pre": "Round Robin: ", "rows": [["Number of Teams (2-10, blank = count them)", ""]]}, {"tab": "Stat Leaders Info", "pre": "Stat Leaders: ", "rows": [["Stat", "K/D RATIO"], ["Subtitle", "TEN MANS · WEEK 1"]]}, {"tab": "Schedule Info", "pre": "Schedule: ", "rows": [["Title", "UP NEXT"], ["Subtitle", "THIS WEEK"]]}, {"tab": "Predictions 2", "pre": "Pick'em Board: ", "rows": [["Title", "PREDICTIONS"], ["Subtitle", "WEEK 1 PICK'EM"], ["Poll Note", "VOTE IN THE POLL ON X · @NAREPORT"]]}], "renamed": {"graphics": {"Match Recap NC overlay": "Gameplay overlay", "Match Recap NC overlay v2": "Streamer credit", "Predictions": "Host Picks", "Predictions 2": "Pick'em Board"}, "prefix": {"Predictions 2: ": "Pick'em Board: "}}, "start": {"cols": ["Use", "Graphic", "Type", "Tabs to fill in", "Links (automatic)"], "rows": [["Match Recap", "Graphic", "Matches, Recap", ["Matches", "Recap"], [""]], ["Gameplay overlay", "Graphic", "Matches, Highlight", ["Matches", "Highlight"], []], ["Streamer credit", "Graphic", "Highlight", ["Highlight"], []], ["Ten Mans Standings", "Graphic", "Standings", ["Standings"], [""]], ["Round Robin Standings", "Graphic", "RR Standings", ["RR Standings"], ["", "Round Robin: "]], ["Event Bracket", "Graphic", "Bracket", ["Bracket"], ["", "Bracket: "]], ["Game to Watch", "Graphic", "Matches, Game to Watch", ["Matches", "Game to Watch"], [""]], ["Host Picks", "Graphic", "Matches, Predictions, Hosts", ["Matches", "Predictions", "Hosts"], []], ["Pick'em Board", "Graphic", "Matches, Pick Board, Predictors", ["Matches", "Pick Board", "Predictors"], ["Pick'em Board: "]], ["Results Board", "Graphic", "Matches", ["Matches"], [""]], ["Stat Leaders", "Graphic", "Stat Leaders", ["Stat Leaders"], ["Stat Leaders: "]], ["Schedule", "Graphic", "Matches", ["Matches"], ["Schedule: "]], ["Host ID", "Lower third", "Hosts", ["Hosts"], []], ["Topic bar", "Lower third", "Just the settings on this tab", [], [""]], ["Score bar", "Lower third", "Matches, Recap", ["Matches", "Recap"], [""]], ["Player stat line", "Lower third", "Recap", ["Recap"], []], ["Prediction tag", "Lower third", "Hosts", ["Hosts"], []], ["League ticker", "Ticker", "Ticker", ["Ticker"], []]]}};
const HOWTO = "NA REPORT — HOW TO\n\nEVERY EPISODE\n1. NA Report menu (top of this Sheet) > New episode. It clears finished matches, scores and picks. Upcoming matches stay.\n2. Start tab: tick the graphics this episode uses, and check the settings next to them. Tabs you don't need hide by themselves.\n3. Matches tab: one row per match. Type the teams, and the score once it's over.\n4. Fill in the other tabs you can see. Where a tab has a Match cell, pick the match from the dropdown.\n5. Open the kit and follow its three steps: Preview, Check, Go live. It keeps up with the Sheet by itself.\n\nTAB COLORS\n• Red: start here, every episode.\n• Green: fill in if you can see it.\n• Blue: names, logos and photos. Set up once, then add new ones.\n• Grey: leave alone.\nLabels and headers are protected. If the Sheet warns you about editing one, press Cancel. The kit finds things by those names.\n\nMATCHES\n• Each match is typed once. Results, Schedule, Recap, Highlight, Game to Watch, Predictions and Pick Board all use it.\n• No score yet: the match shows on Schedule. Once it has a score, it moves to Results.\n• Leave Status blank for a finished match, or pick FINAL OT or LIVE.\n• The first column numbers the matches by itself. Don't type in it.\n• More than 12 results or 10 upcoming matches get a second screen. Pick it with the Copy picker.\n\nTEAMS AND PLAYERS\n• Teams tab: each team's name, logo and record, once.\n• Players tab: each player's name, photo and team, once.\n• Pick names from the dropdowns so they always match. Not in the list? Add it to the Teams or Players tab. You can still type any name; the cell just gets a small red corner. TBD and BYE are fine.\n\nTHE KIT WORKS THESE OUT (leave them blank)\n• Host Picks: the consensus, from the picks on the Hosts tab.\n• Recap: the Player of the Match's team, from the Players tab. The number of maps, from the Matches tab.\n• Ten Mans: Rank, from the order of the rows. Round Robin: Number of Teams.\nAnything you type yourself is used instead.\n\nPHOTOS AND LOGOS\n• Upload images to the images folder on GitHub. In the Sheet type just the file name, like host1.png. A web link to an image also works.\n• Empty photo or logo cells show initials instead.\n• To crop: in the kit press Photo…, drag to move, scroll to zoom, then Copy for Sheet and paste into that cell.\n\nBRACKETS (SINGLE ELIM, DOUBLE ELIM, SWISS, UP TO 64 TEAMS)\n• Start tab: set Bracket: Format and Bracket: Number of Teams. Then NA Report menu > Set up bracket. It lists every match on the Bracket tab.\n• Type teams in round one and final scores as matches finish. Winners move on by themselves. A name you type always wins over the automatic one.\n• Type scores only when a match is over, because the higher score moves on.\n• Fewer teams than 8, 16, 32 or 64: type BYE in the empty spots.\n• Double elim: the kit picks where losers drop. If your event does it differently, type the right names into the L rows.\n• Swiss: type each round's matchups yourself. The kit works out records, who advanced and who is out.\n• Don't change the Slot names (like QF1-A or CHAMP).\n\nMORE THAN ONE OF A GRAPHIC\n• Recap, Highlight, Game to Watch, Predictions: type Value 2 in the top cell next to Value, then Value 3 and so on. Pick a different match in each column.\n• Bracket, Standings, Pick Board, RR Standings, Stat Leaders: right-click the tab > Duplicate and rename it with a number, like \"Bracket 2\". Its settings go in a Value 2 column on the Start tab.\n\nPICK'EM BOARD\n• Pick Board tab: pick the match, one per row, up to 8. Poll A % and Poll B % come from the poll on X.\n• Picks A and Picks B: who picked that team, separated by commas. Or let a form do it: NA Report menu > Create predictor form, send the link, then Pull form picks into Pick Board.\n\nROUND ROBIN AND STAT LEADERS\n• RR Standings tab: Group blank for one table, or GROUP A, GROUP B (up to 4). Form like WWLWL. Status QUALIFIED or ELIMINATED.\n• Stat Leaders tab: top 5, best first. Row 1 gets the big photo.\n\nTICKER\n• Rows with the same League crawl together. Only the first row needs Tab, Header and Color.\n• Color: red, blue or green. Wrap text in **double stars** to highlight it.\n• Detail: grey extra info. Tag: LIVE, FINAL, UPSET, NEW or any word. Trend: up, down or same.\n\nMOVING PIECES\n• In the kit: Settings > Open layout tools. Drag a piece on the preview to move it. Click its name to hide or show it.\n• Press Copy positions for Sheet, then click cell B2 on the Layout tab and paste. OBS uses the Layout tab.\n\nIF SOMETHING BREAKS\n• Don't rename tabs, header rows or the labels in column A. The kit finds things by those names.\n• Can't find a tab: tick its graphic on the Start tab, or NA Report menu > Show all tabs. Show, Results, Schedule and a few others are old tabs that moved to Start and Matches.\n• Kit can't read the Sheet: Share > General access must be \"Anyone with the link > Viewer\". NA Report menu > Set up tabs fixes this.\n• A graphic is blank in OBS: right-click the source > Refresh.\n• Fonts look plain: the PC needs internet.";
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
const ASK_START_ = {'league (blank = show tab)': 'League (blank = Start tab)', 'week / stage (blank = show tab)': 'Week / Stage (blank = Start tab)'};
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
