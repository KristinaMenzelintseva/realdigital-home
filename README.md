# Real Digital home page

Static home page for realdigital.tw. Plain HTML, CSS and JavaScript: no build step and no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

| Path | What it is |
| --- | --- |
| `index.html` | All page content |
| `css/site.css` | Styles. Colours are variables at the top; the red is `--red` |
| `js/site.js` | Mobile menu, hero video pause, quote and project sliders, audit diagram |
| `img/`, `video/` | Images and the hero video from realdigital.tw |
| `img/map.svg` | Background map, drawn from public-domain Natural Earth data |
| `fonts/` | TeX Gyre Heros, used where the device has no Helvetica |

## Hosting

All paths are relative, so the folder works on any static host. For GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder.

The font licence is in `fonts/GUST-FONT-LICENSE.txt`. Client logos and product photos belong to their owners.
