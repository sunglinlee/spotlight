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

// 頁面上顯示的照片改用壓縮過的 WebP（public/image/*.webp，最長邊 1920px）。
// 原始 JPG／PNG 保留給 og:image 與結構化資料使用。
export const photo = (src) => asset(src.replace(/\.(jpe?g|png)$/i, '.webp'));

export const formatPrice = (n) => `$${n.toLocaleString('en-US')}`;
