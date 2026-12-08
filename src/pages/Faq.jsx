import React from 'react';
import Seo from '../components/Seo';
import { CtaBand, FaqList, PageHero } from '../components/ui';
import { faq } from '../data';

const Faq = () => (
  <>
    <Seo path="/faq" />
    <PageHero
      crumbs={[{ label: '保養知識', to: '/knowledge' }, { label: '常見問題' }]}
      en="FAQ"
      zh="常見問題"
      title="常見問題"
      lead="預約、方案價格、鍍膜後保養與保固，常被問到的都整理在這裡。"
      image="/image/news_3.jpg"
      watermark="FAQ"
      actions={false}
    />
    <section className="section section--grid">
      <div className="container container--narrow">
        <FaqList items={faq} />
      </div>
    </section>
    <CtaBand title="沒找到答案？LINE 直接問我們" />
  </>
);

export default Faq;
