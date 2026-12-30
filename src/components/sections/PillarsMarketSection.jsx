import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  Layers,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trophy,
  Tv,
  Users
} from 'lucide-react';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import {
  BRAND_PILLARS,
  COMPETITOR_NOTE,
  COMPETITORS,
  PURCHASE_FACTORS,
  SECONDARY_COMPETITORS,
  SECTION_TAKEAWAYS,
  SWOT_DATA,
  TARGET_PERSONA,
  TOP_DAIRY_GROUPS
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, Reveal, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const PARTNER_TRUST_STRIP = [
  { name: 'Shopee', tag: '65–69% · Metric.vn', icon: ShoppingBag },
  { name: 'TikTok Shop', tag: '~40% · Metric.vn', icon: Tv },
  { name: 'Lazada', tag: 'LazMall chính hãng', icon: Layers },
  { name: 'Công thức FDI', tag: 'USPTO · 05/2026', icon: FlaskConical },
  { name: 'NielsenIQ', tag: 'Top đầu 2019–2024', icon: Trophy },
  { name: 'Metric.vn', tag: '+63% · 2024–2025', icon: BarChart3 }
];

const IMPACT_BADGES = {
  'Rất cao': 'bg-[#FEF2F4] text-[#C8102E] border-[#C8102E]/25',
  Cao: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25',
  'Trung bình – Cao': 'bg-[#FFF8DB] text-[#8A5A00] border-[#D99B26]/35'
};

const FACTOR_BAR_COLORS = {
  'Rất cao': '#C8102E',
  Cao: '#136F43',
  'Trung bình – Cao': '#D99B26'
};

const COMPETITOR_PRICE_BARS = [
  { brand: 'GrowPLUS+ Đỏ (850g)', price: 375000, pct: 45, label: '~375.000đ', color: '#C8102E', isHero: true },
  { brand: 'Dielac Grow Plus 2+*', price: 714200, pct: 86, label: '~714.200đ*', color: '#8CCCAE', isHero: false },
  { brand: 'PediaSure Úc (850g)', price: 825000, pct: 100, label: '~825.000đ', color: '#64748B', isHero: false }
];

const SWOT_FILTERS = [
  { key: 'ALL', label: 'Tất cả (4)' },
  { key: 'S', label: 'S · Điểm mạnh' },
  { key: 'W', label: 'W · Điểm yếu' },
  { key: 'O', label: 'O · Cơ hội' },
  { key: 'T', label: 'T · Thách thức' }
];

const SWOT_BADGE_STYLES = {
  S: {
    pill: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/20',
    letter: 'bg-[#136F43] text-white',
    dot: 'bg-[#136F43]'
  },
  W: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    letter: 'bg-amber-500 text-white',
    dot: 'bg-amber-500'
  },
  O: {
    pill: 'bg-teal-50 text-teal-800 border-teal-200',
    letter: 'bg-teal-700 text-white',
    dot: 'bg-teal-700'
  },
  T: {
    pill: 'bg-rose-50 text-[#C8102E] border-rose-200',
    letter: 'bg-[#C8102E] text-white',
    dot: 'bg-[#C8102E]'
  }
};

const COMPETITOR_THUMBS = [
  'product-can-cutout.webp',
  'competitor-pediasure-cutout.webp',
  'competitor-dielac-cutout.webp'
];

