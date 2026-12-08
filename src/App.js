import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LineButton from './components/LineButton';
import Home from './pages/Home';
import Detailing from './pages/Detailing';
import Soundproofing from './pages/Soundproofing';
import Coating from './pages/Coating';
import Works from './pages/Works';
import WorkDetail from './pages/WorkDetail';
import Pricing from './pages/Pricing';
import Knowledge from './pages/Knowledge';
import Article from './pages/Article';
import Faq from './pages/Faq';
import Stores from './pages/Stores';
import About from './pages/About';
import { REDIRECTS } from './seo/schema.mjs';

// 換頁時回到頁首（同頁錨點除外）
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <a className="visually-hidden" href="#main">
          跳到主要內容
        </a>
        <Navbar />
        <main id="main" className="site-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detailing" element={<Detailing />} />
            <Route path="/soundproofing" element={<Soundproofing />} />
            <Route path="/coating" element={<Coating />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:slug" element={<WorkDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/knowledge/:slug" element={<Article />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/about" element={<About />} />
            {/* 舊網址轉址 */}
            {Object.entries(REDIRECTS).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <LineButton />
      </Router>
    </HelmetProvider>
  );
}

export default App;
