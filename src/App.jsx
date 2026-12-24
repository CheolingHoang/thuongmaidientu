import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { ReducedMotionConfig, useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import Navbar from './components/Navbar';
import HeroSection from './components/sections/HeroSection';
import OverviewSection from './components/sections/OverviewSection';
import PillarsMarketSection from './components/sections/PillarsMarketSection';
import KeywordListingSection from './components/sections/KeywordListingSection';
import PricingCreativeSection from './components/sections/PricingCreativeSection';
import FinancialRoadmapSection from './components/sections/FinancialRoadmapSection';
import ConclusionRiskSection from './components/sections/ConclusionRiskSection';
import GroupRosterModal from './components/GroupRosterModal';
import BrandBackdrop from './components/BrandBackdrop';
import { PrintModeContext } from './components/ui/MotionPrimitives';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';

const SlideDeckView = lazy(() => import('./components/slides/SlideDeckView'));

function readInitialViewFromUrl() {
  if (typeof window === 'undefined') return 'report';
  const params = new URLSearchParams(window.location.search);
  const view = (params.get('view') || params.get('mode') || '').toLowerCase();
  const hash = (window.location.hash || '').toLowerCase();
  if (view === 'slides' || view === 'ppt' || hash === '#slides' || hash.startsWith('#slide-')) {
    return 'slides';
  }
  return 'report';
}

function readInitialSlideFromUrl() {
  if (typeof window === 'undefined') return 0;
  const match = (window.location.hash || '').match(/^#slide-(\d+)$/i);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed - 1 : 0;
}

function SlideDeckLoadingFallback() {
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#0D1511] text-sm font-semibold text-emerald-100">
      Đang tải chế độ trình chiếu slide...
    </div>
  );
}

function ReportContent() {
  const content = useSiteContent();
  const vis = content.visibleSections;
  const reduce = useShouldReduceMotion();
  const [isRosterOpen, setIsRosterOpen] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [viewMode, setViewMode] = useState(readInitialViewFromUrl);
  const [slideIndex, setSlideIndex] = useState(readInitialSlideFromUrl);

  const handleOpenRoster = useCallback(() => {
    setIsRosterOpen(true);
  }, []);

  const handleCloseRoster = useCallback(() => {
    setIsRosterOpen(false);
  }, []);

  const handleSwitchToSlides = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', 'slides');
    url.hash = `slide-${slideIndex + 1}`;
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setViewMode('slides');
  }, [slideIndex]);

  const handleSwitchToReport = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    url.searchParams.delete('mode');
    url.hash = '';
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setViewMode('report');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSlideIndexChange = useCallback((idx) => {
    setSlideIndex(idx);
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if ((url.searchParams.get('view') || '').toLowerCase() === 'slides') {
      const nextHash = `#slide-${idx + 1}`;
      if (url.hash !== nextHash) {
        url.hash = nextHash;
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      }
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextView = readInitialViewFromUrl();
      setViewMode(nextView);
      if (nextView === 'slides') {
        setSlideIndex(readInitialSlideFromUrl());
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleBeforePrint = () => {
      flushSync(() => {
        setIsPrinting(true);
      });
    };
    const handleAfterPrint = () => {
      setIsPrinting(false);
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const handlePrint = useCallback(() => {
    flushSync(() => {
      setIsPrinting(true);
    });
    requestAnimationFrame(() => {
      window.print();
    });
  }, []);

  const fadeTransition = { duration: reduce ? 0.01 : 0.2 };

  return (
    <PrintModeContext.Provider value={isPrinting}>
      <AnimatePresence mode="wait" initial={false}>
        {viewMode === 'slides' ? (
          <motion.div
            key="view-slides"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
          >
            <Suspense fallback={<SlideDeckLoadingFallback />}>
              <SlideDeckView
                onSwitchToReport={handleSwitchToReport}
                onOpenRoster={handleOpenRoster}
                isRosterOpen={isRosterOpen}
                initialSlideIndex={slideIndex}
                onSlideIndexChange={handleSlideIndexChange}
              />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div
            key="view-report"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
          >
            <BrandBackdrop />
            <div className="report-outer report-outer-safe relative z-10 min-h-screen bg-transparent">
              <div className="report-sheet mx-auto max-w-[1320px]">
                <Navbar
                  onOpenRoster={handleOpenRoster}
                  onPrint={handlePrint}
                  onSwitchToSlides={handleSwitchToSlides}
                />

                <main>
                  <HeroSection onOpenRoster={handleOpenRoster} />
                  {vis.overview && <OverviewSection />}
                  {vis.pillarsMarket && <PillarsMarketSection />}
                  {vis.keywordListing && <KeywordListingSection />}
                  {vis.pricingCreative && <PricingCreativeSection />}
                  {vis.financialRoadmap && <FinancialRoadmapSection />}
                  {vis.conclusionRisk && (
                    <ConclusionRiskSection
                      onOpenRoster={handleOpenRoster}
                      onPrint={handlePrint}
                    />
                  )}
                </main>

                <footer
                  className="bg-white/40 px-5 py-8 backdrop-blur-lg sm:px-8"
                  style={{ borderTop: '1px solid rgba(255, 255, 255, 0.7)' }}
                >
                  <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-3 text-xs text-[#465950] sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <img
                        src={`${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`}
                        alt="Nutifood"
                        width={320}
                        height={117}
                        loading="lazy"
                        decoding="async"
                        className="h-5 w-auto object-contain"
                      />
                      <span>
                        &middot;{' '}
                        <span className="font-semibold text-[#0C1B14]">
                          {content.brandLabel}
                        </span>{' '}
                        &middot; Designed by{' '}
                        <span className="font-semibold text-[#0C1B14]">
                          {content.footerAuthor}
                        </span>
                      </span>
                    </div>
                    <div>
                      {content.footerRightText}
                    </div>
                  </div>
                </footer>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <GroupRosterModal
        isOpen={isRosterOpen}
        onClose={handleCloseRoster}
      />
    </PrintModeContext.Provider>
  );
}

export default function App() {
  return (
    <AnimateUIProvider tempo={1}>
      <ReducedMotionConfig>
        <SiteContentProvider>
          <ReportContent />
        </SiteContentProvider>
      </ReducedMotionConfig>
    </AnimateUIProvider>
  );
}
