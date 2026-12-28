import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const AIWIKI_DIR = 'D:/self/aiwiki';
const MAIN_SITE_DIR = 'D:/self/ClawRere.github.io';

const PACK_FILES = [
  { file: 'motion.html', packId: 'motion', packName: '动效字典' },
  { file: 'image.html', packId: 'image', packName: '图片与光影' },
  { file: 'video.html', packId: 'video', packName: '视频镜头' },
  { file: 'method.html', packId: 'method', packName: '方法与工具' },
];

function decodeHtml(str) {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

function loadLegacyHtml(fileName) {
  const diskPath = path.join(AIWIKI_DIR, fileName);
  if (fs.existsSync(diskPath)) {
    const raw = fs.readFileSync(diskPath, 'utf8');
    if (raw.includes('<div class="card" ')) return raw;
  }
  return execSync(`git -C "${AIWIKI_DIR}" show backup/legacy-before-20261229:${fileName}`, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
}

const catalog = [];
let seq = 1;

for (const pf of PACK_FILES) {
  const html = loadLegacyHtml(pf.file);
  const chunks = html.split('<div class="card" ').slice(1);

  for (const chunk of chunks) {
    const headMatch = chunk.match(/^id="([^"]+)"\s+data-search="([^"]*)">/);
    if (!headMatch) continue;
    const rawId = headMatch[1];
    const searchStr = decodeHtml(headMatch[2]);

    const infoIdx = chunk.indexOf('<div class="info">');
    const stageHtml = infoIdx > 0 ? chunk.slice(0, infoIdx) : chunk;
    const infoHtml = infoIdx > 0 ? chunk.slice(infoIdx) : chunk;

    const titleMatch = infoHtml.match(/<h4>([\s\S]*?)<\/h4>/);
    const descMatch = infoHtml.match(/<h4>[\s\S]*?<\/h4><p>([\s\S]*?)<\/p>/);
    const tagMatch = infoHtml.match(/<span class="tag">([\s\S]*?)<\/span>/);
    const linkMatch = infoHtml.match(/<p class="meta">[\s\S]*?<a href="([^"]+)"/);
    const imgMatch = stageHtml.match(/<img src="([^"]+)"/);

    const title = titleMatch ? decodeHtml(titleMatch[1]) : rawId;
    const desc = descMatch ? decodeHtml(descMatch[1]) : '';
    const subcat = tagMatch ? decodeHtml(tagMatch[1]) : pf.packName;
    const extUrl = linkMatch ? decodeHtml(linkMatch[1]) : '';
    const imgSrc = imgMatch ? decodeHtml(imgMatch[1]) : '';

    const numCode = String(seq).padStart(3, '0');
    catalog.push({
      num: numCode,
      legacyId: rawId,
      pack: pf.packId,
      packName: pf.packName,
      subcat,
      title,
      desc,
      search: `${numCode} #${numCode} ${title} ${subcat} ${desc} ${searchStr}`.toLowerCase(),
      extUrl,
      imgSrc,
      livePath: '',
    });
    seq++;
  }
}

const brokenCount = catalog.filter((c) => /^i\d+$/.test(c.title) || !c.desc).length;
console.log(`Parsed ${catalog.length} entries from legacy aiwiki HTML files (broken/empty: ${brokenCount}).`);
if (brokenCount > 0) {
  throw new Error(`Found ${brokenCount} malformed entries!`);
}

// Copy 92 verified live effects from ClawRere.github.io/public/effects
const effectsJson = JSON.parse(
  fs.readFileSync(path.join(MAIN_SITE_DIR, 'src/data/effects.json'), 'utf8')
);
const srcEffectsRoot = path.join(MAIN_SITE_DIR, 'public/effects');
const dstEffectsRoot = path.join(AIWIKI_DIR, 'effects');

function copyDirSync(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDirSync(s, d);
    else fs.copyFileSync(s, d);
  }
}

let copiedEffects = 0;
for (const ef of effectsJson) {
  const slug = ef.path.replace(/^\/?effects\//, '').replace(/\/+$/, '');
  const srcDir = path.join(srcEffectsRoot, slug);
  if (!fs.existsSync(path.join(srcDir, 'index.html'))) continue;

  const dstDir = path.join(dstEffectsRoot, slug);
  copyDirSync(srcDir, dstDir);

  const numCode = String(seq).padStart(3, '0');
  const subcat = ef.category || '实战特效';
  const desc = `可交互原生前端实战特效（${subcat}）· 悬停卡片实时运行，点击展开全屏沙盒与 AI 复刻提示词。`;

  catalog.push({
    num: numCode,
    legacyId: `fx-${slug}`,
    pack: 'livelab',
    packName: '实战特效',
    subcat,
    title: ef.title,
    desc,
    search: `${numCode} #${numCode} ${ef.title} ${subcat} ${slug} 实战特效 live demo`.toLowerCase(),
    extUrl: '',
    imgSrc: '',
    livePath: `effects/${slug}/index.html`,
  });
  seq++;
  copiedEffects++;
}

fs.mkdirSync(path.join(AIWIKI_DIR, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(AIWIKI_DIR, 'data/catalog.json'),
  JSON.stringify(catalog),
  'utf8'
);

// Update search-index.json for backwards compatibility & external Agent lookup
const updatedSearchIdx = catalog.map((item) => ({
  title: `${item.packName} / ${item.subcat} / #${item.num} ${item.title}`,
  url: `index.html#${item.num}`,
  text: item.desc,
}));
fs.writeFileSync(
  path.join(AIWIKI_DIR, 'search-index.json'),
  JSON.stringify(updatedSearchIdx, null, 2),
  'utf8'
);

console.log(`Copied ${copiedEffects} live effects. Total unified catalog: ${catalog.length} specimens!`);
