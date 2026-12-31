import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Film,
  FlaskConical,
  Layers,
  MessageCircle,
  Package,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Trophy,
  Tv,
  Users
} from 'lucide-react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import {
  BRAND_PROFILE,
  BUDGET_ALLOCATION,
  KEYWORDS_DATA,
  LISTING_SLIDES,
  PNL_SUMMARY_ROWS,
  PURCHASE_FACTORS,
  SEO_TITLE_SEGMENTS,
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
const PRODUCT_CAN = `${BASE_IMG}product-can-cutout.webp`;
const PRODUCT_RTD = `${BASE_IMG}product-rtd-cutout.webp`;
const PRODUCT_COMBO = `${BASE_IMG}product-combo-cutout.webp`;
const DIELAC_CAN = `${BASE_IMG}competitor-dielac-cutout.webp`;
const PEDIASURE_CAN = `${BASE_IMG}competitor-pediasure-cutout.webp`;
const LIVESTREAM_IMG = `${BASE_IMG}bento-livestream.webp`;

const CHANNEL_ICONS = [ShoppingBag, Tv, Layers];
const CHANNEL_COLORS = ['#C8102E', '#136F43', '#1E8C56'];
const SEGMENT_COLORS = ['#C8102E', '#136F43', '#0F294A', '#0F766E', '#B45309'];
const BUDGET_COLORS = ['#C8102E', '#136F43', '#0F294A', '#D99B26', '#1E8C56'];

const ROLE_STYLES = {
  red: 'bg-[#FEF2F4] text-[#C8102E] border-[#C8102E]/25',
  navy: 'bg-[#F2F7F4] text-[#0C1B14] border-black/15',
  gold: 'bg-[#FFF8DB] text-[#8A5A00] border-[#D99B26]/35',
  emerald: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25',
  blue: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/20'
};

const SEVERITY_BADGE = {
  Cao: 'bg-[#FEF2F4] text-[#C8102E] border-[#C8102E]/25',
  'Trung bình – Cao': 'bg-[#FFF8DB] text-[#8A5A00] border-[#D99B26]/35',
  'Trung bình': 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25'
};

const SWOT_ITEMS = [
  {
    key: 'S',
    title: 'Điểm mạnh',
    badge: 'bg-[#136F43] text-white',
    card: 'bg-[#EAF5EF]/80 border-[#136F43]/25',
    dot: 'bg-[#136F43]',
    points: [
      'Top đầu sữa trẻ em VN 2019–2024 (NielsenIQ)',
      'Công thức FDI bảo hộ USPTO · Giá mềm ~375K'
    ]
  },
  {
    key: 'W',
    title: 'Điểm yếu',
    badge: 'bg-[#D99B26] text-white',
    card: 'bg-[#FFF8DB]/85 border-[#D99B26]/30',
    dot: 'bg-[#D99B26]',
    points: [
      'Tệp khách đặc thù: trẻ nhẹ cân, thấp còi',
      'Hiệu quả tùy cơ địa · Shop mới chưa nhiều review'
    ]
  },
  {
    key: 'O',
    title: 'Cơ hội',
    badge: 'bg-[#0F766E] text-white',
    card: 'bg-teal-50/85 border-teal-200',
    dot: 'bg-[#0F766E]',
    points: [
      'Sữa công thức TMĐT tăng +63% (Metric.vn)',
      'Bằng sáng chế Mỹ dễ tạo niềm tin trên video ngắn'
    ]
  },
  {
    key: 'T',
    title: 'Thách thức',
    badge: 'bg-[#C8102E] text-white',
    card: 'bg-[#FEF2F4]/85 border-[#C8102E]/25',
    dot: 'bg-[#C8102E]',
    points: [
      'Áp lực từ Abbott, Vinamilk & Shop Mall lớn',
      'Chi phí quảng cáo & phí sàn tăng làm mỏng biên lãi'
    ]
  }
];

