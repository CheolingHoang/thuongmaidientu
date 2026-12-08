import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, Check, ShieldCheck } from 'lucide-react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import { CHANNEL_MIX, TARGET_PERSONA } from '../../data/planData';
import { formatMillions, formatNumber } from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
  useIsPrinting
} from '../ui/MotionPrimitives';

export default function OverviewSection() {
  const [hoveredColIdx, setHoveredColIdx] = useState(null);
  const chartRef = useRef(null);
  const isChartInView = useInView(chartRef, { once: true, amount: 0.2 });
  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skipMotion = reduce || isPrinting;
  const barTransition = skipMotion
    ? { duration: 0 }
    : { duration: 1.3, ease: EDITORIAL_EASE };

  const chartColumns = [
    {
      channel: 'Shopee Mall',
      share: 55,
      revenue: 1017.5,
      orders: 2120,
      x: 24,
      width: 152,
      height: 184,
      fill: '#136F43',
      labelColor: '#136F43',
      accent: true
    },
    {
      channel: 'TikTok Shop',
      share: 32,
      revenue: 592.0,
      orders: 1233,
      x: 192,
      width: 152,
      height: 112,
      fill: '#2D8A5B',
      labelColor: '#0C1B14',
      accent: false
    },
    {
      channel: 'Lazada Mall',
      share: 13,
      revenue: 240.5,
      orders: 501,
      x: 360,
      width: 152,
      height: 54,
      fill: '#8CCCAE',
      labelColor: '#465950',
      accent: false
    }
  ];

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
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465950]">
            <span className="shrink-0 whitespace-nowrap text-[#136F43]">/ 01</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#136F43]/35 align-middle"
            />
            <span>Tổng quan Nutifood</span>
          </div>

          <h2 className="mt-4 max-w-3xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
            Dinh dưỡng chuẩn Thụy Điển.
            <br />
            Dẫn đầu phân khúc trẻ em Việt.
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.08} y={16} className="lg:col-span-6">
            <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#465950]">
                    Cơ cấu doanh thu dự kiến 3 tháng
                  </span>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-[#0C1B14] sm:text-lg">
                    Shopee Mall và TikTok Shop đóng góp 87% tổng doanh thu mục tiêu 1,85 Tỷ VNĐ.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3 py-1 text-xs font-semibold text-[#136F43] tabular-nums">
                  3 sàn Mall
                </span>
              </div>

              <div ref={chartRef} className="mt-6">
                <svg
                  viewBox="0 0 536 304"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Biểu đồ khối bậc thang tỷ trọng doanh thu Shopee Mall 55%, TikTok Shop 32%, Lazada Mall 13%"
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
                        aria-label={`${col.channel}: ${col.share}%, ${formatMillions(col.revenue)}, ${formatNumber(col.orders)} đơn`}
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
                            fill="#465950"
                            fontSize="12"
                            fontWeight="400"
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
                          y={baseBottomY - 16}
                          fill={col.share >= 32 ? '#FFFFFF' : '#0C1B14'}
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
                          {formatNumber(col.orders)} đơn
                        </motion.text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-4 text-xs text-[#465950] tabular-nums"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                <span>Tổng doanh thu kế hoạch: {formatMillions(1850)}</span>
                <span>Tổng đơn: {formatNumber(CHANNEL_MIX.reduce((s, c) => s + c.orders, 0))} đơn</span>
              </div>
            </LiquidGlassCard>
          </Reveal>

          <Reveal delay={0.14} y={16} className="lg:col-span-6">
            <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3" stagger={0.1}>
              <StaggerItem y={16}>
                <div className="grid grid-cols-[118px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#C8102E] tabular-nums sm:text-[40px]">
                    #1
                  </div>
                  <div className="text-xs leading-snug text-[#465950] sm:mt-2">
                    Sữa bột pha sẵn trẻ em tại Việt Nam (NielsenIQ)
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem y={16}>
                <div className="grid grid-cols-[118px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#0C1B14] tabular-nums sm:text-[40px]">
                    50+
                  </div>
                  <div className="text-xs leading-snug text-[#465950] sm:mt-2">
                    Chuyên gia dinh dưỡng Viện NNRIS Thụy Điển
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem y={16}>
                <div className="grid grid-cols-[118px_1fr] items-center gap-3 sm:block">
                  <div className="whitespace-nowrap font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#136F43] tabular-nums sm:text-[40px]">
                    5 SKU
                  </div>
                  <div className="text-xs leading-snug text-[#465950] sm:mt-2">
                    Phễu 110ml, 180ml và Lon 850g/900g
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            <div
              className="mt-8 space-y-4 pt-7 text-[16px] leading-[1.65] text-[#465950]"
              style={{ borderTop: '1px solid var(--hairline)' }}
            >
              <p>
                <strong className="font-semibold text-[#0C1B14]">Nutifood GrowPLUS+ Đỏ</strong> ứng dụng công thức FDI độc quyền từ Viện Nghiên cứu Dinh dưỡng Nutifood Thụy Điển (NNRIS), kết hợp HMO (2&apos;-FL), chất xơ FOS/Inulin cùng Kẽm và Vitamin A-C-E giúp bé đề kháng khỏe, tiêu hóa tốt và tăng cân đều đặn.
              </p>
              <p>
                Kế hoạch tập trung vào chân dung <strong className="font-semibold text-[#0C1B14]">{TARGET_PERSONA.name}</strong> sinh sống tại {TARGET_PERSONA.locations}; ưu tiên gian hàng chính hãng Mall để xóa bỏ lo ngại hàng giả, cận date và móp méo khi giao thùng nặng.
              </p>
            </div>

            <StaggerGroup className="mt-7 grid gap-4 sm:grid-cols-2" stagger={0.12}>
              <StaggerItem y={18}>
                <LiquidGlassCard className="rounded-[18px] p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/80 bg-[#EAF5EF]/90 text-[#136F43]">
                      <Award className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold text-[#0C1B14]">
                      Nền tảng FDI Thụy Điển
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#465950]">
                    Giải quyết trực diện nỗi lo trẻ biếng ăn, chậm tăng cân và hay ốm vặt khi đi nhà trẻ.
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
                      Chính sách bảo chứng Mall
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#465950]">
                    Date mới tối thiểu 80% HSD, đóng thùng Carton 5 lớp chống sốc góc, giao Hỏa tốc 2H.
                  </p>
                </LiquidGlassCard>
              </StaggerItem>
            </StaggerGroup>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#465950]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.5} />
                <span>Săn sale Ngày Đôi 8.8 / 9.9 / 10.10</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#136F43]" strokeWidth={1.5} />
                <span>Review từ KOC &amp; Bác sĩ nhi khoa</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
