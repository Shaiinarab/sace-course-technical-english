# AI-era Technical English for Computer Engineering Students

**Repository:** sace-course-technical-english  
**Reviewed:** 2026-12-25  
**Scope:** eight-module curriculum, diagnostic, AI-learning policy, and public learning resources.

## Executive findings

1. The course should be an **English-for-computer-engineering (ESP) practice path**, not a generic grammar course with technology vocabulary pasted on.
2. General English still matters. A study of Iranian computer-engineering undergraduates found that students needed more general English than highly specialized academic English, while also needing to read technical books, journal articles, programming websites, tutorials and forums. This is directly relevant to the intended audience, although the study is older (2011).
3. Use CEFR as a descriptor framework, not as a label generator. A two-question-per-module self-check cannot certify A2, B1 or B2. Any module bands in the repository should be marked provisional until reviewed against CEFR descriptors and learner evidence.
4. Authentic technical material should be central: official docs, GitHub issues and pull requests, man pages, code examples and short technical talks.
5. AI is most useful as a rehearsal partner for speaking, reading and writing. It should not author the learner's issue, README, resume or project pitch.
6. Assessment should require both an artifact and an AI-free explanation. A checkbox or AI-polished paragraph is not proof of proficiency.

## Evidence and limits

### Iranian computer-engineering context

Atai and Shoja's needs analysis of Iranian computer-engineering students found demand for general English alongside discipline-specific language. The observed target tasks included reading English textbooks, journal articles, programming websites, tutorials and forums. The study also highlights technical, semi-technical and general vocabulary, including ordinary words that take specialized meanings in computing.

This supports a balanced course: general language foundations first, then authentic engineering tasks. It does **not** justify assuming that every current student is A2 or B1, nor does it establish a universal list of Persian-speaker grammar errors.

### CEFR alignment

The Council of Europe's CEFR Companion Volume provides descriptors for reception, production, interaction, mediation and online interaction. Use those descriptors to define observable tasks, not to attach a CEFR label to a week without evidence.

Research on CEFR alignment in course descriptions warns that a level label can become cosmetic if task complexity and skill demands do not progress. A separate engineering-student descriptor study supplemented CEFR language descriptors with professional-use indicators. For this course, a useful descriptor should combine language ability with the engineering task.

**Recommendation:** add a provisional target band to each module, accompanied by a concrete performance descriptor. Mark all bands as design targets, not assessed learner levels.

### Authentic ESP material

A course-design paper for online English writing in computer science describes using authentic short texts, corpus tools and portfolio pieces. The key implication is to make learners work with real documents and produce durable writing, not only complete grammar exercises.

The current course already has useful tasks around Git, documentation, debugging, code explanation, collaboration and project pitches. The missing piece is a small curated resource set attached to each module, with a specific reading/listening task.

### AI-assisted language practice

Studies of AI-supported speaking and engineering ESP report promising results in structured interventions, but they do not prove that generic chatbot access improves every learner's English. One engineering role-play study used CEFR-aligned assessment; another engineering-student study reports limitations including novelty effects, accent sensitivity, superficial practice and privacy. Treat these as reasons to structure AI practice and retain human/AI-free checks.

A 2026 AI-integrated English curriculum study describes reflective logs, oral defenses and justification-based assignments. These are practical assessment patterns, not a universal rule. A separate 2026 course-integrated tutoring working paper reports negative effects in one specific implementation; it should be read as a warning against replacing student effort and instructor-designed learning with answer delivery.

### Persian-speaker error patterns

**Evidence gap:** the sources reviewed here do not support a reliable universal checklist of Persian-to-English transfer errors for this course. Do not copy error claims from Arabic-L1 studies and present them as Persian-L1 findings. Instead, collect anonymized examples from voluntary learner work, classify them with a language instructor, and update the error bank only after review.

## Recommended eight-module progression

The bands below are **provisional design targets**, not verified CEFR placements.

