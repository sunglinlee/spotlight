import React, { useState } from 'react';
import Seo from '../components/Seo';
import { CtaBand, PageHero, WorkCard } from '../components/ui';
import { works } from '../data';

// 以「施工項目」篩選；項目清單由資料自動產生
const FILTERS = ['全部', ...Array.from(new Set(works.flatMap((w) => w.services)))];

const Works = () => {
  const [filter, setFilter] = useState('全部');
  const list = filter === '全部' ? works : works.filter((w) => w.services.includes(filter));

  return (
    <>
      <Seo path="/works" />
      <PageHero
        crumbs={[{ label: '施工案例' }]}
        en="Works"
        zh="施工案例"
        title="完工實拍"
        lead="每台車都是作品。點進案例看車輛資訊、完工照片與施工項目。"
        image="/image/work_r8_1.jpg"
        watermark="Works"
        actions={false}
      />
      <section className="section section--grid">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="依施工項目篩選">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-bar__btn ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="card-grid card-grid--3">
            {list.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
};

export default Works;
