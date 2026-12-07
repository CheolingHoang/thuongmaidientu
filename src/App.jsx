import React, { useCallback, useState } from 'react';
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

function ReportContent() {
  const [isRosterOpen, setIsRosterOpen] = useState(false);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <>
      <BrandBackdrop />
      <div className="report-outer relative z-10 min-h-screen bg-transparent px-2.5 py-3 sm:px-6 sm:py-6">
        <div className="report-sheet mx-auto max-w-[1320px]">
          <Navbar
            onOpenRoster={() => setIsRosterOpen(true)}
            onPrint={handlePrint}
          />

          <main>
            <HeroSection onOpenRoster={() => setIsRosterOpen(true)} />
            <OverviewSection />
            <PillarsMarketSection />
            <KeywordListingSection />
            <PricingCreativeSection />
            <FinancialRoadmapSection />
            <ConclusionRiskSection
              onOpenRoster={() => setIsRosterOpen(true)}
              onPrint={handlePrint}
            />
          </main>

          <footer
            className="bg-white/40 px-5 py-8 backdrop-blur-lg sm:px-8"
            style={{ borderTop: '1px solid rgba(255, 255, 255, 0.7)' }}
          >
            <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-3 text-xs text-[#465950] sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2.5">
                <img
                  src={`${import.meta.env.BASE_URL}images/nutifood-logo.png`}
                  alt="Nutifood"
                  className="h-5 w-auto object-contain"
                />
                <span>
                  &middot;{' '}
                  <span className="font-semibold text-[#0C1B14]">
                    GrowPLUS+ Đỏ
                  </span>{' '}
                  &middot; Designed by{' '}
                  <span className="font-semibold text-[#0C1B14]">
                    Hoang Trong Tin
                  </span>
                </span>
              </div>
              <div>
                Chiến dịch 3 tháng trên Shopee Mall, TikTok Shop &amp; Lazada Mall
              </div>
            </div>
          </footer>
        </div>

        <GroupRosterModal
          isOpen={isRosterOpen}
          onClose={() => setIsRosterOpen(false)}
        />
      </div>
    </>
  );
}

export default function App() {
  return (
    <AnimateUIProvider tempo={1}>
      <ReducedMotionConfig>
        <ReportContent />
      </ReducedMotionConfig>
    </AnimateUIProvider>
  );
}
