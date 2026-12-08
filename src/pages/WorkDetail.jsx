import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArrowIcon, CtaBand, LineCta, SectionHead, WorkCard } from '../components/ui';
import { photo, stores, works } from '../data';
import { workPath, workTitle } from '../seo/schema.mjs';

const SERVICE_LINKS = {
  汽車鍍膜: '/coating',
  鍍膜維護: '/detailing',
  汽車美容: '/detailing',
  內裝清潔: '/detailing',
};

const WorkDetail = () => {
  const { slug } = useParams();
  const work = works.find((w) => w.slug === slug);
  const [active, setActive] = useState(0);
  if (!work) return <Navigate to="/works" replace />;

  const store = stores.find((s) => s.slug === work.store);
  const name = workTitle(work);
  const current = work.photos[Math.min(active, work.photos.length - 1)];
  const others = works.filter((w) => w.slug !== work.slug).slice(0, 3);

  return (
    <>
      <Seo path={workPath(work)} />
      <section className="section section--paper work-detail">
        <div className="container">
          <nav aria-label="麵包屑">
            <ol className="breadcrumb">
              <li>
                <Link to="/">首頁</Link>
              </li>
              <li>
                <Link to="/works">施工案例</Link>
              </li>
              <li aria-current="page">{name}</li>
            </ol>
          </nav>

          <div className="work-detail__grid">
            <div className="gallery">
              <figure className="gallery__main">
                <img src={photo(current.src)} alt={current.alt} />
              </figure>
              {work.photos.length > 1 && (
                <div className="gallery__thumbs">
                  {work.photos.map((p, i) => (
                    <button
                      key={p.src}
                      type="button"
                      className={i === active ? 'is-active' : ''}
                      aria-label={`顯示照片 ${i + 1}`}
                      aria-pressed={i === active}
                      onClick={() => setActive(i)}
                    >
                      <img src={photo(p.src)} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <aside className="spec-card">
              <span className="eyebrow">Case · 施工案例</span>
              <h1>{name}</h1>
              <p className="spec-card__summary">{work.summary}</p>
              <dl className="spec-list">
                <div>
                  <dt>品牌</dt>
                  <dd>{work.brand}</dd>
                </div>
                <div>
                  <dt>車型</dt>
                  <dd>{work.model}</dd>
                </div>
                {store && (
                  <div>
                    <dt>施工門市</dt>
                    <dd>
                      <Link to="/stores">SpotLight {store.name}</Link>
                    </dd>
                  </div>
                )}
              </dl>
              <h2 className="spec-card__sub">施工項目</h2>
              <ul className="tag-list">
                {work.services.map((s) =>
                  SERVICE_LINKS[s] ? (
                    <li key={s}>
                      <Link to={SERVICE_LINKS[s]}>{s}</Link>
                    </li>
                  ) : (
                    <li key={s}>{s}</li>
                  ),
                )}
              </ul>
              <div className="btn-row">
                <LineCta variant="dark">LINE 詢問同款施工</LineCta>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <div className="section-actions">
              <SectionHead en="More Works" zh="其他案例" title="其他案例" />
              <Link className="text-link" to="/works">
                全部案例 <ArrowIcon />
              </Link>
            </div>
            <div className="card-grid card-grid--3">
              {others.map((w) => (
                <WorkCard key={w.slug} work={w} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
};

export default WorkDetail;
