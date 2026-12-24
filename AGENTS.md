# Agent instructions — CE English

## Project identity

This repository is the independent SACE course "CE English — Technical English for Computer Engineering". It is not an official page or representative of Zand Institute or another institution.

## Canonical sources

- src/data/weeks.json: the eight-module curriculum, vocabulary and weekly practice.
- src/main.ts: application behavior and diagnostic question bank.
- src/style.css: visual system and responsive layout.
- public/fonts/: self-hosted font files.
- wants/README.md and wants/wants.json: research and content task contract.

Do not create a second curriculum copy in README or application code. Update the canonical source and its rendered presentation together.

## Stack and deployment

- Node.js 24
- TypeScript 7.1.2
- Vite 8.4.6
- Tailwind CSS 4.3.5
- Chart.js 4.6.3
- GitHub Pages; Vite base path is /sace-course-technical-english/

This is a static client-side application. Do not add a server dependency or htmx unless a real HTTP endpoint and a concrete progressive-enhancement use case are introduced. The Go/htmx stack belongs to the SACE Hub.

Use npm ci for reproducible installs. Before claiming a build passed, run npm run check, npm run typecheck and npm run build or inspect the corresponding successful GitHub Actions run.

## UX and content standards

- Preserve Persian RTL and correct isolation of English terms, code, URLs and numbers.
- Prefer CSS logical properties and semantic HTML.
- Support keyboard navigation, visible focus, screen-reader status announcements and reduced motion.
- Use self-hosted assets where practical; do not add remote font imports or runtime CDN dependencies without a documented reason.
- Keep module outcomes observable through learner-created artifacts.
- Distinguish self-assessment from standardized CEFR placement or certified proficiency.
- Every diagnostic question must have a verified answer key. A second reviewer should check new items.
- Use authentic, maintained technical documentation; cite the source and explain what the learner should extract from it.
- Avoid filler, inflated claims, fake statistics and generic AI-generated prose.

## Privacy and safety

- Learner state is local to the browser. Do not introduce analytics, accounts or remote storage without a separate privacy decision.
- Never commit passwords, tokens, private student data or personal identifiers.
- Do not encourage learners to paste secrets or private code into public AI tools.

## Research task contract

Before filling a wants item, read this file, README.md, AI-LEARNING.md and wants/README.md. Claim one open item, write only to its declared target_path, cite primary sources with access dates, then update wants/wants.json and wants/README.md. Mark unverified availability or cost as OPEN. Do not edit product code as part of a research-only item.
