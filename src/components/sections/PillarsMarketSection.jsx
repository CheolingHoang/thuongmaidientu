import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  FlaskConical,
  Layers,
  MapPin,
  MessageSquare,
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
  COMPETITORS,
  SWOT_DATA,
  TARGET_PERSONA
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, Reveal, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const PARTNER_TRUST_STRIP = [
  { name: 'Shopee Mall', tag: 'Gian hàng Mall', icon: ShoppingBag },
  { name: 'TikTok Shop Mall', tag: 'Live & KOC', icon: Tv },
  { name: 'Lazada Mall', tag: 'Sale Ngày Đôi', icon: Layers },
  { name: 'Viện NNRIS Thụy Điển', tag: 'Công thức FDI', icon: FlaskConical },
  { name: 'NielsenIQ #1', tag: 'Thị phần #1', icon: Trophy },
  { name: 'Zalo OA ZNS', tag: 'ZNS Ngày 25', icon: MessageSquare }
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

export default function PillarsMarketSection() {
  const content = useSiteContent();
  const persona = { ...TARGET_PERSONA, ...content.persona };
  const [swotFilter, setSwotFilter] = useState('ALL');
  const reduce = useShouldReduceMotion();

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
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFCD00]">
              Hệ sinh thái triển khai
            </div>
            <div className="text-xs text-white/90">
              Bảo chứng khoa học &amp; 3 sàn Mall chính hãng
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
                      <div className="mt-0.5 text-[11px] leading-tight text-[#465950]">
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
              <span>Trụ cột chiến lược &amp; Thị trường</span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[52px]">
                Định vị dẫn đầu.
                <br />
                Đọc vị thị trường.
              </h2>
              <p className="max-w-md text-[15px] leading-[1.6] text-emerald-50/90">
                Kết hợp lợi thế công thức FDI từ Viện NNRIS Thụy Điển với bức tranh chân dung Mẹ Bỉm Hiện Đại và bản đồ 5 đối thủ trực diện.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-12" stagger={0.12}>
            <StaggerItem y={20} className="lg:col-span-7">
              <LiquidGlassCard variant="dark" className="print-avoid-break h-full p-7 sm:p-9">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#FFCD00]">
                        <FlaskConical className="h-5 w-5" strokeWidth={1.5} />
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
                      <span>Trọng tâm phục vụ: {persona.name}</span>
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

        <Reveal y={20} className="mt-10">
          <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                Chân dung khách hàng mục tiêu
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                {persona.name}
              </h3>
            </div>
            <span className="w-fit rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3.5 py-1 text-xs font-semibold text-[#136F43]">
              Bé 1 – 6 tuổi &middot; Mua định kỳ 25 ngày
            </span>
          </div>

          <div
            className="mt-6 grid gap-8 pt-6 md:grid-cols-2"
            style={{ borderTop: '1px solid var(--hairline)' }}
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C8102E]">
                Nỗi đau lớn nhất (Pain Points)
              </div>
              <ul className="mt-4 space-y-3">
                {TARGET_PERSONA.painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#465950]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" strokeWidth={1.5} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-black/[0.08] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                Hành vi mua sắm trên sàn TMĐT
              </div>
              <ul className="mt-4 space-y-3">
                {TARGET_PERSONA.shoppingBehaviors.map((behavior) => (
                  <li key={behavior} className="flex items-start gap-3 text-sm leading-relaxed text-[#465950]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#136F43]" strokeWidth={1.5} />
                    <span>{behavior}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
          <div className="flex flex-col justify-between gap-2 px-6 py-6 sm:flex-row sm:items-end sm:px-8">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                So sánh 5 thương hiệu cùng phân khúc
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                Lợi thế cạnh tranh trực diện trên sàn TMĐT
              </h3>
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="text-xs text-[#465950] tabular-nums">
                5 thương hiệu sữa trẻ em phổ biến
              </span>
              <span className="text-[11px] font-semibold text-[#136F43] md:hidden">
                Vuốt ngang xem đủ 5 cột &rarr;
              </span>
            </div>
          </div>

          <div
            className="overflow-x-auto"
            style={{ borderTop: '1px solid var(--hairline)' }}
          >
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr
                  className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#465950]"
                  style={{ borderBottom: '1px solid var(--hairline)' }}
                >
                  <th className="px-6 py-3.5 sm:px-8">Thương hiệu</th>
                  <th className="px-4 py-3.5">Phân khúc giá</th>
                  <th className="px-4 py-3.5">Thế mạnh cốt lõi</th>
                  <th className="px-4 py-3.5">Kênh sàn trọng tâm</th>
                  <th className="px-6 py-3.5 sm:pr-8">Lợi thế của Nutifood</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITORS.map((item) => (
                  <tr
                    key={item.brand}
                    className={item.isHero ? 'bg-[#EAF5EF]/65' : 'bg-white/20'}
                    style={{ borderBottom: '1px solid var(--hairline)' }}
                  >
                    <td className="px-6 py-4 align-top sm:px-8">
                      <div className="flex items-center gap-2 font-semibold text-[#0C1B14]">
                        {item.isHero && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8102E]" />
                        )}
                        <span>{item.brand}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-xs text-[#0C1B14] tabular-nums">
                      {item.priceSegment}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#465950]">
                      {item.coreStrength}
                    </td>
                    <td className="px-4 py-4 align-top text-xs text-[#465950]">
                      {item.ecommerceChannel}
                    </td>
                    <td className="px-6 py-4 align-top text-xs font-semibold leading-relaxed text-[#136F43] sm:pr-8">
                      {item.competitiveEdge}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </LiquidGlassCard>
        </Reveal>

        <div className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                Ma trận SWOT tương tác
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
                      className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#465950] transition-colors data-[active=true]:text-white sm:min-h-[34px]"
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
                                <div className="text-xs text-[#465950]">{quad.subtitle}</div>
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
                              <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#465950]">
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
                            <p className="mt-1 text-sm text-[#465950]">
                              {quad.subtitle}
                            </p>
                            <span
                              className={`mt-4 inline-block rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${badgeStyle.pill}`}
                            >
                              {quad.items.length} luận điểm
                            </span>
                            <div
                              className="mt-6 pt-5 text-xs leading-relaxed text-[#465950]"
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
