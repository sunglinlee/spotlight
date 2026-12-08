import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import HeroCarousel from '../components/HeroCarousel';
import { ArrowIcon, CtaBand, FaqSection, SectionHead, WorkCard } from '../components/ui';
import { asset, faq, photo, formatPrice, services, site, works } from '../data';
import { faqByTag } from '../seo/schema.mjs';

const { coating, maintenance, interior, polish } = services;

const SLIDES = [
  {
    eyebrow: 'Car Detailing',
    title: '精緻平價「鍍膜 × 貼膜」專門店',
    lead: `${site.foundingYear} 年成立，累積 ${site.carsServed}+ 台施工經驗。鍍膜、美容、內裝清潔，一間店整理到好。`,
    image: '/image/home.png',
    cta: '看鍍膜方案',
    to: '/coating',
  },
  {
    eyebrow: 'Studio',
    title: '全新空間 × 專業設備 × 熟練工藝',
    lead: '每一部車，我們都當作品在對待。照顧你的愛車，也照顧愛車的你。',
    image: '/image/home_3.jpg',
    cta: '門市資訊',
    to: '/stores',
  },
  {
    eyebrow: 'Paint Correction',
    title: '漆面調整，糖果光澤的秘密',
    lead: '依車況分級拋光，從鏡面拋光到多層次深層修復，處理太陽紋、水斑與細紋。',
    image: '/image/work_911_1.jpg',
    cta: '看漆面修復',
    to: '/detailing',
  },
  {
    eyebrow: 'Coating Plan',
    title: `鍍膜方案 ${formatPrice(coating.plans[0].price)} 起`,
    lead: '一年、兩年、三年三種方案，全方案含精緻拋光除紋，再加贈犀牛皮門碗貼保護組。',
    image: '/image/home_1.jpg',
    cta: '看價目表',
    to: '/pricing',
  },
];

const SERVICES = [
  {
    to: '/coating',
    en: 'Coating',
    title: '汽車鍍膜',
    text: `一年・兩年・三年三方案，全方案含精緻拋光除紋，加贈犀牛皮門碗貼。`,
    price: coating.plans[0].price,
    priceNote: '經典一年期',
    image: '/image/news_1.jpg',
  },
  {
    to: '/detailing',
    en: 'Detailing',
    title: '漆面維護保養',
    text: `${maintenance.plans.length} 種洗車保養方案，依轎車到商務車四級計價，皆含車內基礎清潔。`,
    price: Math.min(...maintenance.plans.flatMap((p) => p.prices)),
    priceNote: '鍍膜回廠保養・轎車',
    image: '/image/work_rs4_2.jpg',
  },
  {
    to: '/detailing',
    en: 'Interior',
    title: '車內清潔、維護',
    text: '深層清潔、皮椅保養、全車內保養到內裝鍍膜，五人座與七人座分級。',
    price: interior.plans[0].prices[0],
    priceNote: '深層清潔・五人座',
    image: '/image/work_r8_1.jpg',
  },
  {
    to: '/detailing',
    en: 'Paint Correction',
    title: '美容漆面修復',
    text: '鏡面拋光、中淺層細紋修復、多層次深層修復，依車況分級處理。',
    price: polish.plans[0].price,
    priceNote: '鏡面拋光・加購',
    image: '/image/home_1.jpg',
  },
];

const REASONS = [
  { title: '塗裝專業出身', text: '30 多年專注漆面技術，曾為日本原廠倚重的台灣塗裝公司，有自己的生產線與實驗設備。' },
  { title: `${site.carsServed}+ 台實績`, text: `${site.foundingYear} 年成立至今，累積超過 ${site.carsServed} 台施工經驗與客人誠心推薦。` },
  { title: '六大步驟 38 項細節', text: '從前置溝通、洗車、拋光、鍍膜到檢查交車，技師自檢後再由主管審核。' },
  { title: '完善的保固措施', text: '碰撞烤漆後免費補鍍膜（酌收洗車費），加裝改裝部件也能補上鍍膜。' },
];

const Home = () => (
  <>
    <Seo path="/" />
    <HeroCarousel slides={SLIDES} />

    {/* 使用廠牌（有資料才顯示）＋搭配服務 */}
    <section className="section section--grid">
      <div className="container">
        <SectionHead
          en="Services"
          zh="搭配服務"
          title="從鍍膜到內裝，一次整理到好"
          lead="依你的車況與用車習慣搭配方案；價格依車型分級公開，到店看實車再確認最終報價。"
          watermark="Service"
          center
        />
        {site.brands.length > 0 && (
          <ul className="brand-wall" aria-label="使用廠牌">
            {site.brands.map((brand) => (
              <li key={brand.name}>
                {brand.logo ? <img src={asset(brand.logo)} alt={brand.name} loading="lazy" /> : brand.name}
              </li>
            ))}
          </ul>
        )}
        <div className="card-grid card-grid--4">
          {SERVICES.map((s) => (
            <Link key={s.title} className="plan-card" to={s.to}>
              <div className="plan-card__media">
                <img src={photo(s.image)} alt="" loading="lazy" />
              </div>
              <div className="plan-card__body">
                <span className="plan-card__tag">{s.en}</span>
                <h3 className="plan-card__title">
                  {s.title} <ArrowIcon />
                </h3>
                <p className="plan-card__desc">{s.text}</p>
                <div className="plan-card__foot">
                  <p className="plan-card__price">
                    {formatPrice(s.price)} <small>起（{s.priceNote}）</small>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* 鍍膜方案 */}
    <section className="section section--dark section--slant">
      <div className="container">
        <SectionHead
          en="Coating Plan"
          zh="鍍膜方案"
          title="三種鍍膜方案，價格一次看清楚"
          lead={`全方案皆包含${coating.includes.join('，並')}。`}
          watermark="Coating"
          center
        />
        <ul className="coating-plans">
          {coating.plans.map((plan, i) => (
            <li key={plan.name} className={i === 1 ? 'is-featured' : ''}>
              <span className="coating-plans__en">{plan.en}</span>
              <h3>{plan.name}</h3>
              <p className="coating-plans__price">{formatPrice(plan.price)}</p>
              <ul>
                {coating.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="section-note">
          <Link className="text-link" to="/coating">
            看鍍膜流程與保固 <ArrowIcon />
          </Link>
        </p>
      </div>
    </section>

    {/* 品牌理由 */}
    <section className="section section--paper">
      <div className="container">
        <div className="why">
          <div className="why__media">
            <img src={photo('/image/home_2.jpg')} alt="SpotLight 技師施工細節" loading="lazy" />
          </div>
          <div>
            <SectionHead en="Why SpotLight" zh="品牌理念" title="平價的消費，專業的施工品質" watermark="Why">
              <p className="lead">以親切的服務與完善的保固措施，用良心立足於汽車美容界，永遠守護您的愛車。</p>
            </SectionHead>
            <ul className="why__list">
              {REASONS.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
            <Link className="text-link" to="/about">
              關於 SpotLight <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* 施工案例 */}
    <section className="section section--white">
      <div className="container">
        <div className="section-actions">
          <SectionHead en="Selected Works" zh="施工案例" title="完工實拍" watermark="Works" />
          <Link className="text-link" to="/works">
            更多案例 <ArrowIcon />
          </Link>
        </div>
        <div className="card-grid card-grid--3">
          {works.slice(0, 3).map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>
      </div>
    </section>

    <FaqSection items={faqByTag(faq, 'general')} />
    <CtaBand />
  </>
);

export default Home;
