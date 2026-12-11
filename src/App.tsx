import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Nav } from '@/components/Chrome';
import { TabBar } from '@/components/TabBar';
import { Spotlight, useSpotlight } from '@/components/Spotlight';
import { Assistant } from '@/components/Assistant';
import Home from '@/pages/Home';

const Work = lazy(() => import('@/pages/Work').then((m) => ({ default: m.Work })));
const CaseStudyPage = lazy(() => import('@/pages/Work').then((m) => ({ default: m.CaseStudyPage })));
const HowIWork = lazy(() => import('@/pages/HowIWork'));
const Journey = lazy(() => import('@/pages/Journey'));
const Story = lazy(() => import('@/pages/Story'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const TITLES: Record<string, string> = {
  '/': 'Robin Bisht · Product Manager',
  '/work': 'Work · Robin Bisht',
  '/how-i-work': 'How I work · Robin Bisht',
  '/journey': 'Journey · Robin Bisht',
  '/story': 'Story: soldier to Ironman · Robin Bisht',
  '/contact': 'Contact · Robin Bisht',
};

export default function App() {
  const location = useLocation();
  const { open, setOpen } = useSpotlight();
  const [ask, setAsk] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[location.pathname] ?? (location.pathname.startsWith('/work/') ? 'Case study · Robin Bisht' : 'Robin Bisht');
  }, [location.pathname]);

  return (
    <div className="grain min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Nav onSearch={() => setOpen(true)} />
      <div id="main">
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/how-i-work" element={<HowIWork />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/story" element={<Story />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>
      <Footer />
      <TabBar />
      <Spotlight open={open} onClose={() => setOpen(false)} onAsk={setAsk} />
      <Assistant pending={ask} onPendingDone={() => setAsk(null)} />
    </div>
  );
}
