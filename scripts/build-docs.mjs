#!/usr/bin/env node
// Builds the documentation site into docs/ from docs-src/chapters/*.html.
// Each chapter file starts with a JSON comment: <!-- {"title":"…","part":"…","summary":"…","minutes":20} -->
// Usage: node scripts/build-docs.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "docs-src", "chapters");
const outDir = path.join(root, "docs");
const assetsSrc = path.join(root, "docs-src", "assets");
const SITE = "System Design & Coding Handbook";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<pre[\s\S]*?<\/pre>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
const slugify = (s) => strip(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".html")).sort();
const chapters = files.map((f, i) => {
  const raw = fs.readFileSync(path.join(srcDir, f), "utf8");
  const m = raw.match(/^<!--\s*(\{[\s\S]*?\})\s*-->/);
  if (!m) throw new Error(`Missing front matter in ${f}`);
  const meta = JSON.parse(m[1]);
  let body = raw.slice(m[0].length);
  const used = new Set();
  const sections = [];
  body = body.replace(/<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/g, (all, lvl, attrs = "", inner) => {
    let id = (attrs.match(/id="([^"]+)"/) || [])[1];
    if (!id) { id = slugify(inner) || "s"; let n = 2; while (used.has(id)) id = `${slugify(inner)}-${n++}`; }
    used.add(id);
    sections.push({ lvl: +lvl, id, heading: strip(inner) });
    return `<h${lvl} id="${id}"${attrs.replace(/\sid="[^"]*"/, "")}>${inner}</h${lvl}>`;
  });
  const slug = f.replace(/^\d+-/, "").replace(/\.html$/, "");
  const num = String(i + 1).padStart(2, "0");
  return { ...meta, file: f, slug, num, body, sections };
});

const parts = [];
for (const c of chapters) {
  let p = parts.find((x) => x.name === c.part);
  if (!p) parts.push((p = { name: c.part, chapters: [] }));
  p.chapters.push(c);
}

function nav(current) {
  return parts.map((p) => `
    <div class="nav-part">${esc(p.name)}</div>
    ${p.chapters.map((c) => `<a class="nav-link${current === c.slug ? " active" : ""}" href="${c.slug}.html" data-slug="${c.slug}"${current === c.slug ? ' aria-current="page"' : ""}><span class="nav-num">${c.num}</span><span class="nav-title">${esc(c.title)}</span><span class="nav-check" aria-hidden="true"></span></a>`).join("")}`).join("");
}