export default function PillarsMarketSection() {
  const content = useSiteContent();
  const persona = { ...TARGET_PERSONA, ...content.persona };
  const [swotFilter, setSwotFilter] = useState('ALL');
  const reduce = useShouldReduceMotion();
  const baseImg = `${import.meta.env.BASE_URL}images/`;

  const leadPillar = BRAND_PILLARS[0];
  const secondaryPillars = [
    { ...BRAND_PILLARS[1], icon: ShieldCheck },
    { ...BRAND_PILLARS[2], icon: Trophy }
  ];

  const visibleSwot =
    swotFilter === 'ALL'
      ? SWOT_DATA
      : SWOT_DATA.filter((item) => item.key === swotFilter);

  return (
    <section
      id="section-02"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
      style={{ borderTop: '1px solid var(--hairline)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-44 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 140, 86, 0.22) 0%, rgba(255, 205, 0, 0.1) 58%, transparent 72%)'
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-28 left-2 h-80 w-96 max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(19, 111, 67, 0.18) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="nutifood-brand-panel rounded-[28px] p-6 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFCD00]">
              <span>Bức tranh thị trường sữa trẻ em &amp; TMĐT Việt Nam</span>
              <span className="rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-[10px] tracking-normal text-white">
                Số liệu thực tế
              </span>
            </div>
            <div className="text-xs text-white/95">
              Nguồn: Metric.vn (2024–2025), NielsenIQ (2019–2024), USPTO (05/2026)
            </div>
          </div>

          <StaggerGroup
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            stagger={0.06}
          >
            {PARTNER_TRUST_STRIP.map((partner) => {
              const IconComp = partner.icon;
              return (
                <StaggerItem key={partner.name} y={14} className="h-full">
                  <motion.div
                    whileHover={reduce ? undefined : { y: -3 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="flex h-full items-center gap-2 rounded-2xl border border-white/90 bg-white/95 px-2.5 py-2.5 text-[#0C1B14] shadow-sm sm:gap-2.5 sm:px-3.5 sm:py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#136F43]">
                      <IconComp className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <div className="break-words text-[12px] font-semibold leading-snug text-[#0C1B14]">
                        {partner.name}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-tight text-[#33453D]">
                        {partner.tag}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <div className="my-8 border-t border-white/15 sm:my-10" />

          <Reveal y={16}>
            <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
              <span className="shrink-0 whitespace-nowrap text-[#FFCD00]">/ 02</span>
              <span
                aria-hidden="true"
                className="mx-2.5 inline-block h-px w-5 shrink-0 bg-white/35 align-middle"
              />
              <span>Thị trường, Khách hàng, Đối thủ &amp; SWOT (Phần 3 &amp; 4)</span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[52px]">
                Đọc vị thị trường.
                <br />
                Định vị lợi thế cạnh tranh.
              </h2>
              <p className="max-w-md text-[15px] leading-[1.6] text-emerald-50/95">
                Phân tích ngành sữa 133.000 tỷ, hành vi phụ huynh 25–38 tuổi, đối thủ cạnh tranh và SWOT 4 ô.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-[#FFCD00]/40 border-l-4 border-l-[#FFCD00] bg-white/12 px-5 py-3.5 text-[15px] leading-relaxed text-white backdrop-blur-sm">
              <span className="font-semibold text-[#FFCD00]">Kết luận chính: </span>
              {SECTION_TAKEAWAYS['section-02']}
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-12" stagger={0.12}>
            <StaggerItem y={20} className="lg:col-span-7">
              <LiquidGlassCard variant="dark" className="print-avoid-break h-full p-7 sm:p-9">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#FFCD00]">
                        <BarChart3 className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#FFCD00]">
                        {leadPillar.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[26px]">
                      {leadPillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-emerald-50/95">
                      {leadPillar.description}
                    </p>
                  </div>

                  <div className="border-t border-white/15 pt-5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/95">
                      <Users className="h-3.5 w-3.5 text-[#FFCD00]" strokeWidth={1.5} />
                      <span>Khách hàng B2C trọng tâm: {persona.name}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs text-white">
                        <Sparkles className="h-3.5 w-3.5 text-[#FFCD00]" strokeWidth={1.5} />
                        <span>{persona.childAge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs text-white">
                        <MapPin className="h-3.5 w-3.5 text-[#FFCD00]" strokeWidth={1.5} />
                        <span>{persona.locations}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs text-white tabular-nums">
                        <span>{persona.income}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </LiquidGlassCard>
            </StaggerItem>

            <StaggerItem y={20} className="flex flex-col gap-6 lg:col-span-5">
              {secondaryPillars.map((pillar) => {
                const IconComp = pillar.icon;
                return (
                  <LiquidGlassCard key={pillar.title} variant="dark" className="print-avoid-break flex-1 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#FFCD00]">
                        <IconComp className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="text-xs font-semibold text-[#FFCD00]">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-50/95">
                      {pillar.description}
                    </p>
                  </LiquidGlassCard>
                );
              })}
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* Chân dung khách hàng chi tiết (Phần 3 – Thanh Trúc) */}
        <Reveal y={20} className="mt-10">
          <LiquidGlassCard interactive={false} className="print-avoid-break p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Phần 3 · Chân dung khách hàng mục tiêu (Nguyễn Lưu Thanh Trúc)
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                  {persona.name}
                </h3>
              </div>
              <span className="w-fit rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3.5 py-1 text-xs font-semibold text-[#136F43]">
                Mô hình B2C &middot; Mua lặp lại 1–2 lần/tháng
              </span>
            </div>

            <div
              className="mt-6 grid gap-4 pt-6 md:grid-cols-3"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              {TARGET_PERSONA.demographicsBreakdown.map((demo) => (
                <div key={demo.group} className="liquid-glass-inset rounded-2xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                    {demo.group}
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {demo.segments.map((seg) => (
                      <div key={seg.label} className="text-xs">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-[#0C1B14]">{seg.label}</span>
                          <span className="shrink-0 font-semibold text-[#136F43] tabular-nums">
                            {seg.share}
                          </span>
                        </div>
                        <p className="mt-0.5 leading-relaxed text-[#33453D]">{seg.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 grid gap-8 pt-6 md:grid-cols-3"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C8102E]">
                  Nỗi đau lớn nhất (Pain Points)
                </div>
                <ul className="mt-3 space-y-2.5">
                  {TARGET_PERSONA.painPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#33453D]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8102E]" strokeWidth={1.6} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-black/[0.08] pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                  Hành vi mua sắm số
                </div>
                <ul className="mt-3 space-y-2.5">
                  {TARGET_PERSONA.shoppingBehaviors.map((behavior) => (
                    <li key={behavior} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#33453D]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.6} />
                      <span>{behavior}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-black/[0.08] pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0C1B14]">
                  Kỳ vọng lợi ích khi đặt hàng
                </div>
                <ul className="mt-3 space-y-2.5">
                  {TARGET_PERSONA.expectations.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#33453D]">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" strokeWidth={1.6} />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </LiquidGlassCard>
        </Reveal>

        {/* Biểu đồ thanh 5 yếu tố quyết định mua + 5 tập đoàn lớn */}
        <Reveal y={20} className="mt-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      Hành vi ra quyết định trên sàn
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                      5 yếu tố quyết định mua sữa online (Xếp hạng mức độ)
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5A00]">
                    Ước lượng khảo sát nhóm
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {PURCHASE_FACTORS.map((row, idx) => {
                    const barColor = FACTOR_BAR_COLORS[row.impact] || '#136F43';
                    const score = row.score || 80;
                    return (
                      <div
                        key={row.factor}
                        className="rounded-2xl border border-black/[0.06] bg-white/75 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold text-white tabular-nums"
                              style={{ backgroundColor: barColor }}
                            >
                              0{idx + 1}
                            </span>
                            <div>
                              <span className="text-[14px] font-semibold text-[#0C1B14]">
                                {row.factor}
                              </span>
                              <span className="ml-2 text-xs text-[#33453D]">
                                · {row.role}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold tabular-nums" style={{ color: barColor }}>
                              {score}/100
                            </span>
                            <span
                              className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                IMPACT_BADGES[row.impact] || ''
                              }`}
                            >
                              {row.impact}
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${score}%`, backgroundColor: barColor }}
                          />
                        </div>

                        <p className="mt-2 text-[13.5px] leading-relaxed text-[#33453D]">
                          {row.criteria}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </LiquidGlassCard>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-7">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Bối cảnh ngành sữa VN
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                  5 tập đoàn chiếm ~67% thị phần
                </h3>
                <div className="mt-4 space-y-2.5">
                  {TOP_DAIRY_GROUPS.map((item) => (
                    <div
                      key={item.group}
                      className={`rounded-xl border p-3 text-xs ${
                        item.isHero
                          ? 'border-[#136F43]/30 bg-[#EAF5EF]/75'
                          : 'border-white/80 bg-white/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold text-[#0C1B14]">
                        {item.isHero && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8102E]" />
                        )}
                        <span className="break-words">{item.group}</span>
                      </div>
                      <div className="mt-1 break-words text-[11px] leading-relaxed text-[#33453D]">
                        {item.positioning} &middot; {item.edge}
                      </div>
                    </div>
                  ))}
                </div>
              </LiquidGlassCard>
            </div>
          </div>
        </Reveal>

        {/* Bảng so sánh đối thủ trực tiếp (Phần 4 – Trọng Hoàng) */}
        <Reveal y={20} className="mt-8">
          <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
            <div className="flex flex-col justify-between gap-3 px-6 py-6 sm:flex-row sm:items-end sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  <span>Phần 4 · Phân tích đối thủ trực tiếp (Nguyễn Trọng Hoàng)</span>
                  <span className="rounded-full border border-[#136F43]/25 bg-[#EAF5EF] px-2 py-0.5 text-[10px] tracking-normal text-[#136F43]">
                    Thực tế tham chiếu
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                  So sánh GrowPLUS+ Đỏ, PediaSure &amp; Dielac Grow Plus 2+
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#136F43] md:hidden">
                Dạng thẻ tối ưu di động
              </span>
            </div>

            <div className="mx-6 mb-5 rounded-2xl border border-black/[0.06] bg-[#F8FBF9]/90 p-4 sm:mx-8 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0C1B14]">
                  Biểu đồ so sánh giá bán lẻ tham khảo (lon ~850g)
                </span>
                <span className="text-[#33453D]">
                  GrowPLUS+ Đỏ tiết kiệm ~54% so với PediaSure
                </span>
              </div>
              <div className="space-y-2.5">
                {COMPETITOR_PRICE_BARS.map((bar) => (
                  <div key={bar.brand} className="grid grid-cols-[150px_1fr_92px] items-center gap-3 text-[13px] sm:grid-cols-[190px_1fr_104px]">
                    <span className={`truncate ${bar.isHero ? 'font-bold text-[#C8102E]' : 'font-medium text-[#0C1B14]'}`}>
                      {bar.brand}
                    </span>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-black/[0.06]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                      />
                    </div>
                    <span className={`text-right font-semibold tabular-nums ${bar.isHero ? 'text-[#C8102E]' : 'text-[#33453D]'}`}>
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="space-y-3 p-4 md:hidden"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              {COMPETITORS.map((item, idx) => (
                <div
                  key={item.brand}
                  className={`rounded-2xl border p-4 ${
                    item.isHero
                      ? 'border-[#136F43]/30 bg-[#EAF5EF]/65'
                      : 'border-black/[0.07] bg-white/80'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={`${baseImg}${COMPETITOR_THUMBS[idx] || COMPETITOR_THUMBS[0]}`}
                      alt={item.brand}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 shrink-0 object-contain drop-shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-sm font-semibold leading-snug text-[#0C1B14]">
                        {item.isHero && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8102E]" />
                        )}
                        <span className="break-words">{item.brand}</span>
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-[#33453D]">
                        {item.origin}
                      </div>
                      <span className="mt-2 inline-block rounded-lg border border-[#136F43]/15 bg-white px-2.5 py-1 text-[11px] font-semibold leading-snug text-[#136F43] shadow-sm tabular-nums">
                        {item.priceRef}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5 border-t border-black/[0.06] pt-2.5 text-xs leading-relaxed text-[#33453D]">
                    <div>
                      <strong className="text-[#0C1B14]">USP:</strong> {item.usp}
                    </div>
                    <div>
                      <strong className="text-[#0C1B14]">Bao bì:</strong> {item.packaging}
                    </div>
                    <div>
                      <strong className="text-[#0C1B14]">Kênh bán:</strong> {item.channels}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="hidden overflow-x-auto md:block"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              <table className="w-full min-w-[840px] text-left text-sm">
                <thead>
                  <tr
                    className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                    style={{ borderBottom: '1px solid var(--hairline)' }}
                  >
                    <th className="px-6 py-3.5 sm:px-8">Thương hiệu</th>
                    <th className="px-4 py-3.5">Xuất xứ &amp; Định vị</th>
                    <th className="px-4 py-3.5">Điểm bán hàng</th>
                    <th className="px-4 py-3.5">Giá tham khảo (~850g)</th>
                    <th className="px-4 py-3.5">Bao bì</th>
                    <th className="px-6 py-3.5 sm:pr-8">Kênh phân phối</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPETITORS.map((item, idx) => (
                    <tr
                      key={item.brand}
                      className={item.isHero ? 'bg-[#EAF5EF]/65' : 'bg-white/20'}
                      style={{ borderBottom: '1px solid var(--hairline)' }}
                    >
                      <td className="px-6 py-4 align-top sm:px-8">
                        <div className="flex items-center gap-3 font-semibold text-[#0C1B14]">
                          <img
                            src={`${baseImg}${COMPETITOR_THUMBS[idx] || COMPETITOR_THUMBS[0]}`}
                            alt={item.brand}
                            loading="lazy"
                            decoding="async"
                            className="h-12 w-12 shrink-0 object-contain drop-shadow-sm"
                          />
                          <div className="flex items-center gap-2">
                            {item.isHero && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8102E]" />
                            )}
                            <span>{item.brand}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#33453D]">
                        {item.origin}
                      </td>
                      <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#0C1B14]">
                        {item.usp}
                      </td>
                      <td className="px-4 py-4 align-top text-xs font-semibold text-[#136F43] tabular-nums">
                        {item.priceRef}
                      </td>
                      <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#33453D]">
                        {item.packaging}
                      </td>
                      <td className="px-6 py-4 align-top text-xs leading-relaxed text-[#33453D] sm:pr-8">
                        {item.channels}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 bg-[#F4FAF6]/75 px-6 py-4 text-xs sm:px-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0C1B14]">Nhóm đối thủ thứ cấp:</span>
                {SECONDARY_COMPETITORS.map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#33453D]"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="text-[11px] leading-relaxed text-[#33453D]">
                {COMPETITOR_NOTE}
              </p>
            </div>
          </LiquidGlassCard>
        </Reveal>

        <div className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                Ma trận SWOT tương tác (Phần 4)
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                4 góc nhìn chiến lược Nutifood GrowPLUS+ Đỏ
              </h3>
            </div>

            <div className="no-print max-w-full overflow-x-auto no-scrollbar pb-1">
              <Highlight
                mode="parent"
                controlledItems
                value={swotFilter}
                onValueChange={(val) => val && setSwotFilter(val)}
                containerClassName="inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md"
                className="rounded-full bg-[#136F43] shadow-sm"
              >
                {SWOT_FILTERS.map((opt) => (
                  <HighlightItem key={opt.key} value={opt.key}>
                    <button
                      type="button"
                      onClick={(e) => {
                        setSwotFilter(opt.key);
                        e.currentTarget.scrollIntoView({
                          behavior: 'smooth',
                          inline: 'center',
                          block: 'nearest'
                        });
                      }}
                      className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[active=true]:text-white sm:min-h-[34px]"
                    >
                      {opt.label}
                    </button>
                  </HighlightItem>
                ))}
              </Highlight>
            </div>
          </div>

          <div className="mt-6" style={{ overflowAnchor: 'none' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={swotFilter}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0.01 : 0.22, ease: EDITORIAL_EASE }}
              >
                {swotFilter === 'ALL' ? (
                  <div className="grid gap-5 md:grid-cols-2">
                    {visibleSwot.map((quad) => {
                      const badgeStyle = SWOT_BADGE_STYLES[quad.key] || SWOT_BADGE_STYLES.O;
                      return (
                        <LiquidGlassCard key={quad.key} className="print-avoid-break p-6 sm:p-7">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-semibold ${badgeStyle.letter}`}
                              >
                                {quad.key}
                              </span>
                              <div>
                                <h4 className="font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                                  {quad.title}
                                </h4>
                                <div className="text-xs text-[#33453D]">{quad.subtitle}</div>
                              </div>
                            </div>
                            <span
                              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${badgeStyle.pill}`}
                            >
                              {quad.items.length} luận điểm
                            </span>
                          </div>

                          <ul
                            className="mt-5 space-y-3 pt-4"
                            style={{ borderTop: '1px solid var(--hairline)' }}
                          >
                            {quad.items.map((line) => (
                              <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#33453D]">
                                <span
                                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${badgeStyle.dot}`}
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </LiquidGlassCard>
                      );
                    })}
                  </div>
                ) : (
                  (() => {
                    const quad = visibleSwot[0];
                    if (!quad) return null;
                    const badgeStyle = SWOT_BADGE_STYLES[quad.key] || SWOT_BADGE_STYLES.O;
                    return (
                      <LiquidGlassCard
                        key={quad.key}
                        interactive={false}
                        className="print-avoid-break p-7 sm:p-9 md:min-h-[340px]"
                      >
                        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                          <div className="lg:col-span-4">
                            <span
                              className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-semibold ${badgeStyle.letter}`}
                            >
                              {quad.key}
                            </span>
                            <h4 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                              {quad.title}
                            </h4>
                            <p className="mt-1 text-sm text-[#33453D]">
                              {quad.subtitle}
                            </p>
                            <span
                              className={`mt-4 inline-block rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${badgeStyle.pill}`}
                            >
                              {quad.items.length} luận điểm
                            </span>
                            <div
                              className="mt-6 pt-5 text-xs leading-relaxed text-[#33453D]"
                              style={{ borderTop: '1px solid var(--hairline)' }}
                            >
                              Trọng tâm chiến lược Nutifood GrowPLUS+ Đỏ
                            </div>
                          </div>

                          <div className="space-y-3.5 lg:col-span-8">
                            {quad.items.map((line, i) => (
                              <motion.div
                                key={line}
                                initial={reduce ? false : { opacity: 0, x: 12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: reduce ? 0.01 : 0.38,
                                  delay: reduce ? 0 : 0.06 * i,
                                  ease: EDITORIAL_EASE
                                }}
                                className="liquid-glass-inset flex items-start gap-3.5 rounded-2xl p-4"
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${badgeStyle.letter}`}
                                >
                                  0{i + 1}
                                </span>
                                <p className="text-sm leading-relaxed text-[#0C1B14]">
                                  {line}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </LiquidGlassCard>
                    );
                  })()
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
