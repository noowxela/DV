// DV: CSV files referenced as string literals in HTML/JS exist.
import fs from 'node:fs';
export default function ({ tracked, trackedSet, err }) {
  for (const f of tracked.filter(f => /\.(html?|js)$/.test(f))) {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/["']((?:data\/)?[\w.-]+\.csv)["']/g)) {
      if (!trackedSet.has(m[1])) err(f, `loads "${m[1]}" but that CSV is not tracked`);
    }
  }
}
