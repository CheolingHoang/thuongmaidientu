import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  FileText,
  Film,
  FlaskConical,
  Layers,
  MapPin,
  MessageCircle,
  Package,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Trophy,
  Tv,
  Users
} from 'lucide-react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import {
  ACADEMIC_DISCLAIMER,
  BRAND_PILLARS,
  BRAND_PROFILE,
  BUDGET_ALLOCATION,
  COMPETITORS,
  KEYWORDS_DATA,
  LISTING_SLIDES,
  LOGISTICS_POLICIES,
  NUTRITION_TABLE,
  ORDER_WORKFLOW_STEPS,
  PLATFORM_ROLLOUT_PLAN,
  PNL_SUMMARY_ROWS,
  PRODUCT_FORMATS_COMPARE,
  PROJECT_OVERVIEW_TABS,
  PROMO_MECHANICS,
  PURCHASE_FACTORS,
  SEO_TITLE_RULES,
  SEO_TITLE_SEGMENTS,
  SWOT_DATA,
  TARGET_PERSONA,
  TOP_DAIRY_GROUPS,
  VIDEO_STORYBOARD,
  ZALO_OA_FLOW
} from '../../data/planData';
import {
  formatDecimalVi,
  formatMillions,
  formatNumber,
  formatROAS,
  formatVND
} from '../../utils/formatters';
import { EDITORIAL_EASE } from '../ui/MotionPrimitives';

const BASE_IMG = `${import.meta.env.BASE_URL}images/`;
const LOGO_SM = `${BASE_IMG}nutifood-logo-sm.webp`;
const HERO_FARM = `${BASE_IMG}hero-nutifood-farm.webp`;
const PRODUCT_SHOWCASE = `${BASE_IMG}product-studio-showcase.webp`;
const LIVESTREAM_IMG = `${BASE_IMG}bento-livestream.webp`;

const COMPETITOR_SLIDE_THUMBS = [
  `${BASE_IMG}competitor-growplus.webp`,
  `${BASE_IMG}competitor-pediasure.webp`,
  `${BASE_IMG}competitor-dielac.webp`
];

const CHANNEL_ICONS = [ShoppingBag, Tv, Layers];
const CHANNEL_COLORS = ['#136F43', '#1E8C56', '#7EC2A2'];
const SEGMENT_COLORS = ['#C8102E', '#136F43', '#0F294A', '#0F766E', '#B45309'];
const BUDGET_COLORS = ['#136F43', '#0F294A', '#1E8C56', '#D99B26', '#C8102E'];

const IMPACT_STYLES = {
  'Rất cao': 'bg-rose-50 text-[#C8102E] border-rose-200',
  Cao: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25',
  'Trung bình – Cao': 'bg-amber-50 text-amber-800 border-amber-200',
  'Trung bình': 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25'
};

const ROLE_STYLES = {
  red: 'bg-rose-50 text-[#C8102E] border-rose-200',
  navy: 'bg-[#F2F7F4] text-[#0C1B14] border-black/15',
  gold: 'bg-amber-50 text-amber-800 border-amber-200',
  emerald: 'bg-teal-50 text-teal-800 border-teal-200',
  blue: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/20'
};

const SWOT_STYLE = {
  S: { badge: 'bg-[#136F43] text-white', card: 'bg-[#EAF5EF]/75 border-[#136F43]/20', dot: 'bg-[#136F43]' },
  W: { badge: 'bg-amber-500 text-white', card: 'bg-amber-50/80 border-amber-200', dot: 'bg-amber-500' },
  O: { badge: 'bg-teal-700 text-white', card: 'bg-teal-50/80 border-teal-200', dot: 'bg-teal-700' },
  T: { badge: 'bg-[#C8102E] text-white', card: 'bg-rose-50/80 border-rose-200', dot: 'bg-[#C8102E]' }
};

function SlideBlock({ children, index = 0, className = '', y = 14 }) {
  const reduce = useShouldReduceMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.44,
        delay: 0.08 + index * 0.06,
        ease: EDITORIAL_EASE
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideShell({
  theme = 'light',
  sectionTag,
  num,
  title,
  subtitle,
  slideIndex,
  totalSlides,
  children,
  hideHeader = false,
  footerText = 'Kế hoạch bán hàng TMĐT · Nutifood GrowPLUS+ Đỏ'
}) {
  const isBrand = theme === 'brand';
  return (
    <div
      className={`relative flex h-[720px] w-[1280px] flex-col overflow-hidden ${
        isBrand
          ? 'nutifood-brand-panel text-white'
          : 'bg-gradient-to-br from-[#F9FCFA] via-[#F4FAF6] to-[#EAF4EE] text-[#0C1B14]'
      }`}
    >
      {isBrand ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(255,205,0,0.45) 0%, transparent 68%)'
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-12 h-[360px] w-[360px] rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(110,231,183,0.45) 0%, transparent 70%)'
            }}
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(30,140,86,0.12) 0%, transparent 70%)'
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-[300px] w-[300px] rounded-full opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(255,205,0,0.14) 0%, transparent 70%)'
            }}
          />
        </>
      )}

      <div
        className={`relative z-10 flex flex-1 flex-col overflow-hidden ${
          hideHeader ? 'px-14 pb-4 pt-10' : 'px-14 pb-3 pt-8'
        }`}
      >
        {!hideHeader && (
          <div className="mb-5 flex shrink-0 items-end justify-between gap-6">
            <div className="min-w-0">
              <div
                className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  isBrand ? 'text-emerald-100/90' : 'text-[#465950]'
                }`}
              >
                <span className={isBrand ? 'text-[#FFCD00]' : 'text-[#136F43]'}>
                  / {num}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px w-5 ${isBrand ? 'bg-white/35' : 'bg-[#136F43]/35'}`}
                />
                <span>{sectionTag}</span>
              </div>
              <h2
                className={`mt-1.5 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.028em] ${
                  isBrand ? 'text-white' : 'text-[#0C1B14]'
                }`}
              >
                {title}
              </h2>
            </div>
            {subtitle && (
              <p
                className={`max-w-[360px] shrink-0 text-right text-[12.5px] leading-snug ${
                  isBrand ? 'text-emerald-50/85' : 'text-[#465950]'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>

      <footer
        className={`relative z-10 flex h-[42px] shrink-0 items-center justify-between px-14 text-[11px] ${
          isBrand
            ? 'border-t border-white/15 bg-black/10 text-emerald-50/85'
            : 'border-t border-black/[0.07] bg-white/55 text-[#465950]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className={isBrand ? 'rounded-md bg-white/95 px-2 py-0.5' : ''}>
            <img
              src={LOGO_SM}
              alt="Nutifood"
              className="h-3.5 w-auto object-contain"
              draggable={false}
            />
          </div>
          <span className="opacity-45">&middot;</span>
          <span className="font-semibold">{footerText}</span>
        </div>
        <div className="flex items-center gap-3 tabular-nums">
          <span className="opacity-75">{sectionTag}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${
              isBrand
                ? 'bg-white/15 text-[#FFCD00]'
                : 'bg-[#EAF5EF] text-[#136F43]'
            }`}
          >
            {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>
      </footer>
    </div>
  );
}

function formatKpiValue(kpi) {
  const num = Number(kpi?.target || 0);
  const formatted = num.toLocaleString('vi-VN', {
    minimumFractionDigits: kpi?.decimals || 0,
    maximumFractionDigits: kpi?.decimals || 0
  });
  return `${formatted}${kpi?.suffix || ''}`;
}

function buildBudgetDonutSlices(items) {
  const cx = 110;
  const cy = 110;
  const rInner = 56;
  const rOuter = 90;
  const total = Math.max(
    0.01,
    items.reduce((acc, it) => acc + (Number(it.amount) || 0), 0)
  );
  let cursor = -90;
  return items.map((item, idx) => {
    const angle = (item.amount / total) * 360;
    const start = ((cursor + 1.2) * Math.PI) / 180;
    const end = ((cursor + angle - 1.2) * Math.PI) / 180;
    cursor += angle;
    const largeArc = end - start > Math.PI ? 1 : 0;
    const x1 = cx + rOuter * Math.cos(start);
    const y1 = cy + rOuter * Math.sin(start);
    const x2 = cx + rOuter * Math.cos(end);
    const y2 = cy + rOuter * Math.sin(end);
    const x3 = cx + rInner * Math.cos(end);
    const y3 = cy + rInner * Math.sin(end);
    const x4 = cx + rInner * Math.cos(start);
    const y4 = cy + rInner * Math.sin(start);
    return {
      ...item,
      color: BUDGET_COLORS[idx % BUDGET_COLORS.length],
      d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`
    };
  });
}

