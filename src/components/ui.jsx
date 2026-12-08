import React from 'react';
import { Link } from 'react-router-dom';
import { asset, mainStore, site } from '../data';
import { fullAddress, lineUrl, workPath, workTitle } from '../seo/schema.mjs';

/* ---------- Icons ---------- */
export const ArrowIcon = ({ className = 'arrow' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const LineIcon = ({ className = 'line-dot' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 3C6.48 3 2 6.6 2 11.04c0 3.98 3.55 7.31 8.35 7.94.33.07.77.22.88.5.1.25.07.65.03.9l-.14.86c-.04.25-.2.99.87.54 1.07-.45 5.76-3.39 7.86-5.81C21.29 14.4 22 12.8 22 11.04 22 6.6 17.52 3 12 3Z"
    />
  </svg>
);

export const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-label="包含">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.96v2.24H8v3h2.5V21h3Z" />
  </svg>
);

/* ---------- 按鈕 ---------- */
export const LineCta = ({ variant = 'light', children = 'LINE 線上預約', className = '' }) => (
  <a
    className={`btn btn--${variant} ${className}`}
    href={lineUrl(site.brandLine || mainStore.lineId)}
    target="_blank"
    rel="noopener noreferrer"
  >
    <LineIcon />
    {children}
  </a>
);

export const PhoneCta = ({ variant = 'ghost' }) => (
  <a className={`btn btn--${variant}`} href={`tel:${mainStore.phone}`}>
    {mainStore.phone}
  </a>
);

/* ---------- 標題 ---------- */
export const SectionHead = ({ en, zh, title, lead, watermark, center = false, children }) => (
  <div className={`section-head ${center ? 'section-head--center' : ''}`}>
    {watermark && (
      <span className="watermark" aria-hidden="true">
        {watermark}
      </span>
    )}
    <span className="eyebrow">
      {en}
      {zh ? ` · ${zh}` : ''}
    </span>
    <h2>{title}</h2>
    {lead && <p className="lead">{lead}</p>}
    {children}
  </div>
);

/* ---------- 頁面 Hero ---------- */
export const PageHero = ({ crumbs, en, zh, title, lead, image, watermark, actions, highlights, note }) => (
  <header className="page-hero">
    {image && <img className="page-hero__bg" src={asset(image)} alt="" />}
    <div className="container page-hero__inner">
      {watermark && (
        <span className="watermark" aria-hidden="true">
          {watermark}
        </span>
      )}
      {crumbs && (
        <nav aria-label="麵包屑">
          <ol className="breadcrumb">
            <li>
              <Link to="/">首頁</Link>
            </li>
            {crumbs.map((c) =>
              c.to ? (
                <li key={c.label}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ) : (
                <li key={c.label} aria-current="page">
                  {c.label}
                </li>
              ),
            )}
          </ol>
        </nav>
      )}
      <span className="eyebrow">
        {en}
        {zh ? ` · ${zh}` : ''}
      </span>
      <h1>{title}</h1>
      {lead && <p className="page-hero__lead">{lead}</p>}
      {actions !== false && (
        <div className="btn-row">
          {actions || (
            <>
              <LineCta />
              <PhoneCta />
            </>
          )}
        </div>
      )}
      {highlights && (
        <ul className="page-hero__highlights">
          {highlights.map((h) => (
            <li key={h.title}>
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </li>
          ))}
        </ul>
      )}
      {note && <p className="page-hero__note">{note}</p>}
    </div>
  </header>
);

/* ---------- FAQ ---------- */
export const FaqList = ({ items, openFirst = true }) => (
  <div className="faq-list">
    {items.map((item, i) => (
      <details className="faq-item" key={item.q} open={openFirst && i === 0}>
        <summary>{item.q}</summary>
        <p>{item.a}</p>
      </details>
    ))}
  </div>
);

export const FaqSection = ({ items, title = '常見問題', lead, more = true }) =>
  items.length > 0 && (
    <section className="section section--paper">
      <div className="container container--narrow">
        <SectionHead en="FAQ" zh="常見問題" title={title} lead={lead} watermark="FAQ" center />
        <FaqList items={items} />
        {more && (
          <p className="section-note" style={{ textAlign: 'center' }}>
            <Link className="text-link" to="/faq">
              看全部常見問題 <ArrowIcon />
            </Link>
          </p>
        )}
      </div>
    </section>
  );

/* ---------- CTA ---------- */
export const CtaBand = ({ title = '還在比較方案？LINE 聊聊就好', lead, image = '/image/home_3.jpg' }) => (
  <section className="cta-band">
    <img className="cta-band__bg" src={asset(image)} alt="" loading="lazy" />
    <div className="cta-band__inner">
      <span className="eyebrow">Reservation · 預約諮詢</span>
      <h2>{title}</h2>
      <p>{lead || '傳車款與想處理的狀況給我們，先幫你評估適合的方案；到店看實車後再確認最終價格。'}</p>
      <div className="btn-row">
        <LineCta />
        <PhoneCta />
      </div>
      <p className="cta-band__meta">
        SpotLight {mainStore.name}｜{fullAddress(mainStore)}
        {mainStore.hours ? `｜${mainStore.hours}` : ''}
      </p>
    </div>
  </section>
);

/* ---------- 延伸連結 ---------- */
export const MoreLinks = ({ items }) => (
  <section className="section section--grid">
    <div className="container">
      <SectionHead en="More" zh="延伸閱讀" title="更多資訊" />
      <ul className="more-links">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              <small>{item.en}</small>
              <strong>
                {item.title} <ArrowIcon />
              </strong>
              <span>{item.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- 案例卡 ---------- */
export const WorkCard = ({ work }) => (
  <Link className="work-card" to={workPath(work)}>
    <div className="work-card__media">
      <img src={asset(work.photos[0].src)} alt={work.photos[0].alt} loading="lazy" />
    </div>
    <div className="work-card__body">
      <div className="work-card__tags">
        {work.services.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <h3>{workTitle(work)}</h3>
      <p>{work.summary}</p>
    </div>
  </Link>
);
