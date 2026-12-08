import site from './site.json';
import pages from './pages.json';
import stores from './stores.json';
import works from './works.json';
import articles from './articles.json';
import faq from './faq.json';
import services from './services.json';

// 網站所有內容資料。SEO 與靜態頁面產生腳本共用 site/pages/stores/works/articles/faq。
export const seoData = { site, pages, stores, works, articles, faq };
export { site, pages, stores, works, articles, faq, services };

export const mainStore = stores[0];

// public/ 下的圖片路徑加上 PUBLIC_URL
export const asset = (src) => `${process.env.PUBLIC_URL}${src}`;

export const formatPrice = (n) => `$${n.toLocaleString('en-US')}`;
