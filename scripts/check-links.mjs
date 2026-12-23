import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('docs/.vitepress/dist');
const expectedAffUrls = [
  ['边缘节点 (vip02)', 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9'],
  ['边缘节点 (vip03)', 'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9'],
  ['边缘节点 (vip01)', 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'],
  ['极连云', 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5'],
  ['光年梯', 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz'],
  ['速界', 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY'],
  ['快狸', 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU'],
  ['可信云', 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx'],
  ['云界线', 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT'],
  ['大佬云', 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf'],
  ['环球梯', 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF'],
  ['闪电鼠', 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9'],
  ['榴莲云', 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v'],
  ['神行加速', 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO'],
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = walk(distDir);
const allHtml = htmlFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

console.log(`=== Link & Asset Check (${htmlFiles.length} HTML files) ===`);

// 1. Check all 12 exact referral URLs appear verbatim
let missingAff = 0;
const brandsSource = fs.readFileSync(path.resolve('docs/data/brands.ts'), 'utf8');
for (const [name, url] of expectedAffUrls) {
  const inSrc = brandsSource.includes(url);
  const inHtml = allHtml.includes(url);
  if (!inSrc || !inHtml) {
    console.log(`MISSING AFF: ${name} inSrc=${inSrc} inHtml=${inHtml}`);
    missingAff++;
  }
}
console.log(`Referral URLs exact match: ${expectedAffUrls.length - missingAff}/${expectedAffUrls.length}`);

// 2. Check local image references exist in dist
const missingImgs = new Set();
const imgSet = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/src=["'](\/images\/[^"'?#]+)["']/gi)) {
    const p = m[1];
    imgSet.add(p);
    if (!fs.existsSync(path.join(distDir, p))) missingImgs.add(p);
  }
}
console.log(`Unique local images referenced: ${imgSet.size}, Missing: ${missingImgs.size}`);
if (missingImgs.size) console.log('Missing images:', [...missingImgs]);

// 3. Check internal href links resolve in dist
const brokenInternal = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href=["'](\/[^"'#?]+)["']/gi)) {
    const href = m[1];
    if (href.startsWith('/assets/') || href.startsWith('/pagefind/') || href.endsWith('.xml') || href.endsWith('.svg') || href.endsWith('.css') || href.endsWith('.js')) {
      if (!fs.existsSync(path.join(distDir, href))) brokenInternal.add(`${path.relative(distDir, file)} -> ${href}`);
      continue;
    }
    const clean = href.replace(/\/$/, '');
    const candidates = [
      path.join(distDir, clean, 'index.html'),
      path.join(distDir, `${clean}.html`),
      path.join(distDir, href),
    ];
    if (clean === '') continue;
    if (!candidates.some((c) => fs.existsSync(c))) {
      brokenInternal.add(`${path.relative(distDir, file)} -> ${href}`);
    }
  }
}
console.log(`Broken internal links: ${brokenInternal.size}`);
if (brokenInternal.size) console.log([...brokenInternal].slice(0, 30).join('\n'));

if (missingAff || missingImgs.size || brokenInternal.size) process.exitCode = 1;
