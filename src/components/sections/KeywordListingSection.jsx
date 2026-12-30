import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Gift,
  Layers,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  XCircle,
  ZoomIn
} from 'lucide-react';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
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
import {
  KEYWORDS_DATA,
  LISTING_SLIDES,
  SECTION_TAKEAWAYS,
  SEO_QUERY_EXAMPLES,
  SEO_TITLE_RULES,
  SEO_TITLE_SEGMENTS
} from '../../data/planData';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatNumber } from '../../utils/formatters';
import LiquidGlassCard from '../ui/LiquidGlassCard';
import { EDITORIAL_EASE, Reveal, useIsPrinting } from '../ui/MotionPrimitives';

const CATEGORY_FILTERS = [
  { key: 'all', label: 'Tất cả (15)' },
  { key: 'head', label: 'Từ khóa chính' },
  { key: 'high-conversion', label: 'Chuyển đổi cao' },
  { key: 'long-tail', label: 'Từ khóa ngách' }
];

const PLATFORM_FILTERS = ['Tất cả sàn', 'Shopee', 'TikTok Shop', 'Lazada'];

const SEGMENT_STYLES = [
  {
    bg: '#C8102E',
    softBg: 'rgba(200, 16, 46, 0.1)',
    text: '#C8102E',
    border: 'rgba(200, 16, 46, 0.28)'
  },
  {
    bg: '#136F43',
    softBg: 'rgba(19, 111, 67, 0.1)',
    text: '#136F43',
    border: 'rgba(19, 111, 67, 0.28)'
  },
  {
    bg: '#0F294A',
    softBg: 'rgba(15, 41, 74, 0.08)',
    text: '#0F294A',
    border: 'rgba(15, 41, 74, 0.26)'
  },
  {
    bg: '#0F766E',
    softBg: 'rgba(15, 118, 110, 0.1)',
    text: '#0F766E',
    border: 'rgba(15, 118, 110, 0.28)'
  },
  {
    bg: '#B45309',
    softBg: 'rgba(180, 83, 9, 0.1)',
    text: '#B45309',
    border: 'rgba(180, 83, 9, 0.28)'
  }
];

const COMPETITION_BADGE = {
  Cao: 'bg-rose-50 text-[#C8102E] border-rose-200',
  'Trung bình': 'bg-amber-50 text-amber-800 border-amber-200',
  Thấp: 'bg-[#EAF5EF] text-[#136F43] border-[#136F43]/25'
};