function shell({ title, slug, main, toc }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-slug="${slug}">
<header class="topbar">
  <button class="menu-btn" id="menu-btn" type="button" aria-label="Open chapter list" aria-expanded="false">☰</button>
  <a class="brand" href="index.html">${esc(SITE)}</a>
  <div class="search">
    <input id="search" type="search" placeholder="Search the handbook" autocomplete="off" aria-label="Search the handbook">
    <div class="search-results" id="search-results" hidden></div>
  </div>
</header>
<div class="layout">
  <nav class="sidebar" id="sidebar" aria-label="Chapters">
    <a class="nav-home${slug === "index" ? " active" : ""}" href="index.html">Home: learning path</a>
    ${nav(slug)}
  </nav>
  <main class="content" id="content">${main}</main>
  <aside class="toc" aria-label="On this page">${toc || ""}</aside>
</div>
<script src="assets/search-index.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(outDir, "assets"), { recursive: true });
for (const a of fs.readdirSync(assetsSrc)) fs.copyFileSync(path.join(assetsSrc, a), path.join(outDir, "assets", a));

chapters.forEach((c, i) => {
  const prev = chapters[i - 1], next = chapters[i + 1];
  const tocItems = c.sections.map((s) => `<a class="toc-l${s.lvl}" href="#${s.id}">${esc(s.heading)}</a>`).join("");
  const main = `
<article class="chapter">
  <div class="eyebrow">Chapter ${c.num} · ${esc(c.part)} · about ${c.minutes} min</div>
  <h1>${esc(c.title)}</h1>
  <p class="lede">${esc(c.summary)}</p>
  ${c.body}
  <div class="chapter-end">
    <button class="done-btn" id="done-btn" type="button" data-slug="${c.slug}">Mark this chapter as done</button>
  </div>
  <nav class="pager" aria-label="Previous and next chapter">
    ${prev ? `<a class="pager-prev" href="${prev.slug}.html"><small>Previous</small>${esc(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a class="pager-next" href="${next.slug}.html"><small>Next</small>${esc(next.title)}</a>` : "<span></span>"}
  </nav>
</article>`;
  const toc = tocItems ? `<div class="toc-h">On this page</div>${tocItems}` : "";
  fs.writeFileSync(path.join(outDir, `${c.slug}.html`), shell({ title: `${c.title} · ${SITE}`, slug: c.slug, main, toc }));
});

// Home page
const totalMin = chapters.reduce((s, c) => s + (c.minutes || 0), 0);
const home = `
<article class="home">
  <div class="eyebrow">${chapters.length} chapters · about ${Math.round(totalMin / 60)} hours of reading · code in JavaScript</div>
  <h1>System Design &amp; Coding Handbook</h1>
  <p class="lede">A self-contained course for senior engineering interviews, with a focus on finance and banking systems. Everything you need is on these pages: explanations, diagrams, runnable JavaScript, and questions to check yourself.</p>
  <div class="home-progress">
    <div class="hp-row"><span>Your progress</span><span><b id="hp-n">0</b> of <b>${chapters.length}</b> chapters done</span></div>
    <div class="bar"><i id="hp-bar"></i></div>
    <a class="continue" id="continue" href="${chapters[0].slug}.html">Start with chapter 01</a>
  </div>
  <section class="how">
    <h2 id="how-to-use">How to use this handbook</h2>
    <ul>
      <li><b>Go in order the first time.</b> Each chapter builds on the ones before it. The finance part assumes you have read the building blocks.</li>
      <li><b>Run the code.</b> Code blocks with a <span class="kbd">Run</span> button execute in your browser and print their output below. Change the code and run it again.</li>
      <li><b>Answer the questions at the end of each chapter</b> before opening the answers. If you can't answer one, reread that section.</li>
      <li><b>Practice the case studies out loud with a 45-minute timer.</b> Reading a design is not the same as producing one under time pressure.</li>
      <li><b>Pace:</b> about two chapters a week alongside daily coding practice gets you through in 12 to 14 weeks. If your interview is sooner, read chapters 01, 05–07, 10, then the whole finance part and case studies.</li>
    </ul>
  </section>
  ${parts.map((p) => `
  <section class="part">
    <h2 id="${slugify(p.name)}">${esc(p.name)}</h2>
    <div class="cards">
      ${p.chapters.map((c) => `<a class="card" href="${c.slug}.html" data-slug="${c.slug}"><span class="card-num">${c.num}</span><span class="card-title">${esc(c.title)}</span><span class="card-sum">${esc(c.summary)}</span><span class="card-min">${c.minutes} min<span class="card-done">Done</span></span></a>`).join("")}
    </div>
  </section>`).join("")}
</article>`;
fs.writeFileSync(path.join(outDir, "index.html"), shell({ title: SITE, slug: "index", main: home }));

// Search index (a script, so search also works when opened from disk)
const index = chapters.map((c) => {
  const chunks = [];
  const re = /<h[23] id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23] id=|$)/g;
  let m;
  const pre = c.body.split(/<h[23] id=/)[0];
  chunks.push({ id: "", h: c.title, t: strip(pre).slice(0, 600) });
  while ((m = re.exec(c.body))) chunks.push({ id: m[1], h: strip(m[2]), t: strip(m[3]).slice(0, 600) });
  return { s: c.slug, n: c.num, title: c.title, chunks };
});
fs.writeFileSync(path.join(outDir, "assets", "search-index.js"), "window.SEARCH_INDEX=" + JSON.stringify(index) + ";\nwindow.CHAPTERS=" + JSON.stringify(chapters.map((c) => ({ s: c.slug, n: c.num, t: c.title }))) + ";\n");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
console.log(`Built ${chapters.length} chapters into ${path.relative(root, outDir)}/`);
