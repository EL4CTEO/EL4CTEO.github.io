# EL4CTEO.github.io

Source for [el4cteo.github.io](https://el4cteo.github.io). GitHub Pages serves the repository root on main without a build step.

Run `python -m http.server 8000 --bind 127.0.0.1` from this directory for a local preview.

Edit the project list in `portfolio.js`. The first six entries appear on the home screen. The daily workflow in `.github/workflows/stats.yml` runs `scripts/update-stats.mjs` to refresh activity, stars, forks and licenses in `data.json`.
