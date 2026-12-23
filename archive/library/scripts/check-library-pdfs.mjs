#!/usr/bin/env node
/**
 * Checks every PDF of the library catalog (src/lib/library/catalog.ts): the file must exist in public/
 * and really be a PDF. Run it after adding a book:   node scripts/check-library-pdfs.mjs
 */
import { existsSync, openSync, readSync, closeSync, statSync } from "node:fs";
import { readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = readFileSync(path.join(root, "src/lib/library/catalog.ts"), "utf8");
const urls = [...src.matchAll(/pdf:\s*\{\s*url:\s*"([^"]+)"/g)].map((m) => m[1]);
if (!urls.length) {
  console.log("no PDFs in the catalog yet");
  process.exit(0);
}
let bad = 0;
for (const url of urls) {
  const file = path.join(root, "public", url);
  if (!existsSync(file)) {
    console.log(`MISSING ${url}`);
    bad++;
    continue;
  }
  const fd = openSync(file, "r");
  const buf = Buffer.alloc(5);
  readSync(fd, buf, 0, 5, 0);
  closeSync(fd);
  const ok = buf.toString("latin1") === "%PDF-";
  console.log(`${ok ? "OK     " : "NOT PDF"} ${url} (${(statSync(file).size / 1e6).toFixed(1)} MB)`);
  if (!ok) bad++;
}
process.exit(bad ? 1 : 0);
