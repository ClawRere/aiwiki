import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const AIWIKI_DIR = 'D:/self/aiwiki';
const MAIN_SITE_DIR = 'D:/self/ClawRere.github.io';

const PACK_FILES = [
  { file: 'motion.html', packId: 'motion', packName: '动效' },
  { file: 'image.html', packId: 'image', packName: '图片' },
  { file: 'video.html', packId: 'video', packName: '视频' },
  { file: 'method.html', packId: 'method', packName: '方法' },
];

// Raw transcription screenshot artifacts & pure duplicate stubs to drop
const DROP_LEGACY_IDS = new Set([
  'i274', // 微交互图鉴原图 (raw screenshot)
  'i275', // 动效名字截图 A (raw screenshot)
  'i276', // 动效名字截图 B (raw screenshot)
  'i97',  // duplicate stub of 缓动效果 (i15)
  'i98',  // duplicate stub of 弹性动画 (i14)
  'i99',  // duplicate stub of 滚动显现 (i1)
  'i101', // duplicate stub of 错峰动画 (i12)
  'i106', // duplicate stub of 文字解码 (i6)
  'i108', // duplicate stub of 打字机效果 (i11)
  'i109', // duplicate stub of 平滑滚动 (i227)
  'i111', // duplicate stub of 视差滚动 (i8)
  'i112', // duplicate stub of 滚动叙事 (i4)
  'i115', // duplicate stub of 横向滚动 (i212)
  'i116', // duplicate stub of 滚动吸附 (i213)
  'i117', // duplicate stub of 跑马灯 (i13)
]);

// Rich engineering specs for unique concepts that previously had "先认名，再找做法" or truncated/private notes
const DESC_OVERRIDES = {
  i19: '磁吸游标滞后跟随并在靠近按钮时吸附放大；滚动码表让每位数字在独立视窗内纵向翻滚至目标值，个位满十带动十位进位，兼具机械仪式感。',
  i100: '多行大标题按行依次从底部遮罩内向上滑出显现（每行间隔 60~90ms，cubic-bezier(0.22,1,0.36,1)），保持版面干净利落。',
  i102: '元素入场时由轻度高斯模糊（blur 8px -> 0）伴随不透明度与微幅上移同步收敛清晰，适合营造柔和高级的首屏呼吸感。',
  i103: '通过裁切遮罩（clip-path / overflow mask）沿单一方向平滑拉开揭晓图片或核心标题，不产生布局位移抖动。',
  i104: '高光渐变带沿文字字形表面缓慢扫过（background-clip: text），仅用于首屏核心关键词或加载态提示，克制不刺眼。',
  i105: '标题拆分为独立字符，按 20~35ms 极短时间差依次浮现或轻微旋转落位，适合品牌主标与章节开场。',
  i107: '两个关键词在切换时通过透明度交叉与适度模糊阈值融合（SVG/CSS filter threshold）平滑变形过渡，传递概念演进。',
  i110: '动效进度不再按固定时间播放，而是直接绑定页面滚动百分比（Scroll-linked Timeline），随滚轮进退实时可逆响应。',
  i113: '随页面向下滚动，中心主视觉或产品视窗由局部连续缩放展开至满屏（或反向收拢入框），制造强烈的空间纵深。',
  i114: '将高帧率产品三维旋转或拆解渲染为轻量序列帧，随滚动位置逐帧驱动 Canvas 绘制，复刻 Apple 产品页级质感。',
  i286: 'AI 人物出图女装核查清单：先定场景再选衣型，控制全身主色不超过三色，明确面料垂坠感与腰线比例，避免廉价塑料反光。',
  i287: 'AI 人物出图男装核查清单：合身度优先于花哨单品，肩线落位准确、领口挺括、裤装直筒利落不堆脚，鞋履与场景调性一致。',
  i288: '人物生图达标基线：主体与背景保留自然景深空间（不生硬贴墙），眼神光清晰，光影方向统一，手部与边缘轮廓零畸变。',
  i289: '人物手部生成规范：在提示词中显式锁定双手数量、具体持物姿态或口袋位置，避免悬空无意义手势导致的多指畸变。',
  i290: '构图纵深与细节规范：以前景虚化拉开前中后景层次，锁定主体标志性细节与材质纹理一致性，保持画面留白干净。',
};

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

function cleanCardTitle(title) {
  return title
    .replace(/^36微交互·UI组件篇\s*·\s*/, '')
    .replace(/^36微交互·黑白篇\s*·\s*/, '')
    .replace(/^28语义动效\s*·\s*/, '')
    .replace(/（([^）]+)）\s*\(\1\)/gi, ' ($1)')
    .replace(/\(\s*([^)]+)\s*\)\s*\(\1\)/gi, ' ($1)')
    .trim();
}

function normalizeConceptKey(packId, subcat, title) {
  // Deduplicate exact duplicate Chinese concepts within the same pack+subcat
  const cn = title
    .replace(/\([^)]*\)/g, '')
    .replace(/（[^）]*）/g, '')
    .replace(/[a-zA-Z0-9·\s/_-]+/g, '')
    .trim();
  return cn.length >= 2 ? `${packId}:${subcat}:${cn}` : `${packId}:${subcat}:${title}`;
}

