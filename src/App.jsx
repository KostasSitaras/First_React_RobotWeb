import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AnalyticsConsent from './components/AnalyticsConsent';
import SEO from './components/SEO';
import Home from './components/Routes/Home';
import usePageReveal from './usePageReveal';
import useChapterSnap from './useChapterSnap';
import './portfolio-theme.css';

const About = lazy(() => import('./components/Routes/About'));
const Projects = lazy(() => import('./components/Routes/Projects'));
const Contact = lazy(() => import('./components/Routes/Contact'));
const PrivacyPolicy = lazy(() => import('./components/Routes/PrivacyPolicy'));
const Terms = lazy(() => import('./components/Routes/Terms'));
const FAQ = lazy(() => import('./components/Routes/FAQ'));
const NotFound = lazy(() => import('./components/Routes/NotFound'));

const PageLoader = () => (
  <div className="page-shell" role="status" aria-live="polite">
    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Loading page…</p>
  </div>
);

export default function App() {
  const location = useLocation();

  usePageReveal(location.pathname);
  useChapterSnap(location.pathname);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const anchor = location.hash.slice(1) || 'home';
    if (!['home', 'work', 'about', 'contact'].includes(anchor)) return;
    const target = document.getElementById(anchor);
    if (!target || (location.key === 'default' && !location.hash)) return;

    let frame = 0;
    const scrollToSection = () => {
      frame = requestAnimationFrame(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          block: 'start',
          behavior: reduce || location.key === 'default' ? 'instant' : 'smooth',
        });
        target.focus({ preventScroll: true });
      });
    };
    const intro = target.closest('[inert]');
    const observer = intro ? new MutationObserver(() => {
      if (intro.hasAttribute('inert')) return;
      observer.disconnect();
      scrollToSection();
    }) : null;
    if (intro) observer.observe(intro, { attributes: true, attributeFilter: ['inert'] });
    else scrollToSection();

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [location.hash, location.key, location.pathname]);

  return (
    <div className="portfolio-shell relative flex min-h-screen flex-col overflow-x-clip">
      <SEO />
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.focus({ preventScroll: true });
        main?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }}>
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1" tabIndex="-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <AnalyticsConsent />
    </div>
  );
}
