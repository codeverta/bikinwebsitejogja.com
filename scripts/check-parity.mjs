// Usage: node scripts/check-parity.mjs [liveSitemapUrl]
// Membandingkan sitemap live dengan sitemap hasil build (.vercel/output/static/sitemap.xml).
// Gagal (exit 1) jika ada URL live yang hilang dari build dan tidak punya redirect.
import { readFile } from "node:fs/promises";
import { redirects } from "../src/lib/redirects.mjs";

const live = process.argv[2] ?? "https://www.bikinwebsitejogja.com/sitemap.xml";
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const path = (u) => new URL(u).pathname.replace(/\/$/, "") || "/";

const liveXml = await (await fetch(live)).text();
const built = new Set(locs(await readFile(new URL("../.vercel/output/static/sitemap.xml", import.meta.url), "utf8")).map(path));
const liveUrls = locs(liveXml);

const missing = [];
for (const u of liveUrls) {
  const p = path(u);
  if (!built.has(p) && !redirects[p]) missing.push(u);
}
const added = [...built].filter((p) => !liveUrls.some((u) => path(u) === p));

console.log(`live: ${liveUrls.length} URL | build: ${built.size} URL`);
if (added.length) console.log(`baru di build (${added.length}):\n  ${added.join("\n  ")}`);
if (missing.length) {
  console.error(`HILANG dari build (${missing.length}):\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log("OK: semua URL live ada di build atau punya redirect.");
