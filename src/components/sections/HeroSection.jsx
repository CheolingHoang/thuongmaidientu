import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Layers,
  ShoppingBag,
  Tv,
  Users
} from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatMillions, formatNumber } from '../../utils/formatters';

function HeroStatItem({
  target,
  decimals = 0,
  suffix = '',
  label,
  dotColor = null,
  isLast = false,
  delay = 0
}) {
  return (
    <div
      className={`py-4 first:pt-0 ${isLast ? 'pb-0' : ''}`}
      style={!isLast ? { borderBottom: '1px solid var(--hairline)' } : undefined}
    >
      <div className="flex items-center gap-2 font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#0C1B14] tabular-nums sm:text-[36px]">
        <span>
          <CountingNumber
            number={target}
            fromNumber={0}
            decimalPlaces={decimals}
            decimalSeparator=","
            thousandSeparator="."
            delay={delay}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            inView
            inViewOnce
          />
          {suffix}
        </span>
        {dotColor && (
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: dotColor }}
            aria-hidden="true"
          />
        )}
      </div>
      <div className="mt-1.5 text-[13px] leading-snug text-[#465950]">
        {label}
      </div>
    </div>
  );
}

const CHANNEL_ICONS = [ShoppingBag, Tv, Layers];

export default function HeroSection({ onOpenRoster }) {
  const content = useSiteContent();
  const reduce = useShouldReduceMotion();
  const [canHover, setCanHover] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  const drawTransition = reduce
    ? { duration: 0.01 }
    : { duration: 1.15, delay: 0.25, ease: EDITORIAL_EASE };
  const defaultHeroFarmSrc = `${import.meta.env.BASE_URL}images/hero-nutifood-farm.webp`;
  const defaultHeroFarmSrc768 = `${import.meta.env.BASE_URL}images/hero-nutifood-farm-768.webp`;
  const customHeroFarmUrl = content.images.heroFarmUrl;
  const heroFarmSrc = customHeroFarmUrl || defaultHeroFarmSrc;

  const overlapChannels = content.channels.map((ch, idx) => ({
    name: ch.name,
    share: `${ch.share}% doanh thu`,
    figure: `${formatMillions(ch.revenue)} · ${formatNumber(ch.orders)} lon`,
    detail: ch.detail,
    icon: CHANNEL_ICONS[idx % CHANNEL_ICONS.length],
    isLead: idx === 0
  }));

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="section-hero" className="relative">
      <div className="relative overflow-hidden bg-gradient-to-b from-white/30 via-[#EEF7F2]/30 to-[#D8EEE2]/45 px-5 pb-24 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-4 h-72 w-80 rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(30, 140, 86, 0.24) 0%, rgba(255, 205, 0, 0.14) 55%, transparent 72%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-6 h-72 w-96 max-w-[calc(100%-3rem)] rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(19, 111, 67, 0.24) 0%, rgba(200, 16, 46, 0.08) 58%, transparent 72%)'
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-8">
            <div className="md:col-span-12 lg:col-span-5">
              <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465950]">
                <span className="shrink-0 whitespace-nowrap text-[#136F43]">/ 00</span>
                <span
                  aria-hidden="true"
                  className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#136F43]/35 align-middle"
                />
                <span>{content.heroEyebrow}</span>
              </div>

              <h1 className="mt-5 font-display text-[40px] font-semibold leading-[1.03] tracking-[-0.03em] text-[#0C1B14] sm:text-[54px] lg:text-[64px]">
                {content.heroTitlePrefix}{' '}
                <span className="relative inline-block">
                  {content.heroTitleHighlight}
                  <svg
                    viewBox="0 0 220 18"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M4 5C62 15.5 148 15.5 216 4.5"
                      stroke="#FFCD00"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: reduce ? 1 : 0 }}
                      animate={{ pathLength: 1 }}
                      transition={drawTransition}
                    />
                  </svg>
                </span>{' '}
                <span className="text-[#136F43]">{content.heroTitleAccent}</span>
              </h1>

              <Effects
                holdDelay={90}
                slide={{ offset: 14 }}
                fade
              >
                <p className="mt-6 max-w-lg text-[16px] leading-[1.6] text-[#465950] sm:text-[17px]">
                  {content.heroSubtitle}
                </p>

                <div className="no-print mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    onClick={() => scrollToSection('section-01')}
                    className="liquid-glass-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <span>Khám phá tổng quan</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Button>

                  <Button
                    type="button"
                    onClick={onOpenRoster}
                    className="liquid-glass-pill inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#0C1B14] transition-colors hover:text-[#136F43]"
                  >
                    <Users className="h-4 w-4 text-[#136F43]" strokeWidth={1.5} />
                    <span>Thành viên</span>
                  </Button>
                </div>
              </Effects>
            </div>

            <div className="relative flex flex-col items-center justify-center md:col-span-7 lg:col-span-4 lg:min-h-[420px]">
              <div className="relative flex w-full items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 hidden -rotate-6 rounded-[30px] border border-white/80 bg-white/45 shadow-[0_18px_40px_rgba(19,111,67,0.12)] sm:block sm:backdrop-blur-md"
                />

                <div className="relative w-full max-w-[390px] overflow-hidden rounded-[28px] border border-white/90 shadow-[0_24px_60px_-15px_rgba(19,111,67,0.28)]">
                  <img
                    src={heroFarmSrc}
                    srcSet={
                      customHeroFarmUrl
                        ? undefined
                        : `${defaultHeroFarmSrc768} 768w, ${defaultHeroFarmSrc} 1376w`
                    }
                    sizes="(max-width: 640px) 92vw, 390px"
                    width={1376}
                    height={768}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    alt="Trang trại bò sữa và đồng cỏ xanh Nutifood theo tiêu chuẩn châu Âu"
                    className="h-[260px] w-full object-cover object-[35%_center] sm:h-[390px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#136F43]/10 via-transparent to-[#0B3D24]/45"
                  />
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-20 mix-blend-overlay lg:block"
                  >
                    <filter id="hero-farm-grain">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.82"
                        numOctaves="2"
                        seed="7"
                      />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#hero-farm-grain)" />
                  </svg>
                </div>

                <div className="pointer-events-none absolute right-2 top-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0C1B14]/70 px-3 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-md sm:right-4">
                  <span className="h-2 w-2 rounded-full bg-[#FFCD00]" />
                  <span>{content.heroBadgeTop}</span>
                </div>

                <div className="absolute left-0 top-12 z-20 hidden w-[212px] -rotate-3 sm:left-2 sm:block sm:w-[232px]">
                  <motion.div
                    animate={reduce || !canHover ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <LiquidGlassCard variant="frosted" className="rounded-[20px] p-4">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                        <span>Công thức FDI (USPTO)</span>
                        <span className="h-2 w-2 rounded-full bg-[#136F43]" />
                      </div>
                      <div className="mt-2 font-display text-base font-semibold tracking-tight text-[#0C1B14]">
                        Đề kháng khỏe &middot; Tiêu hóa tốt
                      </div>
                      <div className="mt-2.5 flex items-center gap-2 text-xs text-[#465950]">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#136F43]/15">
                          <span className="block h-full w-4/5 rounded-full bg-[#136F43]" />
                        </span>
                        <span className="font-semibold text-[#0C1B14] tabular-nums">2&apos;-FL HMO + FOS</span>
                      </div>
                    </LiquidGlassCard>
                  </motion.div>
                </div>

                <div className="absolute bottom-8 right-0 z-20 hidden w-[205px] rotate-2 sm:right-2 sm:block sm:w-[222px]">
                  <motion.div
                    animate={reduce || !canHover ? undefined : { y: [0, -6, 0] }}
                    transition={{
                      duration: 7,
                      delay: 0.8,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  >
                    <LiquidGlassCard variant="smoked" className="rounded-[18px] p-4 text-white">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-100">
                        <span>Chứng nhận NielsenIQ</span>
                        <span className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#FFCD00]" />
                          <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
                        </span>
                      </div>
                      <div className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white tabular-nums">
                        Top đầu 2019–2024
                      </div>
                      <div className="mt-0.5 text-xs text-emerald-100/85">
                        Sữa bột trẻ em tại Việt Nam
                      </div>
                    </LiquidGlassCard>
                  </motion.div>
                </div>
              </div>

              <div className="mt-3 grid w-full max-w-[390px] grid-cols-2 gap-2.5 sm:hidden">
                <LiquidGlassCard variant="frosted" interactive={false} className="rounded-[16px] p-3">
                  <div className="flex items-center justify-between gap-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#136F43]">
                    <span>FDI (USPTO)</span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#136F43]" />
                  </div>
                  <div className="mt-1.5 font-display text-xs font-semibold leading-snug text-[#0C1B14]">
                    Đề kháng khỏe &middot; Tiêu hóa tốt
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-[#465950] tabular-nums">
                    2&apos;-FL HMO + FOS
                  </div>
                </LiquidGlassCard>

                <LiquidGlassCard variant="smoked" interactive={false} className="rounded-[16px] p-3 text-white">
                  <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-emerald-100">
                    <span>NielsenIQ</span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFCD00]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-sm font-semibold leading-tight text-white tabular-nums">
                    Top đầu 2019–2024
                  </div>
                  <div className="mt-1 text-[10px] leading-snug text-emerald-100/85">
                    Sữa bột trẻ em VN
                  </div>
                </LiquidGlassCard>
              </div>
            </div>

            <Effect
              delay={140}
              slide={{ offset: 16 }}
              fade
              className="md:col-span-5 lg:col-span-3"
            >
              <div className="border-t border-black/[0.08] pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:pl-7">
                {content.heroKpis.map((kpi, idx) => (
                  <HeroStatItem
                    key={`${kpi.label}-${idx}`}
                    target={kpi.target}
                    decimals={kpi.decimals}
                    suffix={kpi.suffix}
                    label={kpi.label}
                    dotColor={idx === 2 ? '#FFCD00' : null}
                    isLast={idx === content.heroKpis.length - 1}
                    delay={idx * 160}
                  />
                ))}
              </div>
            </Effect>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-14 max-w-[1200px] px-5 sm:-mt-16 sm:px-8">
        <StaggerGroup
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          stagger={0.12}
          delayChildren={0.08}
        >
          {overlapChannels.map((ch) => {
            const IconComp = ch.icon;
            return (
              <StaggerItem
                key={ch.name}
                y={22}
                className={`h-full ${ch.isLead ? 'md:col-span-2 lg:col-span-1' : ''}`.trim()}
              >
                <LiquidGlassCard
                  className={`print-avoid-break h-full p-6 ${
                    ch.isLead ? 'ring-1 ring-[#136F43]/25' : ''
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            ch.isLead
                              ? 'border-[#136F43]/15 bg-[#EAF5EF] text-[#136F43]'
                              : 'border-black/[0.06] bg-[#F4F8F6] text-[#136F43]'
                          }`}
                        >
                          <IconComp className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          {ch.isLead && (
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#136F43] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                              Kênh chủ lực
                            </span>
                          )}
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-xs font-semibold text-[#136F43] tabular-nums">
                            {ch.share}
                          </span>
                        </div>
                      </div>

                      <h2 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                        {ch.name}
                      </h2>
                      <div className="mt-1 text-xs font-semibold text-[#33463D] tabular-nums">
                        {ch.figure}
                      </div>
                      <p className="mt-2.5 text-[14px] leading-[1.55] text-[#465950]">
                        {ch.detail}
                      </p>
                    </div>

                    {ch.isLead ? (
                      <button
                        type="button"
                        onClick={() => scrollToSection('section-01')}
                        className="no-print mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#136F43] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0B4D2E] sm:min-h-[36px]"
                      >
                        <span>Xem phân bổ</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollToSection('section-01')}
                        className="no-print mt-5 inline-flex min-h-[44px] w-fit items-center gap-2.5 text-xs font-semibold text-[#136F43] transition-colors hover:text-[#0B4D2E] sm:min-h-[36px]"
                      >
                        <span>Xem phân bổ</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#136F43]/20 text-[#136F43] transition-colors duration-200 group-hover:border-[#136F43] group-hover:bg-[#136F43] group-hover:text-white">
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </button>
                    )}
                  </div>
                </LiquidGlassCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
