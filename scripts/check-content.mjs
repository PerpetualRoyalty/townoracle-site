// Acceptance checks on the built site (run after `astro build`).
// 1) banned phrases anywhere in dist  2) one <h1> per page  3) unique titles/descriptions
// 4) internal links resolve  5) every TODO(CONFIRM) in source is listed in CONTENT_TODO.md
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const BANNED = [
  /revolutioniz/i, /cutting[- ]edge/i, /state[- ]of[- ]the[- ]art/i, /game[- ]changing/i, /utmost professionalism/i,
  /santa fe/i, /syracuse/i, /anchorage/i, /extensive network/i, /demonstrated significant impacts/i, /startup accelerator/i,
  /plastic[- ]bag/i, /bag fee/i, /eco[- ]?token/i, /ethereum/i, /\bcrypto/i, /token price/i,
];
const BLOCKCHAIN_OK = new Set(['how-it-works.html', 'responsible-ai.html']);

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const textFiles = files.filter((f) => /\.(html|xml|txt|js|json|css)$/.test(f));
let fail = 0;
const err = (m) => { fail++; console.error('✗', m); };

for (const f of textFiles) {
  const s = readFileSync(f, 'utf8');
  for (const re of BANNED) if (re.test(s)) err(`banned phrase ${re} in ${relative(DIST, f)}`);
  if (/blockchain/i.test(s) && !BLOCKCHAIN_OK.has(relative(DIST, f))) err(`"blockchain" outside allowed pages: ${relative(DIST, f)}`);
}

const titles = new Map(), descs = new Map();
for (const f of html) {
  const s = readFileSync(f, 'utf8');
  const rel = relative(DIST, f);
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${rel}: ${h1} <h1> elements`);
  const t = s.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = s.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t || !d) err(`${rel}: missing title or description`);
  if (titles.has(t)) err(`${rel}: duplicate title with ${titles.get(t)}`); else titles.set(t, rel);
  if (descs.has(d)) err(`${rel}: duplicate description with ${descs.get(d)}`); else descs.set(d, rel);
  if (!s.includes('class="answer"') && rel !== '404.html') err(`${rel}: missing two-sentence .answer paragraph`);
  for (const [, href] of s.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith('/_vercel') || href.startsWith('/api/')) continue;
    const clean = href.replace(/\/$/, '') || '/index';
    const cands = [join(DIST, clean), join(DIST, clean + '.html'), join(DIST, clean, 'index.html')];
    if (!cands.some((c) => existsSync(c) && statSync(c).isFile())) err(`${rel}: broken internal link ${href}`);
  }
}

// TODO(CONFIRM) coverage: every route with <Todo> in source must appear in CONTENT_TODO.md
const todoDoc = readFileSync('CONTENT_TODO.md', 'utf8');
const srcFiles = walk('src').filter((f) => f.endsWith('.astro'));
let todoCount = 0;
for (const f of srcFiles) {
  const n = (readFileSync(f, 'utf8').match(/<Todo[\s>]/g) || []).length;
  todoCount += n;
  if (!n) continue;
  const name = relative('src', f);
  if (!todoDoc.includes(name)) err(`CONTENT_TODO.md does not reference ${name} (${n} TODOs)`);
}
const listed = (todoDoc.match(/^- \[ \]/gm) || []).length;
if (listed < todoCount) err(`CONTENT_TODO.md lists ${listed} items but source has ${todoCount} <Todo> uses`);

console.log(`${html.length} pages, ${todoCount} TODO(CONFIRM) in source, ${listed} in CONTENT_TODO.md`);
if (fail) { console.error(`${fail} problem(s)`); process.exit(1); }
console.log('✓ content checks passed');
