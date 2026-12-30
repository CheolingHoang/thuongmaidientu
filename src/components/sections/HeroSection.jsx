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
import { DATA_KIND_STYLES } from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatDecimalVi, formatMillions, formatNumber } from '../../utils/formatters';

function HeroStatItem({
  target,
  decimals = 0,
  suffix = '',
  label,
  sublabel = '',
  kind = 'target',
  valueColor = '#0C1B14',
  isLast = false,
  delay = 0
}) {
  const badgeStyle = DATA_KIND_STYLES[kind] || DATA_KIND_STYLES.target;
  return (
    <div
      className={`py-4 first:pt-0 ${isLast ? 'pb-0' : ''}`}
      style={!isLast ? { borderBottom: '1px solid var(--hairline)' } : undefined}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-[38px]"
          style={{ color: valueColor }}
        >
          <CountingNumber
            number={target}
            fromNumber={0}
            decimalPlaces={decimals}
            decimalSeparator=","
            thousandSeparator="."
            delay={delay}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            inView
            inViewOnce
          />
          {suffix}
        </div>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${badgeStyle.className}`}
        >
          {badgeStyle.label}
        </span>
      </div>
      <div className="mt-1.5 text-[14px] font-semibold leading-snug text-[#0C1B14]">
        {label}
      </div>
      {sublabel && (
        <div className="mt-0.5 text-[12.5px] leading-snug text-[#33453D] tabular-nums">
          {sublabel}
        </div>
      )}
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
    : { duration: 1.1, delay: 0.25, ease: EDITORIAL_EASE };

  const productCanSrc = `${import.meta.env.BASE_URL}images/product-can-cutout.webp`;

  const kpiRevenue = content.heroKpis[0];
  const kpiOrders = content.heroKpis[1];
  const kpiBudget = content.heroKpis[2];
  const kpiProfit = content.heroKpis[3] || content.heroKpis[2];

  const primaryKpis = [
    {
      key: 'revenue',
      target: kpiRevenue?.target ?? 159.18,
      decimals: kpiRevenue?.decimals ?? 2,
      suffix: kpiRevenue?.suffix ?? ' Tr',
      label: 'Doanh thu 3 tháng (VNĐ)',
      sublabel: 'Giá bán TB giả định 379.000đ/lon',
      kind: 'target',
      valueColor: '#C8102E'
    },
    {
      key: 'orders',
      target: kpiOrders?.target ?? 420,
      decimals: kpiOrders?.decimals ?? 0,
      suffix: kpiOrders?.suffix ?? ' lon',
      label: 'Sản lượng bán 3 tháng',
      sublabel: 'T1: 80 → T2: 140 → T3: 200 lon',
      kind: 'target',
      valueColor: '#0C1B14'
    },
    {
      key: 'profit',
      target: kpiProfit?.target ?? 5.68,
      decimals: kpiProfit?.decimals ?? 2,
      suffix: kpiProfit?.suffix ?? ' Tr',
      label: 'Lãi ròng ước tính',
      sublabel: `Ngân sách VH & MKT: ${formatDecimalVi(kpiBudget?.target ?? 29.6, 1)} Tr`,
      kind: 'assumption',
      valueColor: '#136F43'
    }
  ];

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
      <div className="relative overflow-hidden bg-gradient-to-b from-white/55 via-[#FBF7F5]/45 to-[#E3F1EA]/55 px-5 pb-24 pt-9 sm:px-8 sm:pb-28 sm:pt-12 lg:pb-32 lg:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-80 w-96 -translate-x-1/2 rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 205, 0, 0.16) 0%, rgba(200, 16, 46, 0.08) 52%, transparent 74%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-6 h-72 w-96 max-w-[calc(100%-3rem)] rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(19, 111, 67, 0.22) 0%, rgba(200, 16, 46, 0.08) 60%, transparent 74%)'
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-8">
            {/* 1. Tên kế hoạch */}
            <div className="md:col-span-12 lg:col-span-5">
              <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
                <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 00</span>
                <span
                  aria-hidden="true"
                  className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
                />
                <span>{content.heroEyebrow}</span>
              </div>

              <h1 className="mt-4 font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-[#0C1B14] sm:text-[52px] lg:text-[60px]">
                {content.heroTitlePrefix}{' '}
                <span className="relative inline-block text-[#136F43]">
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
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      initial={{ pathLength: reduce ? 1 : 0 }}
                      animate={{ pathLength: 1 }}
                      transition={drawTransition}
                    />
                  </svg>
                </span>{' '}
                <span className="text-[#C8102E]">{content.heroTitleAccent}</span>
              </h1>

              <Effects holdDelay={90} slide={{ offset: 14 }} fade>
                <p className="mt-5 max-w-lg text-[15.5px] leading-[1.6] text-[#33453D] sm:text-[16.5px]">
                  {content.heroSubtitle}
                </p>

                <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    onClick={() => scrollToSection('section-01')}
                    className="liquid-glass-btn-accent inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <span>Khám phá kế hoạch</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Button>

                  <Button
                    type="button"
                    onClick={onOpenRoster}
                    className="liquid-glass-pill inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#0C1B14] transition-colors hover:text-[#136F43]"
                  >
                    <Users className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                    <span>Thành viên</span>
                  </Button>
                </div>
              </Effects>
            </div>

            {/* 2. Ảnh lon trong suốt nổi bật */}
            <div className="relative flex flex-col items-center justify-center md:col-span-7 lg:col-span-4 lg:min-h-[430px]">
              <div className="mb-2 hidden rounded-full border border-[#D99B26]/35 bg-[#FFF8DB]/95 px-3 py-1 text-[11px] font-semibold text-[#8A5A00] shadow-sm sm:inline-flex sm:items-center sm:gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D99B26]" />
                <span>FDI · Bằng sáng chế USPTO (Thực tế)</span>
              </div>

              <div className="relative flex w-full max-w-[390px] items-center justify-center py-2 sm:py-3">
                <div
                  aria-hidden="true"
                  className="hero-can-spotlight pointer-events-none absolute inset-0 rounded-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 h-8 w-56 -translate-x-1/2 rounded-full opacity-35 blur-md sm:w-64"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(12, 27, 20, 0.55) 0%, transparent 72%)'
                  }}
                />

                <motion.img
                  src={productCanSrc}
                  width={385}
                  height={557}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g dành cho trẻ trên 1 tuổi"
                  animate={reduce || !canHover ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="product-drop-shadow relative z-10 h-auto max-h-[340px] w-auto select-none object-contain sm:max-h-[365px]"
                />
              </div>

              <div className="mt-2 hidden rounded-full border border-white/95 bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#0C1B14] shadow-sm backdrop-blur-md sm:inline-flex sm:items-center sm:gap-2">
                <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
                <span className="text-[#C8102E]">NielsenIQ 2019–2024:</span>
                <span>Top đầu sữa bột trẻ em VN</span>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-3 py-1 text-[11px] font-semibold text-[#8A5A00]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                  <span>FDI · USPTO (Thực tế)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8102E]/20 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0C1B14]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
                  <span>NielsenIQ Top đầu 2019–2024</span>
                </span>
              </div>
            </div>

            {/* 3. Ba KPI chính */}
            <Effect
              delay={140}
              slide={{ offset: 16 }}
              fade
              className="md:col-span-5 lg:col-span-3"
            >
              <div className="rounded-[22px] border border-white/85 bg-white/70 p-5 shadow-sm backdrop-blur-md md:border-l md:border-l-[#C8102E]/25">
                {primaryKpis.map((kpi, idx) => (
                  <HeroStatItem
                    key={kpi.key}
                    target={kpi.target}
                    decimals={kpi.decimals}
                    suffix={kpi.suffix}
                    label={kpi.label}
                    sublabel={kpi.sublabel}
                    kind={kpi.kind}
                    valueColor={kpi.valueColor}
                    isLast={idx === primaryKpis.length - 1}
                    delay={idx * 150}
                  />
                ))}
              </div>
            </Effect>
          </div>
        </div>
      </div>

      {/* 4. Kênh bán */}
      <div className="relative z-20 mx-auto -mt-14 max-w-[1200px] px-5 sm:-mt-16 sm:px-8">
        <StaggerGroup
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          stagger={0.1}
          delayChildren={0.06}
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
                    ch.isLead ? 'ring-1 ring-[#C8102E]/25' : ''
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            ch.isLead
                              ? 'border-[#C8102E]/15 bg-[#FEF2F4] text-[#C8102E]'
                              : 'border-black/[0.06] bg-[#EAF5EF] text-[#136F43]'
                          }`}
                        >
                          <IconComp className="h-5 w-5" strokeWidth={1.6} />
                        </span>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          {ch.isLead && (
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#C8102E] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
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
                      <div className="mt-1 text-[13px] font-semibold text-[#136F43] tabular-nums">
                        {ch.figure}
                      </div>
                      <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#33453D]">
                        {ch.detail}
                      </p>
                    </div>

                    {ch.isLead ? (
                      <button
                        type="button"
                        onClick={() => scrollToSection('section-01')}
                        className="no-print mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-[#C8102E] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#A10D24] sm:min-h-[36px]"
                      >
                        <span>Xem phân bổ</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          strokeWidth={1.6}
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
                            strokeWidth={1.6}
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
