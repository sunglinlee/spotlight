import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArrowIcon, CtaBand, FaqSection, PageHero, SectionHead, WorkCard } from '../components/ui';
import { CoatingCompare } from '../components/PriceTables';
import { faq, formatPrice, services, works } from '../data';
import { pageFaq } from '../seo/schema.mjs';

const { coating, coatingProcess } = services;
const detailCount = coatingProcess.reduce((n, s) => n + s.steps.length, 0);

const WARRANTY = [
  { title: '碰撞烤漆補鍍', text: '碰撞需要烤漆時，幫你拋光校正並補上原本的鍍膜，不收鍍膜費（酌收洗車費）。' },
  { title: '加裝部件補鍍', text: '加裝空力套件、換新鋁圈等改裝部件，也能針對新部件補上鍍膜，不另收鍍膜費。' },
  { title: '電子保固說明', text: '交車時加入 LINE@，取得電子保固與保養注意事項。' },
];

const AFTERCARE = [
  '施工後 7 天內不能洗車，1 週內盡量避開陰雨天，也不要高速行駛',
  '施工後一個月回店檢查鍍膜狀況',
  '使用手工洗車，不使用自動洗車機與機器打蠟',
  '洗車後把水珠擦乾，避免水漬殘留',
  '建議每 2–3 個月回店做專業深度清洗與塗層密封護理',
];

const Coating = () => (
  <>
    <Seo path="/coating" />
    <PageHero
      crumbs={[{ label: '汽車美容', to: '/detailing' }, { label: '汽車鍍膜' }]}
      en="Coating"
      zh="汽車鍍膜"
      title={`汽車鍍膜 ${formatPrice(coating.plans[0].price)} 起`}
      lead={`一年、兩年、三年三種方案，全方案皆包含${coating.includes.join('，並')}。`}
      image="/image/work_911_1.jpg"
      watermark="Coating"
      highlights={[
        { title: '精緻拋光除紋', text: '全方案標配，鍍膜前先處理漆面' },
        { title: `${coatingProcess.length} 大步驟 ${detailCount} 項細節`, text: '技師自檢＋主管審核' },
        { title: '完善保固', text: '碰撞烤漆免費補鍍膜' },
      ]}
    />

    <section className="section section--grid">
      <div className="container">
        <SectionHead
          en="Plan"
          zh="方案比較"
          title="三種方案，差在保護年限"
          lead="施工流程與標配項目相同，依你預計的用車與保養習慣選擇年限。"
          watermark="Plan"
        />
        <CoatingCompare />
        <p className="section-note">{services.priceNote}</p>
      </div>
    </section>

    <section className="section section--dark section--slant">
      <div className="container">
        <SectionHead
          en="Process"
          zh="施工流程"
          title={`${coatingProcess.length} 大步驟、${detailCount} 項細節`}
          lead="每一台車都照同一套標準施工，交車前由技師自檢、主管再審核一次。"
          watermark="Process"
        />
        <ol className="steps steps--3">
          {coatingProcess.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
              <details className="step__details">
                <summary>看 {step.steps.length} 項細節</summary>
                <ul>
                  {step.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="section section--paper">
      <div className="container">
        <div className="split">
          <div>
            <SectionHead en="Warranty" zh="保固" title="施工後，我們也在" watermark="Care" />
            <ul className="info-list">
              {WARRANTY.map((w) => (
                <li key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead en="Aftercare" zh="鍍膜後照護" title="這樣照顧，鍍膜更持久" />
            <ol className="num-list">
              {AFTERCARE.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
            <Link className="text-link" to="/knowledge/after-coating-care">
              鍍膜後注意事項 <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className="section section--white">
      <div className="container">
        <div className="section-actions">
          <SectionHead en="Works" zh="鍍膜案例" title="鍍膜完工實拍" watermark="Works" />
          <Link className="text-link" to="/works">
            更多案例 <ArrowIcon />
          </Link>
        </div>
        <div className="card-grid card-grid--3">
          {works
            .filter((w) => w.services.includes('汽車鍍膜'))
            .slice(0, 3)
            .map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
        </div>
      </div>
    </section>

    <FaqSection items={pageFaq(faq, '/coating')} />
    <CtaBand title="不確定選哪個方案？傳照片給我們" />
  </>
);

export default Coating;
