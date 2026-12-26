# DV agent notes

Static site. See `.cursor/skills/verify-DV/SKILL.md`.

## Verification and guardrails

Before claiming a change is done, prove it with `.cursor/skills/verify-DV/SKILL.md` (evidence in `/tmp/verify-DV-evidence/`).

| Rule | Enforced by |
| --- | --- |
| Relative links, iframes, scripts, CSS and data files referenced by the pages exist (case-sensitive) | `node scripts/check-repo.mjs` (localRefs), run in CI |
| CSV paths loaded from JavaScript (`data/...csv`) exist | `scripts/check-repo.custom.mjs`, run in CI |
