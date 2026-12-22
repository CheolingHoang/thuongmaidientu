import { SiteContentConfig, SiteContentOverrides } from '../types/portal';

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  brandLabel: 'GrowPLUS+ Đỏ',
  heroEyebrow: 'Kế hoạch TMĐT · BKC Khoa Kinh tế',
  heroTitlePrefix: 'Kế hoạch bán hàng',
  heroTitleHighlight: 'Nutifood',
  heroTitleAccent: 'GrowPLUS+ Đỏ.',
  heroSubtitle:
    'Kế hoạch kinh doanh 3 tháng quy mô gian hàng trực tuyến cho sữa bột Nutifood GrowPLUS+ Đỏ (1+ tuổi) lon 850g/900g ứng dụng công thức FDI sáng chế USPTO trên Shopee, TikTok Shop và Lazada.',
  heroBadgeTop: 'Công thức FDI · Bằng sáng chế USPTO',
  footerAuthor: 'Nhóm 9 Thành Viên TMĐT',
  footerRightText: 'Kế hoạch bán hàng 3 tháng · Shopee, TikTok Shop & Lazada',
  academic: {
    school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
    faculty: 'Khoa Kinh tế',
    subject: 'Thương mại điện tử',
    academicYear: '2025 – 2028',
    classCode: '',
    groupName: 'Nhóm 9 thành viên',
    lecturer: ''
  },
  heroKpis: [
    {
      target: 159.18,
      decimals: 2,
      suffix: ' Tr',
      label: 'Doanh thu mục tiêu 3 tháng (VNĐ)'
    },
    {
      target: 420,
      decimals: 0,
      suffix: ' lon',
      label: 'Tổng sản lượng bán dự kiến (TB 379K/lon)'
    },
    {
      target: 29.6,
      decimals: 1,
      suffix: ' Tr',
      label: 'Ngân sách vận hành & MKT (Ads & TT 17 Tr)'
    },
    {
      target: 5.68,
      decimals: 2,
      suffix: ' Tr',
      label: 'Lợi nhuận ròng ước tính (3,6% DT)'
    }
  ],
  channels: [
    {
      name: 'Shopee',
      share: 60,
      revenue: 95.51,
      orders: 252,
      detail: 'Kênh chủ lực: Shopee Ads tìm kiếm, tối ưu tiêu đề SEO và voucher mở bán 15K–20K.'
    },
    {
      name: 'TikTok Shop',
      share: 30,
      revenue: 47.75,
      orders: 126,
      detail: 'Kéo chuyển đổi qua video ngắn, KOC mẹ & bé và livestream khung giờ 20h–22h.'
    },
    {
      name: 'Lazada',
      share: 10,
      revenue: 15.92,
      orders: 42,
      detail: 'Kênh mở rộng tiếp cận tệp phụ huynh ưu tiên nguồn gốc chính hãng & ngày đôi.'
    }
  ],
  overviewTitleLine1: 'Dinh dưỡng chuyên biệt.',
  overviewTitleLine2: 'Kế hoạch thực chiến trên sàn TMĐT.',
  overviewChartHeadline:
    'Shopee và TikTok Shop đóng góp 90% tổng doanh thu mục tiêu 159,18 Tr VNĐ (420 lon).',
  overviewParagraph1:
    "Nutifood GrowPLUS+ Đỏ là dòng sản phẩm dinh dưỡng của Công ty CP Thực phẩm Dinh dưỡng NutiFood (thành lập 29/03/2000), dành cho trẻ suy dinh dưỡng, thấp còi trên 1 tuổi với công thức FDI được USPTO (Mỹ) cấp bằng sáng chế gồm 2'-FL HMO, FOS/Inulin, MCT, DHA, Kẽm và Canxi.",
  overviewParagraph2:
    'Ở quy mô gian hàng khởi chạy 3 tháng, nhóm tập trung vào nhóm cha mẹ trẻ 25–38 tuổi mua sữa định kỳ trên Shopee, TikTok Shop và Lazada, giải quyết 3 rào cản lớn nhất: nguồn gốc chính hãng, hạn sử dụng xa và đóng gói chống móp lon thiếc.',
  persona: {
    name: 'Cha mẹ trẻ & Người chăm sóc trẻ (25 – 38 tuổi)',
    locations: 'TP.HCM, Hà Nội, Đà Nẵng, Cần Thơ, Bình Dương & đô thị',
    income: 'Hộ gia đình trung bình khá (12 – 30 triệu/tháng · chi 15–25% cho sữa)',
    childAge: 'Con nhỏ 1 – 6 tuổi (tần suất mua lặp lại 1–2 lần/tháng)'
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
      sku: 'Sữa bột GrowPLUS+ Đỏ – Lon 900g',
      spec: 'Lon thiếc 900g (trẻ 1+ tuổi)',
      listPrice: 395000,
      salePrice: 369000,
      role: 'SKU chủ lực hút khách',
      roleTone: 'red',
      note: 'Đầu phễu tham chiếu giá bán thấp hơn TB 379K, tối ưu từ khóa "sữa GrowPLUS+ 900g" trên Shopee.'
    },
    {
      sku: 'Sữa bột GrowPLUS+ Đỏ – Lon 850g',
      spec: 'Lon thiếc 850g (công thức FDI)',
      listPrice: 415000,
      salePrice: 389000,
      role: 'SKU biên lợi nhuận tốt',
      roleTone: 'navy',
      note: 'Phối hợp cùng lon 900g để tạo mức giá bán trung bình dự toán 379.000đ/lon (COGS 295.000đ/lon).'
    },
    {
      sku: 'Combo 2 Lon GrowPLUS+ Đỏ (850g/900g)',
      spec: '2 lon thiếc + quà tặng nhỏ / freeship',
      listPrice: 790000,
      salePrice: 745000,
      role: 'Nâng giá trị đơn (AOV)',
      roleTone: 'gold',
      note: 'Đẩy mạnh từ Tháng 2 giúp tối ưu chi phí đóng gói & phí ship trên mỗi đơn vị lon sữa.'
    },
    {
      sku: 'Combo 3 Lon Tiết Kiệm + Quà',
      spec: '3 lon thiếc + voucher tái mua',
      listPrice: 1185000,
      salePrice: 1105000,
      role: 'Khách hàng trung thành',
      roleTone: 'emerald',
      note: 'Phù hợp gia đình dùng định kỳ 2–3 tháng, giảm chi phí quảng cáo tìm khách mới.'
    },
    {
      sku: 'Sữa pha sẵn 110ml / 180ml (Bán kèm)',
      spec: 'Lốc 4 hộp giấy 110ml / 180ml',
      listPrice: 48000,
      salePrice: 44000,
      role: 'Sản phẩm dùng thử / chéo',
      roleTone: 'blue',
      note: 'Bán kèm giỏ hàng giúp bé mang đi học tiện lợi và kéo đánh giá đầu tiên cho gian hàng mới.'
    }
  ],
  zaloOa: {
    accountName: 'GrowPLUS+ Đỏ Shop Official',
    triggerTiming: 'Ngày thứ 21 – 25 sau khi giao lon 850g/900g (chu kỳ 3–4 tuần/lon)',
    voucherCode: 'GROW20K',
    greeting: 'Chào mẹ Minh Anh',
    body: 'Lon Nutifood GrowPLUS+ Đỏ (850g/900g) của bé sắp dùng hết rồi ạ. Mẹ đặt sớm hoặc chọn combo 2–3 lon để giữ đều lộ trình dinh dưỡng FDI, cam kết date mới và đóng gói 2 lớp bóng khí chống móp.',
    ctaButton: 'Nhận Voucher 20K tái mua'
  },
  monthlyForecast: [
    {
      month: 'Tháng 1',
      phase: 'Khởi tạo & Chuẩn hóa',
      revenue: 30.32,
      marketing: 5.9,
      profit: 0.82,
      orders: 80,
      aov: 379000,
      roas: 8.66,
      focus: 'Hoàn thiện gian hàng chuẩn SEO, có đơn hàng & đánh giá đầu tiên',
      milestones: [
        'Hoàn thiện gian hàng Shopee, TikTok Shop chuẩn SEO (từ khóa, hình ảnh, mô tả & hồ sơ ngành sữa).',
        'Chạy chương trình mở bán: voucher giảm 15K–20K, hỗ trợ freeship và đăng video giới thiệu.',
        'Seeding Facebook/Zalo/TikTok, test Shopee Ads ngân sách nhỏ (3,5 Tr Ads & TT) · Mục tiêu: 80 lon, đánh giá ≥ 4,8/5 và 20–30 review kèm ảnh.'
      ]
    },
    {
      month: 'Tháng 2',
      phase: 'Tăng tốc & Chuyển đổi',
      revenue: 53.06,
      marketing: 10.2,
      profit: 1.56,
      orders: 140,
      aov: 379000,
      roas: 8.84,
      focus: 'Tăng lưu lượng truy cập (traffic) và tối ưu tỷ lệ chuyển đổi (CVR)',
      milestones: [
        'Tăng ngân sách quảng cáo (6,0 Tr Ads & TT) vào nhóm từ khóa tìm kiếm có chuyển đổi tốt.',
        'Triển khai combo 2–3 lon tặng quà nhỏ/giảm giá có kiểm soát, giữ vững biên lợi nhuận.',
        'Hợp tác KOC mẹ & bé review ngắn trên TikTok, livestream khung 20h–22h, phản hồi chat dưới 5–15 phút · Mục tiêu: 140 lon (+75%), hủy đơn < 3%.'
      ]
    },
    {
      month: 'Tháng 3',
      phase: 'Giữ chân & Mở rộng',
      revenue: 75.8,
      marketing: 13.5,
      profit: 3.3,
      orders: 200,
      aov: 379000,
      roas: 10.11,
      focus: 'Tăng tỷ lệ khách mua lại (repeat) và tối ưu lợi nhuận ròng',
      milestones: [
        'Chạy remarketing và gửi voucher tri ân (GROW20K) cho khách T1–T2 đúng chu kỳ hết sữa 3–4 tuần/lon.',
        'Tổ chức mini-game/tích điểm đổi quà khi đánh giá trung thực; cắt giảm từ khóa tốn tiền ít ra đơn.',
        'Tổng kết số liệu, kiểm soát tồn kho theo nguyên tắc FEFO · Mục tiêu: 200 lon (+43%), tỷ lệ quay lại ≥ 20%, lãi ròng 3,30 Tr VNĐ.'
      ]
    }
  ],
  risks: [
    {
      risk: 'Móp lon khi vận chuyển',
      severity: 'Cao',
      impact: 'Khách hàng có thể từ chối nhận hoặc hoàn trả sản phẩm khi lon thiếc bị móp méo.',
      mitigation:
        'Đóng gói hai lớp bóng khí và hộp carton cứng; quay video quá trình đóng hàng để đối chiếu với đơn vị vận chuyển.'
    },
    {
      risk: 'Cạnh tranh giá với shop lớn / Mall',
      severity: 'Trung bình – Cao',
      impact: 'Khó cạnh tranh nếu giảm giá sâu; có thể làm giảm biên lợi nhuận ròng vốn còn mỏng.',
      mitigation:
        'Không chạy đua giảm giá sâu. Tập trung combo tiện lợi 2–3 lon, tư vấn nhanh, cam kết hạn sử dụng xa (date mới) và chăm sóc hậu mãi.'
    },
    {
      risk: 'Chi phí quảng cáo vượt ngân sách',
      severity: 'Cao',
      impact: 'Chi phí tăng nhưng không tạo đủ đơn hàng, làm giảm mạnh lợi nhuận thực tế.',
      mitigation:
        'Đặt giới hạn ngân sách theo ngày; thường xuyên rà soát ROAS, chi phí trên mỗi đơn (CIR) và tạm dừng ngay nhóm quảng cáo kém hiệu quả.'
    },
    {
      risk: 'Khách hàng chưa tin tưởng gian hàng mới',
      severity: 'Trung bình',
      impact: 'Tỷ lệ chuyển đổi thấp, ít đánh giá thực tế và khó tạo đơn tự nhiên ở tháng đầu.',
      mitigation:
        'Cung cấp hình ảnh, thông tin sản phẩm rõ ràng (lô/date, hóa đơn); phản hồi nhanh dưới 5–15 phút; khuyến khích khách để lại đánh giá trung thực.'
    },
    {
      risk: 'Tồn kho hoặc sản phẩm gần hết hạn',
      severity: 'Trung bình',
      impact: 'Tăng chi phí lưu kho và nguy cơ không bán được hàng đúng thời điểm.',
      mitigation:
        'Theo dõi hạn sử dụng theo lô, nhập hàng sát nhu cầu từng tháng (80 → 140 → 200 lon) và xuất kho theo nguyên tắc hàng gần hạn xuất trước (FEFO).'
    }
  ],
  conclusionTag: 'Tổng kết kế hoạch 3 tháng · Quy mô gian hàng TMĐT',
  conclusionTitle: 'Khả thi, tinh gọn & sẵn sàng triển khai trên 3 sàn.',
  conclusionDescription:
    'Kế hoạch GrowPLUS+ Đỏ 3 tháng theo số liệu Phần 8 đạt mục tiêu 420 lon, doanh thu 159.180.000đ và lợi nhuận ròng 5.680.000đ trên ngân sách vận hành – marketing 29.600.000đ.'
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
