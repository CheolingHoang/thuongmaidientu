import React, { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { ReducedMotionConfig } from '@animate-ui/react/utils/motion';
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

function ReportContent() {
  const content = useSiteContent();
  const vis = content.visibleSections;
  const [isRosterOpen, setIsRosterOpen] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const handleOpenRoster = useCallback(() => {
    setIsRosterOpen(true);
  }, []);

  const handleCloseRoster = useCallback(() => {
    setIsRosterOpen(false);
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

  return (
    <PrintModeContext.Provider value={isPrinting}>
      <BrandBackdrop />
      <div className="report-outer report-outer-safe relative z-10 min-h-screen bg-transparent">
        <div className="report-sheet mx-auto max-w-[1320px]">
          <Navbar
            onOpenRoster={handleOpenRoster}
            onPrint={handlePrint}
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

        <GroupRosterModal
          isOpen={isRosterOpen}
          onClose={handleCloseRoster}
        />
      </div>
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
