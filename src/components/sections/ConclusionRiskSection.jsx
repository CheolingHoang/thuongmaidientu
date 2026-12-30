import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  Printer,
  Scale,
  ShieldAlert,
  Users
} from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';
import {
  ACADEMIC_DISCLAIMER,
  ETHICS_POINTS,
  REFERENCES_DATA,
  SECTION_TAKEAWAYS
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const SEVERITY_STYLES = {
  Cao: 'bg-rose-50 text-[#C8102E] border-rose-200',
  'Trung bình – Cao': 'bg-amber-50 text-amber-800 border-amber-200',
  'Trung bình': 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/20'
};

const SUMMARY_DOT_COLORS = ['#136F43', '#1E8C56', '#FFCD00', '#C8102E'];

function formatSummaryKpi(kpi) {
  const num = Number(kpi.target || 0);
  const formatted = num.toLocaleString('vi-VN', {
    minimumFractionDigits: kpi.decimals || 0,
    maximumFractionDigits: kpi.decimals || 0
  });
  return `${formatted}${kpi.suffix || ''}`;
}

export default function ConclusionRiskSection({ onOpenRoster, onPrint }) {
  const content = useSiteContent();
  const risks = content.risks;
  const summaryKpiTiles = content.heroKpis.map((kpi, idx) => ({
    label: kpi.label,
    value: formatSummaryKpi(kpi),
    dot: SUMMARY_DOT_COLORS[idx % SUMMARY_DOT_COLORS.length]
  }));
  const reduce = useShouldReduceMotion();
  const scrollToTop = () => {
    const hero = document.getElementById('section-hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="section-06"
      className="relative overflow-hidden pb-14 pt-20 sm:pb-20 sm:pt-28 lg:pt-32"
      style={{ borderTop: '1px solid var(--hairline)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-40 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 140, 86, 0.2) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal y={16}>
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
            <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 06</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
            />
            <span>Phần 9 · Rủi ro, Tổng kết &amp; Tài liệu (Nguyễn Lê Yến Trang)</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
              Kiểm soát rủi ro vận hành.
              <br />
              Chuẩn mực đạo đức ngành sữa.
            </h2>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#33453D]">
              Thuật ngữ: CIR (tỷ lệ chi phí quảng cáo/doanh thu) · FEFO (hàng hạn gần xuất trước).
            </p>
          </div>
          <div className="mt-5 max-w-3xl rounded-2xl border border-[#C8102E]/15 border-l-4 border-l-[#C8102E] bg-white/80 px-5 py-3.5 text-[15px] leading-relaxed text-[#0C1B14] shadow-sm backdrop-blur-sm">
            <span className="font-semibold text-[#C8102E]">Kết luận chính: </span>
            {SECTION_TAKEAWAYS['section-06']}
          </div>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2" stagger={0.1}>
          {risks.map((item, idx) => (
            <StaggerItem
              key={`${item.risk}-${idx}`}
              y={18}
              className={`h-full ${
                risks.length % 2 === 1 && idx === risks.length - 1 ? 'md:col-span-2' : ''
              }`.trim()}
            >
              <LiquidGlassCard className="print-avoid-break h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-[#EAF5EF]/90 text-[#136F43]">
                      {idx === 0 ? (
                        <ShieldAlert className="h-4 w-4 text-[#C8102E]" strokeWidth={1.5} />
                      ) : (
                        <AlertTriangle className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D] tabular-nums">
                      Rủi ro 0{idx + 1}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      SEVERITY_STYLES[item.severity] || SEVERITY_STYLES['Trung bình']
                    }`}
                  >
                    Mức độ: {item.severity}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-[#0C1B14]">
                  {item.risk}
                </h3>

                <p className="mt-2 text-[13.5px] leading-relaxed text-[#33453D]">
                  <strong className="font-semibold text-[#C8102E]">Tác động:</strong>{' '}
                  {item.impact}
                </p>

                <div
                  className="mt-4 pt-4 text-[13.5px] leading-relaxed text-[#0C1B14]"
                  style={{ borderTop: '1px solid var(--hairline)' }}
                >
                  <span className="font-semibold text-[#136F43]">Phương án kiểm soát: </span>
                  <span className="text-[#33453D]">{item.mitigation}</span>
                </div>
              </LiquidGlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal y={20} className="mt-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                        Tuân thủ Nghị định 100/2014/NĐ-CP
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                        4 chuẩn mực đạo đức truyền thông
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-[#EAF5EF]/90 text-[#136F43]">
                      <Scale className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="mt-6 divide-y divide-black/10">
                    {ETHICS_POINTS.map((pt, idx) => (
                      <div key={pt.title} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[11px] font-semibold text-[#136F43] tabular-nums">
                            0{idx + 1}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold leading-snug text-[#0C1B14]">
                              {pt.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#33453D]">
                              {pt.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="liquid-glass-inset mt-6 rounded-2xl px-4 py-3 text-xs leading-relaxed text-[#33453D]">
                  <span className="font-semibold text-[#136F43]">
                    Quy trình kiểm duyệt nội dung:{' '}
                  </span>
                  100% kịch bản livestream, video KOC và mô tả gian hàng được rà soát trước khi phát hành theo Nghị định 100/2014/NĐ-CP và công bố chính thức từ NutiFood.
                </div>
              </div>
            </LiquidGlassCard>
          </div>

          <div className="lg:col-span-6">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Nguồn dữ liệu &amp; cơ sở pháp lý
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                    Tài liệu tham khảo (01 – {String(REFERENCES_DATA.length).padStart(2, '0')})
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-[#EAF5EF]/90 text-[#136F43]">
                  <BookOpen className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <div className="mt-6 divide-y divide-black/10">
                {REFERENCES_DATA.map((ref, idx) => (
                  <div key={ref.source} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-semibold text-[#136F43] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#0C1B14]">
                          {ref.source}
                        </div>
                        <div className="mt-0.5 text-[13px] leading-snug text-[#33453D]">
                          {ref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[#33453D]">
                          {ref.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="liquid-glass-inset mt-5 rounded-2xl px-4 py-3 text-[11px] leading-relaxed text-[#33453D]">
                {ACADEMIC_DISCLAIMER}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
        </Reveal>

        <Reveal y={22} className="mt-14">
          <div className="nutifood-brand-panel relative overflow-hidden rounded-[28px] border-t-4 border-t-[#C8102E] px-6 py-10 text-white sm:px-10 sm:py-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 180"
              fill="none"
              className="pointer-events-none absolute -bottom-10 right-2 h-44 w-auto opacity-25 sm:right-8"
            >
              <path
                d="M28 52C126 146 284 146 392 42"
                stroke="#FFCD00"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-50">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#FFCD00]" />
                  <span>{content.conclusionTag}</span>
                </div>
                <h2 className="mt-3 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[38px]">
                  {content.conclusionTitle}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-emerald-50/90">
                  {content.conclusionDescription}
                </p>

                <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    onClick={onOpenRoster}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#C8102E] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#A10D24]"
                  >
                    <Users className="h-4 w-4 text-white" strokeWidth={1.6} />
                    <span>Xem đóng góp &amp; thành viên</span>
                  </Button>

                  <Button
                    type="button"
                    onClick={onPrint}
                    className="liquid-glass-dark inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    <Printer className="h-4 w-4" strokeWidth={1.5} />
                    <span>In / Xuất báo cáo PDF</span>
                  </Button>

                  <Button
                    type="button"
                    onClick={scrollToTop}
                    className="liquid-glass-dark group inline-flex h-11 items-center gap-2.5 rounded-full pl-2 pr-4 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span>Về đầu trang</span>
                  </Button>
                </div>
              </div>

              <StaggerGroup
                className="grid gap-3 sm:grid-cols-2 lg:col-span-6"
                stagger={0.08}
              >
                {summaryKpiTiles.map((tile, idx) => (
                  <StaggerItem key={tile.label} y={16}>
                    <motion.div
                      whileHover={reduce ? undefined : { y: -4 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                      className="rounded-2xl border border-white bg-white/95 p-4 text-[#0C1B14] shadow-[0_14px_30px_-12px_rgba(8,66,37,0.3)] tabular-nums"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#33453D]">
                          {tile.label}
                        </span>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: tile.dot }}
                          aria-hidden="true"
                        />
                      </div>
                      <div
                        className={`mt-2 font-display text-2xl font-semibold tracking-tight ${
                          idx === 0 ? 'text-[#136F43]' : 'text-[#0C1B14]'
                        }`}
                      >
                        {tile.value}
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
