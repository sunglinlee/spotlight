import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArrowIcon, CtaBand, PageHero, SectionHead } from '../components/ui';
import { asset, site } from '../data';

const STATS = [
  { num: site.foundingYear, label: '成立年份' },
  { num: '30+', label: '年塗裝專業背景' },
  { num: `${site.carsServed}+`, label: '台施工實績' },
];

const About = () => (
  <>
    <Seo path="/about" />
    <PageHero
      crumbs={[{ label: '關於我們' }]}
      en="About"
      zh="關於我們"
      title="以良心立足汽車美容界"
      lead={site.slogan}
      image="/image/home_3.jpg"
      watermark="About"
    />

    <section className="section section--grid">
      <div className="container">
        <ul className="stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="why">
          <div className="why__media">
            <img src={asset('/image/home_2.jpg')} alt="SpotLight 施工細節" loading="lazy" />
          </div>
          <div className="prose">
            <SectionHead en="Story" zh="品牌故事" title="平價的消費，專業的施工品質" watermark="Story" />
            <p>
              SpotLight 鍍膜成立於 {site.foundingYear} 年，位於北部汽車美容林立的一級戰區，提供汽車鍍膜、貼膜的各項優質服務。秉持平價的消費、專業的施工品質，被廣大的消費者信賴；再以親切的服務與完善的保固措施，讓
              SpotLight 鍍膜以良心立足於汽車美容界，永遠守護您的愛車。
            </p>
            <p>
              我們從以前在業界就是專業的塗裝公司，30 幾年來都精進在漆面上的技術，是日本原廠生產製造倚重的台灣塗裝專業公司，有自己的生產線與實驗設備。現在我們跨足汽車美容領域，以豐富的經驗與強悍的技術背景，作為 SpotLight
              客人最好的後盾。
            </p>
            <p>累積 {site.carsServed} 台以上的施工實績，感謝客人誠心推薦。</p>
            <Link className="text-link" to="/coating">
              了解鍍膜方案 <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </>
);

export default About;
