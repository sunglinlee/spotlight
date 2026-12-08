import React from 'react';
import Seo from '../components/Seo';
import { CtaBand, FaqSection, MoreLinks, PageHero, SectionHead } from '../components/ui';
import { AddonList, InteriorTable, MaintenanceTable, PolishCards } from '../components/PriceTables';
import { faq, services } from '../data';
import { pageFaq } from '../seo/schema.mjs';

const Detailing = () => (
  <>
    <Seo path="/detailing" />
    <PageHero
      crumbs={[{ label: '汽車美容' }]}
      en="Car Detailing"
      zh="汽車美容"
      title="漆面、內裝、細節，一次整理到好"
      lead="洗車保養、車內深層清潔與漆面修復，依車型與座位數分級公開計價；到店看實車後再確認最終報價。"
      image="/image/work_rs4_2.jpg"
      watermark="Detailing"
      highlights={[
        { title: '透明計價', text: '轎車到商務車四級價格公開' },
        { title: '含車內基礎清潔', text: '所有洗車保養方案皆包含' },
        { title: '分級漆面修復', text: '鏡面拋光到多層次深層修復' },
      ]}
    />

    <section className="section section--grid">
      <div className="container">
        <SectionHead
          en="Maintenance"
          zh="漆面維護保養"
          title="定期保養，讓漆面維持最好的狀態"
          lead="鍍膜車建議定期回廠保養；未鍍膜車也可選擇基礎維護、封體護理或手工頂級棕梠。"
          watermark="Wash"
        />
        <MaintenanceTable />
      </div>
    </section>

    <section className="section section--white">
      <div className="container">
        <SectionHead
          en="Interior"
          zh="車內清潔"
          title="看不見的地方，也照顧到"
          lead="從吸塵、內裝擦拭到深層刷洗、皮椅保養與內裝鍍膜。"
          watermark="Interior"
        />
        <InteriorTable />
      </div>
    </section>

    <section className="section section--dark section--slant">
      <div className="container">
        <SectionHead
          en="Paint Correction"
          zh="漆面修復"
          title="依車況分級拋光"
          lead="太陽紋、螺旋紋、水斑與刮傷，先看實車再建議適合的修復等級。"
          watermark="Polish"
        />
        <PolishCards />
      </div>
    </section>

    <section className="section section--paper">
      <div className="container">
        <SectionHead en="Add-on" zh="加值服務" title="加值服務" lead={services.priceNote} watermark="Option" />
        <AddonList />
      </div>
    </section>

    <FaqSection items={pageFaq(faq, '/detailing')} />
    <MoreLinks
      items={[
        { to: '/coating', en: 'Coating', title: '汽車鍍膜', text: '三種方案，全方案含精緻拋光除紋' },
        { to: '/pricing', en: 'Price', title: '完整價目表', text: '所有服務價格一次看' },
        { to: '/knowledge', en: 'Knowledge', title: '保養知識', text: '鍍膜車洗車、太陽紋成因' },
      ]}
    />
    <CtaBand />
  </>
);

export default Detailing;
