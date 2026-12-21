import fs from 'node:fs';
import path from 'node:path';

const HOST = '2027vpnrank.blog';
const KEY = '4e8bdafb954c4b079e0b52882ebde6ce';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('docs/.vitepress/dist/sitemap.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('sitemap.xml not found. Run "npm run build" first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());

if (!urlList.length) {
  console.error('No URLs found in sitemap.xml.');
  process.exit(1);
}

console.log(`Checking key file availability: ${KEY_LOCATION}`);
try {
  const check = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) });
  const text = (await check.text()).trim();
  if (!check.ok || text !== KEY) {
    console.warn(`Key file not yet live or mismatched (HTTP ${check.status}). Make sure the site is deployed first.`);
    console.warn(`Response body preview: ${text.slice(0, 80)}`);
    process.exitCode = 2;
    process.exit();
  }
  console.log('Key file verified online (HTTP 200).');
} catch (err) {
  console.warn(`Could not reach ${KEY_LOCATION}: ${err.message}`);
  process.exitCode = 2;
  process.exit();
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000),
});

console.log(`IndexNow API response: HTTP ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log(body);
if (res.status !== 200 && res.status !== 202) {
  process.exitCode = 1;
}
