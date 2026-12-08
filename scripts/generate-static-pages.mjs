// build 後執行（npm 的 postbuild）：
// 1. 以 build/index.html 為樣板，替每個路由產生 build/<path>/index.html，
//    寫入該頁的 title、description、canonical、Open Graph 與 JSON-LD。
//    GitHub Pages 因此能對子頁直接回 200，爬蟲不執行 JS 也讀得到 meta。
// 2. 舊網址產生轉址頁（meta refresh + canonical）。
// 3. 產生 sitemap.xml、robots.txt。
//
// 標籤都加上 data-rh="true"，React 端的 react-helmet-async 載入後會接手並替換，不會重複。
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { REDIRECTS, absoluteUrl, allPaths, pageMeta } from '../src/seo/schema.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = join(root, 'build');
const readJson = async (file) => JSON.parse(await readFile(join(root, 'src/data', file), 'utf8'));

const [site, pages, stores, works, articles, faq] = await Promise.all(
  ['site', 'pages', 'stores', 'works', 'articles', 'faq'].map((name) => readJson(`${name}.json`)),
);
const data = { site, pages, stores, works, articles, faq };

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// JSON-LD 放在 <script> 內，跳脫 < 避免 </script> 提早結束
const safeJson = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

const headTags = (meta) =>
  [
    `<title data-rh="true">${escapeHtml(meta.title)}</title>`,
    `<meta data-rh="true" name="description" content="${escapeHtml(meta.description)}"/>`,
    `<link data-rh="true" rel="canonical" href="${escapeHtml(meta.canonical)}"/>`,
    ...(meta.noindex ? [`<meta data-rh="true" name="robots" content="noindex"/>`] : []),
    `<meta data-rh="true" property="og:title" content="${escapeHtml(meta.title)}"/>`,
    `<meta data-rh="true" property="og:description" content="${escapeHtml(meta.description)}"/>`,
    `<meta data-rh="true" property="og:type" content="website"/>`,
    `<meta data-rh="true" property="og:url" content="${escapeHtml(meta.canonical)}"/>`,
    `<meta data-rh="true" property="og:locale" content="zh_TW"/>`,
    `<meta data-rh="true" property="og:site_name" content="SpotLight 汽車鍍膜"/>`,
    ...(meta.image ? [`<meta data-rh="true" property="og:image" content="${escapeHtml(meta.image)}"/>`] : []),
    `<meta data-rh="true" name="twitter:card" content="${meta.image ? 'summary_large_image' : 'summary'}"/>`,
    ...meta.jsonLd.map((ld) => `<script data-rh="true" type="application/ld+json">${safeJson(ld)}</script>`),
  ].join('');

const outputFile = (path) =>
  path === '/' ? join(buildDir, 'index.html') : join(buildDir, path.slice(1), 'index.html');

const write = async (path, html) => {
  const file = outputFile(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
};

const template = (await readFile(join(buildDir, 'index.html'), 'utf8')).replace(/<title>[\s\S]*?<\/title>/, '');
if (!template.includes('</head>')) throw new Error('build/index.html 找不到 </head>');

const paths = allPaths(data);
for (const path of paths) {
  const meta = pageMeta(data, path);
  if (!meta) throw new Error(`找不到 ${path} 的 SEO 資料`);
  await write(path, template.replace('</head>', `${headTags(meta)}</head>`));
}

for (const [from, to] of Object.entries(REDIRECTS)) {
  const target = absoluteUrl(site, to);
  await write(
    from,
    `<!DOCTYPE html><html lang="zh-TW"><head><meta charset="utf-8"/>` +
      `<title>SpotLight 汽車鍍膜</title><meta name="robots" content="noindex"/>` +
      `<link rel="canonical" href="${target}"/><meta http-equiv="refresh" content="0; url=${to}/"/>` +
      `</head><body><a href="${to}/">前往新頁面</a></body></html>`,
  );
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paths
    .filter((path) => !pageMeta(data, path).noindex)
    .map((path) => `  <url><loc>${absoluteUrl(site, path)}</loc></url>`).join('\n') +
  `\n</urlset>\n`;
await writeFile(join(buildDir, 'sitemap.xml'), sitemap);
await writeFile(join(buildDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`靜態頁面：${paths.length} 頁、轉址 ${Object.keys(REDIRECTS).length} 頁，已產生 sitemap.xml、robots.txt`);
