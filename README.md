# Portfolio — Soumyadeep Dolui

Static portfolio site for [Soumyadeep Dolui](https://soumyadeepxd.github.io/portfolio/), built with plain HTML, CSS, and JavaScript (zero build step, zero runtime dependencies).

## Where to Edit Content

- **Projects (`data/projects.js`)**: Edit `window.PROJECTS`. Each entry has `name`, `tagline`, `description`, `tags[]`, `useCase`, `metric`, `repoUrl`, `demoUrl`, `status` (`"shipped"` or `"in progress"`), and `hue`.
  - The Work heading (`N builds, shipped.`) automatically counts entries where `status === 'shipped'`.
  - Search for `TODO(me)` in `data/projects.js` to fill in real metrics and confirm `Meeting Intelligence`.
- **Personality, Bio, Links & Clock (`data/profile.js`)**: Edit `window.PROFILE` and `window.PROFILE.personality`:
  - `personality.aboutMe`: 3–4 line "About me" block near the Craft section (marked `TODO(me)` — rewrite in your own words).
  - `personality.greetings`: Time-based greetings shown on the first screen (`"good morning,"`, `"good evening,"`, `"still up? me too."`).
  - `personality.footerClock`: City (`"Kolkata"`) and suffix (`"Made with chai."`) rendered with `Intl.DateTimeFormat` (`timeZone: 'Asia/Kolkata'`).
  - `personality.photo`: Path/alt for the optional portrait in the first screen.
  - `personality.tabHiddenTitle`: `document.title` when the browser tab is hidden (`"come back, still building…"`).
- **Resume (`assets/resume.pdf`)**: Drop your real resume PDF at `assets/resume.pdf` (currently a placeholder PDF). Both Resume buttons (first screen and Contact section) link there in a new tab (`rel="noopener"`).
- **Photo (`assets/photo.jpg` / `data/photo-data.js`)**:
  - Replace `assets/photo.jpg` with your circular/rounded portrait for the first screen. If `assets/photo.jpg` is missing, the `<img>` hides itself automatically via `onerror`.
  - To update the 3D dot-matrix portrait canvas, replace `assets/me.png` (or `assets/photo.jpg`) and run `node tools/photo-to-js.js assets/me.png` to regenerate `data/photo-data.js`.
- **Stats Snapshot (`data/stats.js`)**: Auto-generated snapshot of GitHub contributions and LeetCode submissions used for instant rendering without waiting on third-party APIs.

## Running the Stats Script Locally

Requires **Node.js 18+** (uses built-in `fetch`, no npm packages required):

```bash
node tools/fetch-stats.js
```

This fetches:
1. GitHub contributions (`https://github-contributions-api.jogruber.de/v4/SoumyadeepXD?y=last`) and public repo count (`https://api.github.com/users/SoumyadeepXD`).
2. LeetCode submission calendar and solved difficulty counts via `POST https://leetcode.com/graphql`.

If any request fails, the script prints an error and **preserves the previous `data/stats.js`** instead of overwriting it.

On page load, `index.html` renders both calendars immediately from `data/stats.js`, then attempts a 5-second background refresh for GitHub only (skipping LeetCode live fetch because its API blocks browser CORS).

## GitHub Actions Auto-Update (`.github/workflows/update-stats.yml`)

- Runs daily at `02:00 UTC` (`cron: '0 2 * * *'`) and on manual `workflow_dispatch`.
- Executes `node tools/fetch-stats.js` with `permissions: contents: write`.
- Commits and pushes `data/stats.js` using the default `GITHUB_TOKEN` only when the snapshot has changed.

## Preview Locally

Serve the repository over HTTP (avoid `file://` so scripts and assets behave identically to GitHub Pages):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