| Module | Language outcome | Authentic engineering task | Artifact | AI-free check | Provisional target |
|---|---|---|---|---|---|
| 1. Foundations and environment | Understand simple instructions, common verbs, files, folders and command sequences | Read a shell command's manual and explain it | README for a local development environment | Explain three commands without notes | A1–A2 |
| 2. Git and GitHub | Describe sequence, state and collaboration | Create a branch, commit and pull request | Short change log and PR description | Explain working tree, commit and remote | A2 |
| 3. Documentation and errors | Scan a technical page and paraphrase an instruction | Read official MDN/Python documentation and interpret an error | Ten-term bilingual glossary with simple English definitions | Summarize one documentation paragraph | A2–B1 |
| 4. Technical questions | Describe a reproducible problem and ask for help politely | Write a complete issue with expected/actual behavior | Reproducible bug report | Explain the reproduction steps orally | A2–B1 |
| 5. Technical listening | Identify main ideas, sequence and supporting details | Listen to a short lecture or engineering explanation | Listening notes and 80–120 word summary | Retell the main idea without transcript | A2–B1 |
| 6. Code explanation | Explain inputs, outputs, control flow and edge cases | Walk through a function or small algorithm | 60–90 second code walkthrough | Explain the function with the editor closed | B1 |
| 7. Collaboration and review | Give specific, respectful feedback and justify a suggestion | Review a small diff and discuss a pull request | Review comment and PR summary | Defend one review suggestion | B1–B2 |
| 8. Portfolio and interview | Present a project, personal contribution and evidence | Prepare a README, resume bullets and project pitch | Portfolio README and 90-second pitch | Deliver the pitch and answer three follow-up questions | B1–B2 |

Do not force all students through the same pace. A learner may need more time on general English or reading before moving to professional speaking tasks.

## Curated public resources

The resources below are public documentation or learning materials. URLs were checked through public search on 2026-12-25; **actual access from Iran has not been tested**. Do not describe a resource as region-accessible until someone tests it on the intended network.

| Module | Resource | URL | Cost / access note | Suggested task |
|---|---|---|---|---|
| 1 | MIT Missing Semester — Shell Tools | https://missing.csail.mit.edu/2020/course-shell/ | Public course; regional access OPEN | Read a command example and explain its input/output |
| 1 | Linux man-pages project | https://man7.org/linux/man-pages/ | Public reference | Compare NAME, SYNOPSIS and DESCRIPTION |
| 2 | GitHub Skills — Introduction to GitHub | https://github.com/skills/introduction-to-github | Free interactive exercise | Complete a branch/commit/PR exercise |
| 2 | GitHub Docs — About pull requests | https://docs.github.com/en/pull-requests/get-started/about-pull-requests | Public docs | Explain the PR lifecycle in five sentences |
| 3 | MDN — JavaScript Guide | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide | Public docs | Paraphrase a language feature |
| 3 | Python Tutorial | https://docs.python.org/3/tutorial/ | Public docs | Read one example and identify the key verbs |
| 4 | Stack Overflow — How to ask a good question | https://stackoverflow.com/help/how-to-ask | Public help page | Rewrite a vague question into a reproducible report |
| 4 | GitHub Docs — Creating an issue | https://docs.github.com/en/issues/tracking-your-work-with-issues/creating-an-issue | Public docs | Convert the report into an actionable issue |
| 5 | MIT OpenCourseWare — Introduction to Algorithms videos | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-videos/ | Public course; regional access OPEN | Take notes from a short lecture segment |
| 5 | Computerphile | https://www.youtube.com/@Computerphile | Public channel; regional video access OPEN | Retell one technical explanation |
| 6 | Google — Technical Writing One | https://developers.google.com/tech-writing/one | Public course | Revise a code explanation for clarity and terminology |
| 7 | GitHub Docs — Reviewing proposed changes | https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request | Public docs | Write one specific, respectful review comment |
| 8 | GitHub Docs — Managing your profile README | https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme | Public docs | Build a project portfolio README |
| All | Council of Europe — CEFR Companion Volume | https://www.coe.int/en/web/education/newsroom/-/asset_publisher/fkf5o6A9gZZK/content/id/63912058 | Public publication/PDF; regional access OPEN | Select task-specific descriptors for speaking and writing |

## How to use AI without outsourcing learning

For each module, use the prompt stored with that module in src/data/weeks.json. The prompt should:

- ask one question at a time;
- require the learner's first attempt before giving feedback;
- correct only important language errors;
- separate language feedback from technical correctness;
- point to official documentation for technical claims;
- avoid writing the learner's final artifact.

Keep a short AI-use log:

