// SEO 共用邏輯：React 端（<Seo />）與 build 後產生靜態 HTML 的腳本
// （scripts/generate-static-pages.mjs）共用同一份，確保兩邊的 title、
// description、canonical 與 JSON-LD 一致。
// 這個檔案不能 import 任何東西，資料一律由呼叫端傳入：
// data = { site, pages, stores, works, articles, faq }

export const fullAddress = (store) =>
  `${store.address.region}${store.address.locality}${store.address.street}`;

// 03-3160000 → +886-3-3160000
export const toE164 = (phone) => `+886-${phone.replace(/^0/, '')}`;

export const lineUrl = (lineId) => `https://line.me/R/ti/p/${encodeURIComponent(lineId)}`;

// 對外網址一律以斜線結尾（GitHub Pages 以 <path>/index.html 提供頁面，
// 不帶斜線的網址會先 301 轉址），首頁除外。
export const absoluteUrl = (site, path) =>
  path === '/' ? `${site.url}/` : `${site.url}${path.replace(/\/?$/, '/')}`;

export const workPath = (work) => `/works/${work.slug}`;
export const articlePath = (article) => `/knowledge/${article.slug}`;
export const workTitle = (work) => `${work.brand} ${work.model}`;

// 營業時間：stores.json 的 openingHours 格式
// [{ "days": ["Monday", "Tuesday"], "opens": "10:00", "closes": "20:00" }]
const DAY_ZH = {
  Monday: '一',
  Tuesday: '二',
  Wednesday: '三',
  Thursday: '四',
  Friday: '五',
  Saturday: '六',
  Sunday: '日',
};
const DAY_ORDER = Object.keys(DAY_ZH);

const dayLabel = (days) => {
  const idx = days.map((d) => DAY_ORDER.indexOf(d)).sort((a, b) => a - b);
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (idx.length > 2 && consecutive) return `週${DAY_ZH[DAY_ORDER[idx[0]]]}至週${DAY_ZH[DAY_ORDER[idx[idx.length - 1]]]}`;
  return `週${idx.map((i) => DAY_ZH[DAY_ORDER[i]]).join('、')}`;
};

export const openingRows = (store) =>
  (store.openingHours || []).map((h) => ({ label: dayLabel(h.days), time: `${h.opens}–${h.closes}` }));

// 一行摘要（footer、CTA 用）；沒有資料回傳 null
export const hoursSummary = (store) => {
  const rows = openingRows(store);
  return rows.length ? rows.map((r) => `${r.label} ${r.time}`).join('，') : null;
};

export const faqByTag = (faq, tag) => faq.filter((f) => f.tags.includes(tag));

const HOME = { name: '首頁', path: '/' };

export const organizationLd = (site) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.fullName,
  url: absoluteUrl(site, '/'),
  logo: `${site.url}${site.logo}`,
  foundingDate: String(site.foundingYear),
  sameAs: [site.instagram].filter(Boolean),
});

export const storeLd = (site, store) => {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    '@id': `${absoluteUrl(site, '/stores')}#${store.slug}`,
    name: `SpotLight ${store.name}`,
    alternateName: store.legalName,
    url: absoluteUrl(site, '/stores'),
    telephone: toE164(store.phone),
    address: {
      '@type': 'PostalAddress',
      streetAddress: store.address.street,
      addressLocality: store.address.locality,
      addressRegion: store.address.region,
      addressCountry: 'TW',
    },
    hasMap: store.mapUrl,
    parentOrganization: { '@type': 'Organization', name: site.fullName, url: absoluteUrl(site, '/') },
  };
  if (store.photos.length) ld.image = store.photos.map((p) => `${site.url}${p.src}`);
  if (store.geo) ld.geo = { '@type': 'GeoCoordinates', latitude: store.geo.lat, longitude: store.geo.lng };
  if (store.openingHours.length) {
    ld.openingHoursSpecification = store.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  return ld;
};

export const breadcrumbLd = (site, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(site, item.path),
  })),
});

export const faqLd = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

const articleLd = (site, article) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  description: article.excerpt,
  image: `${site.url}${article.image}`,
  mainEntityOfPage: absoluteUrl(site, articlePath(article)),
  publisher: { '@type': 'Organization', name: site.fullName, logo: { '@type': 'ImageObject', url: `${site.url}${site.logo}` } },
});

// 各頁要附的 FAQ（同時用於頁面顯示與 FAQPage JSON-LD）
export const PAGE_FAQ_TAG = {
  '/faq': null, // 全部
  '/coating': 'coating',
  '/detailing': 'detailing',
  '/stores': 'store',
};

export const pageFaq = (faq, path) => {
  if (!(path in PAGE_FAQ_TAG)) return [];
  const tag = PAGE_FAQ_TAG[path];
  return tag ? faqByTag(faq, tag) : faq;
};

// 回傳某個路徑的完整 SEO 資訊；找不到時回傳 null。
export const pageMeta = (data, path) => {
  const { site, pages, stores, works, articles, faq } = data;

  if (pages[path]) {
    const page = pages[path];
    const crumbs = page.breadcrumb ? [HOME, { name: page.breadcrumb, path }] : null;
    const jsonLd = [];
    if (path === '/') jsonLd.push(organizationLd(site));
    if (path === '/stores') stores.forEach((s) => jsonLd.push(storeLd(site, s)));
    if (crumbs) jsonLd.push(breadcrumbLd(site, crumbs));
    const qa = pageFaq(faq, path);
    if (qa.length) jsonLd.push(faqLd(qa));
    return {
      title: page.title,
      description: page.description,
      canonical: absoluteUrl(site, path),
      noindex: Boolean(page.noindex),
      // 頁面可在 pages.json 用 "image" 指定分享圖，沒有就用全站預設
      image: `${site.url}${page.image || site.ogImage}`,
      jsonLd,
    };
  }

  const work = works.find((w) => workPath(w) === path);
  if (work) {
    const name = workTitle(work);
    return {
      title: `${name} ${work.services.join('・')}施工案例｜SpotLight 汽車鍍膜`,
      description: `${work.summary} 施工項目：${work.services.join('、')}。SpotLight 桃園大有店施工。`,
      canonical: absoluteUrl(site, path),
      image: work.photos[0] && `${site.url}${work.photos[0].src}`,
      noindex: false,
      jsonLd: [breadcrumbLd(site, [HOME, { name: '施工案例', path: '/works' }, { name, path }])],
    };
  }

  const article = articles.find((a) => articlePath(a) === path);
  if (article) {
    return {
      title: `${article.title}｜SpotLight 保養知識`,
      description: article.excerpt,
      canonical: absoluteUrl(site, path),
      image: `${site.url}${article.image}`,
      noindex: false,
      jsonLd: [
        articleLd(site, article),
        breadcrumbLd(site, [HOME, { name: '保養知識', path: '/knowledge' }, { name: article.title, path }]),
      ],
    };
  }

  return null;
};

export const allPaths = ({ pages, works, articles }) => [
  ...Object.keys(pages),
  ...works.map(workPath),
  ...articles.map(articlePath),
];

// 舊網址 → 新網址（React Router 與靜態轉址頁共用）
export const REDIRECTS = {
  '/location': '/stores',
  '/stores/dayou': '/stores',
  '/stores/nankan': '/stores',
  '/news': '/knowledge',
  '/booking': '/pricing',
  '/coating-work': '/coating',
  '/warranty': '/faq',
};
