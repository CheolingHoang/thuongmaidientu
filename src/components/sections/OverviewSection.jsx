import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  Award,
  Check,
  CheckCircle2,
  FlaskConical,
  Info,
  Package,
  ShieldCheck,
  X,
  ZoomIn
} from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsHighlight,
  TabsHighlightItem,
  TabsList,
  TabsTrigger
} from '@animate-ui/react/primitives/tabs';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  BRAND_PROFILE,
  DATA_KIND_STYLES,
  NUTRITION_TABLE,
  OVERVIEW_KEY_BULLETS,
  PRODUCT_FORMATS_COMPARE,
  PROJECT_OVERVIEW_TABS,
  SECTION_TAKEAWAYS
} from '../../data/planData';
import { formatMillions, formatNumber } from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
  useIsPrinting
} from '../ui/MotionPrimitives';

const BAR_COLORS = [
  { fill: '#136F43', labelColor: '#136F43' },
  { fill: '#2D8A5B', labelColor: '#0C1B14' },
  { fill: '#8CCCAE', labelColor: '#33453D' }
];

export default function OverviewSection() {
  const content = useSiteContent();
  const [hoveredColIdx, setHoveredColIdx] = useState(null);
  const [nutritionZoomOpen, setNutritionZoomOpen] = useState(false);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!nutritionZoomOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setNutritionZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nutritionZoomOpen]);

  const baseImg = `${import.meta.env.BASE_URL}images/`;
  const farmHeroSrc =
    content.images.heroFarmUrl || `${baseImg}hero-nutifood-farm.webp`;
  const isChartInView = useInView(chartRef, { once: true, amount: 0.2 });
  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skipMotion = reduce || isPrinting;
  const barTransition = skipMotion
    ? { duration: 0 }
    : { duration: 1.3, ease: EDITORIAL_EASE };

  const channels = content.channels.slice(0, 3);
  const maxShare = Math.max(1, ...channels.map((c) => Number(c.share) || 0));
  const chartColumns = channels.map((ch, idx) => ({
    channel: ch.name,
    share: Number(ch.share) || 0,
    revenue: Number(ch.revenue) || 0,
    orders: Number(ch.orders) || 0,
    x: 24 + idx * 168,
    width: 152,
    height: Math.max(36, Math.round(((Number(ch.share) || 0) / maxShare) * 184)),
    fill: BAR_COLORS[idx % BAR_COLORS.length].fill,
    labelColor: BAR_COLORS[idx % BAR_COLORS.length].labelColor,
    accent: idx === 0
  }));
  const totalRevenue = channels.reduce((sum, c) => sum + (Number(c.revenue) || 0), 0);
  const totalOrders = channels.reduce((sum, c) => sum + (Number(c.orders) || 0), 0);

  const baseBottomY = 280;

  return (
    <section
      id="section-01"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-40 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 140, 86, 0.22) 0%, rgba(255, 205, 0, 0.1) 55%, transparent 72%)'
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-6 h-80 w-96 max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(19, 111, 67, 0.2) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal y={16}>
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
            <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 01</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
            />
            <span>Tổng quan đề tài, Thương hiệu &amp; Sản phẩm (Phần 1 &amp; 2)</span>
          </div>

          <h2 className="mt-4 max-w-3xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
            {content.overviewTitleLine1}
            <br />
            {content.overviewTitleLine2}
          </h2>

          <div className="mt-5 max-w-3xl rounded-2xl border border-[#C8102E]/15 border-l-4 border-l-[#C8102E] bg-white/80 px-5 py-3.5 text-[15px] leading-relaxed text-[#0C1B14] shadow-sm backdrop-blur-sm">
            <span className="font-semibold text-[#C8102E]">Kết luận chính: </span>
            {SECTION_TAKEAWAYS['section-01']}
          </div>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.08} y={16} className="lg:col-span-6">
            <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#33453D]">
                    Cơ cấu doanh thu dự kiến 3 tháng (Quy mô shop)
                  </span>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14] sm:text-lg">
                    {content.overviewChartHeadline}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3 py-1 text-xs font-semibold text-[#136F43] tabular-nums">
                  3 sàn TMĐT
                </span>
              </div>

              <div ref={chartRef} className="mt-6">
                <svg
                  viewBox="0 0 536 304"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Biểu đồ khối bậc thang tỷ trọng doanh thu Shopee 60%, TikTok Shop 30%, Lazada 10%"
                >
                  <defs>
                    {chartColumns.map((col, idx) => {
                      const topY = baseBottomY - col.height;
                      return (
                        <clipPath key={col.channel} id={`stepped-bar-clip-${idx}`}>
                          <rect
                            x={col.x}
                            y={topY}
                            width={col.width}
                            height={col.height}
                            rx="14"
                          />
                        </clipPath>
                      );
                    })}
                  </defs>

                  <line
                    x1="16"
                    y1={baseBottomY}
                    x2="520"
                    y2={baseBottomY}
                    stroke="rgba(12,27,20,0.08)"
                    strokeWidth="1"
                  />

                  {chartColumns.map((col, idx) => {
                    const topY = baseBottomY - col.height;
                    const showBars = isChartInView || skipMotion;
                    const isDimmed = hoveredColIdx !== null && hoveredColIdx !== idx;
                    return (
                      <g
                        key={col.channel}
                        role="button"
                        tabIndex={0}
                        aria-label={`${col.channel}: ${col.share}%, ${formatMillions(col.revenue)}, ${formatNumber(col.orders)} lon`}
                        aria-pressed={hoveredColIdx === idx}
                        className="cursor-pointer focus:outline-none"
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setHoveredColIdx(idx);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === 'mouse') setHoveredColIdx(null);
                        }}
                        onClick={() =>
                          setHoveredColIdx((prev) => (prev === idx ? null : idx))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setHoveredColIdx((prev) => (prev === idx ? null : idx));
                          }
                        }}
                        style={{
                          opacity: isDimmed ? 0.45 : 1,
                          transition: 'opacity 200ms ease'
                        }}
                      >
                        <rect
                          x={col.x}
                          y={topY - 18}
                          width={col.width}
                          height={col.height + 18}
                          rx="14"
                          fill="rgba(19, 111, 67, 0.07)"
                        />

                        <motion.g
                          initial={{ opacity: skipMotion ? 1 : 0 }}
                          animate={{ opacity: showBars ? 1 : 0 }}
                          transition={{
                            duration: skipMotion ? 0 : 0.55,
                            delay: skipMotion ? 0 : 0.18 + idx * 0.18,
                            ease: EDITORIAL_EASE
                          }}
                        >
                          <text
                            x={col.x}
                            y={topY - 48}
                            fill={col.labelColor}
                            fontSize="24"
                            fontWeight="600"
                            fontFamily="'Plus Jakarta Sans', sans-serif"
                          >
                            {col.share}%
                          </text>
                          <text
                            x={col.x}
                            y={topY - 28}
                            fill="#33453D"
                            fontSize="10.2"
                            fontWeight="500"
                            fontFamily="'Plus Jakarta Sans', sans-serif"
                          >
                            {col.channel} · {formatMillions(col.revenue)}
                          </text>

                          {col.accent && (
                            <circle
                              cx={col.x + col.width - 10}
                              cy={topY - 54}
                              r="4.5"
                              fill="#FFCD00"
                            />
                          )}
                        </motion.g>

                        <g clipPath={`url(#stepped-bar-clip-${idx})`}>
                          <motion.rect
                            x={col.x}
                            y={topY}
                            width={col.width}
                            height={col.height}
                            rx="14"
                            fill={col.fill}
                            initial={{
                              transform: skipMotion
                                ? 'translateY(0px)'
                                : `translateY(${col.height}px)`
                            }}
                            animate={{
                              transform: showBars
                                ? 'translateY(0px)'
                                : `translateY(${col.height}px)`
                            }}
                            transition={{
                              ...barTransition,
                              delay: skipMotion ? 0 : idx * 0.18
                            }}
                          />
                        </g>

                        <motion.text
                          x={col.x + 14}
                          y={baseBottomY - 12}
                          fill={col.share >= 25 ? '#FFFFFF' : '#0C1B14'}
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                          initial={{ opacity: skipMotion ? 1 : 0 }}
                          animate={{ opacity: showBars ? 1 : 0 }}
                          transition={{
                            duration: skipMotion ? 0 : 0.5,
                            delay: skipMotion ? 0 : 0.45 + idx * 0.18,
                            ease: EDITORIAL_EASE
                          }}
                        >
                          {formatNumber(col.orders)} lon
                        </motion.text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-4 text-xs text-[#33453D] tabular-nums"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                <span>Tổng doanh thu dự toán: {formatMillions(totalRevenue)}</span>
                <span>Tổng sản lượng: {formatNumber(totalOrders)} lon</span>
              </div>
            </LiquidGlassCard>
          </Reveal>

          <Reveal delay={0.14} y={16} className="lg:col-span-6">
            <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3" stagger={0.1}>
              <StaggerItem y={16}>
                <div className="grid grid-cols-[126px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#C8102E] tabular-nums sm:text-[36px]">
                    2000
                  </div>
                  <div className="text-xs leading-snug text-[#33453D] sm:mt-2">
                    Thành lập NutiFood (29/03/2000)
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem y={16}>
                <div className="grid grid-cols-[126px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[30px] font-semibold leading-none tracking-[-0.03em] text-[#0C1B14] tabular-nums sm:text-[32px]">
                    2019–24
                  </div>
                  <div className="text-xs leading-snug text-[#33453D] sm:mt-2">
                    Top đầu doanh thu sữa trẻ em (NielsenIQ)
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem y={16}>
                <div className="grid grid-cols-[126px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[32px] font-semibold leading-none tracking-[-0.03em] text-[#136F43] tabular-nums sm:text-[36px]">
                    8 chất
                  </div>
                  <div className="text-xs leading-snug text-[#33453D] sm:mt-2">
                    Dưỡng chất FDI hỗ trợ tăng cân &amp; đề kháng
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            <div
              className="mt-7 pt-6"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              <ul className="space-y-3 text-[15px] leading-[1.55] text-[#33453D]">
                {OVERVIEW_KEY_BULLETS.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#C8102E]" />
                    <span>
                      <strong className="font-semibold text-[#0C1B14]">{item.label}: </strong>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-[11.5px]">
                <span className="font-semibold text-[#33453D]">Phân loại số liệu:</span>
                {Object.entries(DATA_KIND_STYLES).map(([key, st]) => (
                  <span
                    key={key}
                    className={`rounded-full border px-2.5 py-0.5 font-semibold ${st.className}`}
                  >
                    {st.label}
                  </span>
                ))}
              </div>
            </div>

            <StaggerGroup className="mt-7 grid gap-4 sm:grid-cols-2" stagger={0.12}>
              <StaggerItem y={18}>
                <LiquidGlassCard className="rounded-[18px] p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/80 bg-[#EAF5EF]/90 text-[#136F43]">
                      <Award className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold text-[#0C1B14]">
                      Công thức FDI (USPTO)
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#33453D]">
                    Hỗ trợ tiêu hóa và miễn dịch cho trẻ suy dinh dưỡng, thấp còi (dòng Đỏ trên 1 tuổi).
                  </p>
                </LiquidGlassCard>
              </StaggerItem>

              <StaggerItem y={18}>
                <LiquidGlassCard className="rounded-[18px] p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/80 bg-[#EAF5EF]/90 text-[#136F43]">
                      <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold text-[#0C1B14]">
                      Cam kết vận hành shop
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#33453D]">
                    Date mới theo FEFO, đóng gói 2 lớp bóng khí + hộp carton cứng, quay video đối soát.
                  </p>
                </LiquidGlassCard>
              </StaggerItem>
            </StaggerGroup>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#33453D]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.7} />
                <span>Giá bán TB (giả định): 379.000đ/lon</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.7} />
                <span>COGS (giá vốn hàng bán): 295.000đ/lon</span>
              </span>
            </div>
          </Reveal>
        </div>

        {/* Phần 1 – Đăng Khôi: 4 mục tổng quan đề tài */}
        <Reveal y={20} className="mt-14">
          <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
            <Tabs defaultValue={PROJECT_OVERVIEW_TABS[0].id}>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      Phần 1 · Tổng quan đề tài (Nguyễn Đăng Khôi)
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                      Lý do, mục đích, phạm vi &amp; phương pháp nghiên cứu
                    </h3>
                  </div>
                </div>

                <div className="no-print">
                  <TabsHighlight className="inset-0 rounded-full bg-[#136F43] shadow-sm">
                    <TabsList className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md lg:inline-flex lg:w-auto">
                      {PROJECT_OVERVIEW_TABS.map((tab) => (
                        <TabsHighlightItem key={tab.id} value={tab.id}>
                          <TabsTrigger
                            value={tab.id}
                            onClick={(e) =>
                              e.currentTarget.scrollIntoView({
                                behavior: 'smooth',
                                inline: 'center',
                                block: 'nearest'
                              })
                            }
                            className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[34px]"
                          >
                            {tab.tabLabel}
                          </TabsTrigger>
                        </TabsHighlightItem>
                      ))}
                    </TabsList>
                  </TabsHighlight>
                </div>
              </div>

              <TabsContents className="mt-6">
                {PROJECT_OVERVIEW_TABS.map((tab) => (
                  <TabsContent key={tab.id} value={tab.id} className="px-1 py-1">
                    <div className="mb-4">
                      <h4 className="font-display text-lg font-semibold text-[#0C1B14]">
                        {tab.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#33453D]">{tab.summary}</p>
                    </div>
                    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {tab.items.map((item, idx) => (
                        <div
                          key={item.heading}
                          className="liquid-glass-inset flex h-full flex-col rounded-2xl p-4"
                        >
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EAF5EF] text-[11px] font-semibold text-[#136F43] tabular-nums">
                              0{idx + 1}
                            </span>
                            <h5 className="text-sm font-semibold text-[#0C1B14]">
                              {item.heading}
                            </h5>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#33453D]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </TabsContents>
            </Tabs>
          </LiquidGlassCard>
        </Reveal>

        {/* Phần 2 – Uyên Thy: Thương hiệu NutiFood, phân biệt dạng sữa & bảng 8 dưỡng chất */}
        <Reveal y={20} className="mt-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
                <div className="relative h-44 w-full overflow-hidden sm:h-48">
                  <img
                    src={farmHeroSrc}
                    alt="Trang trại bò sữa Nutifood theo tiêu chuẩn châu Âu"
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/15"
                  />
                  <div className="absolute inset-0 flex items-center justify-between gap-4 px-5 sm:px-7">
                    <div className="max-w-[65%]">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 shadow-sm">
                        <img
                          src={`${baseImg}nutifood-logo-sm.webp`}
                          alt="Nutifood"
                          className="h-5 w-auto object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="h-3.5 w-px bg-black/15" />
                        <span className="text-[11px] font-bold text-[#C8102E]">
                          {BRAND_PROFILE.foundedDate}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-tight text-[#0C1B14] sm:text-xl">
                        {BRAND_PROFILE.companyName}
                      </h3>
                      <p className="mt-1 text-[12.5px] font-medium text-[#33453D]">
                        Phần 2 · Thương hiệu &amp; Sản phẩm (Huỳnh Vũ Uyên Thy)
                      </p>
                    </div>
                    <img
                      src={`${baseImg}product-can-cutout.webp`}
                      alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g"
                      loading="lazy"
                      decoding="async"
                      className="product-drop-shadow h-32 w-auto shrink-0 object-contain sm:h-36"
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  {BRAND_PROFILE.milestones.map((ms) => (
                    <div
                      key={ms.year}
                      className="liquid-glass-inset rounded-xl p-3.5"
                    >
                      <div className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                        {ms.year}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#33453D]">
                        {ms.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C8102E]/20 bg-[#FEF2F4]/80 p-3.5 text-[13px] leading-relaxed text-[#0C1B14]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" strokeWidth={1.7} />
                  <span>
                    <strong className="font-semibold text-[#C8102E]">Phân biệt đúng dòng sản phẩm: </strong>
                    {BRAND_PROFILE.distinctionNote}
                  </span>
                </div>
                </div>
              </LiquidGlassCard>

              <LiquidGlassCard interactive={false} className="print-avoid-break flex-1 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                      So sánh bao bì &amp; quy cách
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                      Sữa bột (lon thiếc) vs Sữa pha sẵn (hộp giấy)
                    </h3>
                  </div>
                  <Package className="h-5 w-5 text-[#136F43]" strokeWidth={1.5} />
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {PRODUCT_FORMATS_COMPARE.map((fmt) => (
                    <div
                      key={fmt.type}
                      className={`rounded-2xl border p-4 ${
                        fmt.isPrimary
                          ? 'border-[#C8102E]/25 bg-rose-50/45'
                          : 'border-white/80 bg-white/65'
                      }`}
                    >
                      <div className="relative mb-3 flex h-40 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-white/75 to-[#EEF6F2]/70 p-2">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2 h-4 w-28 rounded-full opacity-25 blur-sm"
                          style={{ background: 'radial-gradient(ellipse, #0C1B14, transparent 72%)' }}
                        />
                        <img
                          src={`${baseImg}${fmt.isPrimary ? 'product-can-cutout.webp' : 'product-rtd-cutout.webp'}`}
                          alt={fmt.type}
                          loading="lazy"
                          decoding="async"
                          className="product-drop-shadow relative z-10 h-32 w-auto object-contain"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-display text-sm font-semibold text-[#0C1B14]">
                          {fmt.type}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            fmt.isPrimary
                              ? 'bg-[#C8102E] text-white'
                              : 'bg-[#EAF5EF] text-[#136F43]'
                          }`}
                        >
                          {fmt.badge}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#33453D]">
                        <li>
                          <strong className="text-[#0C1B14]">Dạng dùng:</strong> {fmt.form}
                        </li>
                        <li>
                          <strong className="text-[#0C1B14]">Bao bì:</strong> {fmt.packaging}
                        </li>
                        <li>
                          <strong className="text-[#0C1B14]">Quy cách:</strong> {fmt.sizes}
                        </li>
                        <li>
                          <strong className="text-[#0C1B14]">Tiện ích:</strong> {fmt.usage}
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>
              </LiquidGlassCard>
            </div>

            <div className="lg:col-span-6">
              <LiquidGlassCard interactive={false} className="print-avoid-break flex h-full flex-col justify-between overflow-hidden p-0">
                <div className="px-6 py-6 sm:px-8">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                        Thành phần dinh dưỡng chính thức
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                        8 dưỡng chất cốt lõi trong GrowPLUS+ Đỏ
                      </h3>
                      <p className="mt-1.5 text-xs text-[#33453D]">
                        Đối tượng: {BRAND_PROFILE.targetGroup}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-[#EAF5EF] text-[#136F43]">
                      <FlaskConical className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>

                <div
                  className="flex-1 overflow-x-auto"
                  style={{ borderTop: '1px solid var(--hairline)' }}
                >
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr
                        className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                        style={{ borderBottom: '1px solid var(--hairline)' }}
                      >
                        <th className="px-6 py-3 sm:px-8">#</th>
                        <th className="px-4 py-3">Thành phần</th>
                        <th className="px-6 py-3 sm:pr-8">Công dụng hỗ trợ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NUTRITION_TABLE.map((row, idx) => (
                        <tr
                          key={row.nutrient}
                          className="bg-white/20 transition-colors hover:bg-white/50"
                          style={{ borderBottom: '1px solid var(--hairline)' }}
                        >
                          <td className="px-6 py-3.5 text-[13px] font-semibold text-[#136F43] tabular-nums sm:px-8">
                            0{idx + 1}
                          </td>
                          <td className="px-4 py-3.5 text-[13.5px] font-semibold text-[#0C1B14]">
                            {row.nutrient}
                          </td>
                          <td className="px-6 py-3.5 text-[13.5px] leading-relaxed text-[#33453D] sm:pr-8">
                            {row.benefit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-3 bg-[#F4FAF6]/80 px-6 py-4 text-[13px] text-[#33453D] sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#136F43]/15 bg-white/90 px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={`${baseImg}product-nutrition-cutout.webp`}
                        alt="Bảng thành phần dinh dưỡng thật trên vỏ lon GrowPLUS+ Đỏ"
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 object-contain drop-shadow-sm"
                      />
                      <div>
                        <div className="text-[13px] font-semibold text-[#0C1B14]">
                          Nhãn thông tin dinh dưỡng thật (CBSP 56-26/NTF/2025)
                        </div>
                        <div className="text-xs text-[#33453D]">
                          Mặt sau lon 900g · Hướng dẫn pha 7 muỗng chuẩn
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNutritionZoomOpen(true)}
                      className="no-print inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#136F43]/25 bg-[#EAF5EF] px-3 text-xs font-semibold text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
                    >
                      <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.7} />
                      <span>Phóng to</span>
                    </button>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#136F43]" strokeWidth={1.6} />
                    <span>
                      Theo nhãn chính thức: thực phẩm dùng cho chế độ ăn đặc biệt theo công thức FDI (hỗ trợ tiêu hóa &amp; miễn dịch), không thay thế thuốc chữa bệnh.
                    </span>
                  </div>
                </div>
              </LiquidGlassCard>
            </div>
          </div>
        </Reveal>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {nutritionZoomOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Bảng thành phần dinh dưỡng thật trên vỏ lon GrowPLUS+ Đỏ"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setNutritionZoomOpen(false)}
                className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-[#0C1B14]/80 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-4 shadow-2xl sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                        Chứng từ nhãn sản phẩm
                      </div>
                      <div className="font-display text-sm font-semibold text-[#0C1B14] sm:text-base">
                        Bảng thành phần &amp; hướng dẫn pha trên vỏ lon GrowPLUS+ Đỏ
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNutritionZoomOpen(false)}
                      aria-label="Đóng ảnh phóng to"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
                    >
                      <X className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  </div>
                  <div className="flex max-h-[75vh] items-center justify-center overflow-auto rounded-2xl border border-black/[0.06] bg-[#F8FAF9] p-2">
                    <img
                      src={`${baseImg}product-nutrition-cutout.webp`}
                      alt="Mặt sau lon sữa Nutifood GrowPLUS+ Đỏ 900g"
                      className="max-h-[70vh] w-auto object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
