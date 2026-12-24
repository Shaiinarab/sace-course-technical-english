# CE English — Technical English for Computer Engineering

A Persian-first, self-paced learning path for the English used in programming, documentation, debugging, Git/GitHub, collaboration and technical interviews.

**Project identity:** CE English is an independent SACE student-learning resource. It is not an official page or representative of Zand Institute or another institution.

**Live site:** https://shaiinarab.github.io/sace-course-technical-english/

## What the course teaches

Eight self-paced modules connect language practice to real engineering work:

1. Development environments, files, folders and terminal instructions.
2. Git, GitHub and technical instructions.
3. Reading documentation and understanding errors.
4. Writing useful technical questions and bug reports.
5. Listening to technical explanations and taking notes.
6. Explaining code and program behavior.
7. Professional collaboration, code review and pull requests.
8. Portfolio writing, project pitches and interviews.

Every module includes vocabulary, a language function, reading/listening/writing/speaking practice, seven small activities and a project artifact. The diagnostic contains 16 short multiple-choice questions. It is an orientation aid, not a standardized CEFR placement test.

## Technology

- TypeScript 7.1.2
- Vite 8.4.6
- Tailwind CSS 4.3.5
- Chart.js 4.6.3
- Node.js 24
- GitHub Pages static deployment

This repository is a static client-side application. It deliberately does not include htmx: there is no server endpoint to request HTML fragments from, and adding htmx would be an unused dependency. htmx 4.0.2 is used where it fits the Go-backed SACE Hub.

## Local development

Requirements: Node.js 24 and npm.

```bash
npm ci
npm run check
npm run typecheck
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

Vite's project base is /sace-course-technical-english/. Keep it aligned with the GitHub Pages repository path in vite.config.ts.

## Curriculum source

- src/data/weeks.json: the eight modules, outcomes, vocabulary and four-skill practice tasks.
- src/main.ts: application shell, diagnostic questions, progress tracking and vocabulary library.
- src/style.css: design system and responsive styling.
- public/fonts/: self-hosted Persian and Latin font assets.

Prefer authentic, current documentation and reproducible engineering tasks over isolated grammar worksheets. Add resource links with a source title and a clear purpose; do not add unverified or inaccessible links merely to make a module look full.

## Progress and privacy

Progress is stored in browser localStorage. There is no account, backend, telemetry or server-side learner profile. Clearing browser data removes local progress; use the JSON export/backup feature before clearing storage. Do not enter personal identifiers, passwords, API keys or private repository content into the course.

## Learning model

The course is self-paced. A learner should move forward when they can demonstrate the module outcome in their own words and produce the requested artifact. A completed checkbox is a record of activity, not proof of language proficiency.

For each module, produce at least one artifact that can be reviewed without AI: a README, issue, error explanation, code walkthrough, review comment, project summary or short spoken pitch.

## Deployment

The workflow in .github/workflows/deploy.yml builds and deploys dist/ through GitHub Pages.

1. Set repository Settings → Pages → Build and deployment → Source to GitHub Actions.
2. Push to main or run the deployment workflow.
3. Confirm the build and deploy jobs pass.
4. Visit the live site above.

The build uses npm ci so the committed package-lock.json is the dependency source of truth.

## SACE connections

This is an independent course repository. The shared discovery layer is [SACE Hub](https://shaiinarab.github.io/sace-hub/).

- [Everyday AI](https://shaiinarab.github.io/sace-roadmap-everyday-ai/)
- [Research skills](https://shaiinarab.github.io/sace-roadmap-research/)
- [Linux](https://shaiinarab.github.io/sace-roadmap-linux/)
- [Windows](https://shaiinarab.github.io/sace-roadmap-windows/)
- [Web3 and DeFi](https://shaiinarab.github.io/sace-roadmap-web3/)
- [Quantitative finance](https://shaiinarab.github.io/sace-roadmap-quant/)
- [FinTech](https://shaiinarab.github.io/sace-roadmap-fintech/)

## Learning with AI

AI should act as a conversation partner, critic and practice examiner—not as a replacement author. See AI-LEARNING.md for the course-specific policy and wants/README.md for open research tasks.

## License

The repository's application code is licensed under MIT. Third-party assets retain their respective licenses.
