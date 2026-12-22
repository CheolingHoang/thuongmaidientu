import { SiteContentConfig, SiteContentOverrides } from '../types/portal';

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  brandLabel: 'GrowPLUS+ Đỏ',
  heroEyebrow: 'Kế hoạch TMĐT · BKC Khoa Kinh tế',
  heroTitlePrefix: 'Kế hoạch bán hàng',
  heroTitleHighlight: 'Nutifood',
  heroTitleAccent: 'GrowPLUS+ Đỏ.',
  heroSubtitle:
    'Chiến dịch tăng trưởng 3 tháng cho sữa bột pha sẵn 110ml/180ml và sữa bột lon 850g/900g ứng dụng công thức FDI Thụy Điển trên Shopee Mall, TikTok Shop và Lazada Mall.',
  heroBadgeTop: 'Công thức FDI Thụy Điển',
  footerAuthor: 'Hoang Trong Tin',
  footerRightText: 'Chiến dịch 3 tháng trên Shopee Mall, TikTok Shop & Lazada Mall',
  academic: {
    school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
    faculty: 'Khoa Kinh tế',
    subject: 'Thương mại điện tử',
    academicYear: '2025 – 2028',
    classCode: '',
    groupName: '',
    lecturer: ''
  },
  heroKpis: [
    {
      target: 1.85,
      decimals: 2,
      suffix: ' Tỷ',
      label: 'Doanh thu mục tiêu 3 tháng (VNĐ)'
    },
    {
      target: 3854,
      decimals: 0,
      suffix: '',
      label: 'Tổng đơn hàng dự kiến (AOV 480K)'
    },
    {
      target: 4.2,
      decimals: 2,
      suffix: 'x',
      label: 'ROAS mục tiêu (Ngân sách 440 Tr)'
    },
    {
      target: 28,
      decimals: 0,
      suffix: '%',
      label: 'Tỷ lệ tái mua sau chu kỳ 25 ngày'
    }
  ],
  channels: [
    {
      name: 'Shopee Mall',
      share: 55,
      revenue: 1017.5,
      orders: 2120,
      detail: 'Kênh chủ lực tìm kiếm từ khóa và Thùng 48 hộp 110ml/180ml.'
    },
    {
      name: 'TikTok Shop',
      share: 32,
      revenue: 592.0,
      orders: 1233,
      detail: 'Bùng nổ qua 12 phiên Mega Livestream và 65+ KOC mẹ bỉm.'
    },
    {
      name: 'Lazada Mall',
      share: 13,
      revenue: 240.5,
      orders: 501,
      detail: 'Phủ tệp khách hàng trung thành săn deal Ngày Đôi & Lon 850g.'
    }
  ],
  overviewTitleLine1: 'Dinh dưỡng chuẩn Thụy Điển.',
  overviewTitleLine2: 'Dẫn đầu phân khúc trẻ em Việt.',
  overviewChartHeadline:
    'Shopee Mall và TikTok Shop đóng góp 87% tổng doanh thu mục tiêu 1,85 Tỷ VNĐ.',
  overviewParagraph1:
    "Nutifood GrowPLUS+ Đỏ ứng dụng công thức FDI độc quyền từ Viện Nghiên cứu Dinh dưỡng Nutifood Thụy Điển (NNRIS), kết hợp HMO (2'-FL), chất xơ FOS/Inulin cùng Kẽm và Vitamin A-C-E giúp bé đề kháng khỏe, tiêu hóa tốt và tăng cân đều đặn.",
  overviewParagraph2:
    'Kế hoạch tập trung vào chân dung Mẹ Bỉm Hiện Đại (24 – 38 tuổi) sinh sống tại TP.HCM, Hà Nội, Đà Nẵng, Cần Thơ & đô thị vệ tinh; ưu tiên gian hàng chính hãng Mall để xóa bỏ lo ngại hàng giả, cận date và móp méo khi giao thùng nặng.',
  persona: {
    name: 'Mẹ Bỉm Hiện Đại (24 – 38 tuổi)',
    locations: 'TP.HCM, Hà Nội, Đà Nẵng, Cần Thơ & đô thị vệ tinh',
    income: 'Thu nhập hộ gia đình trung bình – khá (15 – 35 triệu/tháng)',
    childAge: 'Có con nhỏ từ 1 – 6 tuổi (giai đoạn vàng tăng cân & đi nhà trẻ)'
  },
  images: {
    heroFarmUrl: '',
    productShowcaseUrl: '',
    seoAnalyticsUrl: '',
    livestreamUrl: '',
    fastDeliveryUrl: ''
  },
  visibleSections: {
    overview: true,
    pillarsMarket: true,
    keywordListing: true,
    pricingCreative: true,
    financialRoadmap: true,
    conclusionRisk: true
  },
  skuPricing: [
    {
      sku: 'Lốc 4 hộp pha sẵn 110ml',
      spec: '4 hộp × 110ml',
      listPrice: 48000,
      salePrice: 42000,
      role: 'Sản phẩm mồi (Traffic Driver)',
      roleTone: 'blue',
      note: 'Giúp khách mới cho bé thử vị với chi phí thấp, kéo lượt truy cập & đánh giá 5 sao đầu tiên.'
    },
    {
      sku: 'Thùng 48 hộp pha sẵn 110ml',
      spec: '48 hộp × 110ml',
      listPrice: 435000,
      salePrice: 395000,
      role: 'Best-seller chủ lực',
      roleTone: 'red',
      note: 'Chiếm ~45% tổng sản lượng đơn hàng. Dễ áp dụng Voucher 20K và chạy Shopee Search Ads.'
    },
    {
      sku: 'Thùng 48 hộp pha sẵn 180ml',
      spec: '48 hộp × 180ml',
      listPrice: 695000,
      salePrice: 635000,
      role: 'Tối ưu AOV',
      roleTone: 'gold',
      note: 'Phù hợp gia đình có bé 2–6 tuổi uống 2 hộp/ngày, đẩy giá trị đơn hàng trung bình lên > 500K.'
    },
    {
      sku: 'Lon sữa bột 850g / 900g',
      spec: 'Lon thiếc 850g / 900g',
      listPrice: 425000,
      salePrice: 389000,
      role: 'Khách hàng trung thành',
      roleTone: 'navy',
      note: 'Phục vụ thói quen pha sữa ấm buổi tối, kết hợp bán chéo cùng thùng pha sẵn.'
    },
    {
      sku: 'Combo 2 Thùng 110ml + Quà tặng',
      spec: '96 hộp × 110ml + Balo/Đồ chơi',
      listPrice: 870000,
      salePrice: 769000,
      role: 'Đẩy mạnh Ngày Đôi & Livestream',
      roleTone: 'emerald',
      note: 'Chủ lực chốt đơn trong 12 phiên Mega Livestream và Ngày Đôi 8.8 / 9.9 / 10.10.'
    }
  ],
  zaloOa: {
    accountName: 'Nutifood GrowPLUS+ Official OA',
    triggerTiming: 'Ngày thứ 25 sau khi giao thành công Thùng 48 hộp',
    voucherCode: 'GROW40K',
    greeting: 'Chào mẹ Minh Anh',
    body: 'Thùng GrowPLUS+ Đỏ 48 hộp của bé sắp hết rồi ạ. Mẹ đặt bổ sung sớm để không gián đoạn lộ trình tăng cân và đề kháng FDI từ Thụy Điển của con nhé.',
    ctaButton: 'Nhận Voucher 40K ngay'
  },
  monthlyForecast: [
    {
      month: 'Tháng 1',
      phase: 'Khởi động & Tối ưu',
      revenue: 400,
      marketing: 110,
      profit: 34,
      orders: 910,
      aov: 440000,
      roas: 3.64,
      focus: 'Chuẩn hóa Mall, SEO 100% SKU & gom đánh giá 5 sao',
      milestones: [
        'Hoàn thiện Gian hàng Chính hãng trên Shopee Mall, Lazada Mall & TikTok Shop.',
        'Tối ưu tiêu đề SEO và bộ 5 ảnh sản phẩm cho toàn bộ 5 nhóm SKU chiến lược.',
        'Chạy Shopee Search Ads nhóm từ khóa chính + booking 15 KOC mẹ bỉm tạo 150+ đánh giá 5 sao đầu tiên.'
      ]
    },
    {
      month: 'Tháng 2',
      phase: 'Tăng tốc & Livestream',
      revenue: 650,
      marketing: 155,
      profit: 79,
      orders: 1355,
      aov: 480000,
      roas: 4.19,
      focus: 'Mở rộng Affiliate 50+ KOC & 12 phiên Mega Livestream',
      milestones: [
        'Kích hoạt mạng lưới 50+ KOC Affiliate chuyên ngành Mẹ & Bé trên TikTok Shop.',
        'Tổ chức 12 phiên Mega Livestream (3 phiên/tuần) kết hợp Hot Mom & chuyên gia dinh dưỡng.',
        'Loại bỏ từ khóa tiêu tiền kém hiệu quả, dồn ngân sách cho SKU Thùng 110ml & 180ml.'
      ]
    },
    {
      month: 'Tháng 3',
      phase: 'Bùng nổ & Giữ chân',
      revenue: 800,
      marketing: 175,
      profit: 113,
      orders: 1589,
      aov: 503000,
      roas: 4.57,
      focus: 'Mega Sale Ngày Đôi, Combo 2 Thùng & Zalo OA Remarketing',
      milestones: [
        'Dồn lực chiến dịch Mega Sale Ngày Đôi với Combo 2 Thùng + Quà tặng Balo đẩy AOV vượt 500K.',
        'Kích hoạt chuỗi Zalo OA nhắc tái mua Ngày 25 cho tệp khách hàng Tháng 1 & Tháng 2.',
        'Đạt tỷ lệ mua lại 28%, ROAS toàn chiến dịch 4,20x và tổng doanh thu 1,85 Tỷ VNĐ.'
      ]
    }
  ],
  risks: [
    {
      risk: 'Hàng giả, hàng nhái & đại lý phá giá trên sàn',
      severity: 'Cao',
      impact: 'Làm giảm uy tín thương hiệu, mất đơn từ khách hàng nhạy cảm về giá.',
      mitigation:
        'Gắn huy hiệu Mall chính hãng nổi bật ở ảnh bìa, dùng tem xác thực QR từng thùng và áp dụng GWP (quà tặng độc quyền) thay vì giảm giá trực tiếp để giữ giá niêm yết.'
    },
    {
      risk: 'Sàn TMĐT điều chỉnh tăng phí cố định & phí dịch vụ',
      severity: 'Trung bình – Cao',
      impact: 'Thu hẹp biên lợi nhuận ròng nếu phụ thuộc hoàn toàn vào quảng cáo trả phí.',
      mitigation:
        'Đẩy mạnh lưu lượng tự nhiên từ TikTok Video, tăng AOV bằng Combo 2 Thùng để chia sẻ tỷ lệ phí vận chuyển/đơn và kéo khách quay lại qua Zalo OA với chi phí 0đ quảng cáo.'
    },
    {
      risk: 'Móp méo lon thiếc hoặc rò rỉ hộp sữa khi vận chuyển xa',
      severity: 'Trung bình',
      impact: 'Gây đánh giá 1 sao, tăng tỷ lệ hoàn hàng và chi phí đổi trả.',
      mitigation:
        'Áp dụng quy chuẩn đóng gói Carton 5 lớp + xốp chống sốc góc; tách tồn kho 2 miền TP.HCM & Hà Nội để ưu tiên giao Hỏa tốc 2H hoặc giao nội vùng.'
    },
    {
      risk: 'Đối thủ tung khuyến mãi mạnh trong các ngày Mega Sale',
      severity: 'Trung bình',
      impact: 'Tăng giá thầu quảng cáo (CPC) và phân tán sự chú ý của mẹ bỉm.',
      mitigation:
        'Đặt lịch đấu thầu từ khóa từ sớm trước D-Day 5 ngày, giữ chân tệp khách đã thêm giỏ hàng bằng Flash Sale 0h/12h và tận dụng KOC bác sĩ nhi khoa tạo độ tin cậy khác biệt.'
    }
  ],
  conclusionTag: 'Tổng kết chiến dịch 90 ngày · Nutifood GrowPLUS+ Đỏ',
  conclusionTitle: 'Sẵn sàng thuyết trình & triển khai trên 3 sàn TMĐT.',
  conclusionDescription:
    'Toàn bộ 6 mô-đun chiến lược từ phân tích Viện NNRIS Thụy Điển, SEO 15 từ khóa, phễu 5 SKU, truyền thông đa kênh đến dự toán ROAS đã hoàn chỉnh.'
};

function sanitizeImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (
    /^https?:\/\//i.test(trimmed) ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//'))
  ) {
    return trimmed;
  }
  return '';
}

function cloneDefaults(): SiteContentConfig {
  return {
    ...DEFAULT_SITE_CONTENT,
    academic: { ...DEFAULT_SITE_CONTENT.academic },
    heroKpis: DEFAULT_SITE_CONTENT.heroKpis.map((item) => ({ ...item })),
    channels: DEFAULT_SITE_CONTENT.channels.map((item) => ({ ...item })),
    persona: { ...DEFAULT_SITE_CONTENT.persona },
    images: { ...DEFAULT_SITE_CONTENT.images },
    visibleSections: { ...DEFAULT_SITE_CONTENT.visibleSections },
    skuPricing: DEFAULT_SITE_CONTENT.skuPricing.map((item) => ({ ...item })),
    zaloOa: { ...DEFAULT_SITE_CONTENT.zaloOa },
    monthlyForecast: DEFAULT_SITE_CONTENT.monthlyForecast.map((item) => ({
      ...item,
      milestones: [...item.milestones]
    })),
    risks: DEFAULT_SITE_CONTENT.risks.map((item) => ({ ...item }))
  };
}

export function mergeSiteContent(
  overrides?: SiteContentOverrides | null
): SiteContentConfig {
  const base = cloneDefaults();
  if (!overrides || typeof overrides !== 'object') {
    return base;
  }

  const pickString = (val: unknown, fallback: string) =>
    typeof val === 'string' ? val : fallback;

  const rawImages = overrides.images;
  const rawVisible = overrides.visibleSections;

  return {
    brandLabel: pickString(overrides.brandLabel, base.brandLabel),
    heroEyebrow: pickString(overrides.heroEyebrow, base.heroEyebrow),
    heroTitlePrefix: pickString(overrides.heroTitlePrefix, base.heroTitlePrefix),
    heroTitleHighlight: pickString(overrides.heroTitleHighlight, base.heroTitleHighlight),
    heroTitleAccent: pickString(overrides.heroTitleAccent, base.heroTitleAccent),
    heroSubtitle: pickString(overrides.heroSubtitle, base.heroSubtitle),
    heroBadgeTop: pickString(overrides.heroBadgeTop, base.heroBadgeTop),
    footerAuthor: pickString(overrides.footerAuthor, base.footerAuthor),
    footerRightText: pickString(overrides.footerRightText, base.footerRightText),
    academic: {
      ...base.academic,
      ...(overrides.academic || {})
    },
    heroKpis:
      Array.isArray(overrides.heroKpis) && overrides.heroKpis.length > 0
        ? overrides.heroKpis.map((item) => ({ ...item }))
        : base.heroKpis,
    channels:
      Array.isArray(overrides.channels) && overrides.channels.length > 0
        ? overrides.channels.map((item) => ({ ...item }))
        : base.channels,
    overviewTitleLine1: pickString(overrides.overviewTitleLine1, base.overviewTitleLine1),
    overviewTitleLine2: pickString(overrides.overviewTitleLine2, base.overviewTitleLine2),
    overviewChartHeadline: pickString(
      overrides.overviewChartHeadline,
      base.overviewChartHeadline
    ),
    overviewParagraph1: pickString(overrides.overviewParagraph1, base.overviewParagraph1),
    overviewParagraph2: pickString(overrides.overviewParagraph2, base.overviewParagraph2),
    persona: {
      ...base.persona,
      ...(overrides.persona || {})
    },
    images: {
      heroFarmUrl: sanitizeImageUrl(rawImages?.heroFarmUrl),
      productShowcaseUrl: sanitizeImageUrl(rawImages?.productShowcaseUrl),
      seoAnalyticsUrl: sanitizeImageUrl(rawImages?.seoAnalyticsUrl),
      livestreamUrl: sanitizeImageUrl(rawImages?.livestreamUrl),
      fastDeliveryUrl: sanitizeImageUrl(rawImages?.fastDeliveryUrl)
    },
    visibleSections: {
      overview:
        typeof rawVisible?.overview === 'boolean'
          ? rawVisible.overview
          : base.visibleSections.overview,
      pillarsMarket:
        typeof rawVisible?.pillarsMarket === 'boolean'
          ? rawVisible.pillarsMarket
          : base.visibleSections.pillarsMarket,
      keywordListing:
        typeof rawVisible?.keywordListing === 'boolean'
          ? rawVisible.keywordListing
          : base.visibleSections.keywordListing,
      pricingCreative:
        typeof rawVisible?.pricingCreative === 'boolean'
          ? rawVisible.pricingCreative
          : base.visibleSections.pricingCreative,
      financialRoadmap:
        typeof rawVisible?.financialRoadmap === 'boolean'
          ? rawVisible.financialRoadmap
          : base.visibleSections.financialRoadmap,
      conclusionRisk:
        typeof rawVisible?.conclusionRisk === 'boolean'
          ? rawVisible.conclusionRisk
          : base.visibleSections.conclusionRisk
    },
    skuPricing:
      Array.isArray(overrides.skuPricing) && overrides.skuPricing.length > 0
        ? overrides.skuPricing.map((item) => ({ ...item }))
        : base.skuPricing,
    zaloOa: {
      ...base.zaloOa,
      ...(overrides.zaloOa || {})
    },
    monthlyForecast:
      Array.isArray(overrides.monthlyForecast) && overrides.monthlyForecast.length > 0
        ? overrides.monthlyForecast.map((item) => ({
            ...item,
            milestones: Array.isArray(item.milestones) ? [...item.milestones] : []
          }))
        : base.monthlyForecast,
    risks:
      Array.isArray(overrides.risks) && overrides.risks.length > 0
        ? overrides.risks.map((item) => ({ ...item }))
        : base.risks,
    conclusionTag: pickString(overrides.conclusionTag, base.conclusionTag),
    conclusionTitle: pickString(overrides.conclusionTitle, base.conclusionTitle),
    conclusionDescription: pickString(
      overrides.conclusionDescription,
      base.conclusionDescription
    ),
    ...(overrides.updatedAt ? { updatedAt: overrides.updatedAt } : {})
  };
}
