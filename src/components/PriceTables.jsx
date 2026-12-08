import React from 'react';
import { formatPrice, services } from '../data';
import { CheckIcon } from './ui';

const { carTypes, maintenance, interior, polish, addons, coating } = services;

const Dash = () => (
  <span className="dash" aria-label="不含">
    —
  </span>
);

/* 鍍膜方案比較 */
export const CoatingCompare = () => (
  <div className="compare">
    <div className="compare__scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">方案</th>
            {coating.plans.map((p) => (
              <th scope="col" key={p.name}>
                {p.name}
                <small>{p.en}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">價格</th>
            {coating.plans.map((p) => (
              <td key={p.name} className="num">
                {formatPrice(p.price)}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">方案期間</th>
            {coating.plans.map((p) => (
              <td key={p.name}>{p.years} 年</td>
            ))}
          </tr>
          {coating.includes.map((inc) => (
            <tr key={inc}>
              <th scope="row">{inc}</th>
              {coating.plans.map((p) => (
                <td key={p.name}>
                  <CheckIcon />
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row">施工流程</th>
            {coating.plans.map((p) => (
              <td key={p.name}>六大步驟 38 項細節</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

/* 漆面維護保養（四種車型 × 五種方案） */
export const MaintenanceTable = () => (
  <div className="price-panel">
    <div className="price-panel__head">
      <h3>{maintenance.title}</h3>
      <p>依車型分級計價（單位：新台幣）</p>
    </div>
    <div className="compare__scroll">
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">方案</th>
            {carTypes.map((c) => (
              <th scope="col" key={c}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {maintenance.plans.map((plan) => (
            <tr key={plan.name}>
              <th scope="row">
                {plan.name}
                <small>
                  {plan.note}
                  {plan.coatedOnly ? '・限鍍膜車' : ''}
                </small>
              </th>
              {plan.prices.map((price, i) => (
                <td key={carTypes[i]} className="price">
                  {formatPrice(price)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <h4 className="price-panel__sub">施工項目</h4>
    <div className="compare__scroll">
      <table className="price-table price-table--matrix">
        <thead>
          <tr>
            <th scope="col">項目</th>
            {maintenance.plans.map((p) => (
              <th scope="col" key={p.name} className="center">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {maintenance.items.map((item, idx) => (
            <tr key={item}>
              <th scope="row">{item}</th>
              {maintenance.plans.map((p) => (
                <td key={p.name} className={p.includes.includes(idx) ? 'check' : 'dash'}>
                  {p.includes.includes(idx) ? <CheckIcon /> : <Dash />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="price-panel__foot">
      <span>{maintenance.footnote}</span>
      <span>
        {maintenance.extra.name} <strong>+{formatPrice(maintenance.extra.price)}</strong>
      </span>
    </div>
  </div>
);

/* 車內清潔 */
export const InteriorTable = () => (
  <div className="price-panel">
    <div className="price-panel__head">
      <h3>{interior.title}</h3>
      <p>依座位數計價</p>
    </div>
    <div className="compare__scroll">
      <table className="price-table">
        <thead>
          <tr>
            <th scope="col">方案</th>
            {interior.seatTypes.map((s) => (
              <th scope="col" key={s}>
                {s}
              </th>
            ))}
            <th scope="col">施工項目</th>
          </tr>
        </thead>
        <tbody>
          {interior.plans.map((plan) => (
            <tr key={plan.name}>
              <th scope="row">{plan.name}</th>
              {plan.prices.map((price, i) => (
                <td key={interior.seatTypes[i]} className="price">
                  {formatPrice(price)}
                </td>
              ))}
              <td className="price-table__items">{plan.includes.map((i) => interior.items[i]).join('、')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* 漆面修復三級 */
export const PolishCards = () => (
  <>
    <div className="card-grid card-grid--3">
      {polish.plans.map((p, i) => (
        <article key={p.name} className="tier-card">
          <span className="tier-card__level">Level {String(i + 1).padStart(2, '0')}</span>
          <h3>{p.name}</h3>
          <p className="tier-card__price">
            +{formatPrice(p.price)} <small>加購價</small>
          </p>
          <dl>
            <div>
              <dt>施工時間</dt>
              <dd>{p.hours}</dd>
            </div>
            <div>
              <dt>修復程度</dt>
              <dd>{p.result}</dd>
            </div>
          </dl>
          <ul>
            {p.points.map((pt) => (
              <li key={pt}>
                <CheckIcon />
                {pt}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <p className="section-note">{polish.note}</p>
  </>
);

/* 加值服務 */
export const AddonList = () => (
  <ul className="addon-list">
    {addons.map((a) => (
      <li key={a.name}>
        <div>
          <h3>
            {a.name}
            {a.badge && <span className="badge">{a.badge}</span>}
          </h3>
          <p>{a.desc}</p>
        </div>
        <strong>{a.price != null ? formatPrice(a.price) : a.priceText}</strong>
      </li>
    ))}
  </ul>
);

/* 優惠活動 */
export const Promotions = () =>
  services.promotions.map((promo) => (
    <div key={promo.title} className="promo">
      <span className="eyebrow">Promotion · 優惠</span>
      <h3>{promo.title}</h3>
      <ul>
        {promo.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
      <p>{promo.note}</p>
    </div>
  ));