function SlideVisualMockup({ slideId }) {
  const baseImg = `${import.meta.env.BASE_URL}images/`;

  if (slideId === 1) {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#C8102E]/15 bg-gradient-to-b from-white via-[#FFF7F8] to-[#EAF5EF]">
        <div
          aria-hidden="true"
          className="hero-can-spotlight pointer-events-none absolute inset-4 rounded-full"
        />
        <img
          src={`${baseImg}product-can-cutout.webp`}
          alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g chuẩn ảnh bìa Mall"
          loading="lazy"
          decoding="async"
          className="product-drop-shadow relative z-10 h-[72%] w-auto object-contain"
        />
        <div className="absolute left-3 right-3 top-2.5 z-20 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#C8102E] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
            GrowPLUS+ Đỏ · Chính Hãng
          </span>
          <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5A00]">
            FDI · USPTO
          </span>
        </div>
        <div className="liquid-glass-frosted absolute bottom-2.5 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-[11.5px]">
          <span className="font-semibold text-[#0C1B14]">
            Lon 850g / 900g (trẻ trên 1 tuổi)
          </span>
          <span className="rounded-full bg-[#136F43] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
            Date mới · Bóng khí 2 lớp
          </span>
        </div>
      </div>
    );
  }

  if (slideId === 2) {
    const benefits = [
      {
        title: 'Tăng cân khỏe mạnh',
        detail: 'Đạm chất lượng cao & chất béo MCT hấp thu nhanh',
        tone: 'text-[#C8102E] bg-[#FEF2F4]'
      },
      {
        title: 'Đề kháng vững vàng',
        detail: "2'-FL HMO kết hợp Kẽm, Vitamin A-C-E",
        tone: 'text-[#136F43] bg-[#EAF5EF]'
      },
      {
        title: 'Tiêu hóa êm bụng',
        detail: 'Chất xơ hòa tan FOS/Inulin hỗ trợ đường ruột',
        tone: 'text-teal-800 bg-teal-50'
      }
    ];
    return (
      <div className="rounded-2xl border border-white/80 bg-gradient-to-br from-[#F2F7F4]/80 to-white/75 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8102E]">
              Infographic 3 giây nhận diện USP
            </div>
            <div className="mt-0.5 text-xs text-[#33453D]">
              Lon thật kết hợp 3 lợi ích FDI
            </div>
          </div>
          <img
            src={`${baseImg}product-can-cutout.webp`}
            alt="Lon sữa bột Nutifood GrowPLUS+ Đỏ 900g"
            loading="lazy"
            decoding="async"
            className="h-16 w-auto shrink-0 object-contain drop-shadow-md"
          />
        </div>
        <div className="mt-4 space-y-2.5">
          {benefits.map((b, idx) => (
            <div
              key={b.title}
              className="flex items-start gap-3 rounded-xl border border-white/80 bg-white/85 p-3"
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${b.tone}`}
              >
                0{idx + 1}
              </span>
              <div>
                <div className="text-[13.5px] font-semibold text-[#0C1B14]">{b.title}</div>
                <div className="mt-0.5 text-[12.5px] text-[#33453D]">{b.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slideId === 3) {
    const skus = [
      {
        spec: 'Lon 900g / 850g (Sữa bột)',
        age: 'Trẻ 1+ tuổi',
        use: 'SKU chủ lực tại nhà · Tham chiếu 369K–389K/lon',
        thumb: 'product-can-cutout.webp'
      },
      {
        spec: 'Pha sẵn 110ml / 180ml',
        age: 'Hộp giấy tiện lợi',
        use: 'Bán kèm mang đi học & kéo đánh giá đơn đầu',
        thumb: 'product-rtd-cutout.webp'
      }
    ];
    return (
      <div className="rounded-2xl border border-white/80 bg-gradient-to-br from-[#F2F7F4]/80 to-white/75 p-5">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
          <span>So sánh cùng tỷ lệ lon bột &amp; hộp pha sẵn</span>
          <Layers className="h-4 w-4" strokeWidth={1.6} />
        </div>
        <div className="mt-4 grid grid-cols-2 items-end justify-items-center gap-4 rounded-2xl bg-white/80 px-4 py-5">
          <img
            src={`${baseImg}product-can-cutout.webp`}
            alt="Lon sữa bột GrowPLUS+ Đỏ 900g"
            loading="lazy"
            decoding="async"
            className="product-drop-shadow h-36 w-auto object-contain"
          />
          <img
            src={`${baseImg}product-rtd-cutout.webp`}
            alt="Hộp sữa pha sẵn GrowPLUS+ Đỏ 180ml"
            loading="lazy"
            decoding="async"
            className="product-drop-shadow h-32 w-auto object-contain"
          />
        </div>
        <div className="mt-3 space-y-2">
          {skus.map((item) => (
            <div
              key={item.spec}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/80 bg-white/85 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[#0C1B14]">{item.spec}</div>
                <div className="text-[12px] text-[#33453D]">{item.use}</div>
              </div>
              <span className="shrink-0 rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#136F43]">
                {item.age}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slideId === 4) {
    return (
      <div className="rounded-2xl border border-[#C8102E]/15 bg-gradient-to-br from-[#FFF5F6]/80 via-white/80 to-[#EAF5EF]/70 p-5">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8102E]">
          <span>Chiến thuật Combo tăng AOV (giá trị đơn)</span>
          <Gift className="h-4 w-4" strokeWidth={1.6} />
        </div>
        <div className="my-3 flex items-center justify-center">
          <img
            src={`${baseImg}product-combo-cutout.webp`}
            alt="Combo lon bột và hộp pha sẵn GrowPLUS+ Đỏ"
            loading="lazy"
            decoding="async"
            className="product-drop-shadow h-36 w-auto object-contain"
          />
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-white/90 bg-white/90 p-3">
            <div className="text-xs font-semibold text-[#33453D]">1 Lon lẻ (TB giả định)</div>
            <div className="mt-0.5 font-display text-lg font-semibold text-[#0C1B14] tabular-nums">
              379.000đ
            </div>
          </div>
          <div className="rounded-xl border border-[#C8102E]/25 bg-[#FEF2F4] p-3">
            <div className="text-xs font-semibold text-[#C8102E]">Combo 2 Lon (850g/900g)</div>
            <div className="mt-0.5 font-display text-lg font-semibold text-[#C8102E] tabular-nums">
              745.000đ
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/90 bg-gradient-to-br from-[#0B4D2E] to-[#136F43] p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFCD00]">
          Bảo chứng niềm tin shop mới
        </span>
        <ShieldCheck className="h-5 w-5 text-[#FFCD00]" strokeWidth={1.6} />
      </div>
      <div className="mt-3 flex items-center gap-4">
        <div className="shrink-0 rounded-xl bg-white/95 p-1.5 shadow-md">
          <img
            src={`${baseImg}product-nutrition-cutout.webp`}
            alt="Mặt sau nhãn dinh dưỡng lon GrowPLUS+ Đỏ"
            loading="lazy"
            decoding="async"
            className="h-24 w-auto object-contain"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display text-lg font-semibold leading-snug">
            Chính hãng &middot; Date mới theo FEFO
          </div>
          <p className="mt-1 text-xs leading-relaxed text-emerald-100">
            FEFO: hàng hạn gần xuất trước · Nhãn CBSP 56-26/NTF/2025
          </p>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-[12.5px] text-emerald-50">
        <div className="flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2">
          <PackageCheck className="h-4 w-4 shrink-0 text-[#FFCD00]" strokeWidth={1.6} />
          <span>Đóng gói 2 lớp bóng khí + hộp carton cứng chống móp</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFCD00]" strokeWidth={1.6} />
          <span>Quay video đóng hàng &middot; Đổi trả kèm video mở hộp</span>
        </div>
      </div>
    </div>
  );
}

export default function KeywordListingSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('Tất cả sàn');
  const [activeSegmentIdx, setActiveSegmentIdx] = useState(0);
  const [showAllKeywords, setShowAllKeywords] = useState(false);
  const [shopeeProofOpen, setShopeeProofOpen] = useState(false);
  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skipMotion = reduce || isPrinting;

  useEffect(() => {
    if (!shopeeProofOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setShopeeProofOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shopeeProofOpen]);

  const filteredKeywords = useMemo(() => {
    const q = deferredSearchTerm.trim().toLowerCase();
    return KEYWORDS_DATA.filter((item) => {
      const matchSearch =
        !q ||
        item.keyword.toLowerCase().includes(q) ||
        item.intent.toLowerCase().includes(q);
      const matchCategory =
        categoryFilter === 'all' || item.category === categoryFilter;
      const matchPlatform =
        platformFilter === 'Tất cả sàn' ||
        item.platforms.includes(platformFilter);
      return matchSearch && matchCategory && matchPlatform;
    });
  }, [deferredSearchTerm, categoryFilter, platformFilter]);

  const totalVolume = useMemo(
    () => filteredKeywords.reduce((sum, item) => sum + item.volume, 0),
    [filteredKeywords]
  );

  const allKeywordsVolume = useMemo(
    () => KEYWORDS_DATA.reduce((sum, item) => sum + item.volume, 0),
    []
  );

  const maxKeywordVolume = 49500;
  const content = useSiteContent();
  const activeSegment = SEO_TITLE_SEGMENTS[activeSegmentIdx] || SEO_TITLE_SEGMENTS[0];
  const activeSegmentStyle = SEGMENT_STYLES[activeSegmentIdx] || SEGMENT_STYLES[0];
  const baseImg = `${import.meta.env.BASE_URL}images/`;
  const customSeoUrl = content.images.seoAnalyticsUrl;
  const topSixKeywords = useMemo(
    () => [...KEYWORDS_DATA].sort((a, b) => b.volume - a.volume).slice(0, 6),
    []
  );
  const hasActiveFilter =
    Boolean(deferredSearchTerm.trim()) ||
    categoryFilter !== 'all' ||
    platformFilter !== 'Tất cả sàn';
  const displayedKeywords =
    showAllKeywords || hasActiveFilter || isPrinting
      ? filteredKeywords
      : filteredKeywords.slice(0, 6);

  return (
    <section
      id="section-03"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
      style={{ borderTop: '1px solid var(--hairline)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-52 h-96 w-[28rem] max-w-[calc(100%-3rem)] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 140, 86, 0.2) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal y={16}>
          <div className="flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#33453D]">
            <span className="shrink-0 whitespace-nowrap font-bold text-[#C8102E]">/ 03</span>
            <span
              aria-hidden="true"
              className="mx-2.5 inline-block h-px w-5 shrink-0 bg-[#C8102E]/40 align-middle"
            />
            <span>Phần 5 · Từ khóa &amp; Tối ưu SEO sản phẩm (Nguyễn Đình Khoa)</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0C1B14] sm:text-[44px] lg:text-[52px]">
              Chiếm top tìm kiếm.
              <br />
              Chuẩn hóa từng điểm chạm Mall.
            </h2>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#33453D]">
              15 từ khóa trọng điểm kết hợp tiêu đề 5 mảnh ghép và bộ 5 ảnh sản phẩm thật.
            </p>
          </div>
          <div className="mt-5 max-w-3xl rounded-2xl border border-[#C8102E]/15 border-l-4 border-l-[#C8102E] bg-white/80 px-5 py-3.5 text-[15px] leading-relaxed text-[#0C1B14] shadow-sm backdrop-blur-sm">
            <span className="font-semibold text-[#C8102E]">Kết luận chính: </span>
            {SECTION_TAKEAWAYS['section-03']}
          </div>
        </Reveal>

        <Reveal y={20} className="mt-10">
        <LiquidGlassCard interactive={false} className="print-avoid-break p-5 sm:p-6">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {customSeoUrl ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/[0.07]">
                  <img
                    src={customSeoUrl}
                    alt="Minh họa SEO gian hàng Nutifood GrowPLUS+ Đỏ"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#C8102E]/15 bg-gradient-to-br from-white via-[#FFF7F8] to-[#EAF5EF] p-4">
                  <div
                    aria-hidden="true"
                    className="hero-can-spotlight pointer-events-none absolute inset-3 rounded-full"
                  />
                  <img
                    src={`${baseImg}product-combo-cutout.webp`}
                    alt="Bộ sản phẩm thật Nutifood GrowPLUS+ Đỏ lon bột và hộp pha sẵn"
                    loading="lazy"
                    decoding="async"
                    className="product-drop-shadow relative z-10 h-full max-h-[210px] w-auto object-contain"
                  />
                  <div className="liquid-glass-smoked absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-semibold text-white tabular-nums">
                    <span className="h-2 w-2 rounded-full bg-[#FFCD00]" />
                    <span>{formatNumber(allKeywordsVolume)} lượt tìm/tháng (ước tính)</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                <span>Chiến lược phủ sóng tìm kiếm đa sàn</span>
                <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2 py-0.5 text-[10px] tracking-normal text-[#8A5A00]">
                  Giả định / Mục tiêu
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                Từ khóa chính kéo lượt xem &middot; Từ khóa ngách chốt đơn
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#33453D]">
                Đấu thầu Shopee Search Ads cho từ khóa thương hiệu kết hợp tiêu đề 5 mảnh ghép và ảnh sản phẩm thật để tăng CTR (tỷ lệ nhấp vào sản phẩm) và CR (tỷ lệ chuyển đổi thành đơn hàng).
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-black/[0.08] pt-4 sm:grid-cols-3 tabular-nums">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl font-semibold tracking-tight text-[#136F43]">
                      49.500
                    </span>
                    <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2 py-0.5 text-[10px] font-semibold text-[#8A5A00]">
                      Giả định
                    </span>
                  </div>
                  <div className="mt-0.5 text-[13px] text-[#33453D]">
                    Lượt tìm từ khóa đầu/tháng
                  </div>
                </div>
                <div className="sm:border-l sm:border-black/[0.08] sm:pl-4">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                      4,6%
                    </span>
                    <span className="rounded-full border border-[#C8102E]/25 bg-[#FEF2F4] px-2 py-0.5 text-[10px] font-semibold text-[#C8102E]">
                      Mục tiêu
                    </span>
                  </div>
                  <div className="mt-0.5 text-[13px] text-[#33453D]">
                    CTR (tỷ lệ nhấp sản phẩm)
                  </div>
                </div>
                <div className="sm:border-l sm:border-black/[0.08] sm:pl-4">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl font-semibold tracking-tight text-[#C8102E]">
                      5,2%
                    </span>
                    <span className="rounded-full border border-[#C8102E]/25 bg-[#FEF2F4] px-2 py-0.5 text-[10px] font-semibold text-[#C8102E]">
                      Mục tiêu
                    </span>
                  </div>
                  <div className="mt-0.5 text-[13px] text-[#33453D]">
                    CR (tỷ lệ chuyển đổi đơn)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-6">
        <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                Nghiên cứu 15 từ khóa SEO sàn
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                Bộ từ khóa Shopee, TikTok Shop &amp; Lazada
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
              <span className="rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 font-semibold text-[#0C1B14]">
                Hiển thị: {filteredKeywords.length} / {KEYWORDS_DATA.length} từ khóa
              </span>
              <span className="rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3.5 py-1.5 font-semibold text-[#136F43]">
                Tổng lượt tìm/tháng: {formatNumber(totalVolume)}
              </span>
            </div>
          </div>

          <div className="no-print mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#33453D]"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm từ khóa hoặc nhu cầu mẹ bỉm..."
                aria-label="Tìm kiếm từ khóa SEO"
                className="h-11 w-full rounded-full border border-white/80 bg-white/70 pl-10 pr-11 text-base text-[#0C1B14] placeholder:text-[#33453D] backdrop-blur-md transition-shadow focus:border-[#136F43] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:h-10 sm:pr-9 sm:text-xs"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#33453D] transition-colors hover:bg-black/5 hover:text-[#0C1B14] sm:right-2 sm:h-7 sm:w-7"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="max-w-full overflow-x-auto no-scrollbar">
                <Highlight
                  mode="parent"
                  controlledItems
                  value={categoryFilter}
                  onValueChange={(val) => val && setCategoryFilter(val)}
                  containerClassName="inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md"
                  className="rounded-full bg-[#136F43] shadow-sm"
                >
                  {CATEGORY_FILTERS.map((cat) => (
                    <HighlightItem key={cat.key} value={cat.key}>
                      <button
                        type="button"
                        onClick={(e) => {
                          setCategoryFilter(cat.key);
                          e.currentTarget.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest'
                          });
                        }}
                        className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[active=true]:text-white sm:min-h-[34px]"
                      >
                        {cat.label}
                      </button>
                    </HighlightItem>
                  ))}
                </Highlight>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {PLATFORM_FILTERS.map((pf) => {
                  const isActive = platformFilter === pf;
                  return (
                    <button
                      key={pf}
                      type="button"
                      onClick={() => setPlatformFilter(pf)}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-[34px] ${
                        isActive
                          ? 'border-[#136F43] bg-[#EAF5EF] text-[#136F43]'
                          : 'border-white/75 bg-white/55 text-[#33453D] backdrop-blur-sm hover:text-[#0C1B14]'
                      }`}
                    >
                      {pf}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-black/[0.06] bg-[#F8FBF9]/90 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#0C1B14]">
                Biểu đồ Top 6 từ khóa có lượt tìm kiếm ước tính cao nhất / tháng
              </span>
              <span className="rounded-full border border-[#D99B26]/35 bg-[#FFF8DB] px-2 py-0.5 text-[10.5px] font-semibold text-[#8A5A00]">
                Số liệu giả định tham khảo
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {topSixKeywords.map((kw, idx) => {
                const pct = Math.max(12, Math.round((kw.volume / maxKeywordVolume) * 100));
                return (
                  <div key={kw.id} className="rounded-xl bg-white/85 px-3.5 py-2.5">
                    <div className="flex items-center justify-between gap-2 text-[13px]">
                      <span className="truncate font-semibold text-[#0C1B14]">
                        {idx + 1}. {kw.keyword}
                      </span>
                      <span className="shrink-0 font-semibold text-[#C8102E] tabular-nums">
                        {formatNumber(kw.volume)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/[0.06]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: idx === 0 ? '#C8102E' : '#136F43'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 text-[11px] font-semibold text-[#136F43] md:hidden">
            Vuốt ngang để xem đủ 6 cột &rarr;
          </div>

          <div
            className="mt-2 overflow-x-auto md:mt-5"
            style={{ borderTop: '1px solid var(--hairline)' }}
          >
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr
                  className="bg-white/45 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#33453D]"
                  style={{ borderBottom: '1px solid var(--hairline)' }}
                >
                  <th className="py-3.5 pl-4 pr-3">#</th>
                  <th className="px-3 py-3.5">Từ khóa tìm kiếm</th>
                  <th className="px-3 py-3.5">Nhóm &amp; Sàn</th>
                  <th className="px-3 py-3.5">Lượt tìm / tháng</th>
                  <th className="px-3 py-3.5">Cạnh tranh</th>
                  <th className="px-4 py-3.5">Ý định mua &amp; Vị trí gắn</th>
                </tr>
              </thead>
              <tbody>
                {displayedKeywords.map((kw, index) => {
                  const widthPercent = Math.max(
                    8,
                    Math.round((kw.volume / maxKeywordVolume) * 100)
                  );
                  return (
                    <tr
                      key={kw.id}
                      className="bg-white/20 transition-colors hover:bg-white/50"
                      style={{ borderBottom: '1px solid var(--hairline)' }}
                    >
                      <td className="py-3.5 pl-4 pr-3 text-xs text-[#33453D] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="font-semibold text-[#0C1B14]">{kw.keyword}</div>
                        <div className="mt-0.5 text-xs text-[#33453D]">{kw.intent}</div>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="text-xs font-semibold text-[#136F43]">
                          {kw.categoryLabel}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {kw.platforms.map((p) => (
                            <span
                              key={p}
                              className="rounded-full bg-[#EAF5EF] px-2 py-0.5 text-[10px] font-semibold text-[#136F43]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 tabular-nums">
                        <div className="text-xs font-semibold text-[#0C1B14]">
                          {formatNumber(kw.volume)}
                        </div>
                        <div className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-black/5">
                          <motion.div
                            className="h-full rounded-full bg-[#136F43]"
                            initial={skipMotion ? false : { scaleX: 0 }}
                            animate={isPrinting ? { scaleX: 1 } : undefined}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.05 }}
                            transition={{
                              duration: skipMotion ? 0 : 0.9,
                              ease: EDITORIAL_EASE
                            }}
                            style={{
                              width: `${widthPercent}%`,
                              transformOrigin: '0% 50%'
                            }}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            COMPETITION_BADGE[kw.competition] || ''
                          }`}
                        >
                          {kw.competition}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#33453D]">
                        {kw.placement}
                      </td>
                    </tr>
                  );
                })}
                {filteredKeywords.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center">
                      <p className="text-sm text-[#33453D]">
                        Không có từ khóa phù hợp bộ lọc hiện tại.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchTerm('');
                          setCategoryFilter('all');
                          setPlatformFilter('Tất cả sàn');
                        }}
                        className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#136F43]/25 bg-[#EAF5EF] px-4 py-1.5 text-xs font-semibold text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white sm:min-h-[36px]"
                      >
                        Đặt lại bộ lọc
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {!hasActiveFilter && !isPrinting && filteredKeywords.length > 6 && (
            <div className="no-print mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllKeywords((prev) => !prev)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#136F43]/25 bg-[#EAF5EF] px-5 text-xs font-semibold text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
              >
                {showAllKeywords
                  ? 'Thu gọn về Top 6 từ khóa'
                  : `Xem đủ ${filteredKeywords.length} từ khóa`}
              </button>
            </div>
          )}
        </LiquidGlassCard>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                Công thức đặt tên chuẩn SEO Shopee (Phần 5)
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0C1B14]">
                5 mảnh ghép: Tên SP + Dòng + Thương hiệu + Đặc điểm + Khối lượng
              </h3>

              <div className="liquid-glass-inset mt-5 flex flex-wrap gap-2 rounded-2xl p-4">
                {SEO_TITLE_SEGMENTS.map((seg, idx) => {
                  const s = SEGMENT_STYLES[idx] || SEGMENT_STYLES[1];
                  const isActive = idx === activeSegmentIdx;
                  return (
                    <button
                      key={seg.text}
                      type="button"
                      onClick={() => setActiveSegmentIdx(idx)}
                      style={{
                        backgroundColor: isActive ? s.bg : s.softBg,
                        color: isActive ? '#FFFFFF' : s.text,
                        borderColor: s.border
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-colors sm:min-h-[36px]"
                    >
                      {seg.text}
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-5 pt-5"
                style={{ borderTop: '1px solid var(--hairline)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSegmentIdx}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduce ? 0.01 : 0.22 }}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: activeSegmentStyle.bg }}
                      />
                      <span style={{ color: activeSegmentStyle.text }}>
                        Thành phần 0{activeSegmentIdx + 1}: {activeSegment.role}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#33453D]">
                      {activeSegment.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </LiquidGlassCard>
          </div>

          <div className="lg:col-span-5">
            <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-8">
              <Tabs defaultValue="after">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                    Trước / Sau tối ưu Mall
                  </div>

                  <TabsHighlight className="inset-0 rounded-full bg-[#136F43] shadow-sm">
                    <TabsList className="inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md">
                      <TabsHighlightItem value="before">
                        <TabsTrigger
                          value="before"
                          className="relative z-[1] inline-flex min-h-[44px] items-center rounded-full px-3 py-1 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[34px]"
                        >
                          Trước tối ưu
                        </TabsTrigger>
                      </TabsHighlightItem>
                      <TabsHighlightItem value="after">
                        <TabsTrigger
                          value="after"
                          className="relative z-[1] inline-flex min-h-[44px] items-center rounded-full px-3 py-1 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[34px]"
                        >
                          Sau tối ưu Mall
                        </TabsTrigger>
                      </TabsHighlightItem>
                    </TabsList>
                  </TabsHighlight>
                </div>

                <TabsContents className="mt-5">
                  <TabsContent value="before" className="px-1.5 py-1.5">
                    <div className="rounded-2xl border border-rose-200/70 bg-rose-50/50 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E]">
                        <XCircle className="h-4 w-4" strokeWidth={1.5} />
                        <span>Tiêu đề tự phát thiếu chuẩn</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#0C1B14]">
                        SỬA GROW PLUS ĐỎ GIÁ RẺ SIÊU HOT 900G!!!
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-rose-200/60 pt-3 text-xs tabular-nums">
                        <div>
                          <div className="text-[#33453D]">Hạn chế chính</div>
                          <div className="mt-0.5 text-xs font-semibold text-[#0C1B14]">
                            Viết hoa toàn bộ, thiếu tên hãng
                          </div>
                        </div>
                        <div>
                          <div className="text-[#33453D]">Độ tin cậy</div>
                          <div className="mt-0.5 text-xs font-semibold text-[#C8102E]">
                            Dễ bị nghi ngờ hàng trôi nổi
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="after" className="px-1.5 py-1.5">
                    <div className="rounded-2xl border border-[#136F43]/25 bg-[#EAF5EF]/75 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#136F43]">
                        <TrendingUp className="h-4 w-4" strokeWidth={1.5} />
                        <span>Ví dụ tiêu đề chuẩn SEO (Lon 900g)</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#0C1B14]">
                        Sữa bột GrowPLUS+ Đỏ Nutifood Suy Dinh Dưỡng, Thấp Còi – Lon 900g
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#136F43]/15 pt-3 text-xs tabular-nums">
                        <div>
                          <div className="text-[#33453D]">Tối ưu tìm kiếm</div>
                          <div className="mt-0.5 text-xs font-semibold text-[#136F43]">
                            Đủ từ khóa chính + thương hiệu
                          </div>
                        </div>
                        <div>
                          <div className="text-[#33453D]">Nhận diện SKU</div>
                          <div className="mt-0.5 text-xs font-semibold text-[#0C1B14]">
                            Rõ dòng đỏ &amp; khối lượng 900g
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </TabsContents>
              </Tabs>
            </LiquidGlassCard>
          </div>
        </div>
        </Reveal>

        <Reveal y={20} className="mt-6">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-7">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Nguyên tắc viết tiêu đề chuẩn SEO
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                  5 quy tắc bắt buộc khi đặt tên sản phẩm
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {SEO_TITLE_RULES.map((rule, idx) => (
                    <li key={rule} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0C1B14]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[10px] font-semibold text-[#136F43] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </LiquidGlassCard>
            </div>

            <div className="lg:col-span-6">
              <LiquidGlassCard interactive={false} className="print-avoid-break h-full p-6 sm:p-7">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Tối ưu theo hành vi tìm kiếm
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0C1B14]">
                  3 ví dụ khớp truy vấn thực tế
                </h3>
                <div className="mt-4 space-y-3">
                  {SEO_QUERY_EXAMPLES.map((ex) => (
                    <div key={ex.query} className="liquid-glass-inset rounded-xl p-3.5 text-xs">
                      <div className="font-semibold text-[#136F43]">{ex.query}</div>
                      <p className="mt-1 leading-relaxed text-[#33453D]">{ex.action}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#F5F7F6] px-3 py-2 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="ml-1.5 truncate font-semibold text-[#33453D]">
                        Shopee Search · Từ khóa thực tế
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShopeeProofOpen(true)}
                      className="no-print inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
                    >
                      <ZoomIn className="h-3 w-3" strokeWidth={1.7} />
                      <span>Mở rộng</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShopeeProofOpen(true)}
                    className="group relative block w-full overflow-hidden text-left"
                    aria-label="Phóng to ảnh chụp kết quả tìm kiếm Shopee"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}images/shopee-seo-proof.webp`}
                      alt="Ảnh chụp thực tế kết quả tìm kiếm Shopee cho từ khóa chuẩn SEO"
                      width={1280}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[2/1] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <div className="px-3 py-2 text-[11px] text-[#33453D]">
                    Ảnh chụp thực tế kết quả tìm kiếm Shopee cho từ khóa chuẩn SEO
                  </div>
                </div>
              </LiquidGlassCard>
            </div>
          </div>
        </Reveal>

        <Reveal y={20} className="mt-8">
        <LiquidGlassCard interactive={false} className="print-avoid-break p-6 sm:p-8">
          <Tabs defaultValue="1">
            <div className="flex flex-col gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#136F43]">
                  Định hướng bộ 5 ảnh sản phẩm gian hàng
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                  Lộ trình thuyết phục phụ huynh qua 5 khung hình
                </h3>
              </div>

              <div className="no-print">
                <TabsHighlight className="inset-0 rounded-full bg-[#136F43] shadow-sm">
                  <TabsList className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-white/75 bg-white/50 p-1 backdrop-blur-md lg:inline-flex lg:w-auto">
                    {LISTING_SLIDES.map((slide) => (
                      <TabsHighlightItem key={slide.id} value={String(slide.id)}>
                        <TabsTrigger
                          value={String(slide.id)}
                          onClick={(e) =>
                            e.currentTarget.scrollIntoView({
                              behavior: 'smooth',
                              inline: 'center',
                              block: 'nearest'
                            })
                          }
                          className="relative z-[1] inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#33453D] transition-colors data-[state=active]:text-white sm:min-h-[34px]"
                        >
                          {slide.tabTitle}
                        </TabsTrigger>
                      </TabsHighlightItem>
                    ))}
                  </TabsList>
                </TabsHighlight>
              </div>
            </div>

            <TabsContents className="mt-6">
              {LISTING_SLIDES.map((slide) => (
                <TabsContent key={slide.id} value={String(slide.id)} className="px-1.5 py-1.5">
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <SlideVisualMockup slideId={slide.id} />
                    </div>

                    <div className="lg:col-span-7">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-[#EAF5EF]/90 px-3 py-1 text-xs font-semibold text-[#136F43]">
                        <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>Khung 0{slide.id} &middot; {slide.subtitle}</span>
                      </div>

                      <h4 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#0C1B14]">
                        {slide.tabTitle}
                      </h4>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#33453D]">
                        {slide.goal}
                      </p>

                      <ul
                        className="mt-5 space-y-3 pt-4"
                        style={{ borderTop: '1px solid var(--hairline)' }}
                      >
                        {slide.checklist.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0C1B14]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#136F43]"
                              strokeWidth={1.5}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </TabsContents>
          </Tabs>
        </LiquidGlassCard>
        </Reveal>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {shopeeProofOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Ảnh chụp thực tế kết quả tìm kiếm Shopee"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setShopeeProofOpen(false)}
                className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-[#0C1B14]/80 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white p-4 shadow-2xl sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#136F43]">
                        Minh chứng SEO thực tế
                      </div>
                      <div className="font-display text-sm font-semibold text-[#0C1B14] sm:text-base">
                        Kết quả tìm kiếm Shopee cho &ldquo;sữa bột growplus+ đỏ nutifood suy dinh dưỡng, thấp còi - lon 900g&rdquo;
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShopeeProofOpen(false)}
                      aria-label="Đóng ảnh phóng to"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#136F43] transition-colors hover:bg-[#136F43] hover:text-white"
                    >
                      <X className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  </div>
                  <div className="max-h-[75vh] overflow-auto rounded-2xl border border-black/[0.06] bg-[#F8FAF9]">
                    <img
                      src={`${import.meta.env.BASE_URL}images/shopee-seo-proof.webp`}
                      alt="Ảnh chụp kết quả tìm kiếm Shopee phóng to"
                      className="h-auto w-full object-contain"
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