function SlideBlock({ children, index = 0, className = '', y = 12 }) {
  const reduce = useShouldReduceMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: 0.06 + index * 0.05,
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
  footerText = 'Nutifood GrowPLUS+ Đỏ · Kế hoạch TMĐT'
}) {
  const isBrand = theme === 'brand';
  return (
    <div
      className={`relative flex h-[720px] w-[1280px] flex-col overflow-hidden ${
        isBrand
          ? 'nutifood-brand-panel text-white'
          : 'bg-gradient-to-br from-[#FBFDFB] via-[#F4FAF6] to-[#EAF4EE] text-[#0C1B14]'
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
                'radial-gradient(circle, rgba(200,16,46,0.32) 0%, transparent 70%)'
            }}
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(200,16,46,0.08) 0%, transparent 70%)'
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
          hideHeader ? 'px-14 pb-6 pt-10' : 'px-14 pb-5 pt-8'
        }`}
      >
        {!hideHeader && (
          <div className="mb-6 flex shrink-0 items-end justify-between gap-6">
            <div className="min-w-0">
              <div
                className={`flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                  isBrand ? 'text-emerald-100/95' : 'text-[#33453D]'
                }`}
              >
                <span className={isBrand ? 'text-[#FFCD00]' : 'font-bold text-[#C8102E]'}>
                  / {num}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px w-5 ${isBrand ? 'bg-white/40' : 'bg-[#C8102E]/40'}`}
                />
                <span>{sectionTag}</span>
              </div>
              <h2
                className={`mt-1.5 font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.028em] ${
                  isBrand ? 'text-white' : 'text-[#0C1B14]'
                }`}
              >
                {title}
              </h2>
            </div>
            {subtitle && (
              <span
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold ${
                  isBrand
                    ? 'border-white/25 bg-white/12 text-[#FFCD00]'
                    : 'border-black/[0.08] bg-white/90 text-[#33453D]'
                }`}
              >
                {subtitle}
              </span>
            )}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>

      <footer
        className={`relative z-10 flex h-[42px] shrink-0 items-center justify-between px-14 text-[11.5px] ${
          isBrand
            ? 'border-t border-white/15 bg-black/15 text-emerald-50/90'
            : 'border-t border-black/[0.07] bg-white/65 text-[#33453D]'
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
          <span className="opacity-80">{sectionTag}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${
              isBrand
                ? 'bg-white/15 text-[#FFCD00]'
                : 'bg-[#FEF2F4] text-[#C8102E]'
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
  const cx = 130;
  const cy = 130;
  const rInner = 70;
  const rOuter = 112;
  const total = Math.max(
    0.01,
    items.reduce((acc, it) => acc + (Number(it.amount) || 0), 0)
  );
  let cursor = -90;
  return items.map((item, idx) => {
    const angle = (item.amount / total) * 360;
    const start = ((cursor + 1.4) * Math.PI) / 180;
    const end = ((cursor + angle - 1.4) * Math.PI) / 180;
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
  const livestreamSrc = content?.images?.livestreamUrl || LIVESTREAM_IMG;
  const zaloOa = { ...ZALO_OA_FLOW, ...(content?.zaloOa || {}) };
  const skuPricing = content?.skuPricing || [];
  const monthlyForecast = content?.monthlyForecast || [];
  const risks = content?.risks || [];
  const heroKpis = content?.heroKpis || [];
  const channels = content?.channels || [];
  const academic = content?.academic || {};

  const kpiRev = heroKpis[0];
  const kpiOrders = heroKpis[1];
  const kpiBudget = heroKpis[2];
  const kpiProfit = heroKpis[3] || heroKpis[2];

  const topKeywords = [...KEYWORDS_DATA]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 5);
  const maxKwVol = Math.max(1, ...topKeywords.map((k) => k.volume));

  const budgetTotal = BUDGET_ALLOCATION.reduce((s, b) => s + b.amount, 0);
  const budgetSlices = buildBudgetDonutSlices(BUDGET_ALLOCATION);

  const corePnlRows = PNL_SUMMARY_ROWS.filter((r) =>
    [
      'Sản lượng bán (lon)',
      'Doanh thu dự kiến (VNĐ)',
      'Giá vốn hàng bán – COGS (295K/lon)',
      'Lợi nhuận gộp (84K/lon)',
      'Chi phí Ads & truyền thông',
      'Phí sàn, voucher, đóng gói',
      'Lợi nhuận ròng ước tính'
    ].includes(r.label)
  );

  const allSlides = [
    /* 01 — Bìa đề tài */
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
          footerText={`${academic.school || 'BKC'} · ${academic.faculty || 'Khoa Công nghệ thông tin'}`}
        >
          <div className="grid h-full grid-cols-12 items-center gap-10">
            <div className="col-span-7 flex flex-col justify-center">
              <SlideBlock index={0}>
                <div className="inline-flex items-center gap-3 rounded-full bg-white/95 px-4 py-1.5 shadow-lg">
                  <img src={LOGO_SM} alt="Nutifood" className="h-6 w-auto object-contain" draggable={false} />
                  <span className="h-4 w-px bg-black/15" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                    {content.heroEyebrow}
                  </span>
                </div>
              </SlideBlock>

              <SlideBlock index={1}>
                <h1 className="mt-8 font-display text-[58px] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
                  {content.heroTitlePrefix}{' '}
                  <span className="text-emerald-200">{content.heroTitleHighlight}</span>
                  <br />
                  <span className="mt-2 inline-block rounded-2xl bg-[#C8102E] px-4 py-1 text-[#FFCD00] shadow-xl">
                    {content.heroTitleAccent}
                  </span>
                </h1>
              </SlideBlock>

              <SlideBlock index={2}>
                <p className="mt-6 text-[20px] font-medium leading-snug text-emerald-50/95">
                  Kế hoạch bán hàng TMĐT 3 tháng cho trẻ trên 1 tuổi (lon 850g/900g).
                </p>
              </SlideBlock>

              <SlideBlock index={3}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/25 bg-white/12 px-5 py-2.5 text-[14px] font-semibold text-[#FFCD00]">
                    3 tháng · 420 lon
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/12 px-5 py-2.5 text-[14px] font-semibold text-white">
                    Shopee · TikTok · Lazada
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/12 px-5 py-2.5 text-[14px] font-semibold text-white">
                    Nhóm 10 thành viên · {content.footerAuthor}
                  </span>
                </div>
              </SlideBlock>
            </div>

            <div className="col-span-5 flex flex-col items-center justify-center">
              <SlideBlock index={2} className="flex flex-col items-center">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D99B26]/40 bg-[#FFF8DB] px-4 py-1.5 text-[12px] font-bold text-[#8A5A00] shadow-lg">
                  <FlaskConical className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>FDI · Bằng sáng chế USPTO</span>
                </div>
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="hero-can-spotlight pointer-events-none absolute -inset-6 rounded-full opacity-95"
                  />
                  <img
                    src={PRODUCT_CAN}
                    alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g"
                    className="product-drop-shadow relative z-10 h-[405px] w-auto select-none object-contain"
                    draggable={false}
                  />
                </div>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0C1B14]/88 px-4 py-1.5 text-[12.5px] font-semibold text-white shadow-lg">
                  <Trophy className="h-3.5 w-3.5 text-[#FFCD00]" strokeWidth={2} />
                  <span>NielsenIQ 2019–2024: Top đầu sữa trẻ em VN</span>
                </div>
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    },

    /* 02 — 3 KPI mục tiêu & 3 sàn */
    {
      id: 'kpis',
      num: '01',
      sectionKey: null,
      sectionTag: 'Mục tiêu & 3 Sàn',
      title: 'Mục tiêu 159,18 Tr doanh thu từ 3 sàn TMĐT',
      subtitle: 'Quy mô shop 3 tháng',
      shortTitle: '3 KPI & 3 Sàn',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const cards = [
          { val: formatKpiValue(kpiRev), label: 'Doanh thu 3 tháng', sub: 'Giá bán TB 379.000đ/lon', kind: 'Mục tiêu', cls: 'border-t-[#C8102E] text-[#C8102E]', badge: 'bg-[#FEF2F4] text-[#C8102E]' },
          { val: formatKpiValue(kpiOrders), label: 'Sản lượng bán', sub: 'T1: 80 → T2: 140 → T3: 200', kind: 'Mục tiêu', cls: 'border-t-[#0C1B14] text-[#0C1B14]', badge: 'bg-[#FEF2F4] text-[#C8102E]' },
          { val: formatKpiValue(kpiProfit), label: 'Lãi ròng ước tính', sub: `Ngân sách VH & MKT: ${formatDecimalVi(kpiBudget?.target ?? 29.6, 1)} Tr`, kind: 'Giả định', cls: 'border-t-[#136F43] text-[#136F43]', badge: 'bg-[#FFF8DB] text-[#8A5A00]' }
        ];
        return (
          <SlideShell
            theme="light"
            num="01"
            sectionTag="Mục tiêu & 3 Sàn"
            title="Mục tiêu 159,18 Tr doanh thu từ 3 sàn TMĐT"
            subtitle="Quy mô shop 3 tháng"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-7 py-2">
              <SlideBlock index={0} className="grid grid-cols-3 gap-6">
                {cards.map((c) => (
                  <div
                    key={c.label}
                    className={`rounded-3xl border border-black/[0.06] border-t-[5px] bg-white p-7 shadow-sm ${c.cls}`}
                  >
                    <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-semibold ${c.badge}`}>
                      {c.kind}
                    </span>
                    <div className="mt-4 font-display text-[52px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                      {c.val}
                    </div>
                    <div className="mt-3 text-[18px] font-semibold text-[#0C1B14]">
                      {c.label}
                    </div>
                    <div className="mt-1 text-[14px] text-[#33453D] tabular-nums">
                      {c.sub}
                    </div>
                  </div>
                ))}
              </SlideBlock>

              <SlideBlock index={1} className="rounded-3xl border border-black/[0.06] bg-white p-7 shadow-sm">
                <div className="mb-5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#136F43]">
                  Shopee &amp; TikTok Shop đóng góp 90% doanh thu
                </div>
                <div className="space-y-4">
                  {channels.slice(0, 3).map((ch, idx) => {
                    const Icon = CHANNEL_ICONS[idx % CHANNEL_ICONS.length];
                    const color = CHANNEL_COLORS[idx % 3];
                    return (
                      <div key={ch.name} className="grid grid-cols-[190px_1fr_210px] items-center gap-5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                            style={{ backgroundColor: color }}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.8} />
                          </span>
                          <span className="font-display text-[18px] font-semibold text-[#0C1B14]">
                            {ch.name}
                          </span>
                        </div>
                        <div className="h-4 w-full overflow-hidden rounded-full bg-black/[0.06]">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${ch.share}%`, backgroundColor: color }}
                          />
                        </div>
                        <div className="text-right font-display text-[17px] font-semibold tabular-nums" style={{ color }}>
                          {ch.share}% · {formatNumber(ch.orders)} lon
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 03 — Phần 1: Lý do & Phạm vi */
    {
      id: 'overview-why',
      num: '02',
      sectionKey: 'overview',
      sectionTag: 'Phần 1 · Tổng quan đề tài',
      title: 'Vì sao chọn Nutifood GrowPLUS+ Đỏ?',
      subtitle: 'Nguyễn Đăng Khôi · 23002305',
      shortTitle: 'Lý do & Phạm vi',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="02"
          sectionTag="Phần 1 · Tổng quan đề tài"
          title="Vì sao chọn Nutifood GrowPLUS+ Đỏ?"
          subtitle="Nguyễn Đăng Khôi · 23002305"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 items-stretch gap-7 py-2">
            <SlideBlock index={0} className="col-span-6 flex flex-col justify-between rounded-3xl border border-[#C8102E]/20 bg-white p-8 shadow-sm">
              <div>
                <span className="rounded-full bg-[#FEF2F4] px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#C8102E]">
                  3 Lý do cốt lõi
                </span>
                <div className="mt-6 space-y-5">
                  {[
                    'Đúng nhu cầu: trẻ suy dinh dưỡng, thấp còi.',
                    'Nhu cầu lặp lại cao: 1–2 lon mỗi tháng.',
                    'Phù hợp sàn TMĐT: dễ so sánh giá & review.'
                  ].map((text, idx) => (
                    <div key={text} className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#C8102E] font-display text-[16px] font-bold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-[19px] font-semibold leading-snug text-[#0C1B14]">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#F4FAF6] px-5 py-3.5">
                <img src={PRODUCT_CAN} alt="GrowPLUS+ Đỏ" className="h-20 w-auto object-contain drop-shadow-md" draggable={false} />
                <div className="text-[15px] font-medium text-[#33453D]">
                  SKU trọng tâm: <strong className="text-[#0C1B14]">lon 850g &amp; 900g</strong> (trẻ trên 1 tuổi)
                </div>
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-6 flex flex-col justify-between gap-4">
              {[
                { tag: 'Sản phẩm & Khách hàng', value: 'Trẻ 1+ tuổi · Phụ huynh 25–38 tuổi', sub: 'Tập trung người mua online tại đô thị' },
                { tag: 'Kênh phân phối', value: 'Shopee · TikTok Shop · Lazada', sub: '3 sàn TMĐT lớn nhất Việt Nam' },
                { tag: 'Phương pháp nghiên cứu', value: 'Dữ liệu thứ cấp + Khảo sát + Quan sát sàn', sub: 'Nguồn: NutiFood, Metric.vn, NielsenIQ' }
              ].map((box, idx) => (
                <div
                  key={box.tag}
                  className="flex flex-1 flex-col justify-center rounded-3xl border border-black/[0.06] bg-white px-8 py-6 shadow-sm"
                >
                  <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#136F43]">
                    Phạm vi 0{idx + 1} · {box.tag}
                  </div>
                  <div className="mt-2 font-display text-[22px] font-semibold text-[#0C1B14]">
                    {box.value}
                  </div>
                  <div className="mt-1 text-[14.5px] text-[#33453D]">{box.sub}</div>
                </div>
              ))}
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 04 — Phần 2A: Thương hiệu & So sánh quy cách */
    {
      id: 'brand-heritage',
      num: '03',
      sectionKey: 'overview',
      sectionTag: 'Phần 2A · Thương hiệu & Quy cách',
      title: 'NutiFood 25+ năm & 2 dạng bao bì chủ lực',
      subtitle: 'Huỳnh Vũ Uyên Thy · 23003374',
      shortTitle: 'Thương hiệu & Bao bì',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="03"
          sectionTag="Phần 2A · Thương hiệu & Quy cách"
          title="NutiFood 25+ năm & 2 dạng bao bì chủ lực"
          subtitle="Huỳnh Vũ Uyên Thy · 23003374"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 items-stretch gap-6 py-2">
            <SlideBlock index={0} className="col-span-6 flex flex-col justify-between gap-4">
              <div className="relative h-[300px] overflow-hidden rounded-3xl border border-black/[0.06] shadow-sm">
                <img
                  src={heroFarmSrc}
                  alt="Trang trại bò sữa Nutifood"
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1B14]/82 via-[#0C1B14]/25 to-transparent" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-1.5 shadow-md">
                  <img src={LOGO_SM} alt="Nutifood" className="h-5 w-auto object-contain" draggable={false} />
                  <span className="h-3.5 w-px bg-black/15" />
                  <span className="text-[12px] font-bold text-[#C8102E]">{BRAND_PROFILE.foundedDate}</span>
                </div>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="font-display text-[23px] font-semibold">
                    {BRAND_PROFILE.companyName}
                  </div>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-2 gap-4">
                <div className="flex flex-col justify-center rounded-2xl border border-[#136F43]/20 bg-[#EAF5EF]/80 p-5">
                  <div className="text-[12px] font-bold uppercase text-[#136F43]">Thực tế · NielsenIQ</div>
                  <div className="mt-1.5 font-display text-[21px] font-semibold text-[#0C1B14]">
                    Top đầu 2019–2024
                  </div>
                  <div className="mt-1 text-[13.5px] text-[#33453D]">Thị phần sữa bột trẻ em VN</div>
                </div>
                <div className="flex flex-col justify-center rounded-2xl border border-[#D99B26]/35 bg-[#FFF8DB] p-5">
                  <div className="text-[12px] font-bold uppercase text-[#8A5A00]">Thực tế · USPTO</div>
                  <div className="mt-1.5 font-display text-[21px] font-semibold text-[#0C1B14]">
                    Bằng sáng chế Mỹ
                  </div>
                  <div className="mt-1 text-[13.5px] text-[#33453D]">Công thức FDI độc quyền</div>
                </div>
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-6 grid grid-cols-2 gap-5">
              <div className="flex flex-col justify-between rounded-3xl border border-[#C8102E]/25 bg-[#FEF2F4]/70 p-6">
                <div className="flex h-[250px] items-center justify-center rounded-2xl bg-white/85 p-3">
                  <img src={PRODUCT_CAN} alt="Sữa bột lon thiếc" className="product-drop-shadow h-52 w-auto object-contain" draggable={false} />
                </div>
                <div className="mt-5">
                  <span className="rounded-full bg-[#C8102E] px-3 py-1 text-[11.5px] font-semibold text-white">
                    SKU chủ lực
                  </span>
                  <div className="mt-2.5 font-display text-[21px] font-semibold text-[#0C1B14]">
                    Sữa bột lon thiếc
                  </div>
                  <div className="mt-1 text-[15px] text-[#33453D]">
                    850g &amp; 900g · Uống tại nhà
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-black/[0.07] bg-white p-6 shadow-sm">
                <div className="flex h-[250px] items-center justify-center rounded-2xl bg-[#F4FAF6] p-3">
                  <img src={PRODUCT_RTD} alt="Sữa pha sẵn hộp giấy" className="product-drop-shadow h-48 w-auto object-contain" draggable={false} />
                </div>
                <div className="mt-5">
                  <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[11.5px] font-semibold text-[#136F43]">
                    Bán kèm
                  </span>
                  <div className="mt-2.5 font-display text-[21px] font-semibold text-[#0C1B14]">
                    Sữa pha sẵn hộp
                  </div>
                  <div className="mt-1 text-[15px] text-[#33453D]">
                    110ml &amp; 180ml · Đi học tiện lợi
                  </div>
                </div>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 05 — Phần 2B: Công thức FDI & 3 lợi ích */
    {
      id: 'product-fdi',
      num: '04',
      sectionKey: 'overview',
      sectionTag: 'Phần 2B · Công thức FDI',
      title: '3 lợi ích cốt lõi từ công thức FDI',
      subtitle: 'CBSP 56-26/NTF/2025',
      shortTitle: 'Công thức FDI',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="04"
          sectionTag="Phần 2B · Công thức FDI"
          title="3 lợi ích cốt lõi từ công thức FDI"
          subtitle="CBSP 56-26/NTF/2025"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 items-center gap-8 py-2">
            <SlideBlock index={0} className="col-span-5 flex flex-col items-center justify-center">
              <div className="relative flex h-[380px] w-full items-center justify-center rounded-3xl bg-gradient-to-br from-white via-[#FFF7F8] to-[#EAF5EF] p-4">
                <div aria-hidden="true" className="hero-can-spotlight pointer-events-none absolute inset-4 rounded-full" />
                <img src={PRODUCT_CAN} alt="Lon Nutifood GrowPLUS+ Đỏ 900g" className="product-drop-shadow relative z-10 h-[320px] w-auto object-contain" draggable={false} />
              </div>
              <div className="mt-3 text-center text-[13.5px] font-medium text-[#33453D]">
                <strong className="text-[#C8102E]">FDI</strong> = Nền tảng Tiêu hóa &amp; Miễn dịch
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-7 flex flex-col gap-4">
              {[
                { num: '01', title: 'Tăng cân khỏe mạnh', nutrients: 'MCT · Đạm · Lysin', note: 'Năng lượng nhanh, hỗ trợ ăn ngon & hấp thu.', color: '#C8102E', bg: 'bg-[#FEF2F4]' },
                { num: '02', title: 'Đề kháng vững vàng', nutrients: "2'-FL HMO · Kẽm · Sắt", note: 'Hỗ trợ sức khỏe đường ruột & miễn dịch.', color: '#136F43', bg: 'bg-[#EAF5EF]' },
                { num: '03', title: 'Tiêu hóa & Chiều cao', nutrients: 'FOS/Inulin · DHA · Canxi & D3', note: 'Giảm táo bón, hỗ trợ xương chắc & não bộ.', color: '#8A5A00', bg: 'bg-[#FFF8DB]' }
              ].map((b) => (
                <div key={b.num} className="flex items-center gap-5 rounded-3xl border border-black/[0.06] bg-white px-7 py-6 shadow-sm">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-[22px] font-bold text-white tabular-nums" style={{ backgroundColor: b.color }}>
                    {b.num}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-[22px] font-semibold text-[#0C1B14]">{b.title}</h3>
                      <span className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${b.bg}`} style={{ color: b.color }}>
                        {b.nutrients}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15.5px] text-[#33453D]">{b.note}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2.5 rounded-2xl border border-black/[0.06] bg-white/85 px-5 py-3 text-[13.5px] text-[#33453D]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#136F43]" strokeWidth={2} />
                <span>Thực phẩm dùng cho chế độ ăn đặc biệt — <strong>không thay thế thuốc chữa bệnh</strong>.</span>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 06 — Phần 3A: Quy mô thị trường sữa online */
    {
      id: 'market-scale',
      num: '05',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 3A · Thị trường sữa VN',
      title: 'Sữa công thức TMĐT tăng +63%, dồn về Shop Mall',
      subtitle: 'Thực tế · Metric.vn 2024–2025',
      shortTitle: 'Quy mô thị trường',
      theme: 'brand',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="brand"
          num="05"
          sectionTag="Phần 3A · Thị trường sữa VN"
          title="Sữa công thức TMĐT tăng +63%, dồn về Shop Mall"
          subtitle="Thực tế · Metric.vn 2024–2025"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-7 py-2">
            <SlideBlock index={0} className="grid grid-cols-2 gap-6">
              {[
                { val: '133.000 tỷ', label: 'Quy mô ngành sữa Việt Nam (2025)' },
                { val: '+63%', label: 'Tăng trưởng sữa công thức trên TMĐT' },
                { val: '84,7%', label: 'Doanh thu sữa nước từ Shop Mall' },
                { val: '73%+', label: 'Đơn hàng online qua điện thoại' }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/25 bg-white/12 px-8 py-7 backdrop-blur-md"
                >
                  <div className="font-display text-[54px] font-semibold leading-none tracking-[-0.03em] text-[#FFCD00] tabular-nums">
                    {stat.val}
                  </div>
                  <div className="mt-3 text-[18px] font-medium text-white">
                    {stat.label}
                  </div>
                </div>
              ))}
            </SlideBlock>

            <SlideBlock index={1} className="grid grid-cols-3 gap-5">
              {[
                { tag: 'Cao cấp hóa', val: '+77%', note: 'Phân khúc trên 900.000đ' },
                { tag: 'Tiện lợi hóa', val: '+130%', note: 'Dòng sữa pha sẵn hộp giấy' },
                { tag: 'Mua combo', val: '+78%', note: 'Tối ưu phí giao hàng nặng' }
              ].map((d) => (
                <div key={d.tag} className="flex items-center justify-between rounded-2xl bg-white px-6 py-5 text-[#0C1B14] shadow-lg">
                  <div>
                    <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#136F43]">{d.tag}</div>
                    <div className="mt-0.5 text-[14.5px] text-[#33453D]">{d.note}</div>
                  </div>
                  <div className="font-display text-[32px] font-bold text-[#C8102E] tabular-nums">{d.val}</div>
                </div>
              ))}
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 07 — Phần 3B: Chân dung khách hàng */
    {
      id: 'persona-profile',
      num: '06',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 3B · Khách hàng mục tiêu',
      title: 'Phụ huynh trẻ 25–35 tuổi dẫn dắt quyết định mua',
      subtitle: 'Nguyễn Lưu Thanh Trúc · 23000044',
      shortTitle: 'Chân dung khách hàng',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="06"
          sectionTag="Phần 3B · Khách hàng mục tiêu"
          title="Phụ huynh trẻ 25–35 tuổi dẫn dắt quyết định mua"
          subtitle="Nguyễn Lưu Thanh Trúc · 23000044"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-6 py-2">
            <SlideBlock index={0} className="grid grid-cols-3 gap-6">
              {[
                { val: '65–70%', label: 'Độ tuổi cốt lõi 25–35', sub: 'Quen mua hàng qua app TMĐT' },
                { val: '55–60%', label: 'Thu nhập 12–25 Tr/tháng', sub: 'Chuộng combo & freeship' },
                { val: '75–85%', label: 'Mẹ chọn nhãn sữa', sub: 'Mua lặp lại 1–2 lần/tháng' }
              ].map((s) => (
                <div key={s.label} className="rounded-3xl border border-black/[0.06] bg-white p-7 shadow-sm">
                  <div className="font-display text-[46px] font-semibold leading-none text-[#136F43] tabular-nums">
                    {s.val}
                  </div>
                  <div className="mt-3 text-[18px] font-semibold text-[#0C1B14]">{s.label}</div>
                  <div className="mt-1 text-[14.5px] text-[#33453D]">{s.sub}</div>
                </div>
              ))}
            </SlideBlock>

            <SlideBlock index={1} className="grid flex-1 grid-cols-2 gap-6">
              <div className="flex flex-col justify-center rounded-3xl border border-[#C8102E]/20 bg-[#FEF2F4]/80 p-8">
                <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                  3 Nỗi lo lớn nhất
                </div>
                <ul className="mt-5 space-y-4">
                  {[
                    'Mua nhầm hàng giả, kém chất lượng',
                    'Hàng cận date, bảo quản kém',
                    'Lon thiếc móp méo khi giao xa'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[20px] font-semibold text-[#0C1B14]">
                      <span className="h-3 w-3 shrink-0 rounded-full bg-[#C8102E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center rounded-3xl border border-[#136F43]/20 bg-[#EAF5EF]/80 p-8">
                <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#136F43]">
                  3 Kỳ vọng khi đặt mua
                </div>
                <ul className="mt-5 space-y-4">
                  {[
                    'Chính hãng 100%, rõ hóa đơn VAT',
                    'Date mới xuất kho theo FEFO',
                    'Đóng gói 2 lớp bóng khí + hộp cứng'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[20px] font-semibold text-[#0C1B14]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#136F43]" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 08 — Phần 3C: 5 yếu tố quyết định mua */
    {
      id: 'purchase-factors',
      num: '07',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 3C · Hành vi mua sữa online',
      title: 'Nguồn gốc & thành phần quyết định chọn shop',
      subtitle: 'Ước lượng khảo sát nhóm',
      shortTitle: '5 yếu tố mua hàng',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const shortDesc = [
          'Mall chính hãng, VAT, date mới',
          "Công thức FDI: 2'-FL HMO, FOS",
          'Uy tín khoa học & bác sĩ khuyên',
          'Điểm shop ≥ 4,8★, ảnh/video thật',
          'Voucher, freeship & combo tiết kiệm'
        ];
        return (
          <SlideShell
            theme="light"
            num="07"
            sectionTag="Phần 3C · Hành vi mua sữa online"
            title="Nguồn gốc & thành phần quyết định chọn shop"
            subtitle="Ước lượng khảo sát nhóm"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-4 py-2">
              {PURCHASE_FACTORS.map((row, idx) => {
                const score = row.score || 80;
                const color = idx < 2 ? '#C8102E' : idx < 4 ? '#136F43' : '#D99B26';
                return (
                  <SlideBlock
                    key={row.factor}
                    index={idx}
                    className="flex flex-1 items-center gap-6 rounded-2xl border border-black/[0.06] bg-white px-7 py-4 shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-[17px] font-bold text-white tabular-nums" style={{ backgroundColor: color }}>
                      0{idx + 1}
                    </span>
                    <div className="w-[290px] shrink-0">
                      <div className="font-display text-[19px] font-semibold text-[#0C1B14]">{row.factor}</div>
                      <div className="text-[13.5px] text-[#33453D]">{shortDesc[idx]}</div>
                    </div>
                    <div className="h-5 flex-1 overflow-hidden rounded-full bg-black/[0.06]">
                      <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: color }} />
                    </div>
                    <div className="w-[90px] shrink-0 text-right font-display text-[26px] font-bold tabular-nums" style={{ color }}>
                      {score}đ
                    </div>
                  </SlideBlock>
                );
              })}
            </div>
          </SlideShell>
        );
      }
    },

    /* 09 — Phần 4A: Đối thủ & lợi thế giá */
    {
      id: 'competitors-price',
      num: '08',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 4A · Đối thủ trực tiếp',
      title: 'GrowPLUS+ Đỏ mềm hơn PediaSure ~54% (lon 850g)',
      subtitle: 'Thực tế tham chiếu · Nguyễn Trọng Hoàng',
      shortTitle: 'Đối thủ & Giá',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const items = [
          { name: 'GrowPLUS+ Đỏ', origin: 'NutiFood (VN)', price: 375000, pct: 45, img: PRODUCT_CAN, usp: 'Tăng cân & đề kháng · Công thức FDI', isHero: true },
          { name: 'Dielac Grow Plus 2+*', origin: 'Vinamilk (VN)', price: 714200, pct: 86, img: DIELAC_CAN, usp: 'Sữa non 24h · 100% canxi 2 ly/ngày', isHero: false },
          { name: 'PediaSure (Úc)', origin: 'Abbott (Mỹ)', price: 825000, pct: 100, img: PEDIASURE_CAN, usp: 'Nghiên cứu lâm sàng cho trẻ 1–10 tuổi', isHero: false }
        ];
        return (
          <SlideShell
            theme="light"
            num="08"
            sectionTag="Phần 4A · Đối thủ trực tiếp"
            title="GrowPLUS+ Đỏ mềm hơn PediaSure ~54% (lon 850g)"
            subtitle="Thực tế tham chiếu · Nguyễn Trọng Hoàng"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-5 py-1">
              <SlideBlock index={0} className="grid flex-1 grid-cols-3 gap-6">
                {items.map((it) => (
                  <div
                    key={it.name}
                    className={`flex flex-col justify-between rounded-3xl border p-6 shadow-sm ${
                      it.isHero
                        ? 'border-[#C8102E]/35 bg-[#FEF2F4]/75 ring-2 ring-[#C8102E]/15'
                        : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex h-[205px] items-center justify-center rounded-2xl bg-white/85 p-3">
                      <img src={it.img} alt={it.name} className="product-drop-shadow h-44 w-auto object-contain" draggable={false} />
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-[20px] font-semibold text-[#0C1B14]">{it.name}</span>
                        <span className="text-[12.5px] font-medium text-[#33453D]">{it.origin}</span>
                      </div>
                      <div className="mt-2 flex items-baseline gap-3">
                        <span className={`font-display text-[34px] font-bold tabular-nums ${it.isHero ? 'text-[#C8102E]' : 'text-[#0C1B14]'}`}>
                          ~{formatVND(it.price)}
                        </span>
                        {it.isHero && (
                          <span className="rounded-full bg-[#C8102E] px-3 py-1 text-[12px] font-semibold text-white">
                            Tiết kiệm ~54%
                          </span>
                        )}
                      </div>
                      <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/[0.07]">
                        <div className="h-full rounded-full" style={{ width: `${it.pct}%`, backgroundColor: it.isHero ? '#C8102E' : '#94A3B8' }} />
                      </div>
                      <p className="mt-3 text-[14.5px] text-[#33453D]">{it.usp}</p>
                    </div>
                  </div>
                ))}
              </SlideBlock>
              <div className="text-center text-[12.5px] text-[#33453D]">
                *Giá Dielac Grow Plus 2+ cần đối chiếu quy cách lon/combo thực tế trước khi thuyết trình.
              </div>
            </div>
          </SlideShell>
        );
      }
    },

    /* 10 — Phần 4B: Ma trận SWOT 4 ô */
    {
      id: 'swot-matrix',
      num: '09',
      sectionKey: 'pillarsMarket',
      sectionTag: 'Phần 4B · Ma trận SWOT',
      title: 'Phân tích SWOT định vị GrowPLUS+ Đỏ',
      subtitle: 'Nguyễn Trọng Hoàng · 23002303',
      shortTitle: 'Ma trận SWOT',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="09"
          sectionTag="Phần 4B · Ma trận SWOT"
          title="Phân tích SWOT định vị GrowPLUS+ Đỏ"
          subtitle="Nguyễn Trọng Hoàng · 23002303"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-2 grid-rows-2 gap-6 py-2">
            {SWOT_ITEMS.map((q, idx) => (
              <SlideBlock
                key={q.key}
                index={idx}
                className={`flex flex-col justify-center rounded-3xl border p-8 shadow-sm ${q.card}`}
              >
                <div className="flex items-center gap-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl font-display text-[22px] font-bold ${q.badge}`}>
                    {q.key}
                  </span>
                  <h3 className="font-display text-[24px] font-semibold text-[#0C1B14]">
                    {q.title}
                  </h3>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {q.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[18px] font-medium leading-snug text-[#0C1B14]">
                      <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${q.dot}`} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </SlideBlock>
            ))}
          </div>
        </SlideShell>
      )
    },

    /* 11 — Phần 5A: Từ khóa & Công thức tiêu đề SEO */
    {
      id: 'seo-keywords',
      num: '10',
      sectionKey: 'keywordListing',
      sectionTag: 'Phần 5A · Từ khóa & SEO',
      title: 'Tiêu đề 5 mảnh ghép & Top 5 từ khóa chủ lực',
      subtitle: 'Nguyễn Đình Khoa · 23001379',
      shortTitle: 'Từ khóa & SEO',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="10"
          sectionTag="Phần 5A · Từ khóa & SEO"
          title="Tiêu đề 5 mảnh ghép & Top 5 từ khóa chủ lực"
          subtitle="Nguyễn Đình Khoa · 23001379"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-6 py-1">
            <SlideBlock index={0} className="grid grid-cols-5 gap-3">
              {SEO_TITLE_SEGMENTS.map((seg, idx) => (
                <div
                  key={seg.role}
                  className="rounded-2xl border px-4 py-3.5"
                  style={{ borderColor: `${SEGMENT_COLORS[idx]}40`, backgroundColor: `${SEGMENT_COLORS[idx]}12` }}
                >
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: SEGMENT_COLORS[idx] }}>
                    {idx + 1}. {seg.role}
                  </div>
                  <div className="mt-1 font-display text-[17px] font-semibold text-[#0C1B14]">
                    {seg.text}
                  </div>
                </div>
              ))}
            </SlideBlock>

            <div className="grid flex-1 grid-cols-12 gap-6">
              <SlideBlock index={1} className="col-span-8 flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[19px] font-semibold text-[#0C1B14]">
                    Top 5 từ khóa lượt tìm cao / tháng
                  </h3>
                  <span className="rounded-full bg-[#FFF8DB] px-3 py-1 text-[12px] font-semibold text-[#8A5A00]">
                    Giả định
                  </span>
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                  {topKeywords.map((kw, idx) => {
                    const pct = Math.max(12, Math.round((kw.volume / maxKwVol) * 100));
                    return (
                      <div key={kw.id} className="grid grid-cols-[270px_1fr_82px] items-center gap-4">
                        <span className="truncate text-[16px] font-semibold text-[#0C1B14]">{kw.keyword}</span>
                        <div className="h-3.5 overflow-hidden rounded-full bg-black/[0.07]">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: idx === 0 ? '#C8102E' : '#136F43' }} />
                        </div>
                        <span className={`text-right font-display text-[17px] font-bold tabular-nums ${idx === 0 ? 'text-[#C8102E]' : 'text-[#136F43]'}`}>
                          {formatNumber(kw.volume)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </SlideBlock>

              <SlideBlock index={2} className="col-span-4 flex flex-col gap-4">
                <div className="flex flex-1 flex-col justify-center rounded-3xl border border-[#C8102E]/25 bg-[#FEF2F4]/80 p-7">
                  <span className="w-fit rounded-full bg-[#C8102E] px-2.5 py-0.5 text-[11px] font-semibold text-white">Mục tiêu</span>
                  <div className="mt-3 font-display text-[48px] font-bold leading-none text-[#C8102E] tabular-nums">4,6%</div>
                  <div className="mt-2 text-[17px] font-semibold text-[#0C1B14]">CTR (tỷ lệ nhấp)</div>
                </div>
                <div className="flex flex-1 flex-col justify-center rounded-3xl border border-[#136F43]/25 bg-[#EAF5EF]/80 p-7">
                  <span className="w-fit rounded-full bg-[#136F43] px-2.5 py-0.5 text-[11px] font-semibold text-white">Mục tiêu</span>
                  <div className="mt-3 font-display text-[48px] font-bold leading-none text-[#136F43] tabular-nums">5,2%</div>
                  <div className="mt-2 text-[17px] font-semibold text-[#0C1B14]">CR (tỷ lệ chuyển đổi)</div>
                </div>
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    },

    /* 12 — Phần 5B: Bộ 5 ảnh bán hàng chuẩn Mall */
    {
      id: 'mall-images',
      num: '11',
      sectionKey: 'keywordListing',
      sectionTag: 'Phần 5B · Ảnh sản phẩm chuẩn Mall',
      title: 'Bộ 5 ảnh thật thuyết phục phụ huynh chốt đơn',
      subtitle: 'Tăng CTR & CR trên điện thoại',
      shortTitle: 'Bộ 5 ảnh Mall',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const captions = [
          'Lon đỏ sắc nét, nhãn chính hãng',
          '3 lợi ích FDI đọc trong 3 giây',
          'So sánh lon bột & hộp pha sẵn',
          'Combo 2–3 lon tiết kiệm & quà',
          'Cận cảnh date mới & đóng 2 lớp'
        ];
        return (
          <SlideShell
            theme="light"
            num="11"
            sectionTag="Phần 5B · Ảnh sản phẩm chuẩn Mall"
            title="Bộ 5 ảnh thật thuyết phục phụ huynh chốt đơn"
            subtitle="Tăng CTR & CR trên điện thoại"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="grid h-full grid-cols-12 items-center gap-8 py-2">
              <SlideBlock index={0} className="col-span-5 flex h-full items-center justify-center rounded-3xl border border-[#C8102E]/15 bg-gradient-to-br from-white via-[#FFF7F8] to-[#EAF5EF] p-6">
                <div className="relative flex items-center justify-center">
                  <div aria-hidden="true" className="hero-can-spotlight pointer-events-none absolute -inset-4 rounded-full" />
                  <img src={PRODUCT_COMBO} alt="Bộ combo GrowPLUS+ Đỏ thật" className="product-drop-shadow relative z-10 h-[360px] w-auto object-contain" draggable={false} />
                </div>
              </SlideBlock>

              <SlideBlock index={1} className="col-span-7 flex flex-col justify-between gap-3.5">
                {LISTING_SLIDES.map((s, idx) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-5 rounded-2xl border border-black/[0.06] bg-white px-6 py-4 shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C8102E] font-display text-[18px] font-bold text-white tabular-nums">
                      {s.id}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[19px] font-semibold text-[#0C1B14]">
                        {s.tabTitle.replace(/^Ảnh \d+: /, '')}
                      </div>
                      <div className="text-[15px] text-[#33453D]">
                        {captions[idx] || s.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 13 — Phần 6A: Phễu giá 5 SKU */
    {
      id: 'pricing-sku',
      num: '12',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 6A · Chiến lược giá',
      title: 'Phễu giá 5 SKU kéo từ lon lẻ lên combo 2–3 lon',
      subtitle: 'Giả định · Nguyễn Quốc Duy',
      shortTitle: 'Phễu giá 5 SKU',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="12"
          sectionTag="Phần 6A · Chiến lược giá"
          title="Phễu giá 5 SKU kéo từ lon lẻ lên combo 2–3 lon"
          subtitle="Giả định · Nguyễn Quốc Duy"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-5 py-2">
            <SlideBlock index={0} className="flex-1 overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-sm">
              <table className="h-full w-full text-left text-[15.5px]">
                <thead className="bg-[#F4FAF6] text-[12px] font-bold uppercase tracking-[0.1em] text-[#33453D]">
                  <tr>
                    <th className="px-7 py-4">Phân loại SKU</th>
                    <th className="px-5 py-4 text-right">Giá niêm yết</th>
                    <th className="px-5 py-4 text-right">Giá bán sàn</th>
                    <th className="px-7 py-4">Vai trò</th>
                  </tr>
                </thead>
                <tbody>
                  {skuPricing.slice(0, 5).map((row) => (
                    <tr key={row.sku} className="border-t border-black/[0.06]">
                      <td className="px-7 py-4 font-semibold text-[#0C1B14]">{row.sku}</td>
                      <td className="px-5 py-4 text-right text-[#33453D] line-through tabular-nums">
                        {formatVND(row.listPrice)}
                      </td>
                      <td className="px-5 py-4 text-right font-display text-[19px] font-bold text-[#C8102E] tabular-nums">
                        {formatVND(row.salePrice)}
                      </td>
                      <td className="px-7 py-4">
                        <span className={`inline-block whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] font-semibold ${ROLE_STYLES[row.roleTone] || ROLE_STYLES.blue}`}>
                          {row.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SlideBlock>

            <SlideBlock index={1} className="flex items-center justify-between rounded-2xl border border-[#D99B26]/35 bg-[#FFF8DB] px-7 py-4 text-[16px] font-semibold text-[#0C1B14]">
              <span>Giá bán TB giả định: <strong className="text-[#C8102E]">379.000đ/lon</strong></span>
              <span>COGS (giá vốn hàng bán): <strong className="text-[#136F43]">295.000đ/lon</strong></span>
              <span className="text-[#8A5A00]">Lãi gộp: 84.000đ/lon (22,2%)</span>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 14 — Phần 6B: Khuyến mãi & Đóng gói FEFO */
    {
      id: 'promo-logistics',
      num: '13',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 6B · Khuyến mãi & Vận chuyển',
      title: 'Tăng giá trị đơn & cam kết đóng gói chống móp',
      subtitle: 'Nguyễn Quốc Duy · 23002304',
      shortTitle: 'KM & Đóng gói',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="13"
          sectionTag="Phần 6B · Khuyến mãi & Vận chuyển"
          title="Tăng giá trị đơn & cam kết đóng gói chống móp"
          subtitle="Nguyễn Quốc Duy · 23002304"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-2 gap-7 py-2">
            <SlideBlock index={0} className="flex flex-col justify-between gap-3.5">
              <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                4 đòn bẩy tăng AOV (giá trị đơn TB)
              </div>
              {[
                { t: 'Định giá neo', d: 'Hiện giá niêm yết cạnh giá ưu đãi' },
                { t: 'Combo 2–3 lon', d: '745K / 1.105K tối ưu phí ship' },
                { t: 'Voucher 3 nấc', d: 'Giảm 15K–20K đơn đầu · Flash 0h/12h/20h' },
                { t: 'Quà & mã tái mua', d: 'Tặng quà nhỏ & voucher GROW20K' }
              ].map((item, idx) => (
                <div key={item.t} className="flex flex-1 items-center gap-4 rounded-2xl border border-[#C8102E]/15 bg-white px-6 py-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8102E] font-display text-[15px] font-bold text-white tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="font-display text-[19px] font-semibold text-[#0C1B14]">{item.t}</div>
                    <div className="text-[14.5px] text-[#33453D]">{item.d}</div>
                  </div>
                </div>
              ))}
            </SlideBlock>

            <SlideBlock index={1} className="flex flex-col justify-between gap-3.5">
              <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#136F43]">
                4 cam kết vận hành &amp; bảo vệ lon
              </div>
              {[
                { t: 'Đóng gói ≤ 24h', d: 'Bàn giao trong ngày, hỗ trợ hỏa tốc' },
                { t: '2 lớp bóng khí + carton', d: 'Ngân sách bao bì ~4.000đ/lon' },
                { t: 'FEFO (hàng hạn gần trước)', d: 'Lưu hóa đơn VAT, lô–date mới' },
                { t: 'Video mở hộp đối soát', d: 'Đổi trả minh bạch khi móp lon' }
              ].map((item, idx) => (
                <div key={item.t} className="flex flex-1 items-center gap-4 rounded-2xl border border-[#136F43]/15 bg-white px-6 py-4 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#136F43] font-display text-[15px] font-bold text-white tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="font-display text-[19px] font-semibold text-[#0C1B14]">{item.t}</div>
                    <div className="text-[14.5px] text-[#33453D]">{item.d}</div>
                  </div>
                </div>
              ))}
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 15 — Phần 7A: Kế hoạch 3 sàn & quy trình đơn */
    {
      id: 'platforms-plan',
      num: '14',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 7A · Kế hoạch 3 sàn TMĐT',
      title: 'Phân vai 3 sàn & quy trình 5 bước xử lý đơn',
      subtitle: 'Nguyễn Hoàng Hải · 23002296',
      shortTitle: '3 Sàn & Quy trình',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const plan = [
          { name: 'Shopee · 60%', kpi: '252 lon · 95,51 Tr', color: '#C8102E', pts: ['SEO tiêu đề & ảnh thật chuẩn', 'Search Ads + voucher 15K–20K'] },
          { name: 'TikTok Shop · 30%', kpi: '126 lon · 47,75 Tr', color: '#136F43', pts: ['Video ngắn & KOC mẹ & bé', 'Livestream khung vàng 20h–22h'] },
          { name: 'Lazada · 10%', kpi: '42 lon · 15,92 Tr', color: '#1E8C56', pts: ['Đồng bộ giá, tránh phá giá', 'Đánh mạnh ngày đôi chính hãng'] }
        ];
        const steps = ['Ảnh & SEO', 'Đăng SKU', 'Xác nhận đơn', 'Đóng 2 lớp', 'Giao & CSKH <15p'];
        return (
          <SlideShell
            theme="light"
            num="14"
            sectionTag="Phần 7A · Kế hoạch 3 sàn TMĐT"
            title="Phân vai 3 sàn & quy trình 5 bước xử lý đơn"
            subtitle="Nguyễn Hoàng Hải · 23002296"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-7 py-2">
              <SlideBlock index={0} className="grid flex-1 grid-cols-3 gap-6">
                {plan.map((pl, idx) => {
                  const Icon = CHANNEL_ICONS[idx % CHANNEL_ICONS.length];
                  return (
                    <div key={pl.name} className="flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-7 shadow-sm">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: pl.color }}>
                            <Icon className="h-6 w-6" strokeWidth={1.8} />
                          </span>
                          <span className="rounded-full bg-[#F4FAF6] px-3.5 py-1 text-[13px] font-bold tabular-nums" style={{ color: pl.color }}>
                            {pl.kpi}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-[24px] font-semibold text-[#0C1B14]">{pl.name}</h3>
                      </div>
                      <ul className="mt-4 space-y-3 border-t border-black/[0.07] pt-4">
                        {pl.pts.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-[16px] font-medium text-[#33453D]">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: pl.color }} strokeWidth={2} />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </SlideBlock>

              <SlideBlock index={1} className="rounded-3xl border border-[#136F43]/20 bg-[#EAF5EF]/75 p-6">
                <div className="mb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#136F43]">
                  Quy trình chuẩn 5 bước · Mục tiêu đánh giá ≥ 4,8★
                </div>
                <div className="grid grid-cols-5 gap-3.5">
                  {steps.map((st, idx) => (
                    <div key={st} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#136F43] text-[13px] font-bold text-white tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-[14.5px] font-semibold text-[#0C1B14]">{st}</span>
                    </div>
                  ))}
                </div>
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 16 — Phần 7B: Kịch bản Video 45s & Livestream */
    {
      id: 'video-livestream',
      num: '15',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 7B · Nội dung video & Livestream',
      title: 'Kịch bản Video 45s dẫn khách vào phiên live 20h–22h',
      subtitle: 'TikTok Shop & Shopee Live',
      shortTitle: 'Video 45s & Live',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const scenes = [
          { time: '0 – 3s', phase: 'Hook đúng mẹ bỉm', text: 'Bé nhẹ cân, lo mua online?' },
          { time: '3 – 15s', phase: '3 nỗi lo lớn', text: 'Hàng giả · Cận date · Móp lon' },
          { time: '15 – 30s', phase: 'Giải pháp FDI', text: "2'-FL HMO + FOS + MCT" },
          { time: '30 – 40s', phase: 'Chứng thực thật', text: 'Đóng 2 lớp · Date mới' },
          { time: '40 – 45s', phase: 'Kêu gọi chốt đơn', text: 'Chạm giỏ · Live 20h–22h' }
        ];
        return (
          <SlideShell
            theme="light"
            num="15"
            sectionTag="Phần 7B · Nội dung video & Livestream"
            title="Kịch bản Video 45s dẫn khách vào phiên live 20h–22h"
            subtitle="TikTok Shop & Shopee Live"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-6 py-2">
              <SlideBlock index={0} className="relative h-[250px] overflow-hidden rounded-3xl border border-black/[0.06] shadow-md">
                <img src={livestreamSrc} alt="Phiên livestream GrowPLUS+ Đỏ" className="h-full w-full object-cover object-[center_22%]" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C1B14]/88 via-[#0C1B14]/55 to-transparent" />
                <div className="absolute inset-y-0 left-9 flex flex-col justify-center text-white">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#C8102E] px-4 py-1 text-[12.5px] font-bold uppercase">
                    <Film className="h-4 w-4" strokeWidth={2} />
                    <span>Livestream mỗi tối 20h – 22h</span>
                  </span>
                  <div className="mt-3 font-display text-[32px] font-semibold leading-tight">
                    Quay thật đóng gói · Tư vấn trực tiếp · Deal combo
                  </div>
                </div>
              </SlideBlock>

              <SlideBlock index={1} className="grid flex-1 grid-cols-5 gap-4">
                {scenes.map((sc, idx) => (
                  <div key={sc.time} className="flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm">
                    <div>
                      <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-bold tabular-nums ${idx === 4 ? 'bg-[#C8102E] text-white' : 'bg-[#EAF5EF] text-[#136F43]'}`}>
                        {sc.time}
                      </span>
                      <div className="mt-4 font-display text-[18px] font-semibold text-[#0C1B14]">
                        {sc.phase}
                      </div>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F4FAF6] px-3.5 py-2.5 text-[14px] font-medium text-[#33453D]">
                      {sc.text}
                    </div>
                  </div>
                ))}
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 17 — Phần 7C: Chăm sóc tái mua Zalo OA */
    {
      id: 'zalo-retention',
      num: '16',
      sectionKey: 'pricingCreative',
      sectionTag: 'Phần 7C · Chăm sóc lại Zalo OA',
      title: 'Kéo khách quay lại ≥ 20% bằng tin nhắn đúng chu kỳ',
      subtitle: 'Chi phí quảng cáo 0đ',
      shortTitle: 'Zalo OA tái mua',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="16"
          sectionTag="Phần 7C · Chăm sóc lại Zalo OA"
          title="Kéo khách quay lại ≥ 20% bằng tin nhắn đúng chu kỳ"
          subtitle="Chi phí quảng cáo 0đ"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 items-center gap-8 py-2">
            <SlideBlock index={0} className="col-span-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { val: '3–4 tuần', label: 'Chu kỳ 1 lon 850g/900g' },
                  { val: 'Ngày 21–25', label: 'Gửi tin nhắc tự động' },
                  { val: '≥ 20%', label: 'Mục tiêu quay lại T3' }
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm">
                    <div className="font-display text-[24px] font-bold text-[#136F43] tabular-nums">{s.val}</div>
                    <div className="mt-1.5 text-[13.5px] text-[#33453D]">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-[#136F43] px-8 py-7 text-white shadow-lg">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-emerald-100">
                    Mã tri ân khách đã mua
                  </div>
                  <div className="mt-1 font-display text-[42px] font-bold tracking-wider text-[#FFCD00] tabular-nums">
                    {zaloOa.voucherCode}
                  </div>
                </div>
                <div className="text-right text-[18px] font-semibold">
                  Giảm ngay 20.000đ<br />
                  <span className="text-[14px] font-normal text-emerald-100">cho đơn tái mua</span>
                </div>
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-6 flex h-full flex-col justify-center">
              <div className="rounded-3xl border border-[#0068FF]/20 bg-white p-7 shadow-lg">
                <div className="flex items-center justify-between border-b border-black/[0.07] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0068FF] text-white">
                      <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <div>
                      <div className="font-display text-[17px] font-semibold text-[#0C1B14]">{zaloOa.accountName}</div>
                      <div className="text-[12.5px] text-[#33453D]">Tự động gửi sau khi giao 21–25 ngày</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-[12px] font-semibold text-[#136F43]">ZNS</span>
                </div>
                <div className="mt-5 rounded-2xl bg-[#F2F7FF] p-6">
                  <div className="font-display text-[19px] font-semibold text-[#0C1B14]">{zaloOa.greeting},</div>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#33453D]">
                    Lon GrowPLUS+ Đỏ của bé sắp hết rồi ạ. Tặng mẹ mã <strong className="text-[#C8102E]">{zaloOa.voucherCode}</strong> giảm 20K khi đặt lại — cam kết date mới &amp; đóng gói 2 lớp!
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#136F43] px-5 py-2.5 text-[14px] font-semibold text-white">
                    <Sparkles className="h-4 w-4 text-[#FFCD00]" strokeWidth={2} />
                    <span>{zaloOa.ctaButton}</span>
                  </div>
                </div>
              </div>
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 18 — Phần 8A: Lộ trình 3 tháng */
    {
      id: 'roadmap-3months',
      num: '17',
      sectionKey: 'financialRoadmap',
      sectionTag: 'Phần 8A · Lộ trình 3 tháng',
      title: 'Doanh thu tăng 2,5× từ 30,32 Tr lên 75,80 Tr',
      subtitle: 'Mục tiêu · Huỳnh Nghĩa Hiếu',
      shortTitle: 'Lộ trình 3 tháng',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const maxRev = Math.max(1, ...monthlyForecast.map((m) => Number(m.revenue) || 0));
        return (
          <SlideShell
            theme="light"
            num="17"
            sectionTag="Phần 8A · Lộ trình 3 tháng"
            title="Doanh thu tăng 2,5× từ 30,32 Tr lên 75,80 Tr"
            subtitle="Mục tiêu · Huỳnh Nghĩa Hiếu"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="grid h-full grid-cols-12 gap-7 py-2">
              <SlideBlock index={0} className="col-span-6 flex flex-col justify-between rounded-3xl border border-black/[0.06] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[19px] font-semibold text-[#0C1B14]">
                    Tăng trưởng doanh thu (Triệu VNĐ)
                  </span>
                  <TrendingUp className="h-5 w-5 text-[#C8102E]" strokeWidth={2} />
                </div>
                <svg viewBox="0 0 420 290" className="my-2 h-auto w-full" aria-label="Biểu đồ doanh thu 3 tháng">
                  <line x1="24" y1="226" x2="396" y2="226" stroke="rgba(12,27,20,0.12)" strokeWidth="1.5" />
                  {monthlyForecast.map((m, idx) => {
                    const barH = Math.max(42, Math.round(((Number(m.revenue) || 0) / maxRev) * 165));
                    const x = 44 + idx * 128;
                    const y = 226 - barH;
                    const fill = idx === 2 ? '#C8102E' : idx === 1 ? '#136F43' : '#7BC29E';
                    return (
                      <g key={m.month}>
                        <rect x={x} y={y} width="76" height={barH} rx="14" fill={fill} />
                        <text x={x + 38} y={y - 12} textAnchor="middle" fill="#0C1B14" fontSize="16" fontWeight="700">
                          {formatDecimalVi(m.revenue, 2)} Tr
                        </text>
                        <text x={x + 38} y="252" textAnchor="middle" fill="#0C1B14" fontSize="15" fontWeight="700">
                          {m.month}
                        </text>
                        <text x={x + 38} y="274" textAnchor="middle" fill="#33453D" fontSize="13.5">
                          {formatNumber(m.orders)} lon
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <div className="text-center text-[13.5px] font-medium text-[#33453D]">
                  ROAS = doanh thu tạo ra trên mỗi đồng chi phí quảng cáo
                </div>
              </SlideBlock>

              <SlideBlock index={1} className="col-span-6 flex flex-col justify-between gap-4">
                {monthlyForecast.map((m, idx) => (
                  <div
                    key={m.month}
                    className={`flex flex-1 flex-col justify-center rounded-3xl border px-7 py-5 shadow-sm ${
                      idx === 2 ? 'border-[#C8102E]/30 bg-[#FEF2F4]/80' : 'border-black/[0.06] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12.5px] font-bold uppercase tracking-[0.1em]" style={{ color: idx === 2 ? '#C8102E' : '#136F43' }}>
                        {m.month} · {m.phase}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-[13px] font-bold text-[#0C1B14] shadow-sm tabular-nums">
                        ROAS {formatROAS(m.roas)}
                      </span>
                    </div>
                    <div className="mt-2 font-display text-[20px] font-semibold text-[#0C1B14]">
                      {m.focus}
                    </div>
                    <div className="mt-1.5 text-[15px] font-semibold text-[#33453D] tabular-nums">
                      Lãi ròng: <span className="text-[#136F43]">+{formatDecimalVi(m.profit, 2)} Tr</span> · {formatNumber(m.orders)} lon
                    </div>
                  </div>
                ))}
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 19 — Phần 8B: Cơ cấu ngân sách 29,6 Tr */
    {
      id: 'budget-alloc',
      num: '18',
      sectionKey: 'financialRoadmap',
      sectionTag: 'Phần 8B · Ngân sách vận hành & MKT',
      title: 'Ưu tiên 57,5% ngân sách cho Quảng cáo & KOC',
      subtitle: 'Giả định · Tổng 29,6 Tr',
      shortTitle: 'Ngân sách 29,6 Tr',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="18"
          sectionTag="Phần 8B · Ngân sách vận hành & MKT"
          title="Ưu tiên 57,5% ngân sách cho Quảng cáo & KOC"
          subtitle="Giả định · Tổng 29,6 Tr"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="grid h-full grid-cols-12 items-center gap-8 py-2">
            <SlideBlock index={0} className="col-span-5 flex h-full items-center justify-center rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm">
              <div className="relative h-[300px] w-[300px]">
                <svg viewBox="0 0 260 260" className="h-full w-full" aria-label="Biểu đồ cơ cấu ngân sách 29,6 Tr">
                  {budgetSlices.map((sl) => (
                    <path key={sl.name} d={sl.d} fill={sl.color} />
                  ))}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#33453D]">Tổng NS</span>
                  <span className="font-display text-[40px] font-bold text-[#0C1B14] tabular-nums">
                    {formatDecimalVi(budgetTotal, 1)} Tr
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#C8102E]">18,6% doanh thu</span>
                </div>
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="col-span-7 flex flex-col justify-between gap-3.5">
              {BUDGET_ALLOCATION.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white px-6 py-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <span className="h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: BUDGET_COLORS[idx % BUDGET_COLORS.length] }} />
                    <span className="font-display text-[17.5px] font-semibold text-[#0C1B14]">{item.name}</span>
                  </div>
                  <div className="shrink-0 text-right font-display text-[19px] font-bold tabular-nums" style={{ color: BUDGET_COLORS[idx % BUDGET_COLORS.length] }}>
                    {formatDecimalVi(item.amount, 2)} Tr{' '}
                    <span className="text-[14px] font-semibold text-[#33453D]">({formatDecimalVi(item.share, 1)}%)</span>
                  </div>
                </div>
              ))}
            </SlideBlock>
          </div>
        </SlideShell>
      )
    },

    /* 20 — Phần 8C: Bảng P&L 3 tháng */
    {
      id: 'pnl-summary',
      num: '19',
      sectionKey: 'financialRoadmap',
      sectionTag: 'Phần 8C · Dự toán lãi lỗ (P&L)',
      title: 'Hòa vốn ngay Tháng 1, lãi ròng 5,68 Tr sau 3 tháng',
      subtitle: 'Giả định · Đơn vị: VNĐ',
      shortTitle: 'Dự toán P&L',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => (
        <SlideShell
          theme="light"
          num="19"
          sectionTag="Phần 8C · Dự toán lãi lỗ (P&L)"
          title="Hòa vốn ngay Tháng 1, lãi ròng 5,68 Tr sau 3 tháng"
          subtitle="Giả định · Đơn vị: VNĐ"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
        >
          <div className="flex h-full flex-col justify-between gap-4 py-1">
            <SlideBlock index={0} className="grid grid-cols-3 gap-5">
              <div className="rounded-2xl border border-black/[0.06] bg-white px-6 py-4 shadow-sm">
                <div className="text-[12px] font-bold uppercase text-[#33453D]">Doanh thu 3 tháng</div>
                <div className="mt-1 font-display text-[32px] font-bold text-[#0C1B14] tabular-nums">159,18 Tr</div>
              </div>
              <div className="rounded-2xl border border-[#136F43]/25 bg-[#EAF5EF]/80 px-6 py-4">
                <div className="text-[12px] font-bold uppercase text-[#136F43]">Lãi gộp (22,2%)</div>
                <div className="mt-1 font-display text-[32px] font-bold text-[#136F43] tabular-nums">35,28 Tr</div>
              </div>
              <div className="rounded-2xl border border-[#C8102E]/25 bg-[#FEF2F4] px-6 py-4">
                <div className="text-[12px] font-bold uppercase text-[#C8102E]">Lãi ròng (3,6%)</div>
                <div className="mt-1 font-display text-[32px] font-bold text-[#C8102E] tabular-nums">5,68 Tr</div>
              </div>
            </SlideBlock>

            <SlideBlock index={1} className="flex-1 overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-sm">
              <table className="h-full w-full text-left text-[14.5px]">
                <thead className="bg-[#F4FAF6] text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#33453D]">
                  <tr>
                    <th className="px-6 py-3">Chỉ tiêu</th>
                    <th className="px-4 py-3 text-right">Tháng 1</th>
                    <th className="px-4 py-3 text-right">Tháng 2</th>
                    <th className="px-4 py-3 text-right">Tháng 3</th>
                    <th className="px-6 py-3 text-right">Tổng 3T</th>
                  </tr>
                </thead>
                <tbody>
                  {corePnlRows.map((row) => (
                    <tr
                      key={row.label}
                      className={
                        row.highlight === 'profit'
                          ? 'bg-[#C8102E] font-bold text-white'
                          : row.highlight === 'revenue'
                            ? 'bg-[#EAF5EF] font-semibold text-[#0C1B14]'
                            : 'border-t border-black/[0.06] text-[#0C1B14]'
                      }
                    >
                      <td className="px-6 py-2.5">{row.label}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums">{row.m1}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums">{row.m2}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums">{row.m3}</td>
                      <td className="px-6 py-2.5 text-right font-bold tabular-nums">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SlideBlock>

            <div className="text-center text-[12.5px] text-[#33453D]">
              Số liệu giả định học thuật · COGS = giá vốn hàng bán (295K/lon).
            </div>
          </div>
        </SlideShell>
      )
    },

    /* 21 — Phần 9A: 5 Rủi ro & Đạo đức */
    {
      id: 'risks-ethics',
      num: '20',
      sectionKey: 'conclusionRisk',
      sectionTag: 'Phần 9A · Rủi ro & Đạo đức',
      title: '5 rủi ro vận hành đều có chốt kiểm soát cụ thể',
      subtitle: 'Nguyễn Lê Yến Trang · 23000023',
      shortTitle: 'Rủi ro & Đạo đức',
      theme: 'light',
      render: ({ slideIndex, totalSlides }) => {
        const fixes = [
          'Bóng khí 2 lớp + carton cứng + quay clip đóng gói',
          'Không phá giá; bán combo 2–3 lon & date mới',
          'Giới hạn ngân sách ngày, theo dõi CIR & ROAS',
          'Ảnh lô/date rõ, phản hồi chat < 5–15 phút',
          'Nhập sát nhu cầu & xuất kho FEFO (hạn gần trước)'
        ];
        return (
          <SlideShell
            theme="light"
            num="20"
            sectionTag="Phần 9A · Rủi ro & Đạo đức"
            title="5 rủi ro vận hành đều có chốt kiểm soát cụ thể"
            subtitle="Nguyễn Lê Yến Trang · 23000023"
            slideIndex={slideIndex}
            totalSlides={totalSlides}
          >
            <div className="flex h-full flex-col justify-between gap-4 py-1">
              <div className="flex flex-1 flex-col justify-between gap-3">
                {risks.slice(0, 5).map((r, idx) => (
                  <SlideBlock
                    key={`${r.risk}-${idx}`}
                    index={idx}
                    className="grid grid-cols-[120px_330px_1fr] items-center gap-4 rounded-2xl border border-black/[0.06] bg-white px-6 py-4 shadow-sm"
                  >
                    <span className={`w-fit rounded-full border px-3 py-1 text-[11.5px] font-bold ${SEVERITY_BADGE[r.severity] || SEVERITY_BADGE['Trung bình']}`}>
                      {r.severity}
                    </span>
                    <div className="flex items-center gap-2.5 font-display text-[17.5px] font-semibold text-[#0C1B14]">
                      <AlertTriangle className={`h-4 w-4 shrink-0 ${r.severity === 'Cao' ? 'text-[#C8102E]' : 'text-[#136F43]'}`} strokeWidth={2} />
                      <span className="truncate">{r.risk}</span>
                    </div>
                    <div className="text-[15.5px] font-medium text-[#136F43]">
                      → {fixes[idx] || r.mitigation}
                    </div>
                  </SlideBlock>
                ))}
              </div>

              <SlideBlock index={5} className="flex items-center justify-center gap-3 rounded-2xl border border-[#136F43]/25 bg-[#EAF5EF] px-6 py-3.5 text-[14.5px] font-medium text-[#0C1B14]">
                <Scale className="h-5 w-5 shrink-0 text-[#136F43]" strokeWidth={2} />
                <span>
                  Tuân thủ <strong>Nghị định 100/2014/NĐ-CP</strong> · Không quảng cáo thay thế sữa mẹ · CIR = tỷ lệ chi phí QC/doanh thu.
                </span>
              </SlideBlock>
            </div>
          </SlideShell>
        );
      }
    },

    /* 22 — Phần 9B: Tổng kết & Cảm ơn */
    {
      id: 'conclusion',
      num: '21',
      sectionKey: 'conclusionRisk',
      sectionTag: 'Tổng kết & Cảm ơn',
      title: 'Sẵn sàng triển khai kế hoạch 3 tháng',
      subtitle: 'Kết thúc trình chiếu',
      shortTitle: 'Tổng kết & Cảm ơn',
      theme: 'brand',
      render: ({ slideIndex, totalSlides, onOpenRoster, onSwitchToReport }) => (
        <SlideShell
          theme="brand"
          hideHeader
          num="21"
          sectionTag="Tổng kết & Cảm ơn"
          slideIndex={slideIndex}
          totalSlides={totalSlides}
          footerText="Cảm ơn Thầy/Cô và các bạn đã lắng nghe!"
        >
          <div className="grid h-full grid-cols-12 items-center gap-10">
            <div className="col-span-7 flex flex-col justify-center">
              <SlideBlock index={0}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FFCD00]">
                  <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                  <span>{content.conclusionTag}</span>
                </div>
              </SlideBlock>

              <SlideBlock index={1}>
                <h2 className="mt-6 font-display text-[46px] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                  {content.conclusionTitle}
                </h2>
              </SlideBlock>

              <SlideBlock index={2}>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    { val: formatKpiValue(kpiRev), label: 'Doanh thu mục tiêu' },
                    { val: formatKpiValue(kpiOrders), label: 'Sản lượng 3 tháng' },
                    { val: formatKpiValue(kpiProfit), label: 'Lãi ròng ước tính' }
                  ].map((k) => (
                    <div key={k.label} className="rounded-2xl border border-white/25 bg-white/12 px-5 py-4 backdrop-blur-md">
                      <div className="font-display text-[32px] font-bold text-[#FFCD00] tabular-nums">{k.val}</div>
                      <div className="mt-1 text-[13.5px] text-emerald-50/90">{k.label}</div>
                    </div>
                  ))}
                </div>
              </SlideBlock>

              <SlideBlock index={3}>
                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenRoster}
                    className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#C8102E] px-7 text-[14.5px] font-semibold text-white shadow-lg transition-opacity hover:opacity-95"
                  >
                    <Users className="h-4 w-4" strokeWidth={2} />
                    <span>Thành viên (10)</span>
                  </button>
                  <button
                    type="button"
                    onClick={onSwitchToReport}
                    className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/35 bg-white/12 px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    <FileText className="h-4 w-4" strokeWidth={2} />
                    <span>Xem Báo cáo Web</span>
                  </button>
                </div>
              </SlideBlock>

              <SlideBlock index={4}>
                <p className="mt-7 text-[20px] font-semibold text-[#FFCD00]">
                  Cảm ơn Thầy/Cô và các bạn đã lắng nghe!
                </p>
              </SlideBlock>
            </div>

            <div className="col-span-5 flex items-center justify-center">
              <SlideBlock index={2} className="relative flex items-center justify-center">
                <div aria-hidden="true" className="hero-can-spotlight pointer-events-none absolute -inset-6 rounded-full opacity-95" />
                <img
                  src={PRODUCT_CAN}
                  alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g"
                  className="product-drop-shadow relative z-10 h-[420px] w-auto select-none object-contain"
                  draggable={false}
                />
              </SlideBlock>
            </div>
          </div>
        </SlideShell>
      )
    }
  ];

  return allSlides.filter(
    (slide) => slide.sectionKey === null || vis[slide.sectionKey] !== false
  );
}
