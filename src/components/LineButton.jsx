import React, { useEffect, useRef, useState } from 'react';
import { site, stores } from '../data';
import { lineUrl } from '../seo/schema.mjs';
import { LineIcon } from './ui';

// 全站右下角 LINE 懸浮按鈕。
// 有品牌官方 LINE（site.json 的 brandLine）或只有一間門市時直接開啟；
// 多間門市時跳出選單讓客人選擇。
const LineButton = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const directId = site.brandLine || (stores.length === 1 ? stores[0].lineId : null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  if (directId) {
    return (
      <div className="line-float">
        <a className="line-float__button" href={lineUrl(directId)} target="_blank" rel="noopener noreferrer" aria-label="LINE 線上預約">
          <LineIcon className="line-float__icon" />
        </a>
      </div>
    );
  }

  return (
    <div className="line-float" ref={panelRef}>
      {open && (
        <div className="line-float__panel" role="dialog" aria-label="選擇要聯絡的門市">
          <p>LINE 預約・選擇門市</p>
          <ul>
            {stores.map((store) => (
              <li key={store.slug}>
                <a href={lineUrl(store.lineId)} target="_blank" rel="noopener noreferrer">
                  <strong>{store.name}</strong>
                  <span>{store.lineId}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" className="line-float__button" aria-label="LINE 預約" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <LineIcon className="line-float__icon" />
      </button>
    </div>
  );
};

export default LineButton;
