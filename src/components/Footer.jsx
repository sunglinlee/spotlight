import React from 'react';
import { Link } from 'react-router-dom';
import { mainStore, site, stores } from '../data';
import { fullAddress, lineUrl } from '../seo/schema.mjs';
import { FacebookIcon, InstagramIcon, LineIcon } from './ui';

const Footer = () => (
  <footer className="site-footer">
    <div className="container site-footer__main">
      <div className="site-footer__brand">
        <img src={`${process.env.PUBLIC_URL}${site.logo}`} alt="SpotLight Car Detailing" width="134" height="50" />
        <p>
          {site.foundingYear} 年成立，{site.slogan}。累積 {site.carsServed}+ 台施工經驗，完全預約制，LINE 排時段。
        </p>
        <div className="site-footer__social">
          <a href={lineUrl(site.brandLine || mainStore.lineId)} target="_blank" rel="noopener noreferrer" aria-label="LINE 官方帳號">
            <LineIcon className="icon" />
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon />
          </a>
        </div>
      </div>

      <nav className="site-footer__col" aria-label="服務">
        <p className="site-footer__title">Services</p>
        <ul>
          <li><Link to="/coating">汽車鍍膜</Link></li>
          <li><Link to="/detailing">汽車美容</Link></li>
          <li><Link to="/soundproofing">汽車隔音</Link></li>
          <li><Link to="/pricing">完整價目表</Link></li>
        </ul>
      </nav>

      <nav className="site-footer__col" aria-label="探索">
        <p className="site-footer__title">Explore</p>
        <ul>
          <li><Link to="/works">施工案例</Link></li>
          <li><Link to="/knowledge">保養知識</Link></li>
          <li><Link to="/faq">常見問題</Link></li>
          <li><Link to="/about">關於 SpotLight</Link></li>
        </ul>
      </nav>

      <div className="site-footer__col">
        <p className="site-footer__title">Store</p>
        {stores.map((store) => (
          <div className="site-footer__store" key={store.slug}>
            <Link to="/stores" className="site-footer__store-name">
              {store.name}
            </Link>
            <p>{fullAddress(store)}</p>
            <p>
              <a href={`tel:${store.phone}`}>{store.phone}</a>
              {store.hours ? `・${store.hours}` : ''}
            </p>
            <p>
              LINE{' '}
              <a href={lineUrl(store.lineId)} target="_blank" rel="noopener noreferrer">
                {store.lineId}
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
    <div className="container site-footer__bottom">
      <p>© {new Date().getFullYear()} SpotLight Car Detailing. All rights reserved.</p>
      <p>Powered by 2_dot</p>
    </div>
  </footer>
);

export default Footer;
