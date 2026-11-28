# System Design & Interview Prep Workspace

A study workspace built around the best open-source interview prep repos.

## Start here: the Study Desk

**https://abifauzan.github.io/systemDesign101/**

An interactive 12-week plan (or 4-week fast track) with checkable tasks, links to rendered guides, and a 45-minute practice timer. Progress is saved in your browser. Use **Export progress** to back it up or move it to another device, and **Import progress** to load it.

To use it offline, open `index.html` in any browser.

To change the page, edit `study-desk.html`, then run `./scripts/build.sh` to regenerate `index.html`, then commit and push.

## Setting up on a new machine

```
git clone https://github.com/abifauzan/systemDesign101.git
cd systemDesign101
./scripts/setup.sh     # downloads the 10 reference repos into resources/ (~110 MB)
```

`resources/` is not committed; `setup.sh` recreates it.

## Layout

```
systemDesign101/
├── README.md            ← you are here
├── STUDY_PLAN.md        ← 12-week plan, with links into the cloned repos
├── PROGRESS.md          ← checklist; tick things off as you go
├── resources/           ← cloned repos (read-only reference; refresh with scripts/update.sh)
├── notes/               ← your own notes, in your own words
│   ├── system-design/
│   ├── payments/        ← fintech focus: idempotency, ledgers, reconciliation
│   ├── ml-systems/
│   └── coding/
├── designs/             ← one file per practice design (copy designs/_TEMPLATE.md)
├── behavioral/          ← STAR stories bank (behavioral/stories.md)
└── scripts/
    ├── setup.sh         ← download the reference repos into resources/
    ├── update.sh        ← git pull every repo in resources/
    ├── build.sh         ← regenerate index.html from study-desk.html
    └── new-design.sh    ← scaffold a new practice design from the template
```

## The resources

| Repo | Use it for | Entry point |
|---|---|---|
| system-design-primer | Core concepts + worked problems | [README](resources/system-design-primer/README.md) |
| system-design-101 (ByteByteGo) | ~400 short visual guides | [guides](resources/system-design-101/data/guides/) |
| awesome-system-design-resources | Curated articles/videos by topic | [README](resources/awesome-system-design-resources/README.md) |
| system-design-interview | Interview framework + company case links | [README](resources/system-design-interview/README.md) |
| awesome-scalability | Real-world scaling case studies | [README](resources/awesome-scalability/README.md) |
| engineering-blogs | Company engineering blogs | [README](resources/engineering-blogs/README.md) |
| machine-learning-systems-design | ML system design | [content](resources/machine-learning-systems-design/content/) |
| tech-interview-handbook | Whole-process guide: coding, behavioral, resume, negotiation | [contents](resources/tech-interview-handbook/apps/website/contents/) |
| coding-interview-university | CS fundamentals, for filling gaps | [README](resources/coding-interview-university/README.md) |
| front-end-interview-handbook | Frontend/full-stack interviews | [README](resources/front-end-interview-handbook/README.md) |

## How to use this

1. Open [STUDY_PLAN.md](STUDY_PLAN.md) and start at Week 1.
2. Read from `resources/`, and write what you learned in `notes/`. Summarizing in your own words is the part that sticks.
3. For every practice problem, run `./scripts/new-design.sh <name>` and work it in `designs/` under a timer (45 min) before you read the reference answer.
4. Add a STAR story to `behavioral/stories.md` every week.
5. Tick items in [PROGRESS.md](PROGRESS.md).

Tip: the tech-interview-handbook has a nicer website version at https://www.techinterviewhandbook.org, and the ByteByteGo guides render with images at https://bytebytego.com/guides.
