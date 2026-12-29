# Technical English for Computer Engineering in 2026

**Task:** deep-research-2026  
**Checked:** 2026-12-25  
**Audience:** Iranian computer-engineering students with limited budget and no international payment card/KYC.

## Executive summary

The strongest course design is not generic grammar practice. It is repeated, authentic engineering communication:

**read documentation → ask a precise question → explain a system → write an issue → review a pull request → present a technical decision.**

The current repository already has a good foundation: eight self-paced modules, 16 diagnostic questions (two per module), explicit artifacts and a TypeScript/Vite site. Keep the assessment as an orientation tool, not a CEFR certificate or proof of proficiency.

**Access caveat:** the official pages below were checked on 2026-12-25. Availability from an Iranian network was not tested. Public documentation is generally readable without payment; GitHub Skills exercises require a GitHub account, and community/interactive features may require sign-in. Region access is OPEN unless explicitly confirmed.

## a) Ten free or low-cost resources

| Resource | Best use | Cost/account | Iran access | Checked |
|---|---|---|---|---|
| [Google Technical Writing One](https://developers.google.com/tech-writing/one) | Clear sentences, active voice, lists, audience and technical explanations | Free public course; no account required to read | OPEN | 2026-12-25 |
| [MIT Missing Semester](https://missing.csail.mit.edu/2020/course-shell/) | Shell, command-line tools, editors, Git and practical developer workflows | Free public lectures and notes; no account | OPEN | 2026-12-25 |
| [Linux man-pages](https://man7.org/linux/man-pages/) | Reading precise command and API documentation; learning concise technical vocabulary in context | Free public documentation; no account | OPEN | 2026-12-25 |
| [GitHub Skills — Introduction to GitHub](https://github.com/skills/introduction-to-github) | Learning repository, issue, branch, commit and pull-request vocabulary by doing | Free; GitHub account required for interactive exercises; no paid plan required | OPEN | 2026-12-25 |
| [GitHub Docs — Pull Requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests) | Reading and writing PR descriptions, reviews and change discussions | Free public documentation; no account to read | OPEN | 2026-12-25 |
| [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | Reading structured technical explanations, examples, terminology and API references | Free public documentation; no account | OPEN | 2026-12-25 |
| [Python Tutorial](https://docs.python.org/3/tutorial/) | Reading precise procedural explanations, examples and error-related terminology | Free public documentation; no account | OPEN | 2026-12-25 |
| [Stack Overflow — How to Ask](https://stackoverflow.com/help/how-to-ask) | Writing reproducible questions with context, expected/actual behavior and minimal examples | Free to read; account needed to post; no payment to learn the format | OPEN | 2026-12-25 |
| [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages) | Understanding communicative descriptors, mediation, interaction and proficiency bands | Free public framework; no account | OPEN | 2026-12-25 |
| [British Council LearnEnglish — Free Resources](https://learnenglish.britishcouncil.org/free-resources) | Listening, reading, writing, speaking, grammar and vocabulary practice by level | Learning materials free without an account; free account optional for interactive hub features | OPEN | 2026-12-25 |

### Optional local listening tool

[whisper.cpp](https://github.com/ggml-org/whisper.cpp) runs speech recognition locally, including CPU-only and quantized configurations. It can transcribe a student's recorded explanation without sending audio to a hosted API. It does **not** reliably grade pronunciation, accent or communication quality; use a human rubric for those. Model downloads and hardware requirements still apply.

### Recommended order

1. Google Technical Writing One for sentence-level clarity.
2. MIT Missing Semester and Linux man-pages for command-line language in context.
3. GitHub Skills, GitHub Docs and Stack Overflow for real developer communication.
4. MDN and Python docs for technical reading and explanation.
5. CEFR descriptors to define observable performance, not to label students from a short quiz.
6. British Council materials for general listening/reading support alongside engineering tasks.

## b) What changed since 2024

### 1. Technical English is increasingly practiced inside real workflows

The core professional artifacts remain stable: documentation, issues, commits, pull requests, code review, release notes and incident reports. AI tools make drafts faster, but they also make it easier to produce fluent text that is technically wrong. Students must learn to verify commands, versions, claims and citations against primary documentation.

### 2. AI-assisted writing is now a feedback tool, not a substitute author

A useful workflow is: write a first draft independently, ask AI to identify ambiguity or grammar patterns, accept only changes you understand, and preserve the original technical meaning. Students should be able to explain and defend their final text without AI.

### 3. Speech practice can be local

Local ASR such as whisper.cpp can turn a short spoken explanation into a transcript for review. This avoids dependence on a hosted speech API, but the transcript is not a pronunciation score. A human or peer rubric is still needed for intelligibility, pacing, technical accuracy and audience fit.

### 4. Documentation literacy matters more than isolated vocabulary lists

Current developer work expects students to move between man pages, API references, changelogs, GitHub issues, pull requests and version-specific docs. Teach students to identify the product version, platform, prerequisites, source date and exact command before copying instructions.

### 5. CEFR remains a framework, not a quick diagnostic

The CEFR Companion Volume provides descriptors for reception, production, interaction and mediation. The repository's 16-question self-check can suggest a starting module; it cannot assign a validated CEFR level or certify technical communication proficiency.

## c) Live-site and curriculum audit

### Live availability

The public GitHub Pages URL, https://shaiinarab.github.io/sace-course-technical-english/, was not accessible through the browser tool on 2026-12-25. The main-branch quality-check and deployment workflows both reported success on commit 3de14cb3506da30f44e22d9b02731ed02cb36a80. This verifies the GitHub Actions build/deploy result, not live HTTP availability from every network. Live status and Iran access remain OPEN.

### Repository content checked

- src/data/weeks.json contains eight modules with two resources per module.
- src/main.ts contains 16 diagnostic questions: two per module.
- scripts/check-curriculum.mjs validates the curriculum shape and diagnostic answer indexes.
- The README accurately describes eight self-paced modules and the 16-question orientation check.
- The main module sequence is coherent: Linux/CLI, Git, JavaScript, Python, listening, technical writing, asking/reviewing, and CEFR reflection.

### Issues found

1. **SIDEWAYS.md:** the relative paths ../../hub/sace-hub/07-roadmap/README.md and ../zand-researcher/ are workspace-relative and do not resolve from a clean clone. Replace them with canonical GitHub URLs for SACE Hub and the SACE Research roadmap.
2. **llms.txt:** it describes SACE as “Zand CE association” and says the site belongs to the association at Zand Institute. That is not an accurate project-identity statement. SACE is an independent student learning initiative; do not imply official institutional representation.
3. **index.html:** the meta description names Zand Institute as the owner/host identity. Remove that implication while preserving the independent SACE identity.
4. **Live-link status:** the repository sources are present and the deployment workflow succeeded, but the live Pages URL and region-specific access were not verified. Keep the wants link-audit task open.
5. **Module 5 listening:** a YouTube-based Computerphile resource may be unavailable on some networks. Add a downloadable transcript or a second non-video source as a fallback; do not make video playback the only path.
6. **Diagnostic language:** retain the two-question-per-module check, but label it as a suggested starting point. Do not call it a CEFR test, level certification or proficiency measurement.

No module needs a wholesale rewrite. The course structure is useful; the main gaps are identity/link hygiene, an offline listening fallback and clear limits on what the diagnostic can claim.

## d) Minimum portfolio that demonstrates real technical English

| Artifact | Minimum evidence | Review criteria |
|---|---|---|
| 1. Project README | Problem, prerequisites, setup, run, test, example and limitations | A new student can reproduce the project without asking its author |
| 2. Reproducible issue | Environment/version, steps, expected result, actual result, logs or minimal example | Another developer can reproduce or reject the report |
| 3. Pull request | Motivation, scope, implementation summary, tests, screenshots/output and risks | The author can explain every changed line and respond to review |
| 4. Technical explanation | 90–120 second spoken walkthrough of one design decision, with transcript | Accurate terminology, logical structure, intelligibility and honest limitations |
| 5. Release note or user guide | A concise change summary for a real user, plus a migration or usage example | Clear audience, no unsupported claims, actionable instructions |

A polished English essay unrelated to code is not enough. Each artifact should be attached to a real project and reviewed against a rubric.

## e) Five AI-assisted learning methods that preserve thinking

1. **Socratic tutor:** ask one question at a time about a paragraph or API. The model should wait for the student's answer before explaining.
2. **Minimal-edit reviewer:** submit an independently written README paragraph; request grammar/clarity comments without rewriting the entire text. The student accepts or rejects each edit and explains why.
3. **Issue and PR role-play:** the model acts as a maintainer and asks for missing reproduction steps, environment details, tests and risks. The student writes the final issue/PR.
4. **Listening loop:** record a 60–90 second explanation, transcribe locally with whisper.cpp, then compare the transcript with the intended message. Do not treat ASR confidence as an accent score.
5. **AI-free viva:** after each module, answer questions about the artifact, commands, version, failure mode and design decision without AI. The model can provide the rubric after the attempt.

Do not upload passwords, API keys, private source code, student records or confidential university material to public services.

## What to change in this repository

1. **SIDEWAYS.md:** [implemented on this branch] replace workspace-relative links with canonical GitHub URLs to SACE Hub and SACE Research.
2. **llms.txt:** [implemented on this branch] correct the project identity; remove “Zand CE association” and any claim of official institutional ownership.
3. **index.html:** [implemented on this branch] correct the meta description so it does not imply the institute owns or officially endorses the project.
4. **src/data/weeks.json:** add a non-video fallback to module 5 and attach purpose/context to each resource; keep the two-resource-per-module invariant.
5. **src/main.ts:** keep two questions per module, but describe the result as an orientation suggestion rather than a CEFR level.
6. **README.md:** explain that the quiz is not a CEFR test and that hosted practice services may be unavailable from Iran; no paid API or account should be a course prerequisite.
7. **wants/:** keep link-audit separate; the research report does not mark live HTTP status as verified.

## Primary sources and checked URLs

- Google Technical Writing One — https://developers.google.com/tech-writing/one
- MIT Missing Semester — https://missing.csail.mit.edu/2020/course-shell/
- Linux man-pages — https://man7.org/linux/man-pages/
- GitHub Skills — https://github.com/skills/introduction-to-github
- GitHub Pull Request documentation — https://docs.github.com/en/pull-requests/get-started/about-pull-requests
- MDN JavaScript Guide — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- Python Tutorial — https://docs.python.org/3/tutorial/
- Stack Overflow How to Ask — https://stackoverflow.com/help/how-to-ask
- CEFR Companion Volume — https://www.coe.int/en/web/common-european-framework-reference-languages
- British Council LearnEnglish free resources — https://learnenglish.britishcouncil.org/free-resources
- whisper.cpp — https://github.com/ggml-org/whisper.cpp
- SACE course site — https://shaiinarab.github.io/sace-course-technical-english/
- GitHub Actions — https://github.com/Shaiinarab/sace-course-technical-english/actions

**Status:** Research report complete. The live link audit, identity fixes and module-5 offline fallback remain separate implementation tasks.


## Implementation follow-up (2026-12-25)

The following documentation/identity fixes were applied on this branch and are pending PR review/merge:

- SIDEWAYS.md now links to canonical SACE Hub and SACE Research repositories instead of workspace-relative paths.
- llms.txt now describes SACE as an independent student-learning initiative, not an official representative of Zand Institute.
- index.html meta description no longer implies institutional ownership or endorsement.

The live Pages HTTP check, Iran-region access, module-5 offline listening fallback and complete outbound-link audit remain OPEN.
