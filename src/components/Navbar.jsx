import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Presentation, Printer, Users, X } from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';
import { useSiteContent } from '../context/SiteContentContext';

const NAV_LINKS = [
  { id: 'section-hero', href: '#section-hero', label: 'Mở đầu' },
  { id: 'section-01', href: '#section-01', label: 'Tổng quan', sectionKey: 'overview' },
  { id: 'section-02', href: '#section-02', label: 'Chiến lược', sectionKey: 'pillarsMarket' },
  { id: 'section-03', href: '#section-03', label: 'SEO & Mall', sectionKey: 'keywordListing' },
  { id: 'section-04', href: '#section-04', label: 'Giá & Kênh', sectionKey: 'pricingCreative' },
  { id: 'section-05', href: '#section-05', label: 'Tài chính', sectionKey: 'financialRoadmap' },
  { id: 'section-06', href: '#section-06', label: 'Kết luận', sectionKey: 'conclusionRisk' }
];

export default function Navbar({ onOpenRoster, onPrint, onSwitchToSlides }) {
  const content = useSiteContent();
  const visibleNavLinks = NAV_LINKS.filter(
    (item) => !item.sectionKey || content.visibleSections[item.sectionKey]
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('section-hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(hover: none) and (pointer: coarse)').matches
      : false
  );
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const navTargetRef = useRef(null);
  const scrollEndTimerRef = useRef(null);
  const maxLockTimerRef = useRef(null);

  const clearNavLock = useCallback(() => {
    navTargetRef.current = null;
    if (scrollEndTimerRef.current !== null) {
      clearTimeout(scrollEndTimerRef.current);
      scrollEndTimerRef.current = null;
    }
    if (maxLockTimerRef.current !== null) {
      clearTimeout(maxLockTimerRef.current);
      maxLockTimerRef.current = null;
    }
  }, []);

  const reduce = useShouldReduceMotion();
  const { transition } = useMotionTokens();
  const disclosureIn = useTempoTransition(transition.disclosure);
  const disclosureOut = useTempoTransition(transition.dismiss);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(hover: none) and (pointer: coarse)');
    const sync = () => setIsTouchDevice(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let rafId = null;

    const syncFromScroll = () => {
      rafId = null;
      const y = window.scrollY;
      setIsScrolled(y > 16);

      if (navTargetRef.current !== null) {
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId('section-06');
        return;
      }

      let current = 'section-hero';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 130) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (navTargetRef.current !== null) {
        if (scrollEndTimerRef.current !== null) {
          clearTimeout(scrollEndTimerRef.current);
        }
        scrollEndTimerRef.current = setTimeout(() => {
          clearNavLock();
          handleScroll();
        }, 180);
      }

      if (rafId !== null) return;
      rafId = requestAnimationFrame(syncFromScroll);
    };

    const handleScrollEnd = () => {
      if (navTargetRef.current !== null) {
        clearNavLock();
        handleScroll();
      }
    };

    const handleUserInterrupt = () => {
      if (navTargetRef.current !== null) {
        clearNavLock();
        handleScroll();
      }
    };

    const scrollKeys = new Set([
      'ArrowUp',
      'ArrowDown',
      'PageUp',
      'PageDown',
      'Home',
      'End',
      ' '
    ]);

    const handleUserKey = (event) => {
      if (navTargetRef.current !== null && scrollKeys.has(event.key)) {
        clearNavLock();
        handleScroll();
      }
    };

    syncFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    window.addEventListener('wheel', handleUserInterrupt, { passive: true });
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });
    window.addEventListener('keydown', handleUserKey);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('wheel', handleUserInterrupt);
      window.removeEventListener('touchstart', handleUserInterrupt);
      window.removeEventListener('keydown', handleUserKey);
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearNavLock();
    };
  }, [clearNavLock]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        requestAnimationFrame(() => {
          menuBtnRef.current?.focus();
        });
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleAnchor = (href, event) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    clearNavLock();
    navTargetRef.current = id;
    setActiveId(id);

    scrollEndTimerRef.current = setTimeout(() => {
      clearNavLock();
    }, 240);
    maxLockTimerRef.current = setTimeout(() => {
      clearNavLock();
    }, 2600);

    if (event?.detail > 0 && event.currentTarget?.blur) {
      event.currentTarget.blur();
    }

    if (id === 'section-hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const logoSrc = `${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`;

  return (
    <header
      ref={headerRef}
      className={`no-print sticky top-0 z-40 transition-shadow duration-300 ${
        isScrolled
          ? 'liquid-glass-nav-scrolled'
          : 'liquid-glass-nav rounded-t-[32px]'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1260px] items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 lg:px-8">
        <a
          href="#section-hero"
          onClick={(e) => {
            e.preventDefault();
            handleAnchor('#section-hero', e);
          }}
          className="flex min-h-[44px] shrink-0 items-center gap-2.5"
        >
          <img
            src={logoSrc}
            alt="Nutifood"
            width={320}
            height={117}
            decoding="async"
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-black/10 xl:inline-block"
          />
          <span className="hidden items-center gap-1.5 whitespace-nowrap text-[11.5px] font-bold tracking-tight text-[#C8102E] xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
            <span>{content.brandLabel}</span>
          </span>
        </a>

        <div className="hidden rounded-full border border-white/75 bg-white/55 p-1 shadow-[inset_0_1px_0_#FFF,0_2px_10px_rgba(12,27,20,0.04)] backdrop-blur-lg lg:block">
          <Highlight
            controlledItems
            value={activeId}
            click={false}
            className="inset-0 rounded-full bg-[#136F43] shadow-sm"
          >
            <nav
              aria-label="Điều hướng chính"
              className="flex items-center gap-0.5"
            >
              {visibleNavLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <HighlightItem key={item.id} value={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleAnchor(item.href, e);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative z-[1] block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] transition-colors xl:px-3 ${
                        isActive
                          ? 'font-semibold text-white'
                          : 'font-medium text-[#33453D] hover:text-[#0C1B14]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </HighlightItem>
                );
              })}
            </nav>
          </Highlight>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {onSwitchToSlides && (
            <Button
              type="button"
              onClick={onSwitchToSlides}
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C8102E]/30 bg-[#FEF2F4] px-3 text-[12.5px] font-semibold text-[#C8102E] shadow-sm transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white sm:px-3.5 lg:h-10 lg:min-h-0"
            >
              <Presentation className="h-4 w-4" strokeWidth={1.6} />
              <span className="sm:hidden">Slide</span>
              <span className="hidden sm:inline">Trình chiếu</span>
            </Button>
          )}

          <Button
            type="button"
            onClick={onOpenRoster}
            className="liquid-glass-pill hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12.5px] font-semibold text-[#0C1B14] transition-colors hover:text-[#136F43] sm:inline-flex lg:h-10 lg:min-h-0 lg:px-3.5"
          >
            <Users className="h-4 w-4 text-[#136F43]" strokeWidth={1.5} />
            <span>Thành viên</span>
          </Button>

          <Button
            type="button"
            onClick={onPrint}
            className="liquid-glass-btn-primary inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-95 sm:px-4 lg:h-10 lg:min-h-0"
          >
            <Printer className="h-4 w-4" strokeWidth={1.5} />
            <span className="max-[399px]:hidden">Xuất PDF</span>
            <span className="hidden max-[399px]:inline">PDF</span>
          </Button>

          <Button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="liquid-glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0C1B14] lg:hidden"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </Button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{
          scaleX: reduce || isTouchDevice ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%'
        }}
        className="h-[2.5px] w-full will-change-transform bg-gradient-to-r from-[#136F43] via-[#C8102E] to-[#FFCD00]"
      />

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: reduce ? { duration: 0.1 } : disclosureIn
            }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.08 } }
                : { opacity: 0, y: -8, transition: disclosureOut }
            }
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-76px)] overflow-y-auto rounded-b-3xl border-b border-white/80 bg-white/90 shadow-xl backdrop-blur-xl lg:hidden"
            style={{ borderTop: '1px solid var(--hairline)' }}
          >
            <div className="flex flex-col gap-1.5 px-5 py-4">
              {visibleNavLinks.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor(item.href, e);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#EAF5EF] font-semibold text-[#136F43]'
                        : 'font-normal text-[#0C1B14] hover:bg-black/[0.03]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[11px] font-semibold tracking-[0.1em] tabular-nums ${
                        isActive ? 'text-[#C8102E]' : 'text-[#33453D]'
                      }`}
                    >
                      / {String(idx).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}
              {onSwitchToSlides && (
                <Button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSwitchToSlides();
                  }}
                  className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#136F43]/30 bg-[#EAF5EF] px-4 text-xs font-semibold text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
                >
                  <Presentation className="h-4 w-4" strokeWidth={1.6} />
                  <span>Chế độ Trình chiếu (Slide / PPT)</span>
                </Button>
              )}
              <Button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRoster();
                }}
                className="liquid-glass-pill mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold text-[#0C1B14] sm:hidden"
              >
                <Users className="h-4 w-4 text-[#136F43]" strokeWidth={1.5} />
                <span>Thành viên</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
