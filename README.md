# Soumyadeep Dolui — 3D Spatial Portfolio

An interactive 3D Z-tunnel personal portfolio built with plain HTML, CSS, and JavaScript (no frameworks, no build step).

## Features
- **3D Z-Axis Tunnel Navigation**: Native scroll drives flight along the Z-axis across five chambers (**Arrival**, **Craft**, **Work**, **Proof**, **Contact**) with angled 3D philosophy panels mounted along the corridor walls.
- **Square Dot-Matrix Portrait Morph**: Samples `soumyadeepdope.png` (`data/photo-data.js` / `assets/me.png`) into crisp monochrome square dots that bloom with colour on hover and scatter into 3D tunnel stars while scrolling before reassembling on the Contact page.
- **3D Orbital Stack & 7 Shipped Builds**: Spatial skill cloud and fanned 3D holographic project deck backed by real GitHub repositories (`Aegis Shield`, `VAPA`, `Vyapar Gate`, `SentixAI`, `TableQR`, `SentryPi`, `MEDIBOT`).
- **Live Proof of Work**: Real-time **GitHub** and **LeetCode** (`@SoumyadeepXD`) green-dot contribution/submission heatmaps.

## Run locally
- Open `index.html` directly in a browser, or run `python3 -m http.server 8000` and open `http://localhost:8000`.

## Updating assets
- **Portrait**: Replace `assets/me.png` (or run `node tools/photo-to-js.js path/to/photo.png` to regenerate `data/photo-data.js`).
- **Resume**: Replace `assets/resume.pdf` with your resume PDF.
