---
type: AgentInstructions
okf_version: "0.3"
title: CE English | انگلیسی برای مهندسی کامپیوتر — agent instructions
description: Per-repo agent harness for sace-course-technical-english (Uni roadmap folder ce-english). Pointer-style; the Uni spine at ../../AGENTS.md and the sace-roadmap skill hold the standards.
tags: [sace, uni, instructions, okf, ce-english]
status: active
verified: 2026-12-11
---

# CE English | انگلیسی برای مهندسی کامپیوتر — agent instructions

Repo `sace-course-technical-english` (folder `roadmaps/ce-english/`, independent git clone — the Uni
workspace is not one repo, so there is no workspace-level undo here).

## Read first (pointers, do not rediscover)

- `../../AGENTS.md` — Uni spine: pathway standard, fonts standard, file/git safety.
- `../../README.md` — taxonomy authority (naming `sace-<kind>-<subject>`).
- `../../docs/2026-12-11-sace-status.md` — live state + checks actually run.
- `../../wants/wants.md` — things the owner must supply; never invent them.
- `../../.agents/skills/sace-roadmap/SKILL.md` — the sace-roadmap skill.

## Local quirks (verified 2026-12-11)

- SPECIAL — Vite SPA, not a static page: src/, public/, vite.config.ts, package.json; dist/ is build output. No assets/sace-pathway.css — pathway chrome does not apply here.
- Fonts: self-hosted copies already live in public/fonts/ (absolute base-path URLs). Known debt per Uni spine: src/style.css may still import Vazirmatn from Google Fonts — check before touching fonts.
- Verify: npm run build (or the repo's build script in package.json) before claiming anything renders.
## Safety (full rules in ../../AGENTS.md)

- Never hard-delete; never bulk `sed -i`; `write_file` replaces whole files —
  append via str_replace/python and `wc -l` after.
- Never print tokens/`.env` values. Push only on explicit ask, small commits, no force-push.
- `media/technofan/` (Uni root) belongs to another agent: top-level `ls` only.

## Verify (only what you touched)

- Run the repo-local check above; report honestly what ran and what did not —
  never claim a check that did not run.
- Frontmatter: every concept `.md` needs parseable YAML + non-empty `type`.
