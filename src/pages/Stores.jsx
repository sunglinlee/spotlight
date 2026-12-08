import React from 'react';
import Seo from '../components/Seo';
import { CtaBand, FaqSection, LineCta, PageHero, PhoneCta, SectionHead } from '../components/ui';
import { asset, faq, mainStore as store } from '../data';
import { fullAddress, pageFaq } from '../seo/schema.mjs';

const HOURS_FALLBACK = '營業時間請來電或 LINE 洽詢';

const Stores = () => {
  const address = fullAddress(store);
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <>
      <Seo path="/stores" />
      <PageHero
        crumbs={[{ label: '門市資訊' }]}
        en="Store"
        zh="門市資訊"
        title={`SpotLight ${store.name}`}
        lead={address}
        image={store.photos[0] && store.photos[0].src}
        watermark="Taoyuan"
        actions={
          <>
            <LineCta />
            <PhoneCta />
            <a className="btn btn--ghost" href={store.mapUrl} target="_blank" rel="noopener noreferrer">
              Google 導航
            </a>
          </>
        }
      />

      <section className="section section--grid">
        <div className="container">
          <div className="store">
            <div className="store__photos">
              {store.photos.map((p) => (
                <img key={p.src} src={asset(p.src)} alt={p.alt} loading="lazy" />
              ))}
            </div>
            <div className="store__info">
              <SectionHead en="Information" zh="門市資訊" title={store.name} />
              <dl className="spec-list">
                <div>
                  <dt>地址</dt>
                  <dd>
                    <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
                      {address}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>電話</dt>
                  <dd>
                    <a href={`tel:${store.phone}`}>{store.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>LINE</dt>
                  <dd>{store.lineId}</dd>
                </div>
                <div>
                  <dt>營業時間</dt>
                  <dd>
                    {store.openingHours.length > 0 ? (
                      <ul className="hours">
                        {store.openingHours.map((h) => (
                          <li key={h.days}>
                            <span>{h.days}</span>
                            <span>{h.time}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      store.hours || HOURS_FALLBACK
                    )}
                  </dd>
                </div>
                <div>
                  <dt>服務項目</dt>
                  <dd>{store.services.join('、')}</dd>
                </div>
              </dl>
              <p className="store__legal">{store.legalName}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHead en="Access" zh="交通導航" title="怎麼來" watermark="Map" />
          <div className="map-embed">
            <iframe
              title={`SpotLight ${store.name} 地圖`}
              src={embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          {store.guide.length > 0 && (
            <ul className="info-list">
              {store.guide.map((g) => (
                <li key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="section-note">
            <a className="text-link" href={store.mapUrl} target="_blank" rel="noopener noreferrer">
              在 Google 地圖開啟，查看 Google 評論與路線
            </a>
          </p>
        </div>
      </section>

      {store.reviews.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <SectionHead en="Reviews" zh="Google 評論" title="客人怎麼說" watermark="Review" />
            <ul className="card-grid card-grid--3 review-list">
              {store.reviews.map((r) => (
                <li key={`${r.author}-${r.text.slice(0, 10)}`} className="review">
                  <p className="review__stars" aria-label={`${r.rating} 顆星`}>
                    {'★'.repeat(r.rating)}
                  </p>
                  <p>{r.text}</p>
                  <span>{r.author}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqSection items={pageFaq(faq, '/stores')} />
      <CtaBand />
    </>
  );
};

export default Stores;
