import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (["node_modules", ".next", "out", ".git"].includes(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const exts = [".ts", ".tsx", ".css", ".md", ".svg", ".txt", ".xml"];
const files = walk(root).filter((f) => exts.includes(extname(f)));

// 1. Feature card word counts
const featuresSrc = readFileSync(join(root, "content", "features.ts"), "utf8");
const cardRe = /label: "((?:[^"\\]|\\.)*)",\s*body:\s*"((?:[^"\\]|\\.)*)",\s*status: /g;
let m;
let total = 0;
let bad = 0;
const counts = [];
while ((m = cardRe.exec(featuresSrc))) {
  total++;
  const words = m[2].split(/\s+/).filter(Boolean).length;
  counts.push(words);
  if (words < 60 || words > 110) {
    bad++;
    console.log(`  WORD COUNT OUT OF RANGE (${words}): ${m[1]}`);
  }
}
console.log(
  `Feature cards: ${total}, out of range: ${bad}, min ${Math.min(...counts)}, max ${Math.max(...counts)}`
);

// 2. Placeholders
const phRe = /\[PLACEHOLDER:[^\]]+\]/g;
const phMap = new Map();
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const token of src.match(phRe) || []) {
    const rel = f.slice(root.length + 1);
    if (!phMap.has(token)) phMap.set(token, []);
    phMap.get(token).push(rel);
  }
}
console.log(`\nPlaceholders (${phMap.size} unique):`);
for (const [token, where] of [...phMap.entries()].sort()) {
  console.log(`  ${token} (${where.length}x) -> ${[...new Set(where)].join(", ")}`);
}

// 3. Banned strings
const banned = [
  "SecurePhotoApp",
  "Secure Photo App",
  "military-grade",
  "bank-level",
  "100% secure",
  "unhackable",
  "AI-powered magic",
  "revolutionary",
  "game-changing",
  "we never see your data",
  "Syna Photo",
];
console.log("\nBanned string scan:");
let hits = 0;
for (const f of files) {
  const src = readFileSync(f, "utf8").toLowerCase();
  for (const word of banned) {
    if (src.includes(word.toLowerCase())) {
      hits++;
      console.log(`  HIT "${word}" in ${f.slice(root.length + 1)}`);
    }
  }
}
console.log(`  total hits: ${hits}`);

// 4. Token table
const tokens = readFileSync(join(root, "styles", "tokens.css"), "utf8");
const expected = {
  "--ink-900": "#0b1220",
  "--ink-800": "#111c2e",
  "--ink-700": "#1e293b",
  "--ink-950": "#0f172a",
  "--blue-700": "#1d4ed8",
  "--sky-300": "#7dd3fc",
  "--text-100": "#f8fafc",
  "--text-200": "#e2e8f0",
  "--text-400": "#94a3b8",
  "--text-500": "#64748b",
  "--ok-400": "#4ade80",
  "--warn-400": "#fbbf24",
  "--bad-400": "#f87171",
  "--bad-300": "#fca5a5",
};
console.log("\nToken check:");
let tokenBad = 0;
for (const [name, hex] of Object.entries(expected)) {
  const re = new RegExp(`${name}:\\s*([^;]+);`);
  const found = tokens.match(re);
  const value = found ? found[1].trim().toLowerCase() : "(missing)";
  if (value !== hex) {
    tokenBad++;
    console.log(`  MISMATCH ${name}: expected ${hex}, found ${value}`);
  }
}
console.log(`  mismatches: ${tokenBad}`);

// 5. Built HTML checks
const outDir = join(root, "out");
if (!existsSync(outDir)) {
  console.log("\nout/ not found - run npm run build first");
  process.exit(0);
}

const pages = [
  "index.html",
  "privacy/index.html",
  "terms/index.html",
  "support/index.html",
];
const required = {
  "index.html": [
    "The server stores. The device decides.",
    "No public links. Ever.",
    "Nothing is deleted for you.",
    "The server cannot read photos, filenames, tags, dates, faces, places, graph records, prompts or search text.",
    "Sizes and timing are observable. A compromised device, or a lost recovery key, is not covered by this promise.",
    "An empty inbox is a normal day.",
    "Your photos, encrypted on your device. Yours to ask.",
    "User Root Key",
    "Collection Key",
    "Pre-launch. Building in the open.",
    "https://synaphoto.launchlist.page/",
    "Join the waitlist",
    "Your photos are sealed before they leave the device.",
    "Ask for a memory, in words.",
    "A personal knowledge graph, encrypted end to end.",
    "People, grouped on your phone.",
    "Sharing by wrapped keys, not by trust.",
    "A family library without a shared password.",
    "Search that reads your library, not a server.",
    "Duplicates, bursts and quality — measured on your device.",
    "You hold the recovery",
    "Honest about what encryption does not hide.",
    "A suggestion is only a suggestion.",
    "The app asks; it does not decide.",
    "The library can see a photo twice, and keeps no picture of it.",
    "Nothing shows this in your library yet.",
    "A name attached to a face is personal data.",
  ],
  "privacy/index.html": [
    "Draft for engineering review. Have counsel review before launch.",
    "What SynaPhoto cannot read",
    "Where data lives",
    "Children",
    "Changes",
    "Contact",
  ],
  "terms/index.html": [
    "Draft for engineering review. Have counsel review before launch.",
    "Terms of service",
    "Who we are and what this is",
    "Governing law",
    "Contact",
  ],
  "support/index.html": [
    "Never send us your photos or your recovery key",
    "Set-up FAQ",
    "Status &amp; roadmap",
  ],
};

