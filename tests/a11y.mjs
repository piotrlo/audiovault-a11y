import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";
import axe from "axe-core";

const ROOT = new URL("..", import.meta.url).pathname;
const PAGES = ["index.html", "pricing.html", "accessibility.html"];
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".jpg": "image/jpeg",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^\/+/, "") || "index.html";
  try {
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(4173, "127.0.0.1", resolve));

const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;

for (const path of PAGES) {
  await page.goto(`http://127.0.0.1:4173/${path}`, { waitUntil: "load" });
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, { resultTypes: ["violations"] });
    return result.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map((n) => n.target.join(" ")) }));
  });

  if (violations.length === 0) {
    console.log(`PASS ${path} — 0 violations`);
  } else {
    failures += violations.length;
    console.log(`FAIL ${path} — ${violations.length} violations`);
    for (const v of violations) console.log(`  [${v.impact}] ${v.id}: ${v.help} → ${v.nodes.join(", ")}`);
  }
}

await browser.close();

// Reflow: 320 CSS px is the narrowest viewport WCAG 2.2 1.4.10 asks about.
const narrow = await chromium.launch();
const mobile = await narrow.newPage({ viewport: { width: 320, height: 640 } });
for (const path of PAGES) {
  await mobile.goto(`http://127.0.0.1:4173/${path}`, { waitUntil: "load" });
  const overflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > 1) {
    failures += 1;
    console.log(`FAIL reflow ${path} — ${overflow}px horizontal overflow at 320px`);
  } else {
    console.log(`PASS reflow ${path} — no horizontal overflow at 320px`);
  }
}
await narrow.close();
server.close();

if (failures > 0) {
  console.error(`\n${failures} accessibility violations`);
  process.exit(1);
}
console.log("\nAll pages pass axe.");