function loadLegacyHtml(fileName) {
  return execSync(`git -C "${AIWIKI_DIR}" show backup/legacy-before-20261229:${fileName}`, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
}

const catalog = [];
const seenConcepts = new Set();
let seq = 1;

for (const pf of PACK_FILES) {
  const html = loadLegacyHtml(pf.file);
  const chunks = html.split('<div class="card" ').slice(1);

  for (const chunk of chunks) {
    const headMatch = chunk.match(/^id="([^"]+)"\s+data-search="([^"]*)">/);
    if (!headMatch) continue;
    const rawId = headMatch[1];
    if (DROP_LEGACY_IDS.has(rawId)) continue;

    const searchStr = decodeHtml(headMatch[2]);
    const infoIdx = chunk.indexOf('<div class="info">');
    const stageHtml = infoIdx > 0 ? chunk.slice(0, infoIdx) : chunk;
    const infoHtml = infoIdx > 0 ? chunk.slice(infoIdx) : chunk;

    const titleMatch = infoHtml.match(/<h4>([\s\S]*?)<\/h4>/);
    const descMatch = infoHtml.match(/<h4>[\s\S]*?<\/h4><p>([\s\S]*?)<\/p>/);
    const tagMatch = infoHtml.match(/<span class="tag">([\s\S]*?)<\/span>/);
    const linkMatch = infoHtml.match(/<p class="meta">[\s\S]*?<a href="([^"]+)"/);
    const imgMatch = stageHtml.match(/<img src="([^"]+)"/);

    const rawTitle = titleMatch ? decodeHtml(titleMatch[1]) : rawId;
    const title = cleanCardTitle(rawTitle);
    let desc = DESC_OVERRIDES[rawId] || (descMatch ? decodeHtml(descMatch[1]) : '');
    const subcat = tagMatch ? decodeHtml(tagMatch[1]) : pf.packName;
    const extUrl = linkMatch ? decodeHtml(linkMatch[1]) : '';
    const imgSrc = imgMatch ? decodeHtml(imgMatch[1]) : '';

    const cKey = normalizeConceptKey(pf.packId, subcat, title);
    // Keep J-cut & L-cut distinct!
    const isJLCut = /^[JL]\s*型剪辑/i.test(title);
    if (!isJLCut && seenConcepts.has(cKey)) continue;
    seenConcepts.add(cKey);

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

const brokenCount = catalog.filter((c) => /^i\d+$/.test(c.title) || !c.desc || c.desc.includes('先认名，再找做法')).length;
console.log(`Parsed ${catalog.length} clean deduplicated vocabulary entries (broken/stub: ${brokenCount}).`);
if (brokenCount > 0) throw new Error(`Still have ${brokenCount} broken/stub entries!`);

// Extra curated resources added beyond the legacy HTML snapshots
const EXTRA_CURATED_ITEMS = [
  {
    legacyId: 'i598',
    pack: 'method',
    packName: '方法',
    subcat: '工具目录',
    title: 'GradientsHub · 渐变生成器',
    desc: '可视化 CSS / Tailwind 渐变与网纹背景生成器，内置渐变文字工具、抽象纹理库与多色定制，支持代码一键复制。',
    extUrl: 'https://gradientshub.com/gradient-generator',
    keywords: 'gradientshub gradient generator css tailwind 渐变 生成器 配色 网纹 背景',
  },
];

for (const extra of EXTRA_CURATED_ITEMS) {
  const numCode = String(seq).padStart(3, '0');
  catalog.push({
    num: numCode,
    legacyId: extra.legacyId,
    pack: extra.pack,
    packName: extra.packName,
    subcat: extra.subcat,
    title: extra.title,
    desc: extra.desc,
    search: `${numCode} #${numCode} ${extra.title} ${extra.subcat} ${extra.desc} ${extra.keywords}`.toLowerCase(),
    extUrl: extra.extUrl,
    imgSrc: '',
    livePath: '',
  });
  seq++;
}

// Copy deduplicated verified live effects from ClawRere.github.io/public/effects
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

const seenSlugs = new Set();
let copiedEffects = 0;
for (const ef of effectsJson) {
  const slug = ef.path.replace(/^\/?effects\//, '').replace(/\/index\.html$/, '').replace(/\/+$/, '');
  if (seenSlugs.has(slug)) continue;
  const srcDir = path.join(srcEffectsRoot, slug);
  if (!fs.existsSync(path.join(srcDir, 'index.html'))) continue;
  seenSlugs.add(slug);

  const dstDir = path.join(dstEffectsRoot, slug);
  copyDirSync(srcDir, dstDir);

  const numCode = String(seq).padStart(3, '0');
  const subcat = ef.category || '趣味动效';
  const desc = `原生前端交互特效（${subcat}）· 悬停卡片即刻运行真实页面，点击打开全屏交互沙盒。`;

  catalog.push({
    num: numCode,
    legacyId: `fx-${slug}`,
    pack: 'livelab',
    packName: '实战',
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
fs.writeFileSync(path.join(AIWIKI_DIR, 'data/catalog.json'), JSON.stringify(catalog), 'utf8');

const updatedSearchIdx = catalog.map((item) => ({
  title: `${item.packName} / ${item.subcat} / #${item.num} ${item.title}`,
  url: `index.html#${item.num}`,
  text: item.desc,
}));
fs.writeFileSync(path.join(AIWIKI_DIR, 'search-index.json'), JSON.stringify(updatedSearchIdx, null, 2), 'utf8');

const counts = {};
catalog.forEach((c) => { counts[c.pack] = (counts[c.pack] || 0) + 1; });
console.log(`Copied ${copiedEffects} unique live effects. Total unified catalog: ${catalog.length}`, counts);
