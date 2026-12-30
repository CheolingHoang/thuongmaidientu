import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  Film,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  PackageCheck,
  Share2,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  ThumbsUp,
  TrendingUp,
  Truck,
  Zap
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
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';
import {
  CHANNEL_PRICE_BENCHMARK,
  CSKH_AND_GROWTH,
  LOGISTICS_POLICIES,
  ORDER_WORKFLOW_STEPS,
  PLATFORM_COMPLIANCE_NOTE,
  PLATFORM_ROLLOUT_PLAN,
  PROMO_MECHANICS,
  SECTION_TAKEAWAYS,
  SOCIAL_POSTS,
  VIDEO_STORYBOARD,
  ZALO_OA_FLOW
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatVND } from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const ROLE_BADGE_STYLES = {
  blue: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/20',
  red: 'bg-rose-50 text-[#C8102E] border-rose-200',
  gold: 'bg-amber-50 text-amber-800 border-amber-200',
  navy: 'bg-[#F2F7F4] text-[#0C1B14] border-black/15',
  emerald: 'bg-teal-50 text-teal-800 border-teal-200'
};

const LOGISTICS_ICONS = [Truck, Zap, PackageCheck, CalendarCheck];

export default function PricingCreativeSection() {
  const content = useSiteContent();
  const skuPricing = content.skuPricing;
  const zaloOa = { ...ZALO_OA_FLOW, ...content.zaloOa };
  const [voucherRevealed, setVoucherRevealed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const reduce = useShouldReduceMotion();
  const { transition } = useMotionTokens();
  const revealTransition = useTempoTransition(transition.reveal);

  const handleCopyVoucher = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(zaloOa.voucherCode);
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const baseImg = `${import.meta.env.BASE_URL}images/`;
  const customProductUrl = content.images.productShowcaseUrl;
  const productImageSrc = customProductUrl || `${baseImg}product-combo-cutout.webp`;
  const livestreamImageSrc =
    content.images.livestreamUrl ||
    `${import.meta.env.BASE_URL}images/bento-livestream.webp`;
  const logoImageSrc = `${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`;
  const fastDeliverySrc =
    content.images.fastDeliveryUrl ||
    `${import.meta.env.BASE_URL}images/bento-fast-delivery.webp`;

  return (
    <section
      id="section-04"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
      style={{ borderTop: '1px solid var(--hairline)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-60 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 140, 86, 0.2) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal y={16}>
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
            <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 04</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
            />
            <span>Phần 6 &amp; 7 · Giá, KM, Vận chuyển &amp; Bán hàng 3 sàn</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
              Phễu giá giữ biên.
              <br />
              Vận hành chuẩn trên 3 sàn TMĐT.
            </h2>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#33453D]">
              Chiến lược giá, FEFO (hàng hạn gần xuất trước), đóng gói chống móp và kế hoạch 3 sàn TMĐT.
            </p>
          </div>
          <div className="mt-5 max-w-3xl rounded-2xl border border-[#C8102E]/15 border-l-4 border-l-[#C8102E] bg-white/80 px-5 py-3.5 text-[15px] leading-relaxed text-[#0C1B14] shadow-sm backdrop-blur-sm">
            <span className="font-semibold text-[#C8102E]">Kết luận chính: </span>
            {SECTION_TAKEAWAYS['section-04']}
          </div>
        </Reveal>

        <Reveal y={20} className="mt-10">
          <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
            <div className="flex flex-col justify-between gap-2 px-6 py-5 sm:flex-row sm:items-end sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  <span>Phần 6 · So sánh mặt bằng giá 4 kênh (Nguyễn Quốc Duy)</span>
                  <span className="rounded-full border border-[#136F43]/25 bg-[#EAF5EF] px-2 py-0.5 text-[10px] tracking-normal text-[#136F43]">
                    Thực tế tham chiếu
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                  Chênh lệch tham chiếu so với khung giá niêm yết (MSRP)
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#136F43] md:hidden">
                Vuốt ngang xem đủ 4 cột &rarr;
              </span>
            </div>
            <div className="overflow-x-auto" style={{ borderTop: '1px solid var(--hairline)' }}>
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr
                    className="bg-white/45 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                    style={{ borderBottom: '1px solid var(--hairline)' }}
                  >
                    <th className="px-6 py-3 sm:px-8">Loại gian hàng</th>
                    <th className="px-4 py-3">Đặc điểm định giá</th>
                    <th className="px-4 py-3">Chênh lệch</th>
                    <th className="px-6 py-3 sm:pr-8">Điểm mạnh / Hạn chế</th>
                  </tr>
                </thead>
                <tbody>
                  {CHANNEL_PRICE_BENCHMARK.map((row) => (
                    <tr
                      key={row.channel}
                      className="bg-white/20"
                      style={{ borderBottom: '1px solid var(--hairline)' }}
                    >
                      <td className="px-6 py-3.5 align-top font-semibold text-[#0C1B14] sm:px-8">
                        {row.channel}
                      </td>
                      <td className="px-4 py-3.5 align-top leading-relaxed text-[#33453D]">
                        {row.pricingStyle}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <span className="whitespace-nowrap rounded-full bg-[#EAF5EF] px-2.5 py-0.5 font-semibold text-[#136F43] tabular-nums">
                          {row.diff}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 align-top leading-relaxed text-[#33453D] sm:pr-8">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <LiquidGlassCard interactive={false} className="print-avoid-break overflow-hidden p-0">
          <div className="flex flex-col justify-between gap-2 px-6 py-6 sm:flex-row sm:items-end sm:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                <span>Ma trận giá 5 nhóm SKU (Quy mô gian hàng)</span>
                <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2 py-0.5 text-[10px] tracking-normal text-[#8A5A00]">
                  Giả định mô hình
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                Phễu giá chuyển đổi từ lon lẻ đến combo 2–3 lon
              </h3>
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="text-[13px] font-semibold text-[#C8102E] tabular-nums">
                Giá TB: 379K/lon · COGS (giá vốn hàng bán): 295K
              </span>
              <span className="text-[11px] font-semibold text-[#136F43] md:hidden">
                Vuốt ngang xem đủ 6 cột &rarr;
              </span>
            </div>
          </div>

          <div
            className="overflow-x-auto"
            style={{ borderTop: '1px solid var(--hairline)' }}
          >
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr
                  className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                  style={{ borderBottom: '1px solid var(--hairline)' }}
                >
                  <th className="px-6 py-3.5 sm:px-8">Nhóm SKU &amp; Quy cách</th>
                  <th className="px-4 py-3.5">Giá niêm yết</th>
                  <th className="px-4 py-3.5">Giá sàn Mall</th>
                  <th className="px-4 py-3.5">Mức ưu đãi</th>
                  <th className="px-4 py-3.5">Vai trò chiến lược</th>
                  <th className="px-6 py-3.5 sm:pr-8">Ghi chú vận hành</th>
                </tr>
              </thead>
              <tbody>
                {skuPricing.map((row, rowIdx) => {
                  const discountPct =
                    row.listPrice > 0
                      ? Math.round((1 - row.salePrice / row.listPrice) * 100)
                      : 0;
                  return (
                    <tr
                      key={`${row.sku}-${rowIdx}`}
                      className="bg-white/20 transition-colors hover:bg-white/50"
                      style={{ borderBottom: '1px solid var(--hairline)' }}
                    >
                      <td className="px-6 py-4 align-top sm:px-8">
                        <div className="font-semibold text-[#0C1B14]">{row.sku}</div>
                        <div className="mt-0.5 text-xs text-[#33453D]">{row.spec}</div>
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-[#33453D] line-through tabular-nums">
                        {formatVND(row.listPrice)}
                      </td>
                      <td className="px-4 py-4 align-top font-display text-base font-semibold text-[#136F43] tabular-nums">
                        {formatVND(row.salePrice)}
                      </td>
                      <td className="px-4 py-4 align-top">
                        <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-xs font-semibold text-[#136F43] tabular-nums">
                          -{discountPct}%
                        </span>
                      </td>
                      <td className="px-4 py-4 align-top">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            ROLE_BADGE_STYLES[row.roleTone] || ROLE_BADGE_STYLES.blue
                          }`}
                        >
                          {row.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 align-top text-xs leading-relaxed text-[#33453D] sm:pr-8">
                        {row.note}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Cơ chế khuyến mãi
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                    4 đòn bẩy kích thích nâng đơn
                  </h3>
                </div>
                <Tag className="h-5 w-5 text-[#136F43]" strokeWidth={1.5} />
              </div>

              <div className="mt-6 divide-y divide-black/10">
                {PROMO_MECHANICS.map((promo, idx) => (
                  <div key={promo.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#0C1B14]">
                        0{idx + 1}. {promo.title}
                      </h4>
                      <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#136F43]">
                        {promo.tag}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {promo.details.map((line) => (
                        <li
                          key={line}
                          className="text-[13.5px] leading-relaxed text-[#33453D]"
                        >
                          &bull; {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] border border-black/[0.07] bg-[#0C1B14] sm:relative sm:aspect-[16/8]">
              <img
                src={fastDeliverySrc}
                alt="Minh họa đóng gói 2 lớp bóng khí, hộp carton cứng và vận chuyển lon sữa GrowPLUS+ Đỏ"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center sm:aspect-auto sm:h-full"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0C1B14] px-4 py-2.5 text-xs text-white sm:liquid-glass-smoked sm:absolute sm:bottom-3 sm:left-3 sm:right-3 sm:rounded-xl sm:bg-transparent">
                <span className="font-semibold">
                  Đóng gói 2 lớp bóng khí + hộp carton cứng &middot; Quay video đối soát
                </span>
                <span className="rounded-full bg-[#FFCD00] px-2.5 py-0.5 text-[11px] font-semibold text-[#0C1B14] tabular-nums">
                  ~4.000đ/lon
                </span>
              </div>
            </div>

            <StaggerGroup className="grid flex-1 gap-4 sm:grid-cols-2" stagger={0.09}>
              {LOGISTICS_POLICIES.map((pol, idx) => {
                const IconComp = LOGISTICS_ICONS[idx] || Truck;
                return (
                  <StaggerItem key={pol.title} y={18} className="h-full">
                    <LiquidGlassCard
                      className="print-avoid-break flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/[0.06] bg-[#EAF5EF] text-[#136F43]">
                            <IconComp className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                          <span className="text-[11px] font-semibold text-[#C8102E] tabular-nums">
                            {pol.metric}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-base font-semibold tracking-tight text-[#0C1B14]">
                          {pol.title}
                        </h4>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-[#33453D]">
                          {pol.description}
                        </p>
                      </div>
                    </LiquidGlassCard>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
        </Reveal>

        <Reveal y={20} className="mt-10">
        <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
          <Tabs defaultValue="platform">
            <div className="flex flex-col gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Phần 7 · Vận hành 3 sàn &amp; Truyền thông (Nguyễn Hoàng Hải)
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                  Kế hoạch 3 sàn, Video 45s, Poster, Mạng xã hội &amp; Zalo OA
                </h3>
              </div>

              <div className="no-print">
                <TabsHighlight className="inset-0 rounded-full bg-[#136F43] shadow-sm">
                  <TabsList className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md md:inline-flex md:w-auto md:gap-0.5 lg:gap-1">
                    <TabsHighlightItem value="platform">
                      <TabsTrigger
                        value="platform"
                        onClick={(e) =>
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          })
                        }
                        className="relative z-[1] inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px] md:gap-1 md:px-2.5 md:text-[11px] lg:gap-1.5 lg:px-3.5 lg:text-xs"
                      >
                        <Store className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Kế hoạch 3 Sàn</span>
                      </TabsTrigger>
                    </TabsHighlightItem>
                    <TabsHighlightItem value="video">
                      <TabsTrigger
                        value="video"
                        onClick={(e) =>
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          })
                        }
                        className="relative z-[1] inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px] md:gap-1 md:px-2.5 md:text-[11px] lg:gap-1.5 lg:px-3.5 lg:text-xs"
                      >
                        <Film className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Kịch bản Video 45s</span>
                      </TabsTrigger>
                    </TabsHighlightItem>
                    <TabsHighlightItem value="posters">
                      <TabsTrigger
                        value="posters"
                        onClick={(e) =>
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          })
                        }
                        className="relative z-[1] inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px] md:gap-1 md:px-2.5 md:text-[11px] lg:gap-1.5 lg:px-3.5 lg:text-xs"
                      >
                        <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Poster chiến dịch</span>
                      </TabsTrigger>
                    </TabsHighlightItem>
                    <TabsHighlightItem value="social">
                      <TabsTrigger
                        value="social"
                        onClick={(e) =>
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          })
                        }
                        className="relative z-[1] inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px] md:gap-1 md:px-2.5 md:text-[11px] lg:gap-1.5 lg:px-3.5 lg:text-xs"
                      >
                        <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Facebook &amp; TikTok</span>
                      </TabsTrigger>
                    </TabsHighlightItem>
                    <TabsHighlightItem value="zalo">
                      <TabsTrigger
                        value="zalo"
                        onClick={(e) =>
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          })
                        }
                        className="relative z-[1] inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[36px] md:gap-1 md:px-2.5 md:text-[11px] lg:gap-1.5 lg:px-3.5 lg:text-xs"
                      >
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Zalo OA tái mua</span>
                      </TabsTrigger>
                    </TabsHighlightItem>
                  </TabsList>
                </TabsHighlight>
              </div>
            </div>

            <TabsContents className="mt-6">
              <TabsContent value="platform" className="px-1.5 py-1.5">
                <div className="grid gap-4 lg:grid-cols-3">
                  {PLATFORM_ROLLOUT_PLAN.map((pl) => (
                    <div
                      key={pl.platform}
                      className="liquid-glass-inset flex h-full flex-col rounded-2xl p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-sm font-semibold text-[#0C1B14]">
                          {pl.platform}
                        </h4>
                        <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[10px] font-semibold text-[#136F43] tabular-nums">
                          {pl.target}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#33453D]">
                        {pl.steps.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.6} />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[#C8102E]/20 bg-rose-50/60 px-4 py-3 text-xs leading-relaxed text-[#0C1B14]">
                  {PLATFORM_COMPLIANCE_NOTE}
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-12">
                  <div className="rounded-2xl border border-white/80 bg-white/65 p-5 lg:col-span-5">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                      Quy trình đăng sản phẩm &amp; xử lý đơn
                    </div>
                    <ol className="mt-3 space-y-2.5 text-xs text-[#0C1B14]">
                      {ORDER_WORKFLOW_STEPS.map((step, idx) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#136F43] text-[10px] font-semibold text-white tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed text-[#33453D]">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-white/80 bg-white/65 p-5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                        Chăm sóc khách hàng &amp; đánh giá
                      </div>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#33453D]">
                        {CSKH_AND_GROWTH.cskh.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]" strokeWidth={1.8} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-white/80 bg-white/65 p-5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C8102E]">
                        6 cách tăng traffic &amp; chuyển đổi
                      </div>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#33453D]">
                        {CSKH_AND_GROWTH.growth.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8102E]" strokeWidth={1.7} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="video" className="px-1.5 py-1.5">
                <div className="relative mb-4 hidden lg:grid lg:grid-cols-5 lg:gap-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[10%] right-[10%] top-3.5 h-px bg-[#136F43]/20"
                  />
                  {VIDEO_STORYBOARD.map((sc, idx) => (
                    <div key={sc.scene} className="relative z-10 flex flex-col items-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#136F43]/25 bg-white text-[11px] font-semibold text-[#136F43] shadow-sm tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="mt-1.5 text-[11px] font-semibold text-[#33453D] tabular-nums">
                        {sc.time}
                      </span>
                    </div>
                  ))}
                </div>

                <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
                  {VIDEO_STORYBOARD.map((sc) => (
                    <StaggerItem key={sc.scene} y={16} className="h-full">
                      <div className="liquid-glass-inset flex h-full flex-col justify-between rounded-2xl p-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                            <span className="text-[#136F43]">{sc.scene}</span>
                            <span className="rounded-full bg-[#EAF5EF] px-2 py-0.5 text-[11px] text-[#136F43] tabular-nums">
                              {sc.time}
                            </span>
                          </div>
                          <div className="mt-2 font-display text-sm font-semibold text-[#0C1B14]">
                            {sc.phase}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#33453D]">
                            <strong className="font-semibold text-[#0C1B14]">Hình:</strong>{' '}
                            {sc.visual}
                          </p>
                          <p className="mt-2 text-xs italic leading-relaxed text-[#0C1B14]">
                            &ldquo;{sc.voiceover}&rdquo;
                          </p>
                        </div>

                        <div
                          className="mt-3 space-y-1 pt-3 text-[11px]"
                          style={{ borderTop: '1px solid var(--hairline)' }}
                        >
                          <div className="font-semibold text-[#C8102E]">
                            Text: {sc.onScreenText}
                          </div>
                          <div className="text-[#33453D]">{sc.audio}</div>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </TabsContent>

              <TabsContent value="posters" className="px-1.5 py-1.5">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="overflow-hidden rounded-2xl border border-white/85 bg-gradient-to-br from-[#F2F7F4]/75 via-white/65 to-[#EAF5EF]/70 p-6 backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <img
                        src={logoImageSrc}
                        alt="Nutifood"
                        width={320}
                        height={117}
                        loading="lazy"
                        decoding="async"
                        className="h-6 w-auto object-contain"
                      />
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#136F43] px-3 py-1 text-[11px] font-semibold text-white">
                          Poster 01
                        </span>
                        <span className="text-xs font-semibold text-[#C8102E]">
                          Bằng sáng chế USPTO
                        </span>
                      </div>
                    </div>

                    <h4 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-[#0C1B14]">
                      Công thức FDI sáng chế Mỹ. Tăng cân khỏe &ndash; Đề kháng vững.
                    </h4>

                    <div className="relative my-5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#C8102E]/15 bg-gradient-to-br from-white via-[#FFF7F8] to-[#FFF8DB]/60 p-3">
                      <div
                        aria-hidden="true"
                        className="hero-can-spotlight pointer-events-none absolute inset-4 rounded-full"
                      />
                      <img
                        src={productImageSrc}
                        alt="Poster Nutifood GrowPLUS+ Đỏ công thức FDI"
                        loading="lazy"
                        decoding="async"
                        className={`relative z-10 h-full w-auto ${
                          customProductUrl ? 'object-cover' : 'product-drop-shadow object-contain pb-5'
                        }`}
                      />
                      <span className="liquid-glass-frosted absolute bottom-2.5 left-3 z-20 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0C1B14]">
                        Lon 850g/900g &amp; Pha sẵn 110ml/180ml
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                      <div className="rounded-xl bg-white/80 p-2.5 text-[#136F43]">
                        HMO (2&apos;-FL)
                      </div>
                      <div className="rounded-xl bg-white/80 p-2.5 text-[#0C1B14]">
                        FOS / Inulin
                      </div>
                      <div className="rounded-xl bg-white/80 p-2.5 text-[#C8102E]">
                        Kẽm + Vit A-C-E
                      </div>
                    </div>
                  </div>

                  <div className="nutifood-brand-panel overflow-hidden rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                        Poster 02 &middot; Ưu đãi mở bán &amp; Live
                      </span>
                      <span className="rounded-full bg-[#FFCD00] px-2.5 py-0.5 text-[11px] font-semibold text-[#0C1B14]">
                        20h – 22h
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight">
                      Combo 2 Lon 745.000đ &middot; Voucher mở bán 15K–20K.
                    </h4>

                    <div className="relative my-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20">
                      <img
                        src={livestreamImageSrc}
                        alt="Poster Livestream Nutifood GrowPLUS+ Đỏ"
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                      <span className="liquid-glass-smoked absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold text-white">
                        Video KOC Mẹ &amp; Bé &middot; Livestream khung 20h–22h
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100 tabular-nums">
                      <span>Combo 3 lon: 1.105.000đ</span>
                      <span className="font-semibold text-white">
                        2 lớp bóng khí + date mới
                      </span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="social" className="px-1.5 py-1.5">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="rounded-2xl border border-white/80 bg-white/65 p-6 backdrop-blur-md lg:col-span-7">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#136F43] font-display text-xs font-semibold text-white">
                          N+
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[#0C1B14]">
                            {SOCIAL_POSTS.facebook.pageName}
                          </div>
                          <div className="text-[11px] text-[#33453D]">
                            {SOCIAL_POSTS.facebook.time}
                          </div>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#EAF5EF] px-2.5 py-1 text-[11px] font-semibold text-[#136F43]">
                        Facebook Post
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-base font-semibold text-[#0C1B14]">
                      {SOCIAL_POSTS.facebook.headline}
                    </h4>

                    <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#33453D]">
                      {SOCIAL_POSTS.facebook.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-3 text-xs font-semibold text-[#136F43]">
                      {SOCIAL_POSTS.facebook.hashtags}
                    </div>

                    <div
                      className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 text-xs text-[#33453D] tabular-nums"
                      style={{ borderTop: '1px solid var(--hairline)' }}
                    >
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#136F43]">
                          <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>{SOCIAL_POSTS.facebook.stats.likes}</span>
                        </span>
                        <span>{SOCIAL_POSTS.facebook.stats.comments}</span>
                        <span>{SOCIAL_POSTS.facebook.stats.shares}</span>
                      </div>
                      <span className="rounded-full bg-[#136F43] px-3 py-1 text-[11px] font-semibold text-white">
                        {SOCIAL_POSTS.facebook.ctaLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-white/20 bg-[#0C1B14]/90 p-6 text-white backdrop-blur-xl lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-200">
                          {SOCIAL_POSTS.tiktok.handle}
                        </span>
                        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                          TikTok Shop Video
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
                        <div className="no-print w-full max-w-[164px] shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-black shadow-lg">
                          <video
                            src={`${import.meta.env.BASE_URL}videos/growplus-livestream.mp4`}
                            poster={`${import.meta.env.BASE_URL}images/tiktok-live-poster.webp`}
                            preload="none"
                            playsInline
                            controls
                            aria-label="Video thực tế phiên livestream Nutifood GrowPLUS+ Đỏ"
                            className="aspect-[9/16] h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-3">
                          <p className="text-xs leading-relaxed text-emerald-50/90">
                            {SOCIAL_POSTS.tiktok.caption}
                          </p>

                          <div className="text-xs font-semibold text-emerald-300">
                            {SOCIAL_POSTS.tiktok.hashtags}
                          </div>

                          <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFCD00]">
                              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>Sản phẩm gắn giỏ hàng</span>
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-white">
                              {SOCIAL_POSTS.tiktok.cartTitle}
                            </div>
                            <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
                              <span className="font-display text-xl font-semibold text-white">
                                {SOCIAL_POSTS.tiktok.cartPrice}
                              </span>
                              <span className="text-xs text-emerald-200/70 line-through">
                                {SOCIAL_POSTS.tiktok.cartOriginal}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-4 gap-2 border-t border-white/10 pt-4 text-center text-xs tabular-nums">
                      <div>
                        <div className="font-semibold text-white">
                          {SOCIAL_POSTS.tiktok.stats.views}
                        </div>
                        <div className="text-[10px] text-emerald-100/80">Lượt xem</div>
                      </div>
                      <div>
                        <div className="inline-flex items-center justify-center gap-1 font-semibold text-white">
                          <Heart className="h-3 w-3 text-[#C8102E]" strokeWidth={1.5} />
                          <span>{SOCIAL_POSTS.tiktok.stats.likes}</span>
                        </div>
                        <div className="text-[10px] text-emerald-100/80">Yêu thích</div>
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {SOCIAL_POSTS.tiktok.stats.comments}
                        </div>
                        <div className="text-[10px] text-emerald-100/80">Bình luận</div>
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {SOCIAL_POSTS.tiktok.stats.saves}
                        </div>
                        <div className="text-[10px] text-emerald-100/80">Lưu video</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="zalo" className="px-1.5 py-1.5">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5EF] px-3 py-1 text-xs font-semibold text-[#136F43]">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Kịch bản tái mua tự động</span>
                    </div>

                    <h4 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                      Nhắc mua lại đúng chu kỳ 3–4 tuần/lon
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#33453D]">
                      {ZALO_OA_FLOW.logicExplanation}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-3 tabular-nums">
                      <div className="liquid-glass-inset rounded-2xl px-1.5 py-2.5 sm:p-3.5">
                        <div className="whitespace-nowrap font-display text-[13px] font-semibold text-[#136F43] sm:text-xl">
                          3–4 tuần
                        </div>
                        <div className="mt-1 text-[10px] text-[#33453D] sm:text-[11px]">
                          Chu kỳ 1 lon
                        </div>
                      </div>
                      <div className="liquid-glass-inset rounded-2xl px-1.5 py-2.5 sm:p-3.5">
                        <div className="whitespace-nowrap font-display text-[13px] font-semibold text-[#0C1B14] sm:text-xl">
                          Ngày 21–25
                        </div>
                        <div className="mt-1 text-[10px] text-[#33453D] sm:text-[11px]">
                          Gửi tin chăm sóc
                        </div>
                      </div>
                      <div className="liquid-glass-inset rounded-2xl px-1.5 py-2.5 sm:p-3.5">
                        <div className="whitespace-nowrap font-display text-[13px] font-semibold text-[#C8102E] sm:text-xl">
                          &ge; 20%
                        </div>
                        <div className="mt-1 text-[10px] text-[#33453D] sm:text-[11px]">
                          Khách quay lại
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex flex-col items-center py-6 lg:col-span-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2 top-1/2 h-64 -translate-y-1/2 -rotate-6 rounded-full opacity-55"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, rgba(19, 111, 67, 0.22) 0%, rgba(255, 205, 0, 0.14) 45%, transparent 75%)'
                      }}
                    />

                    <div className="relative z-10 flex w-full items-center justify-center gap-3.5">
                      <div className="hidden w-[144px] shrink-0 self-start pt-10 xl:block">
                        <motion.div
                          animate={reduce ? undefined : { y: [0, -5, 0] }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        >
                          <LiquidGlassCard variant="frosted" interactive={false} className="rounded-[18px] p-3.5">
                            <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#136F43]">
                              <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </span>
                            <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                              Chu kỳ 3–4 tuần
                            </div>
                            <div className="mt-1 text-xs font-semibold leading-snug text-[#0C1B14]">
                              Nhắc chăm sóc đúng lúc sắp hết lon 850g/900g
                            </div>
                          </LiquidGlassCard>
                        </motion.div>
                      </div>

                      <div className="w-full max-w-[280px] shrink-0 rounded-[38px] border border-white/80 bg-white/70 p-2.5 shadow-[0_24px_60px_-15px_rgba(12,27,20,0.18),inset_0_1px_0_#FFFFFF] backdrop-blur-2xl">
                        <div
                          aria-hidden="true"
                          className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-black/10"
                        />
                        <div className="rounded-[28px] border border-black/[0.05] bg-[#F3F8F5]/85 p-3.5">
                          <div className="flex items-center justify-between border-b border-black/10 pb-3">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#136F43] text-[11px] font-semibold text-white">
                                OA
                              </span>
                              <div>
                                <div className="text-xs font-semibold leading-tight text-[#0C1B14]">
                                  {zaloOa.accountName}
                                </div>
                                <div className="text-[10px] text-[#33453D]">
                                  {zaloOa.messageTime}
                                </div>
                              </div>
                            </div>
                            <span className="rounded-full bg-[#EAF5EF] px-2 py-0.5 text-[10px] font-semibold text-[#136F43]">
                              ZNS
                            </span>
                          </div>

                          <div className="mt-3 rounded-2xl bg-white/90 p-4 shadow-sm">
                            <div className="text-xs font-semibold text-[#0C1B14]">
                              {zaloOa.greeting},
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#33453D]">
                              {zaloOa.body}
                            </p>

                            <div className="mt-3 rounded-xl bg-[#EAF5EF]/80 p-3">
                              <div className="text-[11px] font-semibold text-[#136F43]">
                                {ZALO_OA_FLOW.offerBoxTitle}
                              </div>
                              <ul className="mt-2 space-y-1.5 text-[11px] text-[#0C1B14]">
                                {ZALO_OA_FLOW.offerBullets.map((item) => (
                                  <li key={item} className="flex items-start gap-1.5">
                                    <Check
                                      className="mt-0.5 h-3 w-3 shrink-0 text-[#136F43]"
                                      strokeWidth={2}
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="no-print mt-3">
                              <Button
                                type="button"
                                onClick={() => setVoucherRevealed((prev) => !prev)}
                                className="liquid-glass-btn-primary inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-semibold text-white"
                              >
                                {zaloOa.ctaButton}
                              </Button>
                            </div>

                            <AnimatePresence initial={false}>
                              {voucherRevealed && (
                                <motion.div
                                  initial={
                                    reduce
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  animate={{
                                    opacity: 1,
                                    height: 'auto',
                                    transition: revealTransition
                                  }}
                                  exit={
                                    reduce
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  className="overflow-hidden"
                                >
                                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#136F43]/25 bg-[#F2F7F4] px-3 py-2">
                                    <div>
                                      <div className="text-[10px] text-[#33453D]">
                                        Mã ưu đãi 20.000đ
                                      </div>
                                      <div className="font-display text-sm font-semibold tracking-wide text-[#136F43] tabular-nums">
                                        {zaloOa.voucherCode}
                                      </div>
                                    </div>
                                    <Button
                                      type="button"
                                      onClick={handleCopyVoucher}
                                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#136F43] px-3 text-[11px] font-semibold text-white sm:min-h-[34px]"
                                    >
                                      {copiedCode ? (
                                        <Check className="h-3 w-3" strokeWidth={2} />
                                      ) : (
                                        <Copy className="h-3 w-3" strokeWidth={1.5} />
                                      )}
                                      <span>
                                        {copiedCode ? 'Đã sao chép' : 'Sao chép mã'}
                                      </span>
                                    </Button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>

                      <div className="hidden w-[144px] shrink-0 self-end pb-10 xl:block">
                        <motion.div
                          animate={reduce ? undefined : { y: [0, -5, 0] }}
                          transition={{
                            duration: 7,
                            delay: 0.7,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        >
                          <LiquidGlassCard variant="frosted" interactive={false} className="rounded-[18px] p-3.5">
                            <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-[#C8102E]">
                              <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </span>
                            <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C8102E]">
                              Tỷ lệ quay lại &ge; 20%
                            </div>
                            <div className="mt-1 text-xs font-semibold leading-snug text-[#0C1B14]">
                              Chi phí quảng cáo 0đ qua Zalo OA
                            </div>
                          </LiquidGlassCard>
                        </motion.div>
                      </div>
                    </div>

                    <div className="relative z-10 mt-4 grid w-full max-w-[360px] grid-cols-2 gap-3 xl:hidden">
                      <LiquidGlassCard variant="frosted" interactive={false} className="rounded-[18px] p-3.5">
                        <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#136F43]">
                          <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#136F43]">
                          Chu kỳ 3–4 tuần
                        </div>
                        <div className="mt-1 text-xs font-semibold leading-snug text-[#0C1B14]">
                          Nhắc chăm sóc đúng lúc sắp hết lon 850g/900g
                        </div>
                      </LiquidGlassCard>

                      <LiquidGlassCard variant="frosted" interactive={false} className="rounded-[18px] p-3.5">
                        <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-[#C8102E]">
                          <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C8102E]">
                          Tỷ lệ quay lại &ge; 20%
                        </div>
                        <div className="mt-1 text-xs font-semibold leading-snug text-[#0C1B14]">
                          Chi phí quảng cáo 0đ qua Zalo OA
                        </div>
                      </LiquidGlassCard>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </TabsContents>
          </Tabs>
        </LiquidGlassCard>
        </Reveal>
      </div>
    </section>
  );
}
