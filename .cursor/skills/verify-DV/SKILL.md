---
name: verify-DV
description: Serve the DV (data visualisation assignment) static D3 pages and drive them like a viewer in headless Chrome to prove a change works. Use after editing board.html, boxplot.html, correlation.html or the data files.
---

# Verify DV

`DV` is a 2020 data-visualisation assignment: `board.html` (dashboard `What are the factors that affect the popularity of an App`, buttons `All App bubble`, `App more then 1000M+`, `circlue bubble`, a category `select#filter`, and a link to `correlation.html`), `boxplot.html` (`Boxplot of Sentiment score by each category`), and `correlation.html` (`Correlation between each factors`, `select#sort_func`). Charts use D3 v3/v4 from CDN and CSV files in `data/`.

All commands run from the repo root. The driver is `.cursor/skills/verify-DV/scripts/verify-web.cjs` (Node 22+, no dependencies; browser commands need Chrome/Chromium, override with `CHROME=/path/to/chrome`). Run it with no arguments to list its commands. Settings (port, build, serve command, ready check) are in `.cursor/skills/verify-DV/verify.config.json`.

```bash
V=.cursor/skills/verify-DV/scripts/verify-web.cjs
```

Read `features/README.md` first, then the feature file for the behaviour you are proving.

## Launch

```bash
$V launch --port 4719 --evidence /tmp/verify-DV-evidence
```

- Serves the repository root with `python3 -m http.server <port> --bind 127.0.0.1`. Ready means `GET /board.html` returns 200.
- There is no index.html; open `/board.html`.

- Options: `--port` (default 4719), `--evidence` (default `/tmp/verify-DV-evidence`), `--no-build` (skip the build step and reuse the previous output).
- State (pids, port, evidence dir, HEAD at launch) is written to `${VERIFY_STATE:-/tmp/verify-DV-state.json}`. For a parallel run give each run its own `VERIFY_STATE`, port and evidence dir.
- `launch` refuses a port that already answers HTTP and a second launch while the state file's instance is alive. Never drive a server someone else started.

## Doctor

```bash
$V doctor
```

Read-only. Prints JSON and exits non-zero when the instance is not worth driving. Checks: server pid alive; `GET /` is 200; the port is owned by our server (`ss`); HEAD at launch vs HEAD now (relaunch after code changes when the server serves a build). Run it first whenever something looks off.

## Drive

```bash
$V browser goto [PATH]                 # open BASE_URL + PATH (resets any selected iframe)
$V browser click 'CSS'                 # real mouse click at the element's centre
$V browser fill 'CSS' 'text'           # focus, clear, type (inputs)
$V browser select 'CSS' 'value'        # choose an <option>
$V browser press Enter                 # Enter, Escape, Tab, Space, arrows, single keys
$V browser text [CSS]                  # visible text (default body)
$V browser aria [CSS]                  # roles/tags + accessible names
$V browser eval "JS expression"        # evaluate in the page, prints JSON
$V browser frame [CSS]                 # drive inside an <iframe> (default first iframe, same-origin only)
$V browser main                        # back to the top-level page
$V browser viewport 390 844            # resize (phone)
$V browser screenshot NAME             # -> <evidence>/NAME.png
$V browser console                     # console errors / uncaught exceptions so far
$V http GET /some/path                 # plain HTTP against the verification server
```

Stable handles: `board.html` buttons `button.button` (by text), `select#filter`, iframe `iframe[src="boxplot.html"]`; `correlation.html` `select#sort_func`.

Prefer clicking real controls over setting state. Use `browser aria` to find the accessible name before clicking.

## Evidence

```bash
$V evidence NAME.txt "$($V browser text)"
some-command | $V evidence transcript.txt
```

- Evidence goes to the `--evidence` directory (default `/tmp/verify-DV-evidence`), outside the run dir, so cleanup keeps it. The build log is saved there as `build.log`; `cleanup` also copies recorded console errors there as `console-errors.jsonl`.
- Proof standard: exercise the real user path (click the button, type in the search box), capture the action and the resulting state (screenshot before + after, plus visible text or a DOM value), and check side effects where there are any.
- Capture SVG element counts before and after changing a dataset/filter, plus screenshots.
- D3 and numeral load from CDNs; without network no chart renders. Report that as an environment failure.

## Cleanup

```bash
$V cleanup
```

Stops only the Chrome and server processes recorded by this run's `launch` (plus their children), deletes the run dir under `/tmp`, removes the state file, and reports whether anything is still alive or listening. It never deletes the evidence directory and lists the evidence files that remain. Never kill processes by name (`pkill chrome`, `pkill node`): other runs or agents share the machine.

## Helpers

- `.cursor/skills/verify-DV/scripts/verify-web.cjs` — executable Node script, the only helper. Commands: `launch`, `doctor`, `browser <goto|eval|click|click-at|fill|select|press|text|aria|screenshot|frame|main|console|viewport>`, `http`, `evidence`, `cleanup`, `status`.
- `.cursor/skills/verify-DV/verify.config.json` — app name, default port, build and serve commands, base path, ready check.
