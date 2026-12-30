import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Presentation,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import { useSiteContent } from '../../context/SiteContentContext';
import { EDITORIAL_EASE } from '../ui/MotionPrimitives';
import { buildDeckSlides } from './DeckSlides';

const SLIDE_WIDTH = 1280;
const SLIDE_HEIGHT = 720;
const AUTO_PLAY_MS = 6000;

const TRANSITION_PRESETS = [
  { id: 'slide', label: 'Trượt mượt' },
  { id: 'zoom', label: 'Thu phóng' },
  { id: 'fade', label: 'Chuyển mờ' }
];

const LOGO_SM = `${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`;

function getSlideVariants(preset, reduce) {
  if (reduce || preset === 'fade') {
    return {
      enter: { opacity: 0 },
      center: { opacity: 1, x: 0, scale: 1 },
      exit: { opacity: 0 }
    };
  }
  if (preset === 'zoom') {
    return {
      enter: { opacity: 0, scale: 0.93, x: 0 },
      center: { opacity: 1, scale: 1, x: 0 },
      exit: { opacity: 0, scale: 1.04, x: 0 }
    };
  }
  return {
    enter: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? 110 : -110,
      scale: 0.965
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? -90 : 90,
      scale: 0.97
    })
  };
}

export default function SlideDeckView({
  onSwitchToReport,
  onOpenRoster,
  isRosterOpen = false,
  initialSlideIndex = 0,
  onSlideIndexChange
}) {
  const content = useSiteContent();
  const reduce = useShouldReduceMotion();

  const slides = useMemo(() => buildDeckSlides(content), [content]);
  const totalSlides = slides.length;

  const [[rawIndex, direction], setSlideState] = useState(() => [
    Math.min(Math.max(0, initialSlideIndex), Math.max(0, totalSlides - 1)),
    1
  ]);
  const currentIndex = Math.min(Math.max(0, rawIndex), Math.max(0, totalSlides - 1));
  const currentSlide = slides[currentIndex];

  const [transitionId, setTransitionId] = useState('slide');
  const [gridOpen, setGridOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [chromeDimmed, setChromeDimmed] = useState(false);
  const [showFilmstrip, setShowFilmstrip] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 768 && window.innerHeight >= 760;
  });
  const [stageScale, setStageScale] = useState(0.75);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const filmstripRef = useRef(null);
  const activeThumbRef = useRef(null);
  const touchStartRef = useRef(null);
  const idleTimerRef = useRef(null);

  useEffect(() => {
    onSlideIndexChange?.(currentIndex);
  }, [currentIndex, onSlideIndexChange]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const styles = window.getComputedStyle(el);
      const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
      const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
      const availW = Math.max(120, el.clientWidth - padX);
      const availH = Math.max(80, el.clientHeight - padY);
      const next = Math.max(0.2, Math.min(availW / SLIDE_WIDTH, availH / SLIDE_HEIGHT));
      setStageScale(next);
    };

    updateScale();
    const rafId = requestAnimationFrame(updateScale);
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    window.addEventListener('resize', updateScale, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [showFilmstrip, isFullscreen]);

  useEffect(() => {
    const handleFsChange = () => {
      const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      setIsFullscreen(active);
      if (!active) setChromeDimmed(false);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  useEffect(() => {
    if (!isFullscreen || gridOpen) {
      setChromeDimmed(false);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      return undefined;
    }

    const wakeChrome = () => {
      setChromeDimmed(false);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => setChromeDimmed(true), 2500);
    };

    wakeChrome();
    window.addEventListener('pointermove', wakeChrome, { passive: true });
    window.addEventListener('keydown', wakeChrome, { passive: true });
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      window.removeEventListener('pointermove', wakeChrome);
      window.removeEventListener('keydown', wakeChrome);
    };
  }, [isFullscreen, gridOpen]);

  const goToSlide = useCallback(
    (nextIndex, stopAuto = true) => {
      if (stopAuto) setIsAutoPlaying(false);
      setSlideState(([prev]) => {
        const clamped = Math.min(Math.max(0, nextIndex), Math.max(0, totalSlides - 1));
        if (clamped === prev) return [prev, 1];
        return [clamped, clamped > prev ? 1 : -1];
      });
    },
    [totalSlides]
  );

  const goNext = useCallback(
    (stopAuto = true) => {
      goToSlide(currentIndex + 1, stopAuto);
    },
    [currentIndex, goToSlide]
  );

  const goPrev = useCallback(
    (stopAuto = true) => {
      goToSlide(currentIndex - 1, stopAuto);
    },
    [currentIndex, goToSlide]
  );

  const cycleTransition = useCallback(() => {
    setTransitionId((prev) => {
      const idx = TRANSITION_PRESETS.findIndex((p) => p.id === prev);
      return TRANSITION_PRESETS[(idx + 1) % TRANSITION_PRESETS.length].id;
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFullscreen) {
      setIsFullscreen(true);
      setChromeDimmed(false);
      try {
        const target = rootRef.current ?? document.documentElement;
        if (target?.requestFullscreen) {
          await target.requestFullscreen();
        } else if (target?.webkitRequestFullscreen) {
          await target.webkitRequestFullscreen();
        }
      } catch {
        // Fallback to full-viewport slideshow if browser fullscreen API is blocked
      }
      return;
    }

    setIsFullscreen(false);
    setChromeDimmed(false);
    if (fsEl) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
      } catch {
        // Ignore if exiting fullscreen fails
      }
    }
  }, [isFullscreen]);

  useEffect(() => {
    if (!isAutoPlaying || gridOpen || isRosterOpen) return undefined;
    if (currentIndex >= totalSlides - 1) {
      setIsAutoPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      goNext(false);
    }, AUTO_PLAY_MS);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, currentIndex, totalSlides, gridOpen, isRosterOpen, goNext]);

  useEffect(() => {
    if (showFilmstrip && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [currentIndex, showFilmstrip, reduce]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isRosterOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target;
      const inForm =
        target instanceof HTMLElement &&
        Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
      if (inForm) return;

      if (e.key === 'Escape') {
        if (gridOpen) {
          e.preventDefault();
          setGridOpen(false);
        } else if (isFullscreen) {
          e.preventDefault();
          void toggleFullscreen();
        }
        return;
      }

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setGridOpen((prev) => !prev);
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }

      if (gridOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === 'Enter') {
        const onInteractive =
          e.key === 'Enter' &&
          target instanceof HTMLElement &&
          Boolean(target.closest('button, a'));
        if (!onInteractive) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key === ' ') {
        const onInteractive =
          target instanceof HTMLElement && Boolean(target.closest('button, a'));
        if (!onInteractive) {
          e.preventDefault();
          goNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gridOpen, isFullscreen, isRosterOpen, goNext, goPrev, goToSlide, totalSlides, toggleFullscreen]);

  const handleStageClick = (e) => {
    if (!isFullscreen || gridOpen) return;
    const target = e.target;
    if (
      target instanceof HTMLElement &&
      Boolean(target.closest('button, a, [data-slide-hud]'))
    ) {
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (e.clientX - rect.left < rect.width * 0.25) {
      goPrev();
    } else {
      goNext();
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activePreset =
    TRANSITION_PRESETS.find((p) => p.id === transitionId) || TRANSITION_PRESETS[0];
  const variants = useMemo(
    () => getSlideVariants(transitionId, reduce),
    [transitionId, reduce]
  );
  const progressPct = totalSlides > 0 ? ((currentIndex + 1) / totalSlides) * 100 : 0;

  const chromeClass = isFullscreen
    ? chromeDimmed
      ? 'opacity-0 pointer-events-none transition-opacity duration-300'
      : 'opacity-100 transition-opacity duration-200'
    : 'opacity-100 transition-opacity duration-200';

  if (!currentSlide) return null;

  return (
    <div
      ref={rootRef}
      className={`no-print fixed inset-0 z-30 flex h-[100dvh] w-screen select-none flex-col overflow-hidden text-white ${
        isFullscreen ? 'bg-black' : 'bg-[#0D1511]'
      }`}
    >
      {/* Top Canva-style toolbar (hidden in PowerPoint fullscreen mode) */}
      {!isFullscreen && (
      <header
        className="relative z-30 flex h-[56px] shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#121D17]/95 px-3 backdrop-blur-md sm:h-[60px] sm:px-5"
      >
        {/* Left: Brand & current slide title */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center rounded-lg bg-white/95 px-2 py-1 shadow-sm">
            <img
              src={LOGO_SM}
              alt="Nutifood"
              className="h-5 w-auto object-contain"
              draggable={false}
            />
          </div>
          <div className="hidden min-w-0 lg:block">
            <div className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFCD00]">
              {currentSlide.sectionTag}
            </div>
            <div className="max-w-[260px] truncate text-[12.5px] font-semibold text-white/95 xl:max-w-[340px]">
              {currentSlide.title}
            </div>
          </div>
        </div>

        {/* Center: 2-Page Segmented Switcher */}
        <div
          role="group"
          aria-label="Chuyển đổi giữa Báo cáo Web và Trình chiếu Slide"
          className="flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1"
        >
          <button
            type="button"
            onClick={onSwitchToReport}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:px-3.5"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="hidden sm:inline">Báo cáo Web</span>
            <span className="sm:hidden">Báo cáo</span>
          </button>
          <button
            type="button"
            aria-current="page"
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#136F43] px-3 text-[12px] font-semibold text-white shadow-sm sm:px-3.5"
          >
            <Presentation className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="hidden sm:inline">Trình chiếu Slide</span>
            <span className="sm:hidden">Slide</span>
          </button>
        </div>

        {/* Right: Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={cycleTransition}
            title="Đổi hiệu ứng chuyển slide"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 text-[11.5px] font-semibold text-white/90 transition-colors hover:bg-white/15 md:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFCD00]" strokeWidth={1.8} />
            <span className="hidden xl:inline">{activePreset.label}</span>
          </button>

          <button
            type="button"
            onClick={() => setGridOpen((prev) => !prev)}
            title="Xem tổng quan tất cả slide (phím G)"
            aria-pressed={gridOpen}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] font-semibold transition-colors sm:px-3 ${
              gridOpen
                ? 'border-[#136F43] bg-[#136F43] text-white'
                : 'border-white/15 bg-white/[0.06] text-white/90 hover:bg-white/15'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="hidden xl:inline">Tất cả</span>
          </button>

          <button
            type="button"
            onClick={onOpenRoster}
            title="Danh sách thành viên"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 text-[11.5px] font-semibold text-white/90 transition-colors hover:bg-white/15 sm:inline-flex"
          >
            <Users className="h-3.5 w-3.5 text-emerald-300" strokeWidth={1.8} />
            <span className="hidden lg:inline">Thành viên</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Thoát toàn màn hình (phím F)' : 'Toàn màn hình (phím F)'}
            aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/90 transition-colors hover:bg-white/15"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" strokeWidth={1.8} />
            ) : (
              <Maximize2 className="h-4 w-4" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </header>
      )}

      {/* Mobile-only slide context strip */}
      {!isFullscreen && (
      <div className="shrink-0 border-b border-white/10 bg-[#101914]/95 px-4 py-2 sm:hidden">
        <div className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFCD00]">
          {currentSlide.sectionTag}
        </div>
        <div className="mt-0.5 truncate text-[12.5px] font-semibold text-white/95">
          {currentSlide.title}
        </div>
      </div>
      )}

      {/* Main 16:9 Stage */}
      <div
        ref={stageRef}
        onClick={handleStageClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden ${
          isFullscreen
            ? `p-0 ${chromeDimmed && !gridOpen ? 'cursor-none' : 'cursor-pointer'}`
            : 'px-3 py-3 sm:px-14 sm:py-4'
        }`}
        style={{
          background: isFullscreen
            ? '#000000'
            : 'radial-gradient(ellipse 70% 60% at 50% 42%, #192921 0%, #0D1511 72%)'
        }}
      >
        {/* Left flanking arrow */}
        <button
          type="button"
          data-slide-hud
          onClick={() => goPrev()}
          disabled={currentIndex === 0}
          aria-label="Slide trước"
          className={`absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#136F43] disabled:pointer-events-none disabled:opacity-25 sm:flex ${chromeClass}`}
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>

        {/* Right flanking arrow */}
        <button
          type="button"
          data-slide-hud
          onClick={() => goNext()}
          disabled={currentIndex >= totalSlides - 1}
          aria-label="Slide tiếp theo"
          className={`absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#136F43] disabled:pointer-events-none disabled:opacity-25 sm:flex ${chromeClass}`}
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>

        {/* Auto-scaled 16:9 canvas frame */}
        <div
          className={`relative overflow-hidden ${
            isFullscreen
              ? 'rounded-none ring-0 shadow-none'
              : 'rounded-xl shadow-[0_32px_90px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15 sm:rounded-2xl'
          }`}
          style={{
            width: Math.round(SLIDE_WIDTH * stageScale),
            height: Math.round(SLIDE_HEIGHT * stageScale)
          }}
        >
          <div
            style={{
              width: SLIDE_WIDTH,
              height: SLIDE_HEIGHT,
              transform: `scale(${stageScale})`,
              transformOrigin: 'top left'
            }}
            className="relative overflow-hidden bg-[#0F2A1D]"
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`${currentSlide.id}-${transitionId}`}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: reduce ? 0.12 : transitionId === 'fade' ? 0.28 : 0.42,
                  ease: EDITORIAL_EASE
                }}
                className="h-[720px] w-[1280px]"
              >
                {currentSlide.render({
                  slideIndex: currentIndex,
                  totalSlides,
                  onOpenRoster,
                  onSwitchToReport
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* Floating PowerPoint-style mini HUD in fullscreen mode */}
        {isFullscreen && (
          <div
            data-slide-hud
            className={`absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1.5 text-white shadow-2xl backdrop-blur-md ${chromeClass}`}
          >
            <button
              type="button"
              onClick={() => goPrev()}
              disabled={currentIndex === 0}
              aria-label="Slide trước"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <span className="min-w-[60px] text-center text-[12px] font-semibold tracking-wide tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => goNext()}
              disabled={currentIndex >= totalSlides - 1}
              aria-label="Slide tiếp theo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-white/20" />
            <button
              type="button"
              onClick={() => setGridOpen(true)}
              title="Tổng quan tất cả slide (G)"
              aria-label="Tổng quan tất cả slide"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15"
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              disabled={!isAutoPlaying && currentIndex >= totalSlides - 1}
              title={isAutoPlaying ? 'Tạm dừng tự chạy' : 'Tự động trình chiếu'}
              aria-label={isAutoPlaying ? 'Tạm dừng tự chạy' : 'Tự động trình chiếu'}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors disabled:opacity-30 ${
                isAutoPlaying ? 'bg-[#FFCD00]/20 text-[#FFCD00]' : 'hover:bg-white/15'
              }`}
            >
              {isAutoPlaying ? (
                <Pause className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <Play className="h-3.5 w-3.5" strokeWidth={2} />
              )}
            </button>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              title="Thoát toàn màn hình (Esc)"
              aria-label="Thoát toàn màn hình"
              className="inline-flex h-8 items-center gap-1 rounded-full bg-white/15 px-3 text-[11.5px] font-semibold transition-colors hover:bg-[#C8102E]"
            >
              <Minimize2 className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">Thoát (Esc)</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Dock + Collapsible Filmstrip (hidden in PowerPoint fullscreen mode) */}
      {!isFullscreen && (
      <div
        className="relative z-30 shrink-0 border-t border-white/10 bg-[#121D17]/95 backdrop-blur-md"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* Continuous Progress Bar */}
        <div className="h-[2.5px] w-full overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[#136F43] via-[#C8102E] to-[#FFCD00]"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: reduce ? 0.01 : 0.35, ease: EDITORIAL_EASE }}
          />
        </div>

        {/* Control Bar */}
        <div className="flex h-[54px] items-center justify-between gap-2 px-3 sm:h-[48px] sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilmstrip((prev) => !prev)}
              aria-pressed={showFilmstrip}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-semibold transition-colors sm:h-8 ${
                showFilmstrip
                  ? 'border-[#136F43]/70 bg-[#136F43]/25 text-emerald-200'
                  : 'border-white/15 bg-white/[0.06] text-white/85 hover:bg-white/15'
              }`}
            >
              <Layers className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span className="hidden sm:inline">Danh sách slide</span>
            </button>
            <span className="hidden text-[11px] text-white/55 md:inline">
              {currentSlide.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => goPrev()}
              disabled={currentIndex === 0}
              aria-label="Về slide trước"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15 disabled:opacity-30 sm:h-8 sm:w-8"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>

            <span className="min-w-[68px] text-center text-[12.5px] font-semibold tracking-wide text-white tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => goNext()}
              disabled={currentIndex >= totalSlides - 1}
              aria-label="Sang slide kế tiếp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15 disabled:opacity-30 sm:h-8 sm:w-8"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              disabled={!isAutoPlaying && currentIndex >= totalSlides - 1}
              title={isAutoPlaying ? 'Tạm dừng tự chuyển' : 'Tự động trình chiếu (6s/slide)'}
              aria-label={isAutoPlaying ? 'Tạm dừng tự chuyển' : 'Tự động trình chiếu'}
              className={`ml-1 inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition-colors disabled:opacity-30 sm:h-8 sm:px-2.5 ${
                isAutoPlaying
                  ? 'border-[#FFCD00]/70 bg-[#FFCD00]/15 text-[#FFCD00]'
                  : 'border-white/15 bg-white/[0.06] text-white/85 hover:bg-white/15'
              }`}
            >
              {isAutoPlaying ? (
                <Pause className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <Play className="h-3.5 w-3.5" strokeWidth={2} />
              )}
              <span className="hidden sm:inline">
                {isAutoPlaying ? 'Đang chạy' : 'Tự chạy'}
              </span>
            </button>
          </div>

          <div className="hidden items-center gap-2 text-[11px] text-white/50 lg:flex">
            <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px]">
              ← →
            </kbd>
            <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px]">
              Space
            </kbd>
            <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px]">
              G
            </kbd>
            <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px]">
              F
            </kbd>
          </div>
        </div>
        <div className="pb-1.5 text-center text-[10px] text-white/50 sm:hidden">
          Vuốt trái/phải đổi slide &middot; Xoay ngang để xem lớn hơn
        </div>

        {/* Collapsible Thumbnail Filmstrip */}
        <AnimatePresence initial={false}>
          {showFilmstrip && (
            <motion.div
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0.08 : 0.24, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-white/10"
            >
              <div
                ref={filmstripRef}
                className="no-scrollbar flex items-center gap-2.5 overflow-x-auto px-4 py-2.5"
              >
                {slides.map((sl, idx) => {
                  const isActive = idx === currentIndex;
                  const isBrand = sl.theme === 'brand';
                  return (
                    <button
                      key={sl.id}
                      ref={isActive ? activeThumbRef : null}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative h-[76px] w-[136px] shrink-0 overflow-hidden rounded-lg p-2.5 text-left transition-all ${
                        isBrand
                          ? 'bg-gradient-to-br from-[#0F7B47] to-[#0B4D2E] text-white'
                          : 'bg-gradient-to-br from-[#F9FCFA] to-[#E6F3EC] text-[#0C1B14]'
                      } ${
                        isActive
                          ? 'ring-2 ring-[#FFCD00] ring-offset-2 ring-offset-[#121D17]'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9.5px] font-semibold tabular-nums ${
                            isBrand
                              ? 'bg-white/20 text-[#FFCD00]'
                              : 'bg-[#136F43] text-white'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`truncate text-[9px] font-semibold uppercase tracking-wide ${
                            isBrand ? 'text-emerald-100/80' : 'text-[#33453D]'
                          }`}
                        >
                          {sl.num}
                        </span>
                      </div>
                      <div className="mt-2 line-clamp-2 text-[10.5px] font-semibold leading-tight">
                        {sl.shortTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      )}

      {/* Grid Overview Overlay */}
      <AnimatePresence>
        {gridOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.08 : 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#0B130F]/95 backdrop-blur-xl"
          >
            <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-white/10 px-5">
              <div className="flex items-center gap-2.5">
                <LayoutGrid className="h-5 w-5 text-[#FFCD00]" strokeWidth={1.8} />
                <h2 className="font-display text-sm font-semibold text-white">
                  Tổng quan bộ slide ({totalSlides} trang)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGridOpen(false)}
                aria-label="Đóng tổng quan slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8">
              <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {slides.map((sl, idx) => {
                  const isActive = idx === currentIndex;
                  const isBrand = sl.theme === 'brand';
                  return (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => {
                        goToSlide(idx);
                        setGridOpen(false);
                      }}
                      className={`group flex aspect-video flex-col justify-between overflow-hidden rounded-xl p-4 text-left transition-transform hover:-translate-y-0.5 ${
                        isBrand
                          ? 'bg-gradient-to-br from-[#0E7845] to-[#0B4D2E] text-white'
                          : 'bg-gradient-to-br from-white to-[#EAF4EE] text-[#0C1B14]'
                      } ${
                        isActive
                          ? 'ring-2 ring-[#FFCD00] ring-offset-2 ring-offset-[#0B130F]'
                          : 'ring-1 ring-white/15 hover:ring-white/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                            isBrand
                              ? 'bg-white/15 text-[#FFCD00]'
                              : 'bg-[#EAF5EF] text-[#136F43]'
                          }`}
                        >
                          Slide {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`truncate text-[10px] font-medium ${
                            isBrand ? 'text-emerald-100/80' : 'text-[#33453D]'
                          }`}
                        >
                          {sl.sectionTag.split(' · ')[0]}
                        </span>
                      </div>
                      <div>
                        <div className="font-display text-[13.5px] font-semibold leading-snug">
                          {sl.shortTitle}
                        </div>
                        <div
                          className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                            isBrand ? 'text-emerald-50/80' : 'text-[#33453D]'
                          }`}
                        >
                          {sl.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
