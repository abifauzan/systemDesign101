/* Handbook behaviour: code highlighting, Run buttons, copy, progress, search, mobile menu, TOC highlight. No dependencies. */
(function () {
  "use strict";
  var KEY = "sd-handbook-done-v1";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  var done = load();
  var esc = function (s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };

  /* ---------- JavaScript highlighter ---------- */
  var KW = "await async break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new null of return static super switch this throw true false try typeof undefined var void while yield get set";
  var kwSet = {}; KW.split(" ").forEach(function (k) { kwSet[k] = 1; });
  var TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|\$\{[^}]*\}|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d[\d_]*(?:\.\d+)?n?\b)|([A-Za-z_$][\w$]*)(\s*\()?/g;
  function highlight(src) {
    var out = "", last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="tk-com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tk-str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tk-num">' + esc(m[3]) + "</span>";
      else if (m[4]) {
        if (kwSet[m[4]]) out += '<span class="tk-kw">' + m[4] + "</span>" + (m[5] ? esc(m[5]) : "");
        else if (m[5]) out += '<span class="tk-fn">' + m[4] + "</span>" + esc(m[5]);
        else out += m[4];
      }
      last = TOKEN.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  /* ---------- Run JavaScript in the page ---------- */
  function fmt(v) {
    if (typeof v === "string") return v;
    if (typeof v === "bigint") return v.toString() + "n";
    if (v instanceof Error) return v.name + ": " + v.message;
    if (v instanceof Map) return "Map(" + v.size + ") " + fmt(Object.fromEntries(v));
    if (v instanceof Set) return "Set(" + v.size + ") " + fmt(Array.from(v));
    try {
      return JSON.stringify(v, function (k, x) { return typeof x === "bigint" ? x.toString() + "n" : x instanceof Map ? Object.fromEntries(x) : x instanceof Set ? Array.from(x) : x; }, 0)
        .replace(/,"/g, ', "').replace(/":/g, '": ').replace(/,(?=[\d\[{-])/g, ", ");
    } catch (e) { return String(v); }
  }
  function runCode(src, outEl) {
    outEl.hidden = false;
    outEl.innerHTML = '<span class="out-h">Output</span>';
    var body = document.createElement("div"); outEl.appendChild(body);
    function line(cls, args) {
      var d = document.createElement("div");
      if (cls) d.className = cls;
      d.textContent = Array.prototype.map.call(args, fmt).join(" ");
      body.appendChild(d);
    }
    var fake = {
      log: function () { line("", arguments); }, info: function () { line("", arguments); },
      warn: function () { line("", arguments); }, error: function () { line("err", arguments); },
      table: function (x) { line("", [x]); }, assert: function (c, msg) { if (!c) line("err", ["Assertion failed: " + (msg || "")]); }
    };
    var started = Date.now();
    try {
      var fn = new Function("console", "return (async () => {\n" + src + "\n})();");
      Promise.resolve(fn(fake)).then(function () {
        if (!body.childNodes.length) line("", ["(finished with no output, " + (Date.now() - started) + " ms)"]);
      }, function (e) { line("err", [e]); });
    } catch (e) { line("err", [e]); }
  }

  document.querySelectorAll("pre > code.js, pre > code.javascript").forEach(function (code) {
    var pre = code.parentNode;
    var src = code.textContent.replace(/^\n/, "").replace(/\s+$/, "");
    code.innerHTML = highlight(src);
    var wrap = document.createElement("div"); wrap.className = "code";
    var bar = document.createElement("div"); bar.className = "code-bar";
    var label = document.createElement("span"); label.textContent = code.dataset.title || "JavaScript";
    var sp = document.createElement("span"); sp.className = "sp";
    bar.appendChild(label); bar.appendChild(sp);
    var copy = document.createElement("button"); copy.type = "button"; copy.textContent = "Copy";
    copy.addEventListener("click", function () {
      var ok = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(src).then(ok, function () { selectText(code); });
      else selectText(code);
    });
    bar.appendChild(copy);
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(bar); wrap.appendChild(pre);
    if (code.hasAttribute("data-run")) {
      var out = document.createElement("div"); out.className = "out"; out.hidden = true; out.setAttribute("aria-live", "polite");
      var run = document.createElement("button"); run.type = "button"; run.className = "run"; run.textContent = "Run";
      run.addEventListener("click", function () { runCode(src, out); });
      bar.appendChild(run);
      wrap.appendChild(out);
    }
  });
  function selectText(el) { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* Wrap bare tables so they scroll on phones */
  document.querySelectorAll(".chapter table").forEach(function (t) {
    if (t.parentNode.classList.contains("tbl")) return;
    var w = document.createElement("div"); w.className = "tbl"; t.parentNode.insertBefore(w, t); w.appendChild(t);
  });

  /* ---------- Progress ---------- */
  function paintProgress() {
    document.querySelectorAll("[data-slug]").forEach(function (el) {
      if (el.tagName === "BODY") return;
      el.classList.toggle("is-done", !!done[el.dataset.slug]);
    });
    var btn = document.getElementById("done-btn");
    if (btn) {
      var d = !!done[btn.dataset.slug];
      btn.classList.toggle("is-done", d);
      btn.textContent = d ? "✓ Done. Click to mark as not done" : "Mark this chapter as done";
    }
    var all = window.CHAPTERS || [];
    var n = all.filter(function (c) { return done[c.s]; }).length;
    var hpN = document.getElementById("hp-n"), hpBar = document.getElementById("hp-bar"), cont = document.getElementById("continue");
    if (hpN) hpN.textContent = n;
    if (hpBar) hpBar.style.width = (all.length ? n / all.length * 100 : 0) + "%";
    if (cont && n) {
      var nxt = all.filter(function (c) { return !done[c.s]; })[0];
      if (nxt) { cont.href = nxt.s + ".html"; cont.textContent = "Continue with chapter " + nxt.n + ": " + nxt.t; }
      else { cont.textContent = "All chapters done. Review the case studies"; cont.href = all[17] ? all[17].s + ".html" : "#"; }
    }
  }
  var doneBtn = document.getElementById("done-btn");
  if (doneBtn) doneBtn.addEventListener("click", function () {
    var s = doneBtn.dataset.slug;
    if (done[s]) delete done[s]; else done[s] = Date.now();
    save(done); paintProgress();
  });
  paintProgress();

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menu-btn");
  if (menuBtn) menuBtn.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (document.body.classList.contains("nav-open") && !e.target.closest(".sidebar") && !e.target.closest("#menu-btn")) {
      document.body.classList.remove("nav-open"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  });
  var active = document.querySelector(".nav-link.active");
  if (active && active.scrollIntoView) active.scrollIntoView({ block: "center" });

  /* ---------- TOC highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {}; tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { tocLinks.forEach(function (a) { a.classList.remove("on"); }); var a = byId[en.target.id]; if (a) a.classList.add("on"); }
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    document.querySelectorAll(".chapter h2[id], .chapter h3[id]").forEach(function (h) { obs.observe(h); });
  }

  /* ---------- Search ---------- */
  var input = document.getElementById("search"), box = document.getElementById("search-results");
  var IDX = window.SEARCH_INDEX || [];
  var sel = -1;
  function doSearch(q) {
    q = q.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; return; }
    var terms = q.split(/\s+/);
    var hits = [];
    IDX.forEach(function (c) {
      c.chunks.forEach(function (ch) {
        var hay = (ch.h + " " + ch.t).toLowerCase(), score = 0, ok = true;
        terms.forEach(function (t) { var i = hay.indexOf(t); if (i < 0) ok = false; else score += (ch.h.toLowerCase().indexOf(t) > -1 ? 5 : 1); });
        if (ok) hits.push({ c: c, ch: ch, score: score });
      });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    box.textContent = "";
    if (!hits.length) { var e = document.createElement("div"); e.className = "sr-empty"; e.textContent = "No matches. Try a shorter word, like \"ledger\" or \"cache\"."; box.appendChild(e); }
    hits.slice(0, 12).forEach(function (h) {
      var a = document.createElement("a"); a.className = "sr"; a.href = h.c.s + ".html" + (h.ch.id ? "#" + h.ch.id : "");
      var b = document.createElement("b"); b.textContent = h.c.n + " · " + (h.ch.h === h.c.title ? h.c.title : h.c.title + " › " + h.ch.h);
      var sm = document.createElement("small");
      var t = h.ch.t, i = t.toLowerCase().indexOf(terms[0]), start = Math.max(0, i - 50);
      var snip = (start ? "…" : "") + t.slice(start, start + 160) + "…";
      var j = snip.toLowerCase().indexOf(terms[0]);
      if (j > -1) { sm.appendChild(document.createTextNode(snip.slice(0, j))); var mk = document.createElement("mark"); mk.textContent = snip.slice(j, j + terms[0].length); sm.appendChild(mk); sm.appendChild(document.createTextNode(snip.slice(j + terms[0].length))); }
      else sm.textContent = snip;
      a.appendChild(b); a.appendChild(sm); box.appendChild(a);
    });
    sel = -1; box.hidden = false;
  }
  if (input) {
    input.addEventListener("input", function () { doSearch(input.value); });
    input.addEventListener("focus", function () { if (input.value.trim().length > 1) doSearch(input.value); });
    input.addEventListener("keydown", function (e) {
      var items = box.querySelectorAll(".sr");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!items.length) return;
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach(function (x, i) { x.classList.toggle("sel", i === sel); });
      } else if (e.key === "Enter") { var t = items[sel >= 0 ? sel : 0]; if (t) location.href = t.href; }
      else if (e.key === "Escape") { box.hidden = true; input.blur(); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) box.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "/" && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); } });
  }
})();
