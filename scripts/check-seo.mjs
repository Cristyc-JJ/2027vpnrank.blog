import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('docs/.vitepress/dist');

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = walk(distDir).filter((f) => !f.endsWith('404.html'));
const titles = new Map();
let missingCanonical = 0;
let missingDesc = 0;
let jsonLdCount = 0;
let noindexCount = 0;
let indexCount = 0;
let badJsonLd = 0;

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const rel = path.relative(distDir, f);
  const tm = html.match(/<title>([^<]+)<\/title>/i);
  const title = tm ? tm[1].trim() : '';
  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(rel);
  }
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) missingCanonical++;
  if (!/<meta[^>]+name=["']description["']/i.test(html)) missingDesc++;
  if (/content=["']noindex, nofollow["']/i.test(html)) noindexCount++;
  if (/content=["']index, follow["']/i.test(html)) indexCount++;

  for (const jm of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    jsonLdCount++;
    try {
      JSON.parse(jm[1]);
    } catch {
      badJsonLd++;
      console.log('Invalid JSON-LD in', rel);
    }
  }
}

const dupTitles = [...titles.entries()].filter(([, arr]) => arr.length > 1);
const hasSitemap = fs.existsSync(path.join(distDir, 'sitemap.xml'));
const hasRss = fs.existsSync(path.join(distDir, 'rss.xml'));
const hasRobots = fs.existsSync(path.join(distDir, 'robots.txt'));
const hasHtaccess = fs.existsSync(path.join(distDir, '.htaccess'));
const hasPagefind = fs.existsSync(path.join(distDir, 'pagefind/pagefind-ui.js'));

console.log(`=== SEO & Build Audit (${htmlFiles.length} pages) ===`);
console.log(`Duplicate titles: ${dupTitles.length}`);
if (dupTitles.length) console.log(dupTitles);
console.log(`Missing canonical: ${missingCanonical}`);
console.log(`Missing meta description: ${missingDesc}`);
console.log(`JSON-LD blocks: ${jsonLdCount} (invalid: ${badJsonLd})`);
console.log(`Robots meta: noindex=${noindexCount}, index=${indexCount}`);
console.log(`Artifacts: sitemap=${hasSitemap}, rss=${hasRss}, robots=${hasRobots}, htaccess=${hasHtaccess}, pagefind=${hasPagefind}`);

if (dupTitles.length || missingCanonical || missingDesc || badJsonLd || !hasSitemap || !hasRss || !hasRobots || !hasHtaccess || !hasPagefind) {
  process.exitCode = 1;
}
