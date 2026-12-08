import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { asset, site } from '../data';
import { FacebookIcon, InstagramIcon, LineCta } from './ui';

export const NAV = [
  {
    label: '汽車美容',
    to: '/detailing',
    children: [
      { label: '汽車美容', to: '/detailing', text: '漆面維護、車內清潔、漆面修復' },
      { label: '汽車隔音', to: '/soundproofing', text: '行車靜謐度升級' },
      { label: '汽車鍍膜', to: '/coating', text: '一年・兩年・三年方案' },
    ],
  },
  { label: '施工案例', to: '/works' },
  { label: '價目表', to: '/pricing' },
  { label: '門市資訊', to: '/stores' },
  {
    label: '保養知識',
    to: '/knowledge',
    children: [
      { label: '保養知識', to: '/knowledge', text: '洗車、鍍膜後照護' },
      { label: '常見問題', to: '/faq', text: '預約、保固、價格' },
    ],
  },
];

const isActive = (item, pathname) =>
  [item.to, ...(item.children || []).map((c) => c.to)].some((to) => pathname === to || pathname.startsWith(`${to}/`));

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  // 換頁時關閉選單
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-logo" aria-label="SpotLight 首頁">
          <img src={asset(site.logo)} alt="SpotLight Car Detailing" width="134" height="50" />
        </Link>

        <nav className="site-nav" aria-label="主選單">
          <ul className="site-nav__list">
            {NAV.map((item) => (
              <li
                key={item.label}
                className={`site-nav__item ${item.children ? 'has-children' : ''} ${
                  expanded === item.label ? 'is-expanded' : ''
                }`}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`site-nav__link ${isActive(item, pathname) ? 'is-active' : ''}`}
                      aria-expanded={expanded === item.label}
                      onClick={() => setExpanded((v) => (v === item.label ? null : item.label))}
                    >
                      {item.label}
                      <span className="site-nav__caret" aria-hidden="true" />
                    </button>
                    <ul className="site-nav__sub">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <NavLink to={child.to} end>
                            <strong>{child.label}</strong>
                            <span>{child.text}</span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink to={item.to} className={`site-nav__link ${isActive(item, pathname) ? 'is-active' : ''}`}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="site-nav__mobile-cta">
            <LineCta variant="line" />
          </div>
        </nav>

        <div className="site-header__social">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon />
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? '關閉選單' : '開啟選單'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
