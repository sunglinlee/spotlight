import React from 'react';
import Seo from '../components/Seo';
import { CtaBand, MoreLinks, PageHero } from '../components/ui';

// 汽車隔音：客戶尚未提供方案內容，先以佔位頁上線（noindex），資料到位後再補。
const Soundproofing = () => (
  <>
    <Seo path="/soundproofing" />
    <PageHero
      crumbs={[{ label: '汽車美容', to: '/detailing' }, { label: '汽車隔音' }]}
      en="Soundproofing"
      zh="汽車隔音"
      title="汽車隔音"
      lead="隔音方案內容整理中。想了解施工內容與報價，歡迎直接 LINE 告訴我們你的車款與需求。"
      image="/image/home_2.jpg"
      watermark="Quiet"
    />
    <MoreLinks
      items={[
        { to: '/coating', en: 'Coating', title: '汽車鍍膜', text: '三種方案，全方案含精緻拋光除紋' },
        { to: '/detailing', en: 'Detailing', title: '汽車美容', text: '漆面保養、車內清潔、漆面修復' },
        { to: '/stores', en: 'Store', title: '門市資訊', text: '桃園大有店地址、電話、導航' },
      ]}
    />
    <CtaBand title="想了解隔音方案？LINE 問我們" />
  </>
);

export default Soundproofing;
