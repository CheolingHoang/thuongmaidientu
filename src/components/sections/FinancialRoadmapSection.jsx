import React, { useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  CheckCircle2,
  Minus,
  Plus,
  RotateCcw,
  TrendingUp
} from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsHighlight,
  TabsHighlightItem,
  TabsList,
  TabsTrigger
} from '@animate-ui/react/primitives/tabs';
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import {
  BUDGET_ALLOCATION,
  ESTIMATOR_ITEMS,
  PNL_SUMMARY_ROWS,
  SECTION_TAKEAWAYS
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  formatDecimalVi,
  formatMillions,
  formatNumber,
  formatROAS,
  formatVND
} from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, Reveal, useIsPrinting } from '../ui/MotionPrimitives';

const BUDGET_CHART_PALETTE = ['#136F43', '#0F294A', '#1E8C56', '#D99B26', '#C8102E'];

const COGS_PER_CAN = 295000;
const PACKAGING_PER_CAN = 4000;
const PLATFORM_FEE_RATE = 0.05;
const BASELINE_AVG_PRICE = 379000;

const BASELINE_AMOUNTS = ESTIMATOR_ITEMS.reduce((acc, item) => {
  acc[item.id] = item.defaultAmount;
  return acc;
}, {});

function BudgetSimulatorGrid() {
  const [amounts, setAmounts] = useState(BASELINE_AMOUNTS);
  const [avgPrice, setAvgPrice] = useState(BASELINE_AVG_PRICE);

  const simulation = useMemo(() => {
    const units = amounts.units ?? 420;
    const ads = amounts.ads ?? 11;
    const koc = amounts.koc ?? 6;
    const promo = amounts.promo ?? 2.96;

    const revenue = (units * avgPrice) / 1_000_000;
    const cogs = (units * COGS_PER_CAN) / 1_000_000;
    const grossProfit = revenue - cogs;
    const platformFee = revenue * PLATFORM_FEE_RATE;
    const packagingFee = (units * PACKAGING_PER_CAN) / 1_000_000;
    const totalBudget = ads + koc + promo + platformFee + packagingFee;
    const netProfit = grossProfit - totalBudget;
    const adsAndKoc = ads + koc;
    const roas = adsAndKoc > 0 ? revenue / adsAndKoc : 0;

    return {
      units,
      revenue,
      cogs,
      grossProfit,
      platformFee,
      packagingFee,
      totalBudget,
      netProfit,
      roas
    };
  }, [amounts, avgPrice]);

  const handleStepItem = (item, direction) => {
    setAmounts((prev) => {
      const nextVal = Number((prev[item.id] + direction * item.step).toFixed(2));
      const clamped = Math.min(item.max, Math.max(item.min, nextVal));
      return { ...prev, [item.id]: clamped };
    });
  };

  const handleStepPrice = (direction) => {
    setAvgPrice((prev) => Math.min(415000, Math.max(355000, prev + direction * 5000)));
  };

  const handleResetEstimator = () => {
    setAmounts(BASELINE_AMOUNTS);
    setAvgPrice(BASELINE_AVG_PRICE);
  };

  const isAtBaseline =
    ESTIMATOR_ITEMS.every((item) => amounts[item.id] === item.defaultAmount) &&
    avgPrice === BASELINE_AVG_PRICE;
  const revenueDeltaPct = Math.round(((simulation.revenue - 159.18) / 159.18) * 100);

  return (
    <Reveal y={20} className="mt-10">
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Giả lập kế hoạch shop &amp; lợi nhuận ròng
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                  Thử thay đổi sản lượng, giá bán &amp; ngân sách 3 tháng
                </h3>
              </div>

              <Button
                type="button"
                onClick={handleResetEstimator}
                disabled={isAtBaseline}
                className="no-print liquid-glass-pill inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[#0C1B14] transition-opacity hover:text-[#136F43] disabled:pointer-events-none disabled:opacity-40 sm:h-9 sm:min-h-0"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.5} />
                <span>Khôi phục mặc định</span>
              </Button>
            </div>

            <div className="mt-6 divide-y divide-black/10">
              {ESTIMATOR_ITEMS.map((item) => {
                const val = amounts[item.id];
                const canDecrease = val > item.min;
                const canIncrease = val < item.max;
                const progressRatio = Math.max(
                  0,
                  Math.min(1, (val - item.min) / (item.max - item.min))
                );
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 py-4 first:pt-0 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#0C1B14]">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-xs text-[#33453D]">
                        {item.description}
                      </div>
                      <div className="mt-2 h-[3px] w-full max-w-[220px] overflow-hidden rounded-full bg-black/[0.06]">
                        <div
                          className="h-full w-full origin-left rounded-full bg-[#136F43]/75 transition-transform duration-200"
                          style={{ transform: `scaleX(${progressRatio})` }}
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 tabular-nums">
                      <Button
                        type="button"
                        onClick={() => handleStepItem(item, -1)}
                        disabled={!canDecrease}
                        aria-label={`Giảm ${item.label}`}
                        className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 sm:h-9 sm:w-9"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Button>
                      <div className="w-24 text-center font-display text-base font-semibold text-[#136F43]">
                        {item.unit === 'lon'
                          ? `${formatNumber(val)} lon`
                          : `${formatDecimalVi(val, 2)} Tr`}
                      </div>
                      <Button
                        type="button"
                        onClick={() => handleStepItem(item, 1)}
                        disabled={!canIncrease}
                        aria-label={`Tăng ${item.label}`}
                        className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 sm:h-9 sm:w-9"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Button>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-col justify-between gap-3 pt-4 sm:flex-row sm:items-center">
                <div className="min-w-0 pr-2">
                  <div className="text-sm font-semibold text-[#0C1B14]">
                    Giá bán trung bình / lon (850g &amp; 900g)
                  </div>
                  <div className="mt-0.5 text-xs text-[#33453D]">
                    Giữa mức 369.000đ/lon 900g và 389.000đ/lon 850g (COGS cố định 295.000đ)
                  </div>
                  <div className="mt-2 h-[3px] w-full max-w-[220px] overflow-hidden rounded-full bg-black/[0.06]">
                    <div
                      className="h-full w-full origin-left rounded-full bg-[#136F43]/75 transition-transform duration-200"
                      style={{
                        transform: `scaleX(${Math.max(0, Math.min(1, (avgPrice - 355000) / (415000 - 355000)))})`
                      }}
                    />
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 tabular-nums">
                  <Button
                    type="button"
                    onClick={() => handleStepPrice(-1)}
                    disabled={avgPrice <= 355000}
                    aria-label="Giảm giá bán trung bình"
                    className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 sm:h-9 sm:w-9"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Button>
                  <div className="w-24 text-center font-display text-base font-semibold text-[#0C1B14]">
                    {formatVND(avgPrice)}
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleStepPrice(1)}
                    disabled={avgPrice >= 415000}
                    aria-label="Tăng giá bán trung bình"
                    className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 sm:h-9 sm:w-9"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Button>
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </div>

        <div className="lg:col-span-5">
          <div className="nutifood-brand-panel print-avoid-break flex h-full flex-col justify-between rounded-[22px] p-6 text-white sm:p-8">
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100">
                <span>Kết quả giả lập theo công thức Phần 8</span>
                <TrendingUp className="h-4 w-4 text-[#FFCD00]" strokeWidth={1.5} />
              </div>

              <div className="mt-4">
                <div className="text-xs text-emerald-100">
                  Doanh thu 3 tháng dự kiến
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                  <SlidingNumber
                    number={Number(simulation.revenue.toFixed(2))}
                    decimalPlaces={2}
                    decimalSeparator=","
                    thousandSeparator="."
                    transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                    initiallyStable
                  />
                  <span className="text-xl text-emerald-100">Tr VNĐ</span>
                </div>
                {isAtBaseline ? (
                  <span className="mt-2.5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-emerald-100">
                    Đúng bộ số liệu chuẩn Phần 8 &amp; Phần 9
                  </span>
                ) : (
                  <span className="mt-2.5 inline-flex items-center rounded-full border border-[#FFCD00]/40 bg-[#FFCD00]/20 px-3 py-1 text-[11px] font-semibold text-[#FFCD00] tabular-nums">
                    {revenueDeltaPct >= 0 ? '+' : ''}
                    {revenueDeltaPct}% so với kế hoạch gốc 159,18 Tr
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Tổng VH &amp; MKT (tự cộng phí sàn 5% &amp; 4K/lon)</span>
                  <span className="font-display text-base font-semibold text-white">
                    {formatDecimalVi(simulation.totalBudget, 2)} Tr VNĐ
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Lợi nhuận gộp (sau COGS 295K/lon)</span>
                  <span className="font-display text-base font-semibold text-white">
                    {formatDecimalVi(simulation.grossProfit, 2)} Tr VNĐ
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Lợi nhuận ròng ước tính</span>
                  <span
                    className={`font-display text-base font-semibold ${
                      simulation.netProfit >= 0 ? 'text-[#FFCD00]' : 'text-rose-200'
                    }`}
                  >
                    {formatDecimalVi(simulation.netProfit, 2)} Tr VNĐ
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">ROAS (Doanh thu / Ads &amp; KOC)</span>
                  <span className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-white">
                    <span>{formatROAS(simulation.roas)}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFCD00]" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4 text-[11px] leading-relaxed text-emerald-100">
              Mặc định: 420 lon &middot; 379.000đ/lon &rarr; 159,18 Tr VNĐ &middot; VH &amp; MKT 29,60 Tr &middot; Lãi ròng 5,68 Tr VNĐ (ROAS 9,36x).
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function FinancialRoadmapSection() {
  const content = useSiteContent();
  const monthlyForecast = content.monthlyForecast;
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState(null);
  const [hoveredSliceIdx, setHoveredSliceIdx] = useState(null);

  const revChartRef = useRef(null);
  const budgetChartRef = useRef(null);
  const isRevInView = useInView(revChartRef, { once: true, amount: 0.2 });
  const isBudgetInView = useInView(budgetChartRef, { once: true, amount: 0.2 });

  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skipMotion = reduce || isPrinting;
  const barTransition = skipMotion
    ? { duration: 0 }
    : { duration: 1.3, ease: EDITORIAL_EASE };
  const donutTransition = skipMotion
    ? { duration: 0 }
    : { duration: 1.35, ease: EDITORIAL_EASE };

  const showRevBars = isRevInView || skipMotion;
  const showDonut = isBudgetInView || skipMotion;

  const rawMaxVal = Math.max(
    80,
    ...monthlyForecast.map((m) =>
      Math.max(Number(m.revenue) || 0, Number(m.marketing) || 0, Number(m.profit) || 0)
    )
  );
  const maxRev = Math.ceil(rawMaxVal / 20) * 20;
  const chartBaseY = 230;
  const maxBarH = 166;
  const monthCenters = [112, 294, 476];
  const tickStep = maxRev / 4;
  const gridTicks = [tickStep, tickStep * 2, tickStep * 3, maxRev];
  const totalProfit = monthlyForecast.reduce((s, m) => s + (Number(m.profit) || 0), 0);
  const totalRevenue = monthlyForecast.reduce((s, m) => s + (Number(m.revenue) || 0), 0);
  const totalBudget = BUDGET_ALLOCATION.reduce((s, item) => s + item.amount, 0);
  const adsKocTotal = BUDGET_ALLOCATION[0].amount + BUDGET_ALLOCATION[2].amount;
  const adsKocShare = totalBudget > 0 ? (adsKocTotal / totalBudget) * 100 : 0;

  const donutRadius = 66;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let runningShare = 0;
  const donutSlices = BUDGET_ALLOCATION.map((item, idx) => {
    const startPct = runningShare;
    runningShare += item.share;
    const segLen = (item.share / 100) * donutCircumference;
    const angle = -90 + startPct * 3.6;
    const strokeColor = BUDGET_CHART_PALETTE[idx % BUDGET_CHART_PALETTE.length];
    return {
      ...item,
      segLen,
      angle,
      strokeColor
    };
  });

  const activeChartMonth =
    monthlyForecast[
      Math.min(hoveredMonthIdx ?? Math.min(2, monthlyForecast.length - 1), monthlyForecast.length - 1)
    ] || monthlyForecast[0];
  const activeDonutSlice =
    hoveredSliceIdx !== null ? donutSlices[hoveredSliceIdx] : null;

  return (
    <section
      id="section-05"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
      style={{ borderTop: '1px solid var(--hairline)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-56 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(19, 111, 67, 0.22) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal y={16}>
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
            <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 05</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
            />
            <span>Phần 8 · Kế hoạch 3 tháng &amp; Ngân sách (Huỳnh Nghĩa Hiếu)</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
              Tăng trưởng từng tháng.
              <br />
              Minh bạch từng đồng ngân sách.
            </h2>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#33453D]">
              ROAS (doanh thu trên mỗi đồng quảng cáo) · COGS (giá vốn hàng bán): 295.000đ/lon.
            </p>
          </div>

          <div className="mt-5 max-w-3xl rounded-2xl border border-[#C8102E]/15 border-l-4 border-l-[#C8102E] bg-white/80 px-5 py-3.5 text-[15px] leading-relaxed text-[#0C1B14] shadow-sm backdrop-blur-sm">
            <span className="font-semibold text-[#C8102E]">Kết luận chính: </span>
            {SECTION_TAKEAWAYS['section-05']}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[12px]">
            <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-3 py-1 font-semibold text-[#8A5A00]">
              Giả định mô hình: Giá TB 379K · COGS 295K · Phí sàn 5% · Đóng gói 4K/lon
            </span>
            <span className="rounded-full border border-[#C8102E]/25 bg-[#FEF2F4] px-3 py-1 font-semibold text-[#C8102E]">
              Mục tiêu 3 tháng: 420 lon · 159,18 Tr DT · 5,68 Tr lãi ròng
            </span>
          </div>
        </Reveal>

        <Reveal y={20} className="mt-12">
        <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
          <Tabs defaultValue={monthlyForecast[0]?.month || 'Tháng 1'}>
            <div className="flex flex-col gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Lộ trình triển khai 3 tháng
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                  Mục tiêu &amp; đầu việc trọng tâm theo từng tháng
                </h3>
              </div>

              <div className="no-print">
                <TabsHighlight className="inset-0 rounded-full bg-[#136F43] shadow-sm">
                  <TabsList className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md lg:inline-flex lg:w-auto">
                    {monthlyForecast.map((m) => (
                      <TabsHighlightItem key={m.month} value={m.month}>
                        <TabsTrigger
                          value={m.month}
                          onClick={(e) =>
                            e.currentTarget.scrollIntoView({
                              behavior: 'smooth',
                              inline: 'center',
                              block: 'nearest'
                            })
                          }
                          className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px]"
                        >
                          {m.month} &middot; {m.phase}
                        </TabsTrigger>
                      </TabsHighlightItem>
                    ))}
                  </TabsList>
                </TabsHighlight>
              </div>
            </div>

            <TabsContents className="mt-6">
              {monthlyForecast.map((m) => (
                <TabsContent key={m.month} value={m.month} className="px-1.5 py-1.5">
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="liquid-glass-inset rounded-2xl p-5">
                        <div className="text-xs font-semibold text-[#136F43]">
                          Trọng tâm {m.month}
                        </div>
                        <p className="mt-1.5 font-display text-base font-semibold text-[#0C1B14]">
                          {m.focus}
                        </p>

                        <div
                          className="mt-5 grid grid-cols-2 gap-4 pt-4 tabular-nums"
                          style={{ borderTop: '1px solid var(--hairline)' }}
                        >
                          <div>
                            <div className="text-[11px] text-[#33453D]">Doanh thu</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#136F43]">
                              {formatDecimalVi(m.revenue, 2)} Tr
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#33453D]">Sản lượng</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#0C1B14]">
                              {formatNumber(m.orders)} lon
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#33453D]">Giá bán TB / lon</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#0C1B14]">
                              {formatVND(m.aov)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#33453D]">Lãi ròng</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#C8102E]">
                              {formatDecimalVi(m.profit, 2)} Tr
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="liquid-glass-inset flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]">
                            Đầu việc hành động {m.month}
                          </div>
                          <ul className="mt-4 space-y-3.5">
                            {m.milestones.map((ms) => (
                              <li
                                key={ms}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[#0C1B14]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#136F43]"
                                  strokeWidth={1.5}
                                />
                                <span>{ms}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div
                          className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-[#33453D] tabular-nums"
                          style={{ borderTop: '1px solid var(--hairline)' }}
                        >
                          <span>Tổng VH &amp; MKT: {formatMillions(m.marketing)}</span>
                          <span className="font-semibold text-[#136F43]">
                            Biên lợi nhuận gộp trước MKT: 22,2%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </TabsContents>
          </Tabs>
        </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#33453D]">
                    Tăng trưởng doanh thu &amp; lợi nhuận ròng 3 tháng
                  </div>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14] sm:text-lg">
                    Doanh thu tăng từ 30,32 Tr lên 75,80 Tr VNĐ, lợi nhuận ròng tăng 4 lần từ 0,82 Tr lên 3,30 Tr VNĐ.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3 py-1 text-xs font-semibold text-[#136F43]">
                  Đơn vị: Triệu VNĐ
                </span>
              </div>

              <div ref={revChartRef} className="mt-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/75 bg-[#EAF5EF]/55 px-3.5 py-2 text-[11px] backdrop-blur-sm tabular-nums">
                  <span className="font-semibold text-[#136F43]">
                    {hoveredMonthIdx !== null ? 'Đang xem:' : 'Tiêu điểm:'}{' '}
                    {activeChartMonth.month}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[#0C1B14]">
                    <span>DT {formatDecimalVi(activeChartMonth.revenue, 2)} Tr</span>
                    <span>VH &amp; MKT {formatDecimalVi(activeChartMonth.marketing, 2)} Tr</span>
                    <span className="font-semibold text-[#C8102E]">
                      Lãi ròng {formatDecimalVi(activeChartMonth.profit, 2)} Tr
                    </span>
                    <span className="font-semibold text-[#136F43]">
                      {formatNumber(activeChartMonth.orders)} lon
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 572 282"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Biểu đồ doanh thu, chi phí vận hành và lợi nhuận ròng theo 3 tháng"
                >
                  <defs>
                    {monthlyForecast.map((m, idx) => {
                      const cx = monthCenters[idx];
                      const revH = Math.round(((Number(m.revenue) || 0) / maxRev) * maxBarH);
                      const mktH = Math.max(
                        12,
                        Math.round(((Number(m.marketing) || 0) / maxRev) * maxBarH)
                      );
                      const profH = Math.max(
                        8,
                        Math.round(((Number(m.profit) || 0) / maxRev) * maxBarH)
                      );
                      return (
                        <React.Fragment key={m.month}>
                          <clipPath id={`rev-clip-${idx}`}>
                            <rect
                              x={cx - 56}
                              y={chartBaseY - revH}
                              width="34"
                              height={revH}
                              rx="8"
                            />
                          </clipPath>
                          <clipPath id={`mkt-clip-${idx}`}>
                            <rect
                              x={cx - 17}
                              y={chartBaseY - mktH}
                              width="34"
                              height={mktH}
                              rx="8"
                            />
                          </clipPath>
                          <clipPath id={`prof-clip-${idx}`}>
                            <rect
                              x={cx + 22}
                              y={chartBaseY - profH}
                              width="34"
                              height={profH}
                              rx="8"
                            />
                          </clipPath>
                        </React.Fragment>
                      );
                    })}
                  </defs>

                  {gridTicks.map((tick) => {
                    const gridY = chartBaseY - (tick / maxRev) * maxBarH;
                    return (
                      <g key={tick}>
                        <line
                          x1="42"
                          y1={gridY}
                          x2="554"
                          y2={gridY}
                          stroke="rgba(12,27,20,0.07)"
                          strokeWidth="1"
                          strokeDasharray="3 4"
                        />
                        <text
                          x="12"
                          y={gridY + 3.5}
                          fill="#33453D"
                          fontSize="10"
                          fontWeight="400"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {formatDecimalVi(tick, 0)}
                        </text>
                      </g>
                    );
                  })}

                  <line
                    x1="42"
                    y1={chartBaseY}
                    x2="554"
                    y2={chartBaseY}
                    stroke="rgba(12,27,20,0.12)"
                    strokeWidth="1"
                  />

                  {monthlyForecast.map((m, idx) => {
                    const cx = monthCenters[idx];
                    const revH = Math.round(((Number(m.revenue) || 0) / maxRev) * maxBarH);
                    const mktH = Math.max(
                      12,
                      Math.round(((Number(m.marketing) || 0) / maxRev) * maxBarH)
                    );
                    const profH = Math.max(
                      8,
                      Math.round(((Number(m.profit) || 0) / maxRev) * maxBarH)
                    );
                    const isDimmed =
                      hoveredMonthIdx !== null && hoveredMonthIdx !== idx;

                    const bars = [
                      {
                        clipId: `rev-clip-${idx}`,
                        x: cx - 56,
                        h: revH,
                        val: m.revenue,
                        fill: '#136F43',
                        capFill: '#0B4D2E',
                        labelFill: '#136F43'
                      },
                      {
                        clipId: `mkt-clip-${idx}`,
                        x: cx - 17,
                        h: mktH,
                        val: m.marketing,
                        fill: '#8CCCAE',
                        capFill: '#1E8C56',
                        labelFill: '#33453D'
                      },
                      {
                        clipId: `prof-clip-${idx}`,
                        x: cx + 22,
                        h: profH,
                        val: m.profit,
                        fill: '#C8102E',
                        capFill: '#9F0D24',
                        labelFill: '#C8102E'
                      }
                    ];

                    return (
                      <g
                        key={m.month}
                        role="button"
                        tabIndex={0}
                        aria-label={`${m.month}: Doanh thu ${formatDecimalVi(m.revenue, 2)} triệu, VH & MKT ${formatDecimalVi(m.marketing, 2)} triệu, Lãi ròng ${formatDecimalVi(m.profit, 2)} triệu`}
                        aria-pressed={hoveredMonthIdx === idx}
                        className="cursor-pointer focus:outline-none"
                        style={{
                          opacity: isDimmed ? 0.45 : 1,
                          transition: 'opacity 180ms ease'
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setHoveredMonthIdx(idx);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === 'mouse') setHoveredMonthIdx(null);
                        }}
                        onClick={() =>
                          setHoveredMonthIdx((prev) => (prev === idx ? null : idx))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setHoveredMonthIdx((prev) => (prev === idx ? null : idx));
                          }
                        }}
                      >
                        <rect
                          x={cx - 72}
                          y={24}
                          width="144"
                          height={chartBaseY - 24}
                          fill="transparent"
                        />

                        {bars.map((bar, bIdx) => (
                          <React.Fragment key={bar.clipId}>
                            <g clipPath={`url(#${bar.clipId})`}>
                              <motion.g
                                initial={{
                                  transform: skipMotion
                                    ? 'translateY(0px)'
                                    : `translateY(${bar.h}px)`
                                }}
                                animate={{
                                  transform: showRevBars
                                    ? 'translateY(0px)'
                                    : `translateY(${bar.h}px)`
                                }}
                                transition={{
                                  ...barTransition,
                                  delay: skipMotion ? 0 : idx * 0.2 + bIdx * 0.08
                                }}
                              >
                                <rect
                                  x={bar.x}
                                  y={chartBaseY - bar.h}
                                  width="34"
                                  height={bar.h}
                                  rx="8"
                                  fill={bar.fill}
                                />
                                <rect
                                  x={bar.x}
                                  y={chartBaseY - bar.h}
                                  width="34"
                                  height="3"
                                  fill={bar.capFill}
                                />
                              </motion.g>
                            </g>

                            <motion.text
                              x={bar.x + 17}
                              y={chartBaseY - bar.h - 8}
                              textAnchor="middle"
                              fill={bar.labelFill}
                              fontSize="10.5"
                              fontWeight="600"
                              fontFamily="'Plus Jakarta Sans', sans-serif"
                              initial={{ opacity: skipMotion ? 1 : 0 }}
                              animate={{ opacity: showRevBars ? 1 : 0 }}
                              transition={{
                                duration: skipMotion ? 0 : 0.5,
                                delay: skipMotion ? 0 : 0.35 + idx * 0.2 + bIdx * 0.08,
                                ease: EDITORIAL_EASE
                              }}
                            >
                              {formatDecimalVi(bar.val, 2)}
                            </motion.text>
                          </React.Fragment>
                        ))}

                        <text
                          x={cx}
                          y={chartBaseY + 20}
                          textAnchor="middle"
                          fill="#0C1B14"
                          fontSize="13"
                          fontWeight="600"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {m.month}
                        </text>
                        <text
                          x={cx}
                          y={chartBaseY + 37}
                          textAnchor="middle"
                          fill="#33453D"
                          fontSize="11"
                          fontWeight="400"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {formatNumber(m.orders)} lon &middot; ROAS {formatROAS(m.roas)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-[#33453D]"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#136F43]" />
                    <span>Doanh thu</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#8CCCAE]" />
                    <span>Tổng VH &amp; MKT</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#C8102E]" />
                    <span>Lợi nhuận ròng</span>
                  </span>
                </div>
                <span className="font-semibold text-[#0C1B14] tabular-nums">
                  Tổng lãi ròng: {formatMillions(totalProfit)}
                </span>
              </div>
            </LiquidGlassCard>
          </div>

          <div className="lg:col-span-5">
            <LiquidGlassCard interactive={false} className="print-avoid-break flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#33453D]">
                  Phân bổ ngân sách VH &amp; Marketing (chưa tính COGS)
                </div>
                <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14]">
                  Ưu tiên {formatDecimalVi(adsKocShare, 1)}% ngân sách ({formatDecimalVi(adsKocTotal, 1)} Tr VNĐ) cho Quảng cáo sàn và KOC/Video tạo đơn trực tiếp.
                </p>

                <div ref={budgetChartRef} className="mt-5 flex justify-center">
                  <svg
                    viewBox="0 0 190 190"
                    className="h-44 w-44"
                    role="img"
                    aria-label="Biểu đồ tròn phân bổ ngân sách vận hành và marketing 29,6 triệu VNĐ"
                  >
                    <circle
                      cx="95"
                      cy="95"
                      r={donutRadius}
                      fill="none"
                      stroke="rgba(19, 111, 67, 0.08)"
                      strokeWidth="22"
                    />

                    {donutSlices.map((slice, idx) => {
                      const isActiveSlice = hoveredSliceIdx === idx;
                      const isDimSlice =
                        hoveredSliceIdx !== null && hoveredSliceIdx !== idx;
                      return (
                        <motion.circle
                          key={slice.name}
                          cx="95"
                          cy="95"
                          r={donutRadius}
                          fill="none"
                          stroke={slice.strokeColor}
                          strokeWidth={isActiveSlice ? 25 : 22}
                          strokeDasharray={`${Math.max(0, slice.segLen - 2)} ${donutCircumference}`}
                          transform={`rotate(${slice.angle} 95 95)`}
                          style={{
                            opacity: isDimSlice ? 0.45 : 1,
                            transition: 'stroke-width 180ms ease, opacity 180ms ease'
                          }}
                          className="cursor-pointer"
                          onPointerEnter={(e) => {
                            if (e.pointerType === 'mouse') setHoveredSliceIdx(idx);
                          }}
                          onPointerLeave={(e) => {
                            if (e.pointerType === 'mouse') setHoveredSliceIdx(null);
                          }}
                          onClick={() =>
                            setHoveredSliceIdx((prev) => (prev === idx ? null : idx))
                          }
                          initial={{
                            strokeDashoffset: skipMotion ? 0 : slice.segLen
                          }}
                          animate={{
                            strokeDashoffset: showDonut ? 0 : slice.segLen
                          }}
                          transition={{
                            ...donutTransition,
                            delay: skipMotion ? 0 : idx * 0.16
                          }}
                        />
                      );
                    })}

                    <text
                      x="95"
                      y="91"
                      textAnchor="middle"
                      fill="#0C1B14"
                      fontSize="21"
                      fontWeight="600"
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                    >
                      {activeDonutSlice
                        ? `${formatDecimalVi(activeDonutSlice.amount, 2)} Tr`
                        : `${formatDecimalVi(totalBudget, 1)} Tr`}
                    </text>
                    <text
                      x="95"
                      y="110"
                      textAnchor="middle"
                      fill="#33453D"
                      fontSize="11"
                      fontWeight="400"
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                    >
                      {activeDonutSlice
                        ? `${formatDecimalVi(activeDonutSlice.share, 1)}% ngân sách`
                        : `${formatDecimalVi(totalRevenue > 0 ? (totalBudget / totalRevenue) * 100 : 0, 1)}% doanh thu`}
                    </text>
                  </svg>
                </div>
              </div>

              <div
                className="mt-4 divide-y divide-black/10 pt-2"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                {donutSlices.map((item, idx) => (
                  <div
                    key={item.name}
                    role="button"
                    tabIndex={0}
                    aria-pressed={hoveredSliceIdx === idx}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHoveredSliceIdx(idx);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') setHoveredSliceIdx(null);
                    }}
                    onClick={() =>
                      setHoveredSliceIdx((prev) => (prev === idx ? null : idx))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setHoveredSliceIdx((prev) => (prev === idx ? null : idx));
                      }
                    }}
                    className={`-mx-2.5 flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs transition-colors sm:min-h-0 ${
                      hoveredSliceIdx === idx ? 'bg-[#EAF5EF]/75' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[#0C1B14]">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.strokeColor }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <div className="shrink-0 font-semibold text-[#0C1B14] tabular-nums">
                      {formatDecimalVi(item.share, 1)}% &middot; {formatDecimalVi(item.amount, 2)} Tr
                    </div>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
        </Reveal>

        {/* Bảng dự toán P&L chi tiết 3 tháng (Phần 8 & 9.4) */}
        <Reveal y={20} className="mt-8">
          <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
            <div className="flex flex-col justify-between gap-2 px-6 py-6 sm:flex-row sm:items-end sm:px-8">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Dự toán kết quả kinh doanh (P&amp;L) · Phần 8 &amp; 9.4
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                  Chi tiết doanh thu, giá vốn, chi phí vận hành &amp; lợi nhuận ròng
                </h3>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#8A5A00]">
                  Hòa vốn &amp; lãi dương ngay Tháng 1
                </span>
                <span className="text-[11px] font-semibold text-[#136F43] md:hidden">
                  Vuốt ngang xem đủ 6 cột &rarr;
                </span>
              </div>
            </div>
            <div className="overflow-x-auto" style={{ borderTop: '1px solid var(--hairline)' }}>
              <table className="w-full min-w-[700px] text-left text-[13.5px] tabular-nums">
                <thead>
                  <tr
                    className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                    style={{ borderBottom: '1px solid var(--hairline)' }}
                  >
                    <th className="px-6 py-3 sm:px-8">Hạng mục</th>
                    <th className="px-4 py-3 text-right">Tháng 1</th>
                    <th className="px-4 py-3 text-right">Tháng 2</th>
                    <th className="px-4 py-3 text-right">Tháng 3</th>
                    <th className="px-4 py-3 text-right">Tổng 3 tháng</th>
                    <th className="px-6 py-3 text-right sm:pr-8">% Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {PNL_SUMMARY_ROWS.map((row) => (
                    <tr
                      key={row.label}
                      className={
                        row.highlight === 'profit'
                          ? 'bg-[#FEF2F4] font-semibold text-[#C8102E]'
                          : row.highlight === 'revenue'
                            ? 'bg-white/75 font-semibold text-[#0C1B14]'
                            : 'bg-white/20 text-[#33453D]'
                      }
                      style={{ borderBottom: '1px solid var(--hairline)' }}
                    >
                      <td className="px-6 py-3 text-[#0C1B14] sm:px-8">{row.label}</td>
                      <td className="px-4 py-3 text-right">{row.m1}</td>
                      <td className="px-4 py-3 text-right">{row.m2}</td>
                      <td className="px-4 py-3 text-right">{row.m3}</td>
                      <td className="px-4 py-3 text-right font-semibold">{row.total}</td>
                      <td className="px-6 py-3 text-right sm:pr-8">{row.pct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-[#F4FAF6]/80 px-6 py-4 text-xs leading-relaxed text-[#33453D] sm:px-8">
              <strong className="font-semibold text-[#0C1B14]">Nhận xét:</strong> Tháng 1 lợi nhuận ròng còn mỏng (820.000đ) vì gian hàng mới ưu tiên chi phí quảng cáo và voucher kéo khách, tạo đánh giá. Sang Tháng 2–3, khi đã có độ tin cậy và khách mua lại theo chu kỳ dùng sữa 3–4 tuần/lon, lợi nhuận ròng tăng mạnh lên 3.300.000đ vào Tháng 3.
            </div>
          </LiquidGlassCard>
        </Reveal>

        <BudgetSimulatorGrid />
      </div>
    </section>
  );
}
