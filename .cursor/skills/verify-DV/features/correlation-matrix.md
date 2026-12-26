# Correlation explorer

A viewer opens the correlation matrix and changes its ordering.

## Sub-features

- `corr-open` renders the matrix.
- `corr-sort` changes ordering via `select#sort_func`.

## How to get to it (user POV)

- Click `Correlation` on `board.html` (opens a new tab) or open `correlation.html` directly.

## Driving it with verify-web

- `$V browser goto /correlation.html`; `$V browser text h1` is `Correlation between each factors`; `$V browser eval "document.querySelectorAll('svg rect, svg path, svg circle').length"`; screenshot `corr-01`.
- Change `$V browser select '#sort_func' '<value>'` and compare.

## Gotchas

- The `Correlation` link opens a new tab; the driver stays on the original tab, so open `correlation.html` directly.
