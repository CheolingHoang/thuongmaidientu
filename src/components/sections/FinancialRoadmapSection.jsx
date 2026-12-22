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
  ESTIMATOR_ITEMS
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  formatNumber,
  formatROAS,
  formatVND
} from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, Reveal, useIsPrinting } from '../ui/MotionPrimitives';

const BUDGET_CHART_PALETTE = ['#136F43', '#1E8C56', '#FFCD00', '#C8102E'];

const ITEM_WEIGHTS = {
  ads: 1.08,
  koc: 1.04,
  promo: 0.92,
  live: 0.85
};

const BASELINE_AMOUNTS = ESTIMATOR_ITEMS.reduce((acc, item) => {
  acc[item.id] = item.defaultAmount;
  return acc;
}, {});

const BASELINE_WEIGHTED = ESTIMATOR_ITEMS.reduce(
  (sum, item) => sum + item.defaultAmount * ITEM_WEIGHTS[item.id],
  0
);

const BASELINE_AOV = 480000;

function BudgetSimulatorGrid() {
  const [amounts, setAmounts] = useState(BASELINE_AMOUNTS);
  const [aov, setAov] = useState(BASELINE_AOV);

  const simulation = useMemo(() => {
    const totalBudget = Object.values(amounts).reduce((s, v) => s + v, 0);
    const currentWeighted = ESTIMATOR_ITEMS.reduce(
      (sum, item) => sum + (amounts[item.id] ?? 0) * ITEM_WEIGHTS[item.id],
      0
    );
    const projectedRevenue = Math.round(
      1850 *
        (currentWeighted / BASELINE_WEIGHTED) *
        (1 + ((aov - BASELINE_AOV) / BASELINE_AOV) * 0.15)
    );
    const projectedOrders = Math.round((projectedRevenue * 1000000) / aov);
    const projectedProfit = Math.round(projectedRevenue * 0.36 - totalBudget);
    const projectedRoas = totalBudget > 0 ? projectedRevenue / totalBudget : 0;

    return {
      totalBudget,
      projectedRevenue,
      projectedOrders,
      projectedProfit,
      projectedRoas
    };
  }, [amounts, aov]);

  const handleStepItem = (item, direction) => {
    setAmounts((prev) => {
      const nextVal = prev[item.id] + direction * item.step;
      const clamped = Math.min(item.max, Math.max(item.min, nextVal));
      return { ...prev, [item.id]: clamped };
    });
  };

  const handleStepAov = (direction) => {
    setAov((prev) => Math.min(650000, Math.max(380000, prev + direction * 10000)));
  };

  const handleResetEstimator = () => {
    setAmounts(BASELINE_AMOUNTS);
    setAov(BASELINE_AOV);
  };

  const isBillion = simulation.projectedRevenue >= 1000;
  const revenueDisplayNum = isBillion
    ? Number((simulation.projectedRevenue / 1000).toFixed(2))
    : simulation.projectedRevenue;

  const isAtBaseline =
    ESTIMATOR_ITEMS.every((item) => amounts[item.id] === item.defaultAmount) &&
    aov === BASELINE_AOV;
  const revenueDeltaPct = Math.round(
    ((simulation.projectedRevenue - 1850) / 1850) * 100
  );

  return (
    <Reveal y={20} className="mt-10">
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Giả lập ngân sách &amp; ROAS
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                  Điều chỉnh phân bổ đầu tư 3 tháng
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
                      <div className="mt-0.5 text-xs text-[#465950]">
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
                        className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 disabled:hover:border-white/80 disabled:hover:bg-white/70 disabled:hover:text-[#0C1B14] sm:h-9 sm:w-9"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Button>
                      <div className="w-24 text-center font-display text-base font-semibold text-[#136F43]">
                        {val} Tr
                      </div>
                      <Button
                        type="button"
                        onClick={() => handleStepItem(item, 1)}
                        disabled={!canIncrease}
                        aria-label={`Tăng ${item.label}`}
                        className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 disabled:hover:border-white/80 disabled:hover:bg-white/70 disabled:hover:text-[#0C1B14] sm:h-9 sm:w-9"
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
                    Giá trị đơn hàng trung bình (AOV mục tiêu)
                  </div>
                  <div className="mt-0.5 text-xs text-[#465950]">
                    Đẩy combo 2 Thùng &amp; Thùng 180ml để nâng AOV vượt 480.000đ
                  </div>
                  <div className="mt-2 h-[3px] w-full max-w-[220px] overflow-hidden rounded-full bg-black/[0.06]">
                    <div
                      className="h-full w-full origin-left rounded-full bg-[#136F43]/75 transition-transform duration-200"
                      style={{
                        transform: `scaleX(${Math.max(0, Math.min(1, (aov - 380000) / (650000 - 380000)))})`
                      }}
                    />
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 tabular-nums">
                  <Button
                    type="button"
                    onClick={() => handleStepAov(-1)}
                    disabled={aov <= 380000}
                    aria-label="Giảm AOV"
                    className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 disabled:hover:border-white/80 disabled:hover:bg-white/70 disabled:hover:text-[#0C1B14] sm:h-9 sm:w-9"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Button>
                  <div className="w-24 text-center font-display text-base font-semibold text-[#0C1B14]">
                    {formatVND(aov)}
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleStepAov(1)}
                    disabled={aov >= 650000}
                    aria-label="Tăng AOV"
                    className="no-print flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#0C1B14] backdrop-blur-sm transition-colors hover:border-[#136F43] hover:bg-[#EAF5EF] hover:text-[#136F43] disabled:opacity-35 disabled:hover:border-white/80 disabled:hover:bg-white/70 disabled:hover:text-[#0C1B14] sm:h-9 sm:w-9"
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
                <span>Kết quả giả lập tức thì</span>
                <TrendingUp className="h-4 w-4 text-[#FFCD00]" strokeWidth={1.5} />
              </div>

              <div className="mt-4">
                <div className="text-xs text-emerald-100">
                  Doanh thu 3 tháng dự kiến
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                  <SlidingNumber
                    key={isBillion ? 'ty' : 'tr'}
                    number={revenueDisplayNum}
                    decimalPlaces={isBillion ? 2 : 0}
                    decimalSeparator=","
                    thousandSeparator="."
                    transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                    initiallyStable
                  />
                  <span className="text-xl text-emerald-100">
                    {isBillion ? 'Tỷ VNĐ' : 'Tr VNĐ'}
                  </span>
                </div>
                {isAtBaseline ? (
                  <span className="mt-2.5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-emerald-100">
                    Kế hoạch chuẩn mặc định
                  </span>
                ) : (
                  <span className="mt-2.5 inline-flex items-center rounded-full border border-[#FFCD00]/40 bg-[#FFCD00]/20 px-3 py-1 text-[11px] font-semibold text-[#FFCD00] tabular-nums">
                    {revenueDeltaPct >= 0 ? '+' : ''}
                    {revenueDeltaPct}% so với mục tiêu gốc 1,85 Tỷ
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Tổng ngân sách Marketing</span>
                  <span className="font-display text-base font-semibold text-white">
                    <SlidingNumber
                      number={simulation.totalBudget}
                      thousandSeparator="."
                      transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                      initiallyStable
                    />{' '}
                    Tr VNĐ
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Số đơn hàng dự kiến</span>
                  <span className="font-display text-base font-semibold text-white">
                    <SlidingNumber
                      number={simulation.projectedOrders}
                      thousandSeparator="."
                      transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                      initiallyStable
                    />{' '}
                    đơn
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">Lợi nhuận ròng sau MKT (Biên 36%)</span>
                  <span className="font-display text-base font-semibold text-white">
                    <SlidingNumber
                      number={simulation.projectedProfit}
                      thousandSeparator="."
                      transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                      initiallyStable
                    />{' '}
                    Tr VNĐ
                  </span>
                </div>

                <div className="liquid-glass-dark flex items-center justify-between rounded-2xl px-4 py-3 text-xs tabular-nums">
                  <span className="text-emerald-100">ROAS toàn chiến dịch</span>
                  <span className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-white">
                    <SlidingNumber
                      number={Number(simulation.projectedRoas.toFixed(2))}
                      decimalPlaces={2}
                      decimalSeparator=","
                      transition={{ stiffness: 120, damping: 20, mass: 0.6 }}
                      initiallyStable
                    />
                    <span>x</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFCD00]" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-4 text-[11px] leading-relaxed text-emerald-100">
              Mức chuẩn kế hoạch: 440 Tr VNĐ &middot; AOV 480.000đ &rarr; 1,85 Tỷ VNĐ &middot; 3.854 đơn &middot; Lãi ròng 226 Tr &middot; ROAS 4,20x.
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

  const maxRev = Math.max(
    800,
    ...monthlyForecast.map((m) => Math.max(m.revenue || 0, m.marketing || 0, m.profit || 0))
  );
  const chartBaseY = 230;
  const maxBarH = 166;
  const monthCenters = [112, 294, 476];
  const tickStep = Math.round(maxRev / 4);
  const gridTicks = [tickStep, tickStep * 2, tickStep * 3, maxRev];
  const totalProfit = monthlyForecast.reduce((s, m) => s + (Number(m.profit) || 0), 0);

  const donutRadius = 66;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let runningShare = 0;
  const donutSlices = BUDGET_ALLOCATION.map((item, idx) => {
    const startPct = runningShare;
    runningShare += item.share;
    const segLen = (item.share / 100) * donutCircumference;
    const angle = -90 + startPct * 3.6;
    const strokeColor = BUDGET_CHART_PALETTE[idx] || '#136F43';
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
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465950]">
            <span className="shrink-0 whitespace-nowrap text-[#136F43]">/ 05</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#136F43]/35 align-middle"
            />
            <span>Lộ trình &amp; Tài chính 3 tháng</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
              Tăng tốc từng tháng.
              <br />
              Minh bạch từng đồng ngân sách.
            </h2>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#465950]">
              Kế hoạch 90 ngày chia thành 3 chặng tối ưu hóa ROAS, tổng hợp dòng tiền dự kiến 1,85 Tỷ VNĐ cùng công cụ giả lập ngân sách trực tiếp.
            </p>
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
                          className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold text-[#465950] transition-colors data-[state=active]:text-white sm:min-h-[36px]"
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
                            <div className="text-[11px] text-[#465950]">Doanh thu</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#136F43]">
                              {m.revenue} Tr
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#465950]">Đơn hàng</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#0C1B14]">
                              {formatNumber(m.orders)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#465950]">Giá trị đơn (AOV)</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#0C1B14]">
                              {formatVND(m.aov)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] text-[#465950]">ROAS / Lãi ròng</div>
                            <div className="mt-0.5 font-display text-xl font-semibold text-[#C8102E]">
                              {formatROAS(m.roas)} &middot; {m.profit} Tr
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="liquid-glass-inset flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#465950]">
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
                          className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-[#465950] tabular-nums"
                          style={{ borderTop: '1px solid var(--hairline)' }}
                        >
                          <span>Ngân sách MKT: {m.marketing} Tr VNĐ</span>
                          <span className="font-semibold text-[#136F43]">
                            Biên lợi nhuận gộp trước MKT: 36%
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
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#465950]">
                    Tăng trưởng doanh thu &amp; hiệu quả 3 tháng
                  </div>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14] sm:text-lg">
                    Doanh thu tăng gấp đôi từ 400 Tr lên 800 Tr VNĐ, đồng thời ROAS cải thiện từ 3,64x lên 4,57x.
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
                    <span>Doanh thu {activeChartMonth.revenue} Tr</span>
                    <span>MKT {activeChartMonth.marketing} Tr</span>
                    <span className="font-semibold text-[#C8102E]">
                      Lãi ròng {activeChartMonth.profit} Tr
                    </span>
                    <span className="font-semibold text-[#136F43]">
                      ROAS {formatROAS(activeChartMonth.roas)}
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 572 282"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Biểu đồ doanh thu, ngân sách marketing và lợi nhuận ròng theo 3 tháng"
                >
                  <defs>
                    {monthlyForecast.map((m, idx) => {
                      const cx = monthCenters[idx];
                      const revH = Math.round((m.revenue / maxRev) * maxBarH);
                      const mktH = Math.max(
                        18,
                        Math.round((m.marketing / maxRev) * maxBarH)
                      );
                      const profH = Math.max(
                        14,
                        Math.round((m.profit / maxRev) * maxBarH)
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
                          fill="#465950"
                          fontSize="10"
                          fontWeight="400"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {tick}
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
                    const revH = Math.round((m.revenue / maxRev) * maxBarH);
                    const mktH = Math.max(
                      18,
                      Math.round((m.marketing / maxRev) * maxBarH)
                    );
                    const profH = Math.max(
                      14,
                      Math.round((m.profit / maxRev) * maxBarH)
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
                        labelFill: '#465950'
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
                        aria-label={`${m.month}: Doanh thu ${m.revenue} triệu, MKT ${m.marketing} triệu, Lãi ròng ${m.profit} triệu, ROAS ${formatROAS(m.roas)}`}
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
                              fontSize="11"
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
                              {bar.val}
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
                          fill="#465950"
                          fontSize="11"
                          fontWeight="400"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          ROAS {formatROAS(m.roas)} &middot; {formatNumber(m.orders)} đơn
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-[#465950]"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#136F43]" />
                    <span>Doanh thu</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#8CCCAE]" />
                    <span>Chi phí MKT</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#C8102E]" />
                    <span>Lợi nhuận ròng</span>
                  </span>
                </div>
                <span className="font-semibold text-[#0C1B14] tabular-nums">
                  Tổng lãi ròng: {totalProfit} Tr VNĐ
                </span>
              </div>
            </LiquidGlassCard>
          </div>

          <div className="lg:col-span-5">
            <LiquidGlassCard interactive={false} className="print-avoid-break flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#465950]">
                  Phân bổ ngân sách Marketing
                </div>
                <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14]">
                  Ưu tiên 65% ngân sách (286 Tr VNĐ) cho Quảng cáo sàn và KOC Affiliate tạo đơn trực tiếp.
                </p>

                <div ref={budgetChartRef} className="mt-6 flex justify-center">
                  <svg
                    viewBox="0 0 190 190"
                    className="h-44 w-44"
                    role="img"
                    aria-label="Biểu đồ tròn phân bổ ngân sách marketing 440 triệu VNĐ"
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
                            delay: skipMotion ? 0 : idx * 0.18
                          }}
                        />
                      );
                    })}

                    <text
                      x="95"
                      y="91"
                      textAnchor="middle"
                      fill="#0C1B14"
                      fontSize="22"
                      fontWeight="600"
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                    >
                      {activeDonutSlice ? `${activeDonutSlice.amount} Tr` : '440 Tr'}
                    </text>
                    <text
                      x="95"
                      y="110"
                      textAnchor="middle"
                      fill="#465950"
                      fontSize="11"
                      fontWeight="400"
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                    >
                      {activeDonutSlice
                        ? `${activeDonutSlice.share}% ngân sách`
                        : '23,8% doanh thu'}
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
                    className={`-mx-2.5 flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-xs transition-colors sm:min-h-0 ${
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
                      {item.share}% &middot; {item.amount} Tr
                    </div>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
        </Reveal>

        <BudgetSimulatorGrid />
      </div>
    </section>
  );
}
