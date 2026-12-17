# NA Report: Start Here

This guide covers everything you need to run the NA Report graphics: the kit, the Google Sheet, images and OBS.

**Your links**

- **Kit:** <https://crossfiregg.github.io/NA-Report/>
- **Google Sheet:** [NA Report Sheet](https://docs.google.com/spreadsheets/d/1bo8C4uiZdS1gwt7K56No2wsklTcpiKLMcvrP6KkiqQo/edit)
- **Google Drive:** [NACS Report folder](https://drive.google.com/drive/folders/1iiKy-XX_FeeNOV5o6inHJ--od38szTNX) (logos and photos go in its **Logos** folder)

Bookmark all three.

---

## 1. How it fits together

```
Google Sheet  →  Kit (web page)  →  OBS
you type the     shows the          records the
show info here   graphics           graphics
```

- **The Sheet** is where all the info goes: teams, scores, players and picks.
- **The kit** turns the Sheet into graphics. You use it to preview, check, move things around, and get links for OBS.
- **OBS** shows the kit's graphics as browser sources.

Change something in the Sheet and the graphics in OBS update by themselves within about 10 seconds.

**Always make your changes in the Sheet.** The kit only shows the info. To change something, press **Edit in Sheet** next to it, and the kit picks up the change by itself.

---

## 2. One-time setup

### A. Get access

Ask Matt to add you to:

1. **The Google Sheet** as an Editor.
2. **The [NACS Report folder](https://drive.google.com/drive/folders/1iiKy-XX_FeeNOV5o6inHJ--od38szTNX)** on Google Drive as an Editor, so you can add logos and photos.

### B. Connect the kit to the Sheet

1. Open the kit link.
2. Go to **Settings** at the bottom of the left sidebar.
3. Under **Google Sheet**, check that the Sheet link is in the box.
4. The sidebar should say "Up to date with the Sheet". If it doesn't, press **Reload now**.

The Sheet's sharing must stay on **Anyone with the link › Viewer**. Without it, the graphics can't read the Sheet.

### C. Set up OBS

**The easy way (recommended): one Program source plus a control panel**

1. In the kit, open **Settings** and make sure **Screen shape** is set to **16:9 TV**.
2. Under **OBS setup**, press **Copy program link**.
3. In OBS, add a **Browser** source. Untick **Local file**, paste the link into **URL**, and set Width to 1920 and Height to 1080. Put it at the top of every scene that needs graphics.
4. Back in the kit, press **Copy dock link**.
5. In OBS, go to **Docks › Custom Browser Docks**, give it a name like "NA Report", paste the link and press **Apply**.
6. Now you pick graphics and lower thirds in that dock, and they appear on the Program source.

**The other way: one source per graphic**

1. In the kit, open a graphic, then go to **Settings › Open layout tools** and press **Copy OBS link**.
2. In OBS, add a **Browser** source, untick **Local file**, paste the link into **URL**, and set Width to 1920 and Height to 1080.
3. Repeat for each graphic you want as its own source.

**Vertical (Shorts, TikTok, Reels):** set **Settings › Screen shape** to **9:16 Vertical** *before* copying links. In OBS, use a 1080 × 1920 canvas and set sources to Width 1080, Height 1920.

---

## 3. Every episode

**In the Sheet**

1. **Clear the last episode.** Use the **NA Report** menu › **New episode**. It removes finished matches and clears scores, stats, polls and picks. Upcoming matches, teams and settings stay.
2. **Start tab.** Tick the graphics this episode uses, and check the settings next to them (league, week, titles). Tabs you don't need hide by themselves. Nothing is deleted.
3. **Matches tab.** One row per match. Type the teams, and the score once it's over.
4. **Fill in the other tabs you can see.** Where a tab has a **Match** cell, pick the match from the dropdown and its teams, scores and maps fill in. Standings, Round Robin, Stat Leaders and Ticker are *not* cleared in step 1, so update those by hand.

**In the kit**

1. **Preview.** Click through the graphics. The kit keeps up with the Sheet by itself, about every 15 seconds. A yellow number next to a graphic means something there needs a look.
2. **Check.** Fix anything it lists, like leftover sample text or polls that don't add up to 100.
3. **Go live.** Record with the NA Report panel in OBS. If you're editing a video instead, press **Download all PNGs** to get every ticked graphic in one zip. If logos or photos are missing from the PNGs, see [section 7](#7-if-something-goes-wrong).

---

## 4. The Google Sheet

### Which tab is which

| Tab | Used for |
|---|---|
| **Start** | Tick this episode's graphics. Also holds the settings: league, week, titles and bracket format. |
| **Matches** | Every match, typed once. Fills in Results and Schedule by itself. |
| **How To** | Quick help, right in the Sheet |
| **Recap** | Match Recap, plus the Score bar and Player stat line. Pick the match, then type the Player of the Match stats. |
| **Highlight** | Gameplay overlay and Streamer credit (shown over no-commentary clips) |
| **Game to Watch** | Game to Watch |
| **Predictions** / **Hosts** | Host Picks (Hosts holds each host's pick and photo) |
| **Pick Board** / **Predictors** | Pick'em Board, with poll percentages |
| **Standings** | Ten Mans Standings |
| **RR Standings** | Round Robin Standings |
| **Bracket** | Event Bracket: single elim, double elim or Swiss, up to 64 teams |
| **Stat Leaders** | Stat Leaders |
| **Ticker** | The scrolling league ticker |
| **Teams** | Every team's logo and record, typed once and used everywhere |
| **Players** | Every player's photo and team, typed once and used everywhere |
| **Layout** | Where moved or hidden pieces sit (see [section 6](#6-lower-thirds-moving-and-hiding)) |

Older Sheets also have **Show**, **Round Robin**, **Bracket Info**, **Stat Leaders Info**, **Schedule Info**, **Predictions 2**, **Results** and **Schedule** tabs. They're hidden now because Start and Matches replaced them.

### The Matches tab

- **No score yet:** the match shows on **Schedule**. **Once it has a score,** it moves to **Results**.
- Leave **Status** blank for a finished match, or pick **FINAL OT** or **LIVE**.
- The first column numbers the matches by itself. Don't type in it.
- More than 12 results or 10 upcoming matches get a second screen. Switch with the **Copy** picker.
- Once a match is picked on a tab, the cells it fills in are hidden there. Change them on the **Matches** tab.

### What the kit works out for you

Leave these blank, or type your own to override them:

- **Host Picks:** the consensus, from the picks on the **Hosts** tab.
- **Recap:** the Player of the Match's team, from the **Players** tab.
- **Ten Mans:** Rank, from the order of the rows.
- **Round Robin:** the number of teams.

### Tab colors

- **Red:** start here, every episode.
- **Green:** fill in if you can see it.
- **Blue:** names, logos and photos. Set up once, then add new ones.
- **Grey:** leave alone.

### Two kinds of tabs

- **Field / Value tabs** (like Recap and Highlight): column A is the label and column B is what you type.
- **List tabs** (like Standings and Results): each row is one item, under the column headers.

### Dropdowns

- Team, player and status cells have a dropdown, so names always match. Team names come from the **Teams** tab and player names from the **Players** tab.
- **Name not in the list?** Add it to the **Teams** or **Players** tab.
- You can still type anything. A cell that isn't on the list gets a small red corner, which is fine for **TBD** and **BYE**.

### Making copies (like 4 Match Recaps)

- **Field / Value tabs:** add a **Value 2** column next to Value, then Value 3 and so on. Each column is one copy. Pick a different match in each.
- **List tabs:** right-click the tab › **Duplicate**, then rename the new tab with a number, like **Bracket 2**. Number them in order without skipping any. Its settings go in a **Value 2** column on the **Start** tab.
- In the kit, use the **Copy** picker at the top of a graphic to switch between copies. The OBS dock has a picker too.
- These tabs can't have copies: **Start**, **Matches**, **Layout**, **Hosts**, **Predictors**, **Teams**, **Players** and **Ticker**.

### Rules so nothing breaks

- **Don't rename** the original tabs, the column headers, or the labels in column A. The kit finds things by those names. The Sheet warns you if you try; press **Cancel**.
- **Don't delete** tabs. Leave unused ones as they are.
- Most blank cells are fine; the graphic just leaves that spot empty.
- Made a mistake? Use **File › Version history** in the Sheet to go back.
- If tabs ever look wrong or are missing, use the **NA Report** menu › **Set up tabs**. It adds what's missing and doesn't delete your show info. It also offers to add team and player names you've already typed to the **Teams** and **Players** tabs.

### Brackets (single elim, double elim and Swiss)

1. On the **Start** tab, set **Bracket: Format** (SINGLE, DOUBLE or SWISS) and **Bracket: Number of Teams** (up to 64).
2. Use the **NA Report** menu › **Set up bracket**. It lists every match on the **Bracket** tab and warns you before it removes any rows with team names.
3. Type the teams into the round one rows. If you don't have a full 8, 16, 32 or 64 teams, type **BYE** in the empty spots.
4. Type each score **once the match is over**. The team with the higher score moves on by itself. If you type a team name into a later round, your name is used instead.

- **Double elim:** rows starting with **U** are the upper bracket, **L** the lower bracket and **GF** the grand final. Events drop losers into the lower bracket in different orders, so check the L rows against the real bracket and type over any that are wrong.
- **Swiss:** type each round's matchups yourself (**S1** is round 1, **S2** is round 2). The kit works out each team's record, who advanced and who is out. Teams with the same record aren't ranked by tiebreakers.
- **Big brackets are split into screens** so the names stay readable. Switch between them with the **Copy** picker in the kit or the picker in the OBS dock. The **Full bracket** screen has small text at 64 teams, so it works better as an image than on stream.

### Predictor picks with a Google Form (optional)

1. Pick the matches on the **Pick Board** tab and type names on the **Predictors** tab.
2. Use the **NA Report** menu › **Create predictor form**, then send the link it gives you to your predictors.
3. When the picks are in, use the **NA Report** menu › **Pull form picks into Pick Board**.

---

## 5. Images (logos and photos)

### Add a picture with Google Drive

1. Open the [NACS Report folder](https://drive.google.com/drive/folders/1iiKy-XX_FeeNOV5o6inHJ--od38szTNX) on Google Drive, then open **Logos**.
2. Drag the picture in.
3. Right-click the picture, then **Share › Copy link**.
4. Paste the link into the logo or photo cell in the Sheet. Team logos go in the **Teams** tab and player photos go in the **Players** tab.

The kit picks it up by itself, usually within about 15 seconds.

**Always use the Logos folder.** It's shared as "Anyone with the link", so the kit and OBS can load what's in it. A picture from a private folder will show up blank. Link to the picture itself, not to the folder.

### Type it once

- Put each team's logo in the **Teams** tab. Every graphic that shows that team's logo uses it automatically.
- Put each player's photo in the **Players** tab. Same idea.
- The team or player name must be spelled the same way everywhere. Capitals don't matter for names.
- You only need a logo or photo cell on a graphic's own tab if you want something different there.

### Other ways

- **Another link:** Dropbox share links and direct image links from the web work too, as long as anyone can open them.
- **The images folder on GitHub:** upload the file to the [images folder](https://github.com/CrossfireGG/NA-Report/tree/main/images) and type just its name in the cell, like `sentinels.png`. The name must match exactly, including capital letters. You need to be a collaborator on the repo.
- **A local images folder:** if you open the kit as a file on your computer, put pictures in the `images` folder next to `index.html` and type the file name in the cell. Before saving PNGs, press **Images folder for PNGs…** next to **Download PNG** and pick that folder. Your browser remembers the pictures, so you only press it again after adding or changing some. Other people won't see these pictures.
- **The Upload image button in the kit** (inside **Photo…**): this only saves the image in the browser you used, so **OBS and other people won't see it**. Use it for quick previews and for saving PNGs. The picture stays in your kit until you change that cell in the Sheet.

### Tips

- Logos: square, PNG with a see-through background, at least 500 × 500.
- Player photos: square-ish, at least 600 × 600.
- If a logo shows letters (initials), its cell is empty or the team name doesn't match the **Teams** tab. If an image is blank or broken, the link is wrong or the picture isn't shared.

### Crop, move and zoom a photo

1. In the kit, find the photo field under **Info for this graphic** and press **Photo…**.
2. Drag the photo to move it, and scroll (or use the slider) to zoom.
3. Press **Copy for Sheet** and paste into that photo cell in the Sheet. It saves the crop after the link, like `https://drive.google.com/file/d/… | zoom 1.3 | x 0 | y 10`.

---

## 6. Lower thirds, moving and hiding

To move or hide things, click a graphic in the kit and press **Move things** above the preview. Press **Done** when you're finished.

- **Adding lower thirds to a screen:** if you use the OBS dock, turn them on and off there. If you use one source per graphic, press **Move things** and click the chips in **Lower thirds on this screen** (Host ID, Topic bar, Score bar, Player stat line, Prediction tag, League ticker), then press **Copy OBS link** again and replace the old link in OBS.
- **Saving the ticker as a video:** click **League ticker** in the kit, then **Download ticker video** (Chrome or Edge). It saves every league, once through, as an MP4 of just the bar. In your video editor, put it on top of your video near the bottom. It loops cleanly if you repeat it.
- **Ticker and full-screen graphics:** when both are on in the same source, the graphic shrinks a little so the ticker never covers it. Turn the ticker on from the OBS dock, or from **Lower thirds on this screen**. If the ticker is its own separate source in OBS, the kit can't make room for it.
- **Selecting:** pieces you can move have a dashed outline. Click one to select it. To select several, **Shift + click** each one, or drag a box around them. **Ctrl + A** selects everything and **Esc** clears it.
- **Moving:** drag any selected piece and they all move together. They snap to a grid; hold **Shift** while dragging for no snap. The arrow keys move them 1 pixel, or 10 with **Shift**. A lower third sits in the same spot on every screen.
- **Lining up:** use **Left**, **Center**, **Right**, **Top** and **Bottom** under the preview. One piece lines up with the screen; several line up with each other.
- **Made a mistake?** Press **Undo** or **Ctrl + Z**.
- **Removing a section:** under every graphic, **Sections on this graphic** lists its pieces, like **NA Report logo**, **Title** or **Team logos**. Click one to remove it, and click it again to bring it back. **Put all back** restores everything. You don't need **Move things** for this. Lower thirds and the ticker have their own lists, and a change to one of them shows on every screen.
- **TV and vertical are separate:** moving or hiding something in 16:9 doesn't change it in 9:16.
- **Make it stick for OBS:** press **Copy positions for Sheet**, then click cell **B2** on the **Layout** tab and paste. Do this every time you move, remove or bring back something. Removed sections go in the last cell, as a line starting with **Removed:**.
- **Reset this screen** puts everything back in the kit. If you already pasted positions into the **Layout** tab, press **Copy positions for Sheet** and paste again, or OBS will keep the old ones.

---

## 7. If something goes wrong

| Problem | Fix |
|---|---|
| "Could not read the Sheet" | Check that the Sheet is shared as **Anyone with the link › Viewer**. Turn off ad or tracker blockers for the kit page, and try Chrome. |
| Graphics didn't update in the kit | Make sure **Keep up with the Sheet** is ticked, or press **Reload now**. |
| Graphics didn't update in OBS | Wait about 10 seconds. If nothing changes, press **Reload Sheet now** in the dock, or right-click the source › **Refresh**. |
| A logo or photo is blank or broken | Make sure the picture is in the **Logos** folder on Google Drive, and that the cell has the link to the picture, not the folder. To test a link, open it in a private browser window: if it asks you to sign in, set the picture to **Anyone with the link**. If the cell has a file name instead, it must exactly match a file in the GitHub **images** folder. |
| A logo shows initials | The logo cell is empty, or the team name doesn't match the **Teams** tab. |
| Logos or photos are missing from saved PNGs | If the picture is also missing in the kit, see "A logo or photo is blank or broken" above. If it only goes missing in the PNG, the cell probably has a file name and the kit is open as a file on your computer. Press **Images folder for PNGs…**, pick your `images` folder, then save again. Or paste a Google Drive link in the cell instead. |
| Something shows sample text like "TEAM A" | That cell still has the sample text. **Check episode** finds these. |
| A tab seems to be missing | It's probably hidden. Tick its graphic on the **Start** tab (or look on **Start** and **Matches**, which replaced some older tabs), or use the **NA Report** menu › **Show all tabs**. If it's still missing, use **Set up tabs**. |
| "Isn't on the Matches tab" in Check | The match was removed or renamed. Pick it again from the **Match** dropdown. |
| A graphic is missing from the kit or dock | Tick it on the **Start** tab, or look under **More**. |
| Moved or hidden pieces are back to normal in OBS | Press **Copy positions for Sheet** and paste into **Layout** › **B2**. |
| OBS shows the wrong size | The browser source should be 1920 × 1080, or 1080 × 1920 for vertical. |