console.log("\nBuilt page checks:");
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  const lang = /<html[^>]*lang="([^"]+)"/.exec(html);
  const hosts = new Set(
    [...html.matchAll(/(?:src|href)="(https?:\/\/[^"\/]+)/g)].map((x) => x[1])
  );
  console.log(
    `  ${page}: h1=${h1Count} lang=${lang ? lang[1] : "MISSING"} externalHosts=[${[...hosts].join(", ")}]`
  );
  for (const needle of required[page] || []) {
    if (!html.includes(needle)) console.log(`    MISSING: ${needle}`);
  }
}

// 6. No placeholder markers may survive into the built HTML
console.log("\nBuilt HTML placeholder scan:");
let builtMarkers = 0;
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const found = html.match(/\[PLACEHOLDER:[^\]]+\]/g) || [];
  if (found.length) {
    builtMarkers += found.length;
    console.log(`  ${page}: ${found.length} marker(s): ${[...new Set(found)].join(", ")}`);
  }
}
console.log(`  markers in built HTML: ${builtMarkers}`);

// 7. No third-party scripts or stylesheets in the built HTML. External links
// (the LaunchList-hosted waitlist page) are plain anchors and are fine.
console.log("\nThird-party script/style scan:");
let thirdPartyTags = 0;
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const found = [
    ...html.matchAll(/<script[^>]*\ssrc="(https?:\/\/[^"]+)"/g),
    ...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="(https?:\/\/[^"]+)"/g),
  ].map((x) => x[1]);
  if (found.length) {
    thirdPartyTags += found.length;
    console.log(`  ${page}: ${[...new Set(found)].join(", ")}`);
  }
}
console.log(`  third-party script/style tags: ${thirdPartyTags}`);

// 8. Brand kit (docs/brand/web-kit.md): icon links, header lockup, trademark
// notice in every built page, the exported artwork, and the --sp-* tokens.
console.log("\nBrand kit checks:");
let brandBad = 0;
const brandFiles = [
  "favicon.svg",
  "brand/favicon-48.png",
  "brand/synaphoto-icon-1024.png",
  "brand/synaphoto-lockup-trademark.svg",
  "brand/synaphoto-lockup-trademark-reversed.svg",
  "brand/synaphoto-lockup.svg",
  "brand/synaphoto-lockup-reversed.svg",
  "brand/synaphoto-mark-trademark.svg",
  "brand/synaphoto-mark.svg",
  "brand/synaphoto-mark-reversed.svg",
  "brand/synaphoto-icon.svg",
  "og-image.svg",
  "og-image.png",
];
for (const rel of brandFiles) {
  if (!existsSync(join(outDir, rel))) {
    brandBad++;
    console.log(`  MISSING in out/: ${rel}`);
  }
}
const brandNeedles = [
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml"',
  '<link rel="icon" href="/brand/favicon-48.png" type="image/png" sizes="48x48"',
  '<link rel="apple-touch-icon" href="/brand/synaphoto-icon-1024.png"',
  'src="/brand/synaphoto-lockup-trademark-reversed.svg"',
  "SynaPhoto™ is a trademark of SynaPhoto LLC.",
];
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const missing = brandNeedles.filter((n) => !html.includes(n));
  if (missing.length) {
    brandBad += missing.length;
    for (const n of missing) console.log(`  ${page} MISSING: ${n}`);
  }
}
// The dark header takes the reversed lockup straight on it: no paper chip, and
// never the ink lockup (it is exported for other uses, not the header).
const brandAbsent = ["bg-brand-paper", 'src="/brand/synaphoto-lockup-trademark.svg"'];
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const found = brandAbsent.filter((n) => html.includes(n));
  if (found.length) {
    brandBad += found.length;
    for (const n of found) console.log(`  ${page} SHOULD NOT CONTAIN: ${n}`);
  }
}
// The OG card is the brand kit's 1200 x 630 card (synaphoto-og-card.svg): paper
// ground, outlined type - no live <text>, no font reference.
const ogCard = existsSync(join(outDir, "og-image.svg"))
  ? readFileSync(join(outDir, "og-image.svg"), "utf8")
  : "";
if (!ogCard.includes('viewBox="0 0 1200 630"')) {
  brandBad++;
  console.log("  og-image.svg: not the 1200 x 630 card");
}
if (/<text\b/.test(ogCard)) {
  brandBad++;
  console.log("  og-image.svg: carries live <text> (the card's runs must be outlined)");
}
if (!ogCard.includes('fill="#F5F2EB"')) {
  brandBad++;
  console.log("  og-image.svg: missing the paper ground");
}
for (const id of ["wordmark", "tagline-1", "tagline-2", "footer"]) {
  if (!ogCard.includes(`id="${id}"`)) {
    brandBad++;
    console.log(`  og-image.svg: missing the outlined run id="${id}"`);
  }
}
const brandTokens = {
  "--sp-paper": "#f5f2eb",
  "--sp-ink": "#18181b",
  "--sp-clay": "#c86d51",
};
for (const [name, hex] of Object.entries(brandTokens)) {
  const found = tokens.match(new RegExp(`${name}:\\s*([^;]+);`));
  const value = found ? found[1].trim().toLowerCase() : "(missing)";
  if (value !== hex) {
    brandBad++;
    console.log(`  MISMATCH ${name}: expected ${hex}, found ${value}`);
  }
}
console.log(`  problems: ${brandBad}`);
