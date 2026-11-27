// DealHound — Black Friday deal finder entry (Node 22, standard library only).
//
// The finder itself is plain static files in app/ beside this file: an
// index page, one stylesheet, and ES modules that render the deals from
// app/data.js. Nothing it runs, styles or shows loads over the network —
// every deal is data in app/, and each deal links out to its store with a
// plain <a href>. The program's only job is to hand that site in: copy
// app/ and screenshots/ into the output directory and write
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads (the screenshots, the first load's files and
// bytes, and the site's source).
//
// vendor/makefun-frontend.ts is the kit's copy, left exactly as shipped:
// the scorer requires dossier.json to be byte for byte what the library
// writes, so this file never edits the dossier by hand.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail fast with a clear message instead of handing in half a site.
const indexHtml = join(here, "app", "index.html");
if (!existsSync(indexHtml) || !statSync(indexHtml).isFile()) {
  throw new Error("DealHound: app/index.html is missing — nothing to hand in.");
}
const shots = join(here, "screenshots");
if (!existsSync(shots)) {
  throw new Error("DealHound: screenshots/ is missing — the judge needs the renders.");
}
const dataJs = join(here, "app", "data.js");
if (!existsSync(dataJs) || !statSync(dataJs).isFile() || statSync(dataJs).size === 0) {
  throw new Error("DealHound: app/data.js is missing or empty — no deals to show.");
}
const shotFiles = readdirSync(shots);
if (shotFiles.length === 0) {
  throw new Error("DealHound: screenshots/ is empty — the judge needs the renders.");
}
for (const shotFile of shotFiles) {
  if (statSync(join(shots, shotFile)).size === 0) {
    throw new Error(`DealHound: screenshots/${shotFile} is empty — a render failed.`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
cpSync(shots, join(out, "screenshots"), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files: app/ counts beside /output's own
// 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`DealHound handed in: app/ + screenshots/ copied to ${out}, dossier.json written.`);
