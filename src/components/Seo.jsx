import React from 'react';
import { Helmet } from 'react-helmet-async';
import { seoData } from '../data';
import { pageMeta } from '../seo/schema.mjs';

// 依路徑輸出 title、description、canonical、Open Graph 與 JSON-LD。
// 內容來源與 build 後產生的靜態 HTML 相同（src/seo/schema.mjs）。
const Seo = ({ path }) => {
  const meta = pageMeta(seoData, path);
  if (!meta) return null;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={meta.canonical} />
      {meta.noindex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:site_name" content="SpotLight 汽車鍍膜" />
      {meta.image && <meta property="og:image" content={meta.image} />}
      <meta name="twitter:card" content={meta.image ? 'summary_large_image' : 'summary'} />
      {meta.jsonLd.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
