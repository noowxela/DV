# Bubble dashboard

A viewer switches the bubble chart between all apps, apps over 1000M+ and circle bubbles, and filters by category.

## Sub-features

- `bubble-all` shows all apps.
- `bubble-1000m` shows apps over 1000M+.
- `bubble-circle` shows circle packing.
- `bubble-filter` filters by category.

## How to get to it (user POV)

- Open `board.html`; click the buttons above the chart or use the category dropdown.

## Driving it with verify-web

- `$V browser goto /board.html`; `$V browser eval "document.querySelectorAll('svg circle').length"`; screenshot `bubble-01-all`.
- Click `App more then 1000M+` (mark by text as in other skills or use `button.button:nth-of-type(2)`); read the circle count again; screenshot `bubble-02-1000m`.

## Gotchas

- Charts load CSVs asynchronously; wait for circles before counting.
- Button labels contain typos (`more then`, `circlue`); use them as written.