export function buildDeckSlides(content) {
  const vis = content?.visibleSections || {};
  const heroFarmSrc = content?.images?.heroFarmUrl || HERO_FARM;
  const productSrc = content?.images?.productShowcaseUrl || PRODUCT_SHOWCASE;
  const livestreamSrc = content?.images?.livestreamUrl || LIVESTREAM_IMG;
  const persona = { ...TARGET_PERSONA, ...(content?.persona || {}) };
  const zaloOa = { ...ZALO_OA_FLOW, ...(content?.zaloOa || {}) };
  const skuPricing = content?.skuPricing || [];
  const monthlyForecast = content?.monthlyForecast || [];
  const risks = content?.risks || [];
  const heroKpis = content?.heroKpis || [];
  const channels = content?.channels || [];
  const academic = content?.academic || {};

  const topKeywords = [...KEYWORDS_DATA]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 6);
  const maxKwVol = Math.max(1, ...topKeywords.map((k) => k.volume));

  const budgetTotal = BUDGET_ALLOCATION.reduce((s, b) => s + b.amount, 0);
  const budgetSlices = buildBudgetDonutSlices(BUDGET_ALLOCATION);

  const allSlides = [
    {
      id: 'cover',
      num: '00',
      sectionKey: null,
      sectionTag: 'Bìa trình chiếu',
      title: 'Kế hoạch bán hàng Nutifood GrowPLUS+ Đỏ',
      shortTitle: 'Bìa đề tài',
      theme: 'brand',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="brand"
          hideHeader
          num="00"
          sectionTag="Bìa trình chiếu"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
          footerText={`${academic.school || 'BKC'} · ${academic.faculty || 'Khoa Kinh tế'}`}
        >
          <div className="grid h-full grid-cols-12 items-center gap-10">
            <div className="col-span-7 flex flex-col justify-center">
              <SlideBlock index={0}>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/95 px-4 py-1.5 shadow-lg">
                  <img
                    src={LOGO_SM}
                    alt="Nutifood"
                    className="h-6 w-auto object-contain"
                    draggable={false}
                  />
                  <span className="h-4 w-px bg-black/15" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    {content.heroEyebrow}
                  </span>
                </div>
              </SlideBlock>

              <SlideBlock index={1}>
                <h1 className="mt-7 font-display text-[56px] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
                  {content.heroTitlePrefix}{' '}
                  <span className="relative inline-block">
                    {content.heroTitleHighlight}
                    <svg
                      viewBox="0 0 220 18"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 5C62 15.5 148 15.5 216 4.5"
                        stroke="#FFCD00"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  <span className="text-[#FFCD00]">{content.heroTitleAccent}</span>
                </h1>
              </SlideBlock>

              <SlideBlock index={2}>
                <p className="mt-6 max-w-[590px] text-[17px] leading-[1.6] text-emerald-50/90">
                  {content.heroSubtitle}
                </p>
              </SlideBlock>

              <SlideBlock index={3}>
                <div className="mt-8 grid max-w-[600px] grid-cols-3 gap-3.5">
                  <div className="rounded-2xl border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-100/80">
                      Học phần
                    </div>
                    <div className="mt-1 text-[13.5px] font-semibold text-white">
                      {academic.subject || 'Thương mại điện tử'}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-100/80">
                      Quy mô đề tài
                    </div>
                    <div className="mt-1 text-[13.5px] font-semibold text-[#FFCD00] tabular-nums">
                      3 Tháng · 420 Lon
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-emerald-100/80">
                      Niên khóa
                    </div>
                    <div className="mt-1 text-[13.5px] font-semibold text-white tabular-nums">
                      {academic.academicYear || '2025 – 2028'}
                    </div>
                  </div>
                </div>
              </SlideBlock>

              <SlideBlock index={4}>
                <div className="mt-6 flex items-center gap-3 text-[12.5px] text-emerald-100/90">
                  <Users className="h-4 w-4 text-[#FFCD00]" strokeWidth={1.7} />
                  <span>
                    Nhóm thực hiện: <strong className="text-white">10 thành viên</strong> &middot; Điều phối &amp; thiết kế web:{' '}
                    <strong className="text-white">{content.footerAuthor}</strong>
                  </span>
                </div>
              </SlideBlock>
            </div>

            <div className="col-span-5 relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 -rotate-6 rounded-[32px] border border-white/25 bg-white/10"
              />
              <SlideBlock index={2} className="relative w-full max-w-[400px]">
                <div className="relative overflow-hidden rounded-[28px] border border-white/35 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.45)]">
                  <img
                    src={heroFarmSrc}
                    alt="Trang trại bò sữa Nutifood"
                    className="h-[465px] w-full object-cover object-center"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B4D2E]/15 via-transparent to-[#0B3D24]/65" />
                </div>

                <div className="absolute -left-8 top-10 rounded-2xl border border-white/85 bg-white/95 px-4 py-3 text-[#0C1B14] shadow-xl">
                  <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                    <FlaskConical className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Công thức FDI (USPTO)</span>
                  </div>
                  <div className="mt-1 font-display text-[15px] font-semibold">
                    Đề kháng · Tiêu hóa tốt
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#465950]">
                    2&apos;-FL HMO + FOS/Inulin + MCT
                  </div>
                </div>

                <div className="absolute -bottom-5 -right-5 rounded-2xl border border-white/25 bg-[#0C1B14]/90 px-4 py-3 text-white shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#FFCD00]">
                    <Trophy className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Chứng nhận NielsenIQ</span>
                  </div>
                  <div className="mt-1 font-display text-[19px] font-semibold tabular-nums">
                    Top đầu 2019–2024
                  </div>
                  <div className="text-[11px] text-emerald-100/80">
                    Sữa bột trẻ em tại Việt Nam
                  </div>
                </div>
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'kpis',
      num: '01',
      sectionKey: null,
      sectionTag: 'Mục tiêu & Phân bổ kênh',
      title: '4 chỉ số mục tiêu & cơ cấu 3 sàn TMĐT',
      subtitle: 'Quy mô gian hàng khởi chạy trong 3 tháng · Đơn giá TB 379.000đ/lon (850g/900g)',
      shortTitle: 'Mục tiêu & 4 KPI',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="01"
          sectionTag="Mục tiêu & Phân bổ kênh"
          title="4 chỉ số mục tiêu & cơ cấu 3 sàn TMĐT"
          subtitle="Quy mô gian hàng khởi chạy trong 3 tháng · Đơn giá TB 379.000đ/lon (850g/900g)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <SlideBlock index={0} className="grid grid-cols-4 gap-5">
              {heroKpis.slice(0, 4).map((kpi, idx) => {
                const accents = [
                  'border-t-[#C8102E] text-[#C8102E]',
                  'border-t-[#0F294A] text-[#0F294A]',
                  'border-t-[#D99B26] text-[#B45309]',
                  'border-t-[#136F43] text-[#136F43]'
                ];
                return (
                  <div
                    key={`${kpi.label}-${idx}`}
                    className={`rounded-2xl border border-black/[0.06] border-t-4 bg-white p-6 shadow-sm ${accents[idx % 4]}`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#465950]">
                      KPI 0{idx + 1}
                    </div>
                    <div className="mt-3 font-display text-[42px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                      {formatKpiValue(kpi)}
                    </div>
                    <div className="mt-3 text-[13.5px] font-medium leading-snug text-[#0C1B14]">
                      {kpi.label}
                    </div>
                  </div>
                );
              })}
            </SlideBlock>

            <SlideBlock index={1} className="rounded-3xl border border-black/[0.06] bg-white/90 p-7 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Phân bổ doanh thu mục tiêu theo sàn
                  </div>
                  <h3 className="mt-0.5 font-display text-[21px] font-semibold text-[#0C1B14]">
                    {content.overviewChartHeadline}
                  </h3>
                </div>
                <span className="rounded-full bg-[#EAF5EF] px-3.5 py-1.5 text-[12px] font-semibold text-[#136F43] tabular-nums">
                  Tổng: 159,18 Tr VNĐ · 420 lon
                </span>
              </div>

              <div className="grid grid-cols-3 gap-5">
                {channels.slice(0, 3).map((ch, idx) => {
                  const Icon = CHANNEL_ICONS[idx % CHANNEL_ICONS.length];
                  return (
                    <div
                      key={ch.name}
                      className={`rounded-2xl border p-5 ${
                        idx === 0
                          ? 'border-[#136F43]/30 bg-[#EAF5EF]/60'
                          : 'border-black/[0.06] bg-[#F8FBF9]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                            style={{ backgroundColor: CHANNEL_COLORS[idx % 3] }}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.8} />
                          </span>
                          <div>
                            <div className="font-display text-[17px] font-semibold text-[#0C1B14]">
                              {ch.name}
                            </div>
                            <div className="text-[11.5px] text-[#465950] tabular-nums">
                              {formatMillions(ch.revenue)} · {formatNumber(ch.orders)} lon
                            </div>
                          </div>
                        </div>
                        <span
                          className="font-display text-[26px] font-semibold tabular-nums"
                          style={{ color: CHANNEL_COLORS[idx % 3] }}
                        >
                          {ch.share}%
                        </span>
                      </div>

                      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-black/[0.07]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, Math.max(8, Number(ch.share) || 0))}%`,
                            backgroundColor: CHANNEL_COLORS[idx % 3]
                          }}
                        />
                      </div>

                      <p className="mt-3 text-[12.5px] leading-relaxed text-[#465950]">
                        {ch.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'overview-part1',
      num: '02',
      sectionKey: 'overview',
      sectionTag: 'Phần 1 · Tổng quan đề tài',
      title: 'Lý do, mục đích, phạm vi & phương pháp',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Đăng Khôi (MSSV: 23002305)',
      shortTitle: 'Tổng quan đề tài',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="02"
          sectionTag="Phần 1 · Tổng quan đề tài"
          title="Lý do, mục đích, phạm vi & phương pháp"
          subtitle="Phụ trách chuyên đề: Nguyễn Đăng Khôi (MSSV: 23002305)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-2 grid-rows-2 gap-5">
            {PROJECT_OVERVIEW_TABS.slice(0, 4).map((tab, idx) => (
              <SlideBlock
                key={tab.id}
                index={idx}
                className="flex flex-col rounded-2xl border border-black/[0.06] bg-white/95 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#136F43] font-display text-[13px] font-semibold text-white tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                        {tab.tabLabel}
                      </div>
                      <h3 className="font-display text-[17.5px] font-semibold leading-tight text-[#0C1B14]">
                        {tab.title}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#136F43] tabular-nums">
                    {tab.items.length} ý chính
                  </span>
                </div>

                <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5">
                  {tab.items.slice(0, 4).map((item) => (
                    <div
                      key={item.heading}
                      className="rounded-xl border border-black/[0.05] bg-[#F5FAF7] px-3.5 py-2.5"
                    >
                      <div className="text-[12px] font-semibold text-[#0C1B14]">
                        {item.heading}
                      </div>
                      <p className="mt-1 line-clamp-3 text-[11.5px] leading-snug text-[#465950]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </SlideBlock>
            ))}
          </div>
        </SlideShell>
      )
    },

    {
      id: 'brand-nutrition',
      num: '03',
      sectionKey: 'overview',
      sectionTag: 'Phần 2 · Thương hiệu & Sản phẩm',
      title: 'NutiFood & 8 dưỡng chất cốt lõi GrowPLUS+ Đỏ',
      subtitle: 'Phụ trách chuyên đề: Huỳnh Vũ Uyên Thy (MSSV: 23003374)',
      shortTitle: 'Thương hiệu & FDI',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="03"
          sectionTag="Phần 2 · Thương hiệu & Sản phẩm"
          title="NutiFood & 8 dưỡng chất cốt lõi GrowPLUS+ Đỏ"
          subtitle="Phụ trách chuyên đề: Huỳnh Vũ Uyên Thy (MSSV: 23003374)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock index={0} className="col-span-5 flex flex-col gap-4">
              <div className="relative h-[196px] overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm">
                <img
                  src={productSrc}
                  alt="Sữa bột Nutifood GrowPLUS+ Đỏ"
                  className="h-full w-full object-contain object-center p-1.5 pb-12"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C1B14]/88 via-[#0C1B14]/65 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFCD00]">
                      Thành lập {BRAND_PROFILE.foundedDate}
                    </div>
                    <div className="font-display text-[17px] font-semibold leading-tight">
                      {BRAND_PROFILE.productName}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#C8102E] px-2.5 py-0.5 text-[10.5px] font-semibold">
                    1+ tuổi
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {BRAND_PROFILE.milestones.map((ms) => (
                  <div
                    key={ms.year}
                    className="rounded-xl border border-black/[0.06] bg-white p-3"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                      {ms.year}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#465950]">
                      {ms.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid flex-1 grid-cols-2 gap-2.5">
                {PRODUCT_FORMATS_COMPARE.map((fmt) => (
                  <div
                    key={fmt.type}
                    className={`rounded-xl border p-3.5 ${
                      fmt.isPrimary
                        ? 'border-[#C8102E]/25 bg-rose-50/75'
                        : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0C1B14]">
                      <Package className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.7} />
                      <span>{fmt.type.split(' (')[0]}</span>
                    </div>
                    <div className="mt-1 text-[10px] font-semibold text-[#C8102E]">
                      {fmt.badge}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#465950]">
                      {fmt.sizes}
                    </p>
                  </div>
                ))}
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-7 flex flex-col justify-between gap-4">
              <div className="flex-1 rounded-2xl border border-black/[0.06] bg-white/95 p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      Bảng thành phần chính thức
                    </div>
                    <h3 className="font-display text-[20px] font-semibold text-[#0C1B14]">
                      8 dưỡng chất cốt lõi hỗ trợ tăng cân, chiều cao &amp; đề kháng
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#136F43]">
                    <FlaskConical className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {NUTRITION_TABLE.map((row, idx) => (
                    <div
                      key={row.nutrient}
                      className="flex items-start gap-3 rounded-xl border border-black/[0.05] bg-[#F5FAF7] px-4 py-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#136F43] text-[11px] font-semibold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#0C1B14]">
                          {row.nutrient}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-[#465950]">
                          {row.benefit}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#C8102E]/20 bg-rose-50/80 px-5 py-3.5 text-[12px] leading-relaxed text-[#0C1B14]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" strokeWidth={1.8} />
                <span>
                  <strong className="text-[#C8102E]">Phân biệt đúng dòng sản phẩm: </strong>
                  {BRAND_PROFILE.distinctionNote}
                </span>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'market-vietnam',
      num: '04',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 3 · Thị trường Sữa & TMĐT',
      title: 'Dư địa tăng trưởng mạnh của ngành sữa online',
      subtitle: 'Nguồn: Metric VN, NielsenIQ · Phụ trách: Nguyễn Lưu Thanh Trúc (23000044)',
      shortTitle: 'Thị trường sữa VN',
      theme: 'brand',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="brand"
          num="04"
          sectionTag="Phần 3 · Thị trường Sữa & TMĐT"
          title="Dư địa tăng trưởng mạnh của ngành sữa online"
          subtitle="Nguồn: Metric VN, NielsenIQ · Phụ trách: Nguyễn Lưu Thanh Trúc (23000044)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-5">
            <SlideBlock index={0} className="grid grid-cols-4 gap-4">
              {[
                { val: '133.000 tỷ', label: 'Quy mô ngành sữa VN (2025)' },
                { val: '+63%', label: 'Tăng trưởng sữa công thức TMĐT' },
                { val: '84,7%', label: 'Doanh thu sữa nước từ Shop Mall' },
                { val: '73%+', label: 'Giao dịch online qua di động' }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md"
                >
                  <div className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#FFCD00] tabular-nums">
                    {stat.val}
                  </div>
                  <div className="mt-2.5 text-[12.5px] font-medium text-emerald-50/90">
                    {stat.label}
                  </div>
                </div>
              ))}
            </SlideBlock>

            <div className="grid flex-1 grid-cols-12 gap-5 overflow-hidden">
              <SlideBlock index={1} className="col-span-6 flex flex-col gap-3">
                {BRAND_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex-1 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[15.5px] font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#FFCD00]/20 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#FFCD00]">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed text-emerald-50/90">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </SlideBlock>

              <SlideBlock
                index={2}
                className="col-span-6 flex flex-col rounded-2xl border border-white/25 bg-white p-5 text-[#0C1B14] shadow-lg"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      Cục diện ngành hàng
                    </div>
                    <h3 className="font-display text-[18px] font-semibold">
                      5 tập đoàn dẫn đầu (~67% thị phần)
                    </h3>
                  </div>
                  <BarChart3 className="h-5 w-5 text-[#136F43]" strokeWidth={1.7} />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2">
                  {TOP_DAIRY_GROUPS.map((g, idx) => (
                    <div
                      key={g.group}
                      className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 ${
                        g.isHero
                          ? 'border-[#136F43]/35 bg-[#EAF5EF]'
                          : 'border-black/[0.06] bg-[#F8FAF9]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold tabular-nums ${
                          g.isHero
                            ? 'bg-[#C8102E] text-white'
                            : 'bg-[#136F43]/15 text-[#136F43]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-semibold text-[#0C1B14]">
                          {g.group}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[#465950]">
                          {g.positioning} &middot; {g.edge}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'persona-factors',
      num: '05',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 3 · Khách hàng mục tiêu',
      title: 'Chân dung phụ huynh & 5 yếu tố quyết định mua',
      subtitle: 'Hành vi B2C mua lặp lại 1–2 lần/tháng · Mẹ chiếm 75–85% quyết định chọn sữa',
      shortTitle: 'Khách hàng & Yếu tố',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="05"
          sectionTag="Phần 3 · Khách hàng mục tiêu"
          title="Chân dung phụ huynh & 5 yếu tố quyết định mua"
          subtitle="Hành vi B2C mua lặp lại 1–2 lần/tháng · Mẹ chiếm 75–85% quyết định chọn sữa"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock index={0} className="col-span-6 flex flex-col gap-4">
              <div className="rounded-2xl border border-[#136F43]/20 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      Khách hàng cốt lõi
                    </div>
                    <h3 className="mt-0.5 font-display text-[19px] font-semibold text-[#0C1B14]">
                      {persona.name}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#136F43]">
                    <Users className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                </div>

                <div className="mt-3.5 space-y-2 text-[12px] text-[#465950]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.7} />
                    <span>{persona.locations}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D99B26]" strokeWidth={1.7} />
                    <span>{persona.childAge} · {persona.income}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {[
                    { k: 'Độ tuổi cốt lõi', v: '25 – 35', s: '65–70% tệp mua' },
                    { k: 'Nhân viên VP', v: '50 – 55%', s: 'Đặt trưa & tối' },
                    { k: 'Thu nhập hộ', v: '12 – 25 Tr', s: '55–60% tệp mua' }
                  ].map((d) => (
                    <div key={d.k} className="rounded-xl bg-[#F4FAF6] px-3 py-2.5">
                      <div className="text-[10px] font-semibold text-[#465950]">{d.k}</div>
                      <div className="mt-0.5 font-display text-[17px] font-semibold text-[#136F43] tabular-nums">
                        {d.v}
                      </div>
                      <div className="text-[10.5px] text-[#465950]">{d.s}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid flex-1 grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C8102E]">
                    Nỗi đau lớn nhất
                  </div>
                  <ul className="mt-2.5 space-y-2 text-[11.5px] leading-snug text-[#465950]">
                    {TARGET_PERSONA.painPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#136F43]/20 bg-[#EAF5EF]/60 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                    Kỳ vọng khi đặt hàng
                  </div>
                  <ul className="mt-2.5 space-y-2 text-[11.5px] leading-snug text-[#465950]">
                    {TARGET_PERSONA.expectations.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.8} />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SlideBlock>

            <SlideBlock
              index={1}
              className="col-span-6 flex flex-col rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm"
            >
              <div className="mb-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Thứ tự ưu tiên
                  </div>
                  <h3 className="font-display text-[19px] font-semibold text-[#0C1B14]">
                    5 yếu tố ảnh hưởng quyết định mua sữa online
                  </h3>
                </div>
                <Award className="h-5 w-5 text-[#136F43]" strokeWidth={1.7} />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2.5">
                {PURCHASE_FACTORS.map((item, idx) => (
                  <div
                    key={item.factor}
                    className="flex items-start justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#F7FBF8] px-4 py-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#136F43] text-[11.5px] font-semibold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[13.5px] font-semibold text-[#0C1B14]">
                            {item.factor}
                          </span>
                          <span className="text-[11px] text-[#465950]">· {item.role}</span>
                        </div>
                        <p className="mt-1 text-[11.5px] leading-snug text-[#465950]">
                          {item.criteria}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        IMPACT_STYLES[item.impact] || IMPACT_STYLES.Cao
                      }`}
                    >
                      {item.impact}
                    </span>
                  </div>
                ))}
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'competitors-swot',
      num: '06',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 4 · Đối thủ & SWOT',
      title: 'Lợi thế giá cạnh tranh & ma trận SWOT 4 ô',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Trọng Hoàng (MSSV: 23002303)',
      shortTitle: 'Đối thủ & SWOT',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const priceBars = [
          { name: 'GrowPLUS+ Đỏ', price: 375000, pct: 45, isHero: true },
          { name: 'PediaSure (Úc)', price: 825000, pct: 100, isHero: false },
          { name: 'Dielac Grow Plus 2+*', price: 714200, pct: 86, isHero: false }
        ];
        return (
          <SlideShell
            theme="light"
            num="06"
            sectionTag="Phần 4 · Đối thủ & SWOT"
            title="Lợi thế giá cạnh tranh & ma trận SWOT 4 ô"
            subtitle="Phụ trách chuyên đề: Nguyễn Trọng Hoàng (MSSV: 23002303)"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <SlideBlock index={0} className="grid grid-cols-3 gap-4">
                {COMPETITORS.map((comp, idx) => (
                  <div
                    key={comp.brand}
                    className={`rounded-2xl border p-4 shadow-sm ${
                      comp.isHero
                        ? 'border-[#136F43]/35 bg-[#EAF5EF]/90'
                        : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={COMPETITOR_SLIDE_THUMBS[idx] || COMPETITOR_SLIDE_THUMBS[0]}
                          alt={comp.brand}
                          className="h-12 w-12 shrink-0 rounded-xl border border-black/[0.07] bg-white object-contain p-1 shadow-sm"
                          draggable={false}
                        />
                        <div className="flex min-w-0 items-center gap-1.5">
                          {comp.isHero && (
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C8102E]" />
                          )}
                          <h3 className="font-display text-[14.5px] font-semibold leading-tight text-[#0C1B14]">
                            {comp.brand}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                          comp.isHero
                            ? 'bg-[#136F43] text-white'
                            : 'bg-black/[0.06] text-[#0C1B14]'
                        }`}
                      >
                        {formatVND(priceBars[idx]?.price || 0)}
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/[0.07]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${priceBars[idx]?.pct || 50}%`,
                          backgroundColor: comp.isHero ? '#136F43' : '#94A3B8'
                        }}
                      />
                    </div>

                    <p className="mt-2 text-[11.5px] leading-snug text-[#465950]">
                      <strong className="text-[#0C1B14]">USP:</strong> {comp.usp}
                    </p>
                    <p className="mt-1 text-[10.5px] text-[#465950]">{comp.origin}</p>
                  </div>
                ))}
              </SlideBlock>

              <SlideBlock index={1} className="grid flex-1 grid-cols-4 gap-3.5 overflow-hidden">
                {SWOT_DATA.map((quad) => {
                  const st = SWOT_STYLE[quad.key] || SWOT_STYLE.S;
                  return (
                    <div
                      key={quad.key}
                      className={`flex flex-col rounded-2xl border p-4 ${st.card}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-[14px] font-semibold ${st.badge}`}
                        >
                          {quad.key}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-[13.5px] font-semibold leading-tight text-[#0C1B14]">
                            {quad.title.split(' (')[0]}
                          </div>
                          <div className="text-[10.5px] text-[#465950]">
                            {quad.subtitle}
                          </div>
                        </div>
                      </div>

                      <ul className="mt-3 space-y-2 border-t border-black/[0.07] pt-3">
                        {quad.items.slice(0, 3).map((line) => (
                          <li
                            key={line}
                            className="flex items-start gap-2 text-[11px] leading-snug text-[#0C1B14]"
                          >
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${st.dot}`} />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    {
      id: 'seo-listing',
      num: '07',
      sectionKey: 'keywordListing',
      sectionTag: 'Phần 5 · Từ khóa & SEO Mall',
      title: 'Công thức tiêu đề chuẩn SEO & bộ 5 ảnh sản phẩm',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Đình Khoa (MSSV: 23001379)',
      shortTitle: 'SEO & Bộ ảnh Mall',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="07"
          sectionTag="Phần 5 · Từ khóa & SEO Mall"
          title="Công thức tiêu đề chuẩn SEO & bộ 5 ảnh sản phẩm"
          subtitle="Phụ trách chuyên đề: Nguyễn Đình Khoa (MSSV: 23001379)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-4">
            <SlideBlock index={0} className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Cấu trúc tiêu đề tối ưu tìm kiếm trên Shopee
                </span>
                <span className="text-[11px] text-[#465950]">
                  5 thành phần chuẩn SEO
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2.5">
                {SEO_TITLE_SEGMENTS.map((seg, idx) => (
                  <div
                    key={seg.role}
                    className="rounded-xl border px-3 py-2.5"
                    style={{
                      borderColor: `${SEGMENT_COLORS[idx]}35`,
                      backgroundColor: `${SEGMENT_COLORS[idx]}0D`
                    }}
                  >
                    <div
                      className="text-[10px] font-semibold uppercase tracking-[0.08em]"
                      style={{ color: SEGMENT_COLORS[idx] }}
                    >
                      {idx + 1}. {seg.role}
                    </div>
                    <div className="mt-1 font-display text-[14.5px] font-semibold text-[#0C1B14]">
                      {seg.text}
                    </div>
                  </div>
                ))}
              </div>
            </SlideBlock>

            <div className="grid flex-1 grid-cols-12 gap-5 overflow-hidden">
              <SlideBlock
                index={1}
                className="col-span-6 flex flex-col rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-[17px] font-semibold text-[#0C1B14]">
                    Top 6 từ khóa lượng tìm kiếm cao
                  </h3>
                  <span className="text-[11px] font-semibold text-[#136F43]">
                    /tháng (ước tính)
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2">
                  {topKeywords.map((kw) => {
                    const pct = Math.max(12, Math.round((kw.volume / maxKwVol) * 100));
                    return (
                      <div key={kw.id} className="rounded-xl bg-[#F6FAF7] px-3.5 py-2">
                        <div className="flex items-center justify-between text-[12.5px]">
                          <span className="font-semibold text-[#0C1B14]">{kw.keyword}</span>
                          <span className="font-semibold text-[#136F43] tabular-nums">
                            {formatNumber(kw.volume)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07]">
                          <div
                            className="h-full rounded-full bg-[#136F43]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SlideBlock>

              <SlideBlock
                index={2}
                className="col-span-6 flex flex-col justify-between gap-3 rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm"
              >
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-[#0C1B14]">
                    Kịch bản 5 ảnh bìa tăng tỷ lệ chuyển đổi (CVR)
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {LISTING_SLIDES.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center gap-3 rounded-xl border border-black/[0.05] bg-[#F7FBF8] px-3.5 py-2"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#136F43] text-[11px] font-semibold text-white tabular-nums">
                          {s.id}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="text-[12.5px] font-semibold text-[#0C1B14]">
                            {s.tabTitle.replace(/^Ảnh \d+: /, '')}:{' '}
                          </span>
                          <span className="text-[11.5px] text-[#465950]">
                            {s.subtitle}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#136F43]/15 bg-[#EAF5EF]/70 px-4 py-2.5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                    Nguyên tắc viết tiêu đề
                  </div>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#0C1B14]">
                    {SEO_TITLE_RULES.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'pricing-promo',
      num: '08',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 6 · Giá, KM & Đóng gói',
      title: 'Chiến lược giá cạnh tranh, combo & cam kết FEFO',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Quốc Duy (MSSV: 23002304)',
      shortTitle: 'Giá & Khuyến mãi',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="08"
          sectionTag="Phần 6 · Giá, KM & Đóng gói"
          title="Chiến lược giá cạnh tranh, combo & cam kết FEFO"
          subtitle="Phụ trách chuyên đề: Nguyễn Quốc Duy (MSSV: 23002304)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock
              index={0}
              className="col-span-7 flex flex-col justify-between gap-4"
            >
              <div className="flex-1 overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-3.5">
                  <h3 className="font-display text-[17px] font-semibold text-[#0C1B14]">
                    Bảng định giá 5 phân loại SKU chủ lực
                  </h3>
                  <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#136F43] tabular-nums">
                    Giá TB: 379K/lon · COGS: 295K/lon
                  </span>
                </div>
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#F4FAF6] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#465950]">
                    <tr>
                      <th className="px-5 py-2.5">Phân loại SKU</th>
                      <th className="px-3 py-2.5 text-right">Niêm yết</th>
                      <th className="px-3 py-2.5 text-right">Giá bán</th>
                      <th className="px-5 py-2.5">Vai trò</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skuPricing.slice(0, 5).map((row) => (
                      <tr key={row.sku} className="border-t border-black/[0.06]">
                        <td className="px-5 py-3">
                          <div className="font-semibold text-[#0C1B14]">{row.sku}</div>
                          <div className="text-[11px] text-[#465950]">{row.spec}</div>
                        </td>
                        <td className="px-3 py-3 text-right text-[#465950] line-through tabular-nums">
                          {formatVND(row.listPrice)}
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-[#136F43] tabular-nums">
                          {formatVND(row.salePrice)}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={`inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                              ROLE_STYLES[row.roleTone] || ROLE_STYLES.blue
                            }`}
                          >
                            {row.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {LOGISTICS_POLICIES.map((pol) => (
                  <div
                    key={pol.title}
                    className="rounded-xl border border-[#136F43]/15 bg-[#EAF5EF]/75 px-3.5 py-2.5"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                      {pol.metric}
                    </div>
                    <div className="mt-0.5 text-[11.5px] font-semibold leading-snug text-[#0C1B14]">
                      {pol.title}
                    </div>
                  </div>
                ))}
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-5 flex flex-col justify-between gap-3">
              {PROMO_MECHANICS.map((pm, idx) => (
                <div
                  key={pm.title}
                  className="flex-1 rounded-2xl border border-black/[0.06] bg-white px-5 py-3.5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#136F43] text-[11px] font-semibold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                      <h4 className="font-display text-[14px] font-semibold text-[#0C1B14]">
                        {pm.title}
                      </h4>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EAF5EF] px-2 py-0.5 text-[10px] font-semibold text-[#136F43]">
                      {pm.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-[11.5px] leading-snug text-[#465950]">
                    {pm.details[0]}
                  </p>
                </div>
              ))}
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'platforms-workflow',
      num: '09',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 7 · Kế hoạch 3 Sàn TMĐT',
      title: 'Triển khai Shopee, TikTok Shop, Lazada & vận hành',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Hoàng Hải (MSSV: 23002296)',
      shortTitle: '3 Sàn & Vận hành',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="09"
          sectionTag="Phần 7 · Kế hoạch 3 Sàn TMĐT"
          title="Triển khai Shopee, TikTok Shop, Lazada & vận hành"
          subtitle="Phụ trách chuyên đề: Nguyễn Hoàng Hải (MSSV: 23002296)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-5">
            <SlideBlock index={0} className="grid grid-cols-3 gap-5">
              {PLATFORM_ROLLOUT_PLAN.map((pl, idx) => {
                const Icon = CHANNEL_ICONS[idx % CHANNEL_ICONS.length];
                return (
                  <div
                    key={pl.platform}
                    className={`rounded-2xl border p-5 shadow-sm ${
                      idx === 0
                        ? 'border-[#136F43]/30 bg-white ring-1 ring-[#136F43]/15'
                        : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                        style={{ backgroundColor: CHANNEL_COLORS[idx % 3] }}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[11px] font-semibold text-[#136F43] tabular-nums">
                        {pl.target}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[17px] font-semibold text-[#0C1B14]">
                      {pl.platform}
                    </h3>
                    <ul className="mt-3 space-y-2 border-t border-black/[0.07] pt-3">
                      {pl.steps.map((st) => (
                        <li
                          key={st}
                          className="flex items-start gap-2 text-[12px] leading-snug text-[#465950]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.8} />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </SlideBlock>

            <SlideBlock
              index={1}
              className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Store className="h-5 w-5 text-[#136F43]" strokeWidth={1.7} />
                  <h3 className="font-display text-[18px] font-semibold text-[#0C1B14]">
                    Quy trình 5 bước xử lý đơn hàng &amp; tiêu chuẩn CSKH
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-semibold">
                  <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[#136F43]">
                    SLA phản hồi: &lt; 5–15 phút
                  </span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-800">
                    Mục tiêu điểm shop: ≥ 4,8★
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {ORDER_WORKFLOW_STEPS.map((step, idx) => (
                  <div
                    key={step}
                    className="relative rounded-xl border border-black/[0.05] bg-[#F5FAF7] p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#136F43] text-[11.5px] font-semibold text-white tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                        Bước 0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11.5px] leading-snug text-[#0C1B14]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'video-zalo',
      num: '10',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 7 · Nội dung & Chăm sóc lại',
      title: 'Kịch bản Video 45s, Livestream & Zalo OA tái mua',
      subtitle: 'Kéo chuyển đổi giờ vàng 20h–22h & giữ khách quay lại ≥ 20% vào Tháng 3',
      shortTitle: 'Video & Zalo OA',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="10"
          sectionTag="Phần 7 · Nội dung & Chăm sóc lại"
          title="Kịch bản Video 45s, Livestream & Zalo OA tái mua"
          subtitle="Kéo chuyển đổi giờ vàng 20h–22h & giữ khách quay lại ≥ 20% vào Tháng 3"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock index={0} className="col-span-7 flex flex-col gap-3.5">
              <div className="relative h-[132px] overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
                <img
                  src={livestreamSrc}
                  alt="Phiên livestream GrowPLUS+ Đỏ khung 20h–22h"
                  className="h-full w-full object-cover object-[center_25%]"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C1B14]/85 via-[#0C1B14]/55 to-transparent" />
                <div className="absolute inset-y-0 left-5 flex flex-col justify-center text-white">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#C8102E] px-2.5 py-0.5 text-[10px] font-semibold uppercase">
                    <Film className="h-3 w-3" strokeWidth={1.8} />
                    <span>TikTok / Shopee Live 20h–22h</span>
                  </div>
                  <div className="mt-1.5 font-display text-[20px] font-semibold">
                    Storyboard Video ngắn 45 giây chuẩn chuyển đổi
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2">
                {VIDEO_STORYBOARD.map((sc) => (
                  <div
                    key={sc.scene}
                    className="flex items-start gap-3.5 rounded-xl border border-black/[0.06] bg-white px-4 py-2.5 shadow-sm"
                  >
                    <div className="w-[78px] shrink-0 rounded-lg bg-[#EAF5EF] px-2 py-1 text-center">
                      <div className="text-[10px] font-semibold uppercase text-[#136F43]">
                        {sc.scene}
                      </div>
                      <div className="text-[11px] font-semibold text-[#0C1B14] tabular-nums">
                        {sc.time}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[12.5px] font-semibold text-[#0C1B14]">
                          {sc.phase}
                        </span>
                        <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[10px] font-medium text-[#465950]">
                          {sc.onScreenText}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-[#465950]">
                        {sc.voiceover}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-5 flex flex-col justify-between gap-3.5">
              <div className="flex flex-1 flex-col justify-between rounded-3xl border border-[#136F43]/20 bg-white p-5 shadow-md">
                <div>
                  <div className="flex items-center justify-between border-b border-black/[0.07] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0068FF] text-white">
                        <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold text-[#0C1B14]">
                          {zaloOa.accountName}
                        </div>
                        <div className="text-[10.5px] text-[#465950]">
                          Kích hoạt: {zaloOa.triggerTiming}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[10px] font-semibold text-[#136F43]">
                      Zalo OA
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#0068FF]/15 bg-[#F2F7FF] p-4">
                    <div className="font-display text-[14.5px] font-semibold text-[#0C1B14]">
                      {zaloOa.greeting}
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#33463D]">
                      {zaloOa.body}
                    </p>
                    <div className="mt-3 rounded-xl border border-[#136F43]/20 bg-white px-3.5 py-2.5">
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                        {zaloOa.offerBoxTitle}
                      </div>
                      <ul className="mt-1.5 space-y-1 text-[11px] text-[#465950]">
                        {ZALO_OA_FLOW.offerBullets.map((b) => (
                          <li key={b} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#136F43]" strokeWidth={1.8} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#136F43] px-4 py-3 text-white">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.1em] text-emerald-100">
                      Mã tri ân tái mua
                    </div>
                    <div className="font-display text-[20px] font-semibold tracking-wider text-[#FFCD00] tabular-nums">
                      {zaloOa.voucherCode}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.1em] text-emerald-100">
                      Mục tiêu Tháng 3
                    </div>
                    <div className="font-display text-[17px] font-semibold tabular-nums">
                      Repeat ≥ 20%
                    </div>
                  </div>
                </div>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'roadmap-3months',
      num: '11',
      sectionKey: 'financialRoadmap',
      sectionTag: 'Phần 8 · Lộ trình 3 tháng',
      title: 'Tăng trưởng doanh thu từ 30,32 Tr lên 75,80 Tr',
      subtitle: 'Phụ trách chuyên đề: Huỳnh Nghĩa Hiếu (MSSV: 23002410)',
      shortTitle: 'Lộ trình 3 tháng',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const maxRev = Math.max(1, ...monthlyForecast.map((m) => Number(m.revenue) || 0));
        return (
          <SlideShell
            theme="light"
            num="11"
            sectionTag="Phần 8 · Lộ trình 3 tháng"
            title="Tăng trưởng doanh thu từ 30,32 Tr lên 75,80 Tr"
            subtitle="Phụ trách chuyên đề: Huỳnh Nghĩa Hiếu (MSSV: 23002410)"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="grid h-full grid-cols-12 gap-5">
              <SlideBlock
                index={0}
                className="col-span-5 flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                        Biểu đồ tăng trưởng
                      </div>
                      <h3 className="font-display text-[18px] font-semibold text-[#0C1B14]">
                        Doanh thu &amp; sản lượng theo tháng
                      </h3>
                    </div>
                    <TrendingUp className="h-5 w-5 text-[#136F43]" strokeWidth={1.8} />
                  </div>

                  <svg viewBox="0 0 380 280" className="mt-4 h-auto w-full" aria-label="Biểu đồ doanh thu 3 tháng">
                    <line x1="24" y1="226" x2="356" y2="226" stroke="rgba(12,27,20,0.12)" strokeWidth="1.2" />
                    {monthlyForecast.map((m, idx) => {
                      const barH = Math.max(36, Math.round(((Number(m.revenue) || 0) / maxRev) * 165));
                      const x = 44 + idx * 112;
                      const y = 226 - barH;
                      const fill = idx === 2 ? '#136F43' : idx === 1 ? '#1E8C56' : '#7BC29E';
                      return (
                        <g key={m.month}>
                          <rect x={x} y={y} width="68" height={barH} rx="12" fill={fill} />
                          <text
                            x={x + 34}
                            y={y - 12}
                            textAnchor="middle"
                            fill="#0C1B14"
                            fontSize="14"
                            fontWeight="600"
                          >
                            {formatDecimalVi(m.revenue, 2)} Tr
                          </text>
                          <text
                            x={x + 34}
                            y="248"
                            textAnchor="middle"
                            fill="#0C1B14"
                            fontSize="12.5"
                            fontWeight="600"
                          >
                            {m.month}
                          </text>
                          <text
                            x={x + 34}
                            y="265"
                            textAnchor="middle"
                            fill="#465950"
                            fontSize="11"
                          >
                            {formatNumber(m.orders)} lon
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-black/[0.07] pt-4 text-center">
                  {monthlyForecast.map((m) => (
                    <div key={m.month} className="rounded-xl bg-[#EAF5EF]/75 px-2 py-2">
                      <div className="text-[10px] font-semibold text-[#465950]">Lãi {m.month}</div>
                      <div className="mt-0.5 font-display text-[14px] font-semibold text-[#136F43] tabular-nums">
                        +{formatDecimalVi(m.profit, 2)} Tr
                      </div>
                      <div className="text-[10px] text-[#465950] tabular-nums">
                        ROAS {formatROAS(m.roas)}
                      </div>
                    </div>
                  ))}
                </div>
              </SlideBlock>

              <SlideBlock index={1} className="col-span-7 flex flex-col justify-between gap-3.5">
                {monthlyForecast.map((m, idx) => (
                  <div
                    key={m.month}
                    className={`flex-1 rounded-2xl border p-5 shadow-sm ${
                      idx === 2
                        ? 'border-[#136F43]/35 bg-[#EAF5EF]/75'
                        : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#136F43] font-display text-[13px] font-semibold text-white tabular-nums">
                          T{idx + 1}
                        </span>
                        <div>
                          <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                            {m.month} · {m.phase}
                          </div>
                          <h3 className="font-display text-[16px] font-semibold text-[#0C1B14]">
                            {m.focus}
                          </h3>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold text-[#136F43] shadow-sm tabular-nums">
                        {formatNumber(m.orders)} lon · {formatDecimalVi(m.revenue, 2)} Tr
                      </span>
                    </div>

                    <ul className="mt-3 grid grid-cols-3 gap-2.5 border-t border-black/[0.07] pt-3">
                      {(m.milestones || []).slice(0, 3).map((ms) => (
                        <li key={ms} className="text-[11px] leading-snug text-[#465950]">
                          <span className="mr-1 font-semibold text-[#136F43]">•</span>
                          {ms}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    {
      id: 'budget-pnl',
      num: '12',
      sectionKey: 'financialRoadmap',
      sectionTag: 'Phần 8 · Ngân sách & P&L',
      title: 'Ngân sách 29,6 Tr & dự toán kết quả kinh doanh',
      subtitle: 'COGS 295K/lon · Lợi nhuận gộp 35,28 Tr (22,2%) · Lãi ròng 5,68 Tr (3,6%)',
      shortTitle: 'Ngân sách & P&L',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="12"
          sectionTag="Phần 8 · Ngân sách & P&L"
          title="Ngân sách 29,6 Tr & dự toán kết quả kinh doanh"
          subtitle="COGS 295K/lon · Lợi nhuận gộp 35,28 Tr (22,2%) · Lãi ròng 5,68 Tr (3,6%)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock
              index={0}
              className="col-span-5 flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm"
            >
              <div className="text-center">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Cơ cấu ngân sách vận hành &amp; MKT
                </div>
                <div className="relative mx-auto mt-2 h-[200px] w-[200px]">
                  <svg viewBox="0 0 220 220" className="h-full w-full" aria-label="Biểu đồ cơ cấu ngân sách 29,6 Tr">
                    {budgetSlices.map((sl) => (
                      <path key={sl.name} d={sl.d} fill={sl.color} />
                    ))}
                  </svg>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10.5px] font-semibold uppercase text-[#465950]">
                      Tổng NS
                    </span>
                    <span className="font-display text-[26px] font-semibold text-[#0C1B14] tabular-nums">
                      {formatDecimalVi(budgetTotal, 1)} Tr
                    </span>
                    <span className="text-[10.5px] text-[#136F43]">18,6% doanh thu</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-t border-black/[0.07] pt-3">
                {BUDGET_ALLOCATION.map((item, idx) => (
                  <div key={item.name} className="flex items-center justify-between gap-2 text-[11.5px]">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: BUDGET_COLORS[idx % BUDGET_COLORS.length] }}
                      />
                      <span className="truncate text-[#0C1B14]">{item.name}</span>
                    </div>
                    <span className="shrink-0 font-semibold text-[#0C1B14] tabular-nums">
                      {formatDecimalVi(item.amount, 2)} Tr ({formatDecimalVi(item.share, 1)}%)
                    </span>
                  </div>
                ))}
              </div>
            </SlideBlock>

            <SlideBlock
              index={1}
              className="col-span-7 flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-5 py-4">
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Báo cáo lãi lỗ dự toán
                  </div>
                  <h3 className="font-display text-[19px] font-semibold text-[#0C1B14]">
                    Tổng hợp P&amp;L 3 tháng (đơn vị: VNĐ)
                  </h3>
                </div>
                <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[11.5px] font-semibold text-[#136F43]">
                  Hòa vốn ngay Tháng 1
                </span>
              </div>

              <div className="flex-1 overflow-hidden">
                <table className="h-full w-full text-left text-[12px]">
                  <thead className="bg-[#F4FAF6] text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#465950]">
                    <tr>
                      <th className="px-5 py-3">Chỉ tiêu</th>
                      <th className="px-2.5 py-3 text-right">Tháng 1</th>
                      <th className="px-2.5 py-3 text-right">Tháng 2</th>
                      <th className="px-2.5 py-3 text-right">Tháng 3</th>
                      <th className="px-3 py-3 text-right">Tổng 3T</th>
                      <th className="px-4 py-3 text-right">% DT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PNL_SUMMARY_ROWS.map((row) => {
                      const rowClass =
                        row.highlight === 'profit'
                          ? 'bg-[#136F43] font-semibold text-white'
                          : row.highlight === 'revenue'
                            ? 'bg-[#EAF5EF] font-semibold text-[#0C1B14]'
                            : 'border-t border-black/[0.06] text-[#0C1B14]';
                      return (
                        <tr key={row.label} className={rowClass}>
                          <td className="px-5 py-2.5">{row.label}</td>
                          <td className="px-2.5 py-2.5 text-right tabular-nums">{row.m1}</td>
                          <td className="px-2.5 py-2.5 text-right tabular-nums">{row.m2}</td>
                          <td className="px-2.5 py-2.5 text-right tabular-nums">{row.m3}</td>
                          <td className="px-3 py-2.5 text-right font-semibold tabular-nums">
                            {row.total}
                          </td>
                          <td className="px-4 py-2.5 text-right tabular-nums">{row.pct}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-black/[0.07] bg-[#F7FBF8] px-5 py-3 text-[11px] text-[#465950]">
                {ACADEMIC_DISCLAIMER}
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    {
      id: 'risk-conclusion',
      num: '13',
      sectionKey: 'conclusionRisk',
      sectionTag: 'Phần 9 · Rủi ro & Tổng kết',
      title: 'Kiểm soát 5 rủi ro vận hành & sẵn sàng triển khai',
      subtitle: 'Phụ trách chuyên đề: Nguyễn Lê Yến Trang (MSSV: 23000023)',
      shortTitle: 'Rủi ro & Tổng kết',
      theme: 'light',
      render: ({ slideIndex, totalSlides, onOpenRoster, onSwitchToReport }) => (
        <SlideShell
          theme="light"
          num="13"
          sectionTag="Phần 9 · Rủi ro & Tổng kết"
          title="Kiểm soát 5 rủi ro vận hành & sẵn sàng triển khai"
          subtitle="Phụ trách chuyên đề: Nguyễn Lê Yến Trang (MSSV: 23000023)"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 gap-5">
            <SlideBlock index={0} className="col-span-7 flex flex-col justify-between gap-2.5">
              {risks.slice(0, 5).map((r, idx) => (
                <div
                  key={`${r.risk}-${idx}`}
                  className="rounded-2xl border border-black/[0.06] bg-white px-4 py-3 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <AlertTriangle
                        className={`h-4 w-4 shrink-0 ${
                          r.severity === 'Cao' ? 'text-[#C8102E]' : 'text-[#136F43]'
                        }`}
                        strokeWidth={1.8}
                      />
                      <h4 className="font-display text-[14px] font-semibold text-[#0C1B14]">
                        0{idx + 1}. {r.risk}
                      </h4>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                        IMPACT_STYLES[r.severity] || IMPACT_STYLES['Trung bình']
                      }`}
                    >
                      {r.severity}
                    </span>
                  </div>
                  <p className="mt-1 pl-6 text-[11.5px] leading-snug text-[#465950]">
                    <strong className="text-[#136F43]">Giải pháp:</strong> {r.mitigation}
                  </p>
                </div>
              ))}

              <div className="flex items-center gap-2.5 rounded-xl border border-[#136F43]/20 bg-[#EAF5EF]/80 px-4 py-2.5 text-[11.5px] text-[#0C1B14]">
                <Scale className="h-4 w-4 shrink-0 text-[#136F43]" strokeWidth={1.8} />
                <span>
                  Tuân thủ <strong>Nghị định 100/2014/NĐ-CP</strong> · Không quảng cáo thay thế sữa mẹ · Minh bạch thông tin &amp; đánh giá thật.
                </span>
              </div>
            </SlideBlock>

            <SlideBlock
              index={1}
              className="nutifood-brand-panel col-span-5 flex flex-col justify-between rounded-3xl p-7 text-white shadow-xl"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FFCD00]">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{content.conclusionTag}</span>
                </div>

                <h3 className="mt-5 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.025em]">
                  {content.conclusionTitle}
                </h3>

                <p className="mt-3 text-[13px] leading-relaxed text-emerald-50/90">
                  {content.conclusionDescription}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {heroKpis.slice(0, 4).map((kpi, idx) => (
                    <div
                      key={`${kpi.label}-${idx}`}
                      className="rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 backdrop-blur-md"
                    >
                      <div className="font-display text-[22px] font-semibold text-[#FFCD00] tabular-nums">
                        {formatKpiValue(kpi)}
                      </div>
                      <div className="mt-0.5 text-[10.5px] leading-tight text-emerald-50/85">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenRoster}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white text-[12.5px] font-semibold text-[#136F43] transition-opacity hover:opacity-95"
                  >
                    <Users className="h-4 w-4" strokeWidth={1.8} />
                    <span>Thành viên (10)</span>
                  </button>
                  <button
                    type="button"
                    onClick={onSwitchToReport}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/15 text-[12.5px] font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    <FileText className="h-4 w-4" strokeWidth={1.8} />
                    <span>Xem Báo cáo</span>
                  </button>
                </div>
                <div className="text-center text-[11px] text-emerald-100/80">
                  Cảm ơn Thầy/Cô và các bạn đã lắng nghe!
                </div>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    }
  ];

  return allSlides.filter(
    (slide) => slide.sectionKey === null || vis[slide.sectionKey] !== false
  );
}
