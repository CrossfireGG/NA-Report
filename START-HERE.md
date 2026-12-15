# NA Report: Start Here

This guide covers everything you need to run the NA Report graphics: the kit, the Google Sheet, images and OBS.

**Your links**

- **Kit:** <https://crossfiregg.github.io/NA-Report/>
- **Google Sheet:** [NA Report Sheet](https://docs.google.com/spreadsheets/d/1bo8C4uiZdS1gwt7K56No2wsklTcpiKLMcvrP6KkiqQo/edit)
- **GitHub repo:** <https://github.com/CrossfireGG/NA-Report> (the images live here)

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

**Always make your changes in the Sheet.** You can type in the boxes in the kit to try something out, but that never saves to the Sheet, and it gets replaced the next time the kit loads from the Sheet.

---

## 2. One-time setup

### A. Get access

Ask Matt to add you to:

1. **The Google Sheet** as an Editor.
2. **The [GitHub repo](https://github.com/CrossfireGG/NA-Report)** as a collaborator, so you can upload images. You'll need a free GitHub account.

### B. Connect the kit to the Sheet

1. Open the kit link.
2. Go to **Sheet, files and OBS** in the left sidebar.
3. Under **Google Sheet**, check that the Sheet link is in the box.
4. Press **Load from Sheet** at the top of the sidebar. You should see a "Loaded from the Sheet" message.

The Sheet's sharing must stay on **Anyone with the link › Viewer**. Without it, the graphics can't read the Sheet.

### C. Set up OBS

**The easy way (recommended): one Program source plus a control panel**

1. In the kit, open any graphic and make sure the preview is set to **16:9 TV**.
2. Open **Sheet, files and OBS**, then press **Copy program link**.
3. In OBS, add a **Browser** source. Untick **Local file**, paste the link into **URL**, and set Width to 1920 and Height to 1080. Put it at the top of every scene that needs graphics.
4. Back in the kit, press **Copy dock link**.
5. In OBS, go to **Docks › Custom Browser Docks**, give it a name like "NA Report", paste the link and press **Apply**.
6. Now you pick graphics and lower thirds in that dock, and they appear on the Program source.

**The other way: one source per graphic**

1. In the kit, open a graphic and press **Copy OBS link**.
2. In OBS, add a **Browser** source, untick **Local file**, paste the link into **URL**, and set Width to 1920 and Height to 1080.
3. Repeat for each graphic you want as its own source.

**Vertical (Shorts, TikTok, Reels):** switch the kit preview to **9:16 Vertical** *before* copying links. In OBS, use a 1080 × 1920 canvas and set sources to Width 1080, Height 1920.

---

## 3. Every episode

1. **Clear the last episode.** In the Sheet, use the **NA Report** menu › **New episode (clear scores and picks)**. This clears match scores, Player of the Match stats, polls and picks. Team names and logos stay.
2. **Fill in the Sheet.** Start with the **Show** tab (league, week, event), then the tab for each segment you're using. Standings, Round Robin, Stat Leaders, Schedule and Ticker are *not* cleared in step 1, so update those by hand.
3. **Load it in the kit.** Press **Load from Sheet**, or tick **Auto-refresh every 15 s** to keep the kit up to date while you work. Auto-refresh turns itself off when you close or reload the page.
4. **Look it over.** Click through the graphics in the sidebar to see each one.
5. **Run the checker.** Press **Check episode** in the sidebar, then **Run check**. It flags leftover sample text, missing teams, polls that don't add up to 100, names that run off the edge, and so on. Fix anything it lists.
6. **Record.** Use the OBS dock or your sources.
7. **Optional: save PNGs.** Press **Download all PNGs** to get every graphic as an image in one zip. That's handy for social posts and thumbnails. If logos or photos are missing from the PNGs, see [section 7](#7-if-something-goes-wrong).

---

## 4. The Google Sheet

### Which tab is which

| Tab | Used for |
|---|---|
| **How To** | Quick help, right in the Sheet. Its setup steps are for an older version of the kit, so follow this guide for setup. |
| **Show** | League, week, event name and topic bar headline. Shared by many of the graphics. |
| **Recap** | Match Recap, plus the Score bar and Player stat line |
| **Highlight** | Match Recap NC (no commentary) overlays |
| **Game to Watch** | Game to Watch |
| **Predictions** / **Hosts** | Predictions (Hosts holds each host's pick and photo) |
| **Predictions 2** / **Pick Board** / **Predictors** | The pick'em board with poll percentages |
| **Standings** | Ten Mans Standings |
| **Round Robin** / **RR Standings** | Round Robin Standings |
| **Bracket Info** / **Bracket** | Event Bracket: single elim, double elim or Swiss, up to 64 teams |
| **Results** | Results Board |
| **Stat Leaders Info** / **Stat Leaders** | Stat Leaders |
| **Schedule Info** / **Schedule** | Schedule / Up Next |
| **Ticker** | The scrolling league ticker |
| **Teams** | Every team's logo, typed once and used everywhere |
| **Players** | Every player's photo and team, typed once and used everywhere |
| **Layout** | Where moved or hidden pieces sit (see [section 6](#6-lower-thirds-moving-and-hiding)) |

### Two kinds of tabs

- **Field / Value tabs** (like Recap and Show): column A is the label and column B is what you type.
- **List tabs** (like Standings and Results): each row is one item, under the column headers.

### Making copies (like 4 Match Recaps)

- **Field / Value tabs:** add a **Value 2** column next to Value, then Value 3 and so on. Each column is one copy.
- **List tabs:** right-click the tab › **Duplicate**, then rename the new tab with a number, like **Bracket 2**. Number them in order without skipping any.
- In the kit, use the **Copy** picker at the top of a graphic to switch between copies. The OBS dock has a picker too.
- These tabs can't have copies: **Show**, **Layout**, **Hosts**, **Predictors**, **Teams**, **Players** and **Ticker**.

### Rules so nothing breaks

- **Don't rename** the original tabs, the column headers, or the labels in column A. The kit finds things by those names.
- **Don't delete** tabs. Leave unused ones as they are.
- Most blank cells are fine; the graphic just leaves that spot empty.
- Made a mistake? Use **File › Version history** in the Sheet to go back.
- If tabs ever look wrong or are missing, use the **NA Report** menu › **Set up tabs**. It adds what's missing and doesn't delete your show info.

### Brackets (single elim, double elim and Swiss)

1. On the **Bracket Info** tab, set the **Format** (SINGLE, DOUBLE or SWISS) and the **Number of Teams** (up to 64).
2. Use the **NA Report** menu › **Set up bracket**. It lists every match on the **Bracket** tab and warns you before it removes any rows with team names.
3. Type the teams into the round one rows. If you don't have a full 8, 16, 32 or 64 teams, type **BYE** in the empty spots.
4. Type each score **once the match is over**. The team with the higher score moves on by itself. If you type a team name into a later round, your name is used instead.

- **Double elim:** rows starting with **U** are the upper bracket, **L** the lower bracket and **GF** the grand final. Events drop losers into the lower bracket in different orders, so check the L rows against the real bracket and type over any that are wrong.
- **Swiss:** type each round's matchups yourself (**S1** is round 1, **S2** is round 2). The kit works out each team's record, who advanced and who is out. Teams with the same record aren't ranked by tiebreakers.
- **Big brackets are split into screens** so the names stay readable. Switch between them with the **Copy** picker in the kit or the picker in the OBS dock. The **Full bracket** screen has small text at 64 teams, so it works better as an image than on stream.

### Predictor picks with a Google Form (optional)

1. Fill in the **Pick Board** tab with the matches and the **Predictors** tab with names.
2. Use the **NA Report** menu › **Create predictor form**, then send the link it gives you to your predictors.
3. When the picks are in, use the **NA Report** menu › **Pull form picks into Pick Board**.

---

## 5. Images (logos and photos)

### The best way: the images folder on GitHub

1. Name the file clearly, using **lowercase with no spaces**: `sentinels.png`, `tenz.jpg`.
2. Go to the [images folder](https://github.com/CrossfireGG/NA-Report/tree/main/images), then click **Add file › Upload files**. Drag the images in and press **Commit changes**.
3. In the Sheet, type **just the file name** in the logo or photo cell, like `sentinels.png`.
4. Give it a minute or two (the site updates after each upload), then refresh the kit page and press **Load from Sheet**.

The name in the Sheet must match the file **exactly**, including capital letters and `.png` / `.jpg`.

### Type it once

- Put each team's logo in the **Teams** tab. Every graphic that shows that team's logo uses it automatically.
- Put each player's photo in the **Players** tab. Same idea.
- The team or player name must be spelled the same way everywhere. Capitals don't matter for names.
- You only need a logo or photo cell on a graphic's own tab if you want something different there.

### Other ways

- **A link:** paste an image link into the cell. Google Drive and Dropbox share links work; on Drive, set the file to "Anyone with the link".
- **The Upload image button in the kit** (inside **Photo…**): this only saves the image in the browser you used, so **OBS and other people won't see it**. Use it for quick previews and for saving PNGs.

### Tips

- Logos: square, PNG with a see-through background, at least 500 × 500.
- Player photos: square-ish, at least 600 × 600.
- If a logo shows letters (initials), its cell is empty or the team name doesn't match the **Teams** tab. If an image is blank or broken, the file name or link is wrong.

### Crop, move and zoom a photo

1. In the kit, find the photo field under **Info for this graphic** and press **Photo…**.
2. Drag the photo to move it, and scroll (or use the slider) to zoom.
3. Press **Copy for Sheet** and paste into that photo cell in the Sheet. It saves the crop along with the file name, like `tenz.jpg | zoom 1.3 | x 0 | y 10`.

---

## 6. Lower thirds, moving and hiding

- **Adding lower thirds to a screen:** if you use the OBS dock, turn them on and off there. If you use one source per graphic, click the chips in **Lower thirds on this screen** under the kit preview (Host ID, Topic bar, Score bar, Player stat line, Prediction tag, League ticker), then press **Copy OBS link** again and replace the old link in OBS.
- **Moving one:** drag it on the preview. It snaps to a grid; hold **Shift** for no snap. A lower third sits in the same spot on every screen.
- **Built-in parts:** pieces like the Player of the Match bar or the score bug can be dragged too. Click their name under **Built-in parts of this graphic** to hide or show them.
- **TV and vertical are separate:** moving or hiding something in 16:9 doesn't change it in 9:16.
- **Make it stick for OBS:** press **Copy positions for Sheet**, then click cell **B2** on the **Layout** tab and paste. Do this every time you move or hide something.
- **Reset this screen** puts everything back in the kit. If you already pasted positions into the **Layout** tab, clear the cells for those pieces too, or they'll move again.

---

## 7. If something goes wrong

| Problem | Fix |
|---|---|
| "Could not read the Sheet" | Check that the Sheet is shared as **Anyone with the link › Viewer**. Turn off ad or tracker blockers for the kit page, and try Chrome. |
| Graphics didn't update in the kit | Press **Load from Sheet**, or tick **Auto-refresh every 15 s**. |
| Graphics didn't update in OBS | Wait about 10 seconds. If nothing changes, press **Reload Sheet now** in the dock, or right-click the source › **Refresh**. |
| A logo or photo is blank or broken | The file name doesn't exactly match the file in the **images** folder, or the link isn't public. |
| A logo shows initials | The logo cell is empty, or the team name doesn't match the **Teams** tab. |
| Logos or photos are missing from saved PNGs | PNGs can't include pictures that are only in the GitHub **images** folder. In the kit, press **Photo…** › **Upload image** and pick the same file, with the same name. You only need to do this once per image in each browser. Then save the PNGs again. |
| Something shows sample text like "TEAM A" | That cell still has the sample text. **Check episode** finds these. |
| A tab seems to be missing | Use the **NA Report** menu › **Set up tabs**. |
| Moved or hidden pieces are back to normal in OBS | Press **Copy positions for Sheet** and paste into **Layout** › **B2**. |
| OBS shows the wrong size | The browser source should be 1920 × 1080, or 1080 × 1920 for vertical. |
