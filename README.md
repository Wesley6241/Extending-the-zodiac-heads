# Extending the zodiac heads

Haiyantang (Yuanmingyuan) bronze zodiac heads — interactive dispersal map demo and map dataset.

## Run locally

Open **`fountain-demo.html`** in a browser (or serve this folder with any static file server so asset paths resolve correctly). **`all-heads-map.html`** shows all twelve traces overlaid on one world map (linked from the landing page).

## Contents

- `fountain-demo.html` — landing + Leaflet map + timeline HUD  
- `all-heads-map.html` — combined map, all animals at once  
- `zodiac-traces.js` — shared stop/leg data used by both map pages  
- `zodiac-heads-map-data.en.json` / `zodiac-heads-map-data.json` — structured provenance-style data  
- `images/` — research images and `images/heads/` bronze thumbnails  
- `map-exhibit-narrative-and-merch-QR.txt` — exhibit / QR layer design note (English)

## GitHub Pages (optional)

In the repo **Settings → Pages**, set source to the `main` branch and, if needed, set the site root to `/` and open `fountain-demo.html` via the file path in the URL, or add an `index.html` that redirects to `fountain-demo.html`.
