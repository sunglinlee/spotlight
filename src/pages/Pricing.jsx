import React from 'react';
import Seo from '../components/Seo';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import {
  AddonList,
  CoatingCompare,
  InteriorTable,
  MaintenanceTable,
  PolishCards,
  Promotions,
} from '../components/PriceTables';
import { services } from '../data';

const TOC = [
  { id: 'coating', label: '鍍膜方案' },
  { id: 'maintenance', label: '漆面維護保養' },
  { id: 'interior', label: '車內清潔' },
  { id: 'polish', label: '漆面修復' },
  { id: 'addons', label: '加值服務' },
];

const Pricing = () => (
  <>
    <Seo path="/pricing" />
    <PageHero
      crumbs={[{ label: '價目表' }]}
      en="Price List"
      zh="價目表"
      title="價格公開，一次看清楚"
      lead="依車型、座位數分級計價。到店看實車後確認最終價格，實際施工內容依車況評估。"
      image="/image/home_1.jpg"
      watermark="Price"
      note={services.priceNote}
    />

    <nav className="toc" aria-label="價目表目錄">
      <div className="container">
        <ul>
          {TOC.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`}>{t.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>

    <section className="section section--grid" id="coating">
      <div className="container">
        <SectionHead en="Coating" zh="鍍膜方案" title="鍍膜方案" watermark="Coating" />
        <CoatingCompare />
        <div className="promo-row">
          <Promotions />
        </div>
      </div>
    </section>

    <section className="section section--white" id="maintenance">
      <div className="container">
        <SectionHead en="Maintenance" zh="漆面維護保養" title="漆面維護保養" />
        <MaintenanceTable />
      </div>
    </section>

    <section className="section section--paper" id="interior">
      <div className="container">
        <SectionHead en="Interior" zh="車內清潔" title="車內清潔、維護" />
        <InteriorTable />
      </div>
    </section>

    <section className="section section--dark" id="polish">
      <div className="container">
        <SectionHead en="Paint Correction" zh="漆面修復" title="美容漆面修復" />
        <PolishCards />
      </div>
    </section>

    <section className="section section--paper" id="addons">
      <div className="container">
        <SectionHead en="Add-on" zh="加值服務" title="加值服務" />
        <AddonList />
      </div>
    </section>

    <CtaBand title="想知道你的車要多少？LINE 傳車款就好" />
  </>
);

export default Pricing;
