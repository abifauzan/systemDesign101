#!/usr/bin/env node
// Runs every <code class="js" data-run> block in docs-src/chapters and reports failures.
// Usage: node scripts/test-docs-code.mjs [--verbose]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "docs-src", "chapters");
const verbose = process.argv.includes("--verbose");
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

let total = 0, failed = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".html")).sort()) {
  const html = fs.readFileSync(path.join(dir, f), "utf8");
  const re = /<code class="js"[^>]*data-run[^>]*>([\s\S]*?)<\/code>/g;
  let m, n = 0;
  while ((m = re.exec(html))) {
    n++; total++;
    const src = decode(m[1]);
    const lines = [];
    const con = { log: (...a) => lines.push(a.map(String).join(" ")), info: (...a) => lines.push(a.join(" ")), warn: (...a) => lines.push(a.join(" ")), error: (...a) => lines.push("ERR " + a.join(" ")), table: (x) => lines.push(JSON.stringify(x)), assert: (c, msg) => { if (!c) throw new Error("Assertion failed: " + msg); } };
    try {
      const fn = new Function("console", "return (async () => {\n" + src + "\n})();");
      await Promise.race([fn(con), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout after 5s")), 5000))]);
      if (lines.some((l) => l.startsWith("ERR ") && !src.includes("console.error"))) throw new Error(lines.find((l) => l.startsWith("ERR ")));
      if (verbose) console.log(`ok   ${f} #${n}\n     ${lines.slice(0, 30).join("\n     ")}`);
    } catch (e) {
      failed++;
      console.log(`FAIL ${f} #${n}: ${e && e.message}`);
    }
  }
}
console.log(`${total - failed}/${total} runnable examples passed`);
process.exit(failed ? 1 : 0);
