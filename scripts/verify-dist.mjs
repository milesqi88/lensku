import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SITE_ORIGIN = 'https://lensku.com';
const FORBIDDEN_HOSTS = ['chatgpt.site', '127.0.0.1', 'localhost'];

const LOCALES = ['', 'zh/', 'ja/'];
const PAGES = ['', 'browser/', 'lab/', 'ast/', 'runtime/', 'spider/', 'skills/', 'docs/', 'license/'];

let errors = 0;
function fail(msg) {
  console.error('FAIL:', msg);
  errors++;
}

function assertExists(rel) {
  const full = path.join(DIST, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing expected output file: ${rel}`);
    return false;
  }
  return true;
}

// 1. Check all core trilingual pages + any published MDX doc pages + GEO/SEO files
const htmlFiles = [];
for (const loc of LOCALES) {
  for (const page of PAGES) {
    const rel = `${loc}${page}index.html`;
    if (assertExists(rel)) {
      htmlFiles.push({ rel, expectedUrl: `${SITE_ORIGIN}/${loc}${page}` });
    }
  }
}

// Discover additional published MDX doc pages under dist/{,zh/,ja/}docs/*/index.html
for (const loc of LOCALES) {
  const docsDir = path.join(DIST, loc, 'docs');
  if (!fs.existsSync(docsDir)) continue;
  for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const rel = `${loc}docs/${entry.name}/index.html`;
    if (fs.existsSync(path.join(DIST, rel))) {
      htmlFiles.push({ rel, expectedUrl: `${SITE_ORIGIN}/${loc}docs/${entry.name}/` });
    }
  }
}

for (const extra of ['404.html', 'robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'og-card.png', 'meadow.webp', 'perch.webp', 'logo.svg', 'favicon.svg', 'app.js']) {
  assertExists(extra);
}

// 2. Check HTML pages for canonical, hreflang, OG, JSON-LD, internal references, and no preview URLs
let checkedRefs = 0;
for (const { rel, expectedUrl } of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8');

  if (html.includes('chatgpt.site')) {
    fail(`${rel} still references preview host chatgpt.site`);
  }

  const headHtml = html.match(/<head>[\s\S]*?<\/head>/)?.[0] ?? '';
  for (const host of ['127.0.0.1', 'localhost']) {
    if (headHtml.includes(host)) {
      fail(`${rel} <head> references non-production host ${host}`);
    }
  }

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonicalMatch || canonicalMatch[1] !== expectedUrl) {
    fail(`${rel} canonical mismatch: got ${canonicalMatch?.[1]} expected ${expectedUrl}`);
  }

  for (const hl of ['en', 'zh-CN', 'ja', 'x-default']) {
    if (!html.includes(`hreflang="${hl}"`)) {
      fail(`${rel} missing hreflang="${hl}"`);
    }
  }

  if (!html.includes('property="og:image"')) {
    fail(`${rel} missing og:image`);
  }

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ldMatches.length === 0) {
    fail(`${rel} missing JSON-LD script`);
  }
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      fail(`${rel} invalid JSON-LD: ${err.message}`);
    }
  }

  // Check all root-relative href/src references resolve in dist/
  const refMatches = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g)];
  for (const m of refMatches) {
    const refPath = m[1];
    checkedRefs++;
    const candidate = refPath.endsWith('/')
      ? path.join(DIST, refPath, 'index.html')
      : path.join(DIST, refPath);
    if (!fs.existsSync(candidate)) {
      fail(`${rel} broken internal reference: ${refPath}`);
    }
  }
}

// 3. Check robots.txt, llms.txt, llms-full.txt, sitemap-0.xml
for (const txtFile of ['robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'sitemap-0.xml']) {
  const full = path.join(DIST, txtFile);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, 'utf8');
  for (const host of FORBIDDEN_HOSTS) {
    if (content.includes(host)) {
      fail(`${txtFile} contains forbidden non-production host ${host}`);
    }
  }
  if (!content.includes(SITE_ORIGIN)) {
    fail(`${txtFile} does not reference ${SITE_ORIGIN}`);
  }
}

if (errors > 0) {
  console.error(`\nVerification failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(
  `Verification passed: ${htmlFiles.length} trilingual HTML pages, ${checkedRefs} internal references, canonical/hreflang/JSON-LD, sitemap, robots.txt, llms.txt, and llms-full.txt all OK.`,
);
