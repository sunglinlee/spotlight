import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArrowIcon, CtaBand, PageHero } from '../components/ui';
import { articles, asset } from '../data';
import { articlePath } from '../seo/schema.mjs';

const Knowledge = () => (
  <>
    <Seo path="/knowledge" />
    <PageHero
      crumbs={[{ label: '保養知識' }]}
      en="Knowledge"
      zh="保養知識"
      title="愛車保養知識"
      lead="鍍膜車怎麼洗、施工後要注意什麼、太陽紋怎麼來，整理成好讀的重點。"
      image="/image/news_1.jpg"
      watermark="Care"
      actions={false}
    />
    <section className="section section--grid">
      <div className="container">
        <div className="card-grid card-grid--2">
          {articles.map((a) => (
            <Link key={a.slug} className="plan-card" to={articlePath(a)}>
              <div className="plan-card__media">
                <img src={asset(a.image)} alt="" loading="lazy" />
              </div>
              <div className="plan-card__body">
                <span className="plan-card__tag">Knowledge</span>
                <h2 className="plan-card__title">{a.title}</h2>
                <p className="plan-card__desc">{a.excerpt}</p>
                <span className="plan-card__more">
                  閱讀全文 <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="section-note">
          還有其他問題？
          <Link className="text-link" to="/faq">
            看常見問題 <ArrowIcon />
          </Link>
        </p>
      </div>
    </section>
    <CtaBand />
  </>
);

export default Knowledge;
