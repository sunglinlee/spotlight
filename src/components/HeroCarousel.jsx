import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { photo } from '../data';
import { LineCta } from './ui';

const INTERVAL = 6000;

// 首頁輪播大圖：自動輪播、可暫停、左右切換、圓點切換、手機左右滑動
const HeroCarousel = ({ slides }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const count = slides.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce || count < 2) return undefined;
    const id = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, go, count]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="SpotLight 主視覺"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => {
        const Heading = i === 0 ? 'h1' : 'h2';
        return (
          <div
            key={slide.title}
            className={`hero-slide ${i === index ? 'is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
          >
            <img className="hero-slide__bg" src={photo(slide.image)} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
            <div className="container hero-slide__inner">
              <span className="eyebrow">{slide.eyebrow}</span>
              <Heading className="hero-slide__title">{slide.title}</Heading>
              <p className="hero-slide__lead">{slide.lead}</p>
              <div className="btn-row">
                <LineCta />
                <Link className="btn btn--ghost" to={slide.to} tabIndex={i === index ? 0 : -1}>
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      <div className="container hero-carousel__controls">
        <div className="hero-carousel__dots" role="tablist" aria-label="選擇輪播頁">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`第 ${i + 1} 張：${slide.eyebrow}`}
              className={i === index ? 'is-active' : ''}
              onClick={() => go(i)}
            >
              <span className="hero-carousel__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="hero-carousel__label">{slide.eyebrow}</span>
              {i === index && !paused && <span className="hero-carousel__progress" />}
            </button>
          ))}
        </div>
        <div className="hero-carousel__arrows">
          <button type="button" aria-label="上一張" onClick={() => go(index - 1)}>
            ‹
          </button>
          <button type="button" aria-label="下一張" onClick={() => go(index + 1)}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