- what the learner tried before AI;
- what AI suggested;
- what the learner changed or rejected;
- how the claim was verified;
- what the learner can now explain without AI.

Do not upload passwords, API keys, private repository code or personal identifiers.

## Repository-specific changes

### src/data/weeks.json

Add to every module:

- targetBand and a note that the band is provisional;
- two or more official/public resources with title, URL and purpose;
- one artifact that can be reviewed;
- one AI-free check;
- one module-specific AI prompt.

The data should remain the canonical curriculum source. Do not duplicate resource lists in README or main.ts.

### src/main.ts

Render the resource list, artifact, AI-free check, provisional CEFR target and module-specific AI prompt from weeks.json. Escape all content before inserting HTML. External links should use safe HTTPS URLs and rel="noopener noreferrer".

### Diagnostic

The 16-question diagnostic has only two questions per module. Treat it as a rough starting-point suggestion, not a CEFR test. Validate all answer keys with a second reviewer. Keep the result wording honest and provide a retake path.

### README.md

State the independent SACE identity, eight-module scope, static deployment, localStorage behavior and the non-standardized nature of the diagnostic. Avoid promising that completing the course guarantees a CEFR level or employment outcome.

### AI-LEARNING.md

Keep research caveats, course-specific prompts, privacy rules, AI-use declaration and AI-free verification. Do not quote a single study as proof that all AI tutors help or harm language learning.

## Implementation order

1. Add authentic links, artifacts, AI-free checks and module-specific prompts to weeks.json.
2. Render those fields in weekCard() and check RTL/English link layout.
3. Correct the diagnostic answer key and make its result a starting-point suggestion rather than a proficiency claim.
4. Add a short reflective log and oral defense to the learner's portfolio workflow.
5. Pilot the sequence with a small voluntary student group; review work samples with an English instructor before fixing CEFR targets.
6. Revise vocabulary and grammar based on observed learner errors, not assumptions about Persian speakers.

## Unknowns

- **OPEN:** access to every public resource from the actual Iranian student network.
- **OPEN:** the current cohort's CEFR distribution; no representative placement data was supplied.
- **OPEN:** which grammar or pronunciation errors are most frequent among this specific cohort.
- **OPEN:** whether students can reliably use AI voice features on their devices and networks.
- **OPEN:** no local pilot has validated the proposed CEFR bands or assessment rubric.

## Research references

1. Atai, M. R., & Shoja, L. (2011). A Triangulated Study of Academic Language Needs of Iranian Students of Computer Engineering: Are the Courses on Track? RELC Journal. https://doi.org/10.1177/0033688211419392
2. Hobbs-Koch, P., Gahman, P., & Rebenko, M. (2023). Planning and Developing an Online English Writing Course for Computer Science: A Practical Guide. https://doi.org/10.22190/jtesap230425028h
3. Bazhutina, M. M., & Tsepilova, A. V. (2024). The Development of CEFR-Based Descriptors for Assessing Engineering Students' Integrative ESP Competence. ESP Today. https://doi.org/10.18485/esptoday.2024.12.1.5
4. Manipatruni, V. R., et al. (2026). Enhancing Engineering Students' English-Speaking Skills via Role-plays through Google Gemini 2.5 Flash in Practice and CEFR in Assessment. Arab World English Journal. https://doi.org/10.24093/awej/vol17no1.25
5. Kapse, M., & Bonsale, G. (2026). Role of artificial intelligence in enhancing English language proficiency among engineering students: opportunities, challenges, and pedagogical shifts. Interactive Learning Environments. https://doi.org/10.1080/10494820.2026.2706560
6. Alghamdi, M. A., & Ahmed, S. N. (2026). Evaluation of an AI-integrated English communication curriculum intervention in Saudi Arabia. Discover Education. https://doi.org/10.1007/s44217-026-01508-8
7. Elia, F. (2026). Mapping student levels using the CEFR as a first step in developing English language materials. https://doi.org/10.58487/akrabjuara.v11i1.2755
8. Para, C., & Kaewphanngam, C. (2026). CEFR alignment in general education English course descriptions at Thailand's research universities. https://doi.org/10.11591/ijere.v15i6.38987

**Research workspace:** https://consensus.app/search/research-a-practical-2026-technical-english-curric/Ro-QMUpmTw-RTSH5mATbmw/
