# EL4CTEO.github.io

Source for [el4cteo.github.io](https://el4cteo.github.io). GitHub Pages serves the repository root on main without a build step.

Run `python -m http.server 8000 --bind 127.0.0.1` from this directory for a local preview.

The projects and their texts are in `index.html`. Numbers marked with `data-star` are filled in from `data.json`, which the daily workflow in `.github/workflows/stats.yml` refreshes with `scripts/update-stats.mjs`.

The typeface is Manrope, under the licence in `fonts/OFL.txt`.
