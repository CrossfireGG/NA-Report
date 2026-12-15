# NA Report Graphics Kit

Show graphics for NA Report. Everything is driven by the Google Sheet.

## What's in here

| Path | What it is |
|---|---|
| `index.html` | The graphics kit. Open it in a browser, or use it as the hosted page. |
| `images/` | Team logos, player photos and other images. Type a file name from here into a photo or logo cell in the Sheet. |
| `sheet/NA Report Sheet Tools.gs` | The Sheet script. Paste it into Extensions › Apps Script, save, then run NA Report › Set up tabs. |
| `sheet/NA Report Graphics Data.xlsx` | A blank starting Sheet, if you ever need a fresh one. |
| `src/` | Source files used to rebuild `index.html` and the Sheet script. You don't need these to run the show. |

## Host it with GitHub Pages

1. Upload everything in this folder to the repo, keeping the folders as they are.
2. In the repo, go to **Settings › Pages**.
3. Under **Branch**, pick `main` and `/ (root)`, then press **Save**.
4. After a minute or two the kit is live at `https://<your-username>.github.io/<repo-name>/`.

The first time you open the hosted page, paste the Sheet link into the Data source box on the Setup page and press Load.

## OBS

Open the kit, pick a graphic and press **Copy OBS link**. In OBS, add a **Browser** source, untick **Local file** and paste the link into **URL**.

- 16:9: set the source to 1920 × 1080.
- Vertical: set the source to 1080 × 1920.

Copy the links from the hosted page, so OBS uses the hosted kit.

## Adding images

Upload images into the `images` folder in the repo. In the Sheet, type just the file name, like `sentinels.png`. Names must match exactly, including capital letters.

## Rebuilding (only if the source files change)

```
cd src
python3 build.py      # writes ../index.html
python3 make_gs.py    # writes ../sheet/NA Report Sheet Tools.gs
```
