# CE English

**English Self-Learning Roadmap for Computer Engineering Students**

A Persian-first, mobile-friendly static learning companion for practical English used in programming, documentation, debugging, Git/GitHub, collaboration and technical interviews. Designed for Zand Institute of Higher Education, Shiraz.

**Live site:** https://shaiinarab.github.io/sace-course-technical-english/

## Features

- Self-paced modular roadmap with practical tasks, vocabulary, four language skills and mini-projects.
- Onboarding for self-reported level and available study time.
- Optional focus timer and adjustable practice sessions.
- Searchable technical vocabulary and practical writing tasks.
- Local progress dashboard, module completion and JSON backup/export.
- RTL Persian interface, responsive layout and light/dark theme.

## Local development

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run typecheck
npm run build
npm run preview
```

Vite uses the GitHub Pages project base `/ce-english/`. Keep this base path unless hosting changes.

## Curriculum content

- `src/data/weeks.json`: ordered learning modules, technical topics, four-skill tasks, vocabulary and practice ideas (the filename is retained for compatibility).
- Add vocabulary to each week's `vocab` array; the vocabulary library is generated from that data.
- Prefer authentic documentation, reproducible tasks and student-created artifacts over grammar worksheets without technical context.

## Deployment

The workflow at `.github/workflows/deploy.yml` builds on pushes to `main` and deploys `dist/` using GitHub Pages artifacts.

1. Open repository Settings → Pages.
2. Set Build and deployment → Source to **GitHub Actions**.
3. Push to `main` or run the workflow manually.
4. Confirm the build and deploy jobs pass in Actions.
5. Visit https://shaiinarab.github.io/sace-course-technical-english/.

## Learning model

Progress is self-paced. Choose one module at a time, adjust practice frequency to your availability, and move forward when you can demonstrate the module outcome. There is no weekly deadline or fixed completion period.

## Privacy and limitations

Learner progress is stored in browser `localStorage`; no account or backend is used. Clearing browser data removes local progress, so export a JSON backup periodically. The onboarding level is self-reported, not a validated placement test. Listening tasks use learner-selected free videos; no copyrighted media is bundled. HTMX 4.0.2 is pinned as a dependency for future progressive enhancement; current interactions use native browser APIs to keep GitHub Pages independent of a server.

## فارسی: شروع سریع

۱. سطح فعلی و زمان قابل‌تعهدتان را انتخاب کنید. ۲. ماژول مناسب را شروع کنید. ۳. فعالیت‌ها را علامت بزنید؛ پیشرفت روی همین مرورگر ذخیره می‌شود. ۴. پس از ساخت خروجی، آن را در GitHub مستند کنید و با بازخورد به ماژول بعدی بروید. برای نگهداری پیشرفت، از داشبورد فایل JSON پشتیبان بگیرید.

## License

MIT. See [LICENSE](LICENSE).


## اتصال به اکوسیستم SACE

این مسیر مستقل است، اما از هسته مشترک مهارت‌ها و معیارهای تحویل در [SACE Hub](https://shaiinarab.github.io/sace-hub/) و [معماری یادگیری میان‌رشته‌ای](https://github.com/Shaiinarab/sace-hub/blob/main/06-research/learning-architecture.md) پیروی می‌کند.

- [Everyday AI — AI & Agent Engineering](https://shaiinarab.github.io/sace-roadmap-everyday-ai/)
- [Zand Researcher — Research Skills](https://shaiinarab.github.io/sace-roadmap-research/)
- [CE English — Technical English](https://shaiinarab.github.io/sace-course-technical-english/)
- [Web3 & DeFi Roadmap](https://shaiinarab.github.io/sace-roadmap-web3/)
- [Quantitative Finance Roadmap](https://shaiinarab.github.io/sace-roadmap-quant/)
- [FinTech Roadmap](https://shaiinarab.github.io/sace-roadmap-fintech/)

تیم‌های پروژه بر اساس مساله شکل می‌گیرند؛ دانشجوها می‌توانند از چند مسیر عضو بگیرند و با Project Brief، interfaceهای روشن و بازبینی همتا همکاری کنند.

## یادگیری در عصر هوش مصنوعی

- `AI-LEARNING.md` — راهنمای یادگیری با هوش مصنوعی به عنوان معلم و منتقد، نه ماشین جواب.
- `wants/README.md` — کارهای باز پژوهشی و محتوایی؛ هر دستیار هوش مصنوعی با دسترسی وب می‌تواند آن‌ها را پر کند.
- `wants/wants.json` — همان کارها به شکل ماشین‌خوان.
- `llms.txt` — نقشه کوتاه سایت برای دستیارهای هوش مصنوعی.
