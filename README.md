# NA Report Graphics Kit

Show graphics for NA Report. Everything is driven by the Google Sheet.

**Running the show? Read [START-HERE.md](START-HERE.md).** It covers setup, every episode, the Sheet, images and fixes.

- **Kit:** <https://crossfiregg.github.io/NA-Report/>

## What's in here

| Path | What it is |
|---|---|
| `START-HERE.md` | The guide for whoever runs the show. |
| `index.html` | The graphics kit. Open it in a browser, or use it as the hosted page. |
| `images/` | Team logos, player photos and other images. Type a file name from here into a photo or logo cell in the Sheet. |
| `sheet/NA Report Sheet Tools.gs` | The Sheet script. Paste it into Extensions › Apps Script, save, then run NA Report › Set up tabs. |
| `sheet/NA Report Graphics Data.xlsx` | An older blank Sheet. For a fresh one, start with an empty Google Sheet, add the script and run Set up tabs. |
| `src/` | Source files used to rebuild `index.html` and the Sheet script. You don't need these to run the show. |

## Host it with GitHub Pages

1. In the repo, go to **Settings › Pages**.
2. Under **Source**, pick **Deploy from a branch**.
3. Pick `main` and `/ (root)`, then press **Save**.
4. After a few minutes the kit is live at `https://<your-username>.github.io/<repo-name>/`.

The kit already knows the NA Report Sheet. To use a different one, paste its link under **Settings › Google Sheet** in the kit.

## OBS

1. Open the hosted kit and go to **Settings › OBS setup**.
2. Press **Copy program link** and add it in OBS as a **Browser** source: untick **Local file**, paste it into **URL**, 1920 × 1080.
3. Press **Copy dock link** and add it under **Docks › Custom Browser Docks**.
4. Click graphics in the dock to put them on screen.

For vertical, set **Settings › Screen shape** to **9:16 Vertical** before copying the links, and use 1080 × 1920. Always copy links from the hosted page.

## Adding images

Upload images into the `images` folder in the repo. In the Sheet, type just the file name, like `sentinels.png`. Names must match exactly, including capital letters.

## Rebuilding (only if the source files change)

```
cd src
python build.py      # writes ../index.html
python make_gs.py    # writes ../sheet/NA Report Sheet Tools.gs
```
