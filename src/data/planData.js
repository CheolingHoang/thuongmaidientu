export const SECTIONS = [
  { id: 'section-01', num: '01', shortLabel: 'Tổng quan', title: 'Tổng Quan Đề Tài, Thương Hiệu & Sản Phẩm' },
  { id: 'section-02', num: '02', shortLabel: 'Thị trường', title: 'Thị Trường, Khách Hàng, Đối Thủ & SWOT' },
  { id: 'section-03', num: '03', shortLabel: 'SEO & Mall', title: 'Nghiên Cứu Từ Khóa & Tối Ưu Sản Phẩm' },
  { id: 'section-04', num: '04', shortLabel: 'Giá & Kênh', title: 'Giá, Khuyến Mãi, 3 Sàn & Nội Dung Đa Kênh' },
  { id: 'section-05', num: '05', shortLabel: 'Tài chính', title: 'Kế Hoạch 3 Tháng, Ngân Sách & Dự Toán P&L' },
  { id: 'section-06', num: '06', shortLabel: 'Rủi ro', title: 'Rủi Ro, Đạo Đức, Tổng Kết & Tài Liệu' }
];

export const SECTION_TAKEAWAYS = {
  'section-01':
    'GrowPLUS+ Đỏ giải đúng bài toán trẻ suy dinh dưỡng trên 1 tuổi với công thức FDI sáng chế USPTO; kế hoạch tập trung 90% doanh thu vào Shopee và TikTok Shop.',
  'section-02':
    'Sữa công thức TMĐT tăng +63% và tập trung mạnh vào Shop Mall; GrowPLUS+ Đỏ có lợi thế giá ~375K–379K/lon, mềm hơn một nửa so với PediaSure (~825K).',
  'section-03':
    '15 từ khóa trọng điểm kết hợp tiêu đề 5 mảnh ghép và bộ 5 ảnh thật giúp tối ưu CTR (tỷ lệ nhấp) và CR (tỷ lệ chuyển đổi) ngay từ tháng đầu.',
  'section-04':
    'Giữ giá trung bình 379K/lon, đẩy combo 2–3 lon kèm đóng gói 2 lớp chống móp và chăm sóc Zalo OA chu kỳ 3–4 tuần để bảo vệ biên lợi nhuận.',
  'section-05':
    'Mô hình 3 tháng khả thi ở quy mô shop mới: bán 420 lon, đạt doanh thu 159,18 Tr VNĐ, ngân sách 29,6 Tr và lãi ròng 5,68 Tr (dương ngay Tháng 1).',
  'section-06':
    '5 rủi ro vận hành trọng yếu đều có chốt kiểm soát cụ thể, đồng thời tuân thủ nghiêm Nghị định 100/2014/NĐ-CP và công bố chính thức từ nhãn sản phẩm.'
};

export const DATA_KIND_STYLES = {
  actual: {
    label: 'Thực tế',
    className: 'border-[#136F43]/25 bg-[#EAF5EF] text-[#136F43]'
  },
  assumption: {
    label: 'Giả định',
    className: 'border-[#D99B26]/35 bg-[#FFF8DB] text-[#8A5A00]'
  },
  target: {
    label: 'Mục tiêu',
    className: 'border-[#C8102E]/25 bg-[#FEF2F4] text-[#C8102E]'
  }
};

export const GLOSSARY_TERMS = [
  { term: 'FDI', definition: 'Foundation of Digestion & Immunity — Nền tảng Tiêu hóa & Miễn dịch (công thức kết hợp 2\'-FL HMO và FOS/Inulin).' },
  { term: 'USPTO', definition: 'Cơ quan Sáng chế & Nhãn hiệu Hoa Kỳ (nơi cấp bằng sáng chế bảo hộ độc quyền Công thức FDI).' },
  { term: 'COGS', definition: 'Cost of Goods Sold — Giá vốn hàng bán (295.000đ/lon trong mô hình giả định).' },
  { term: 'FEFO', definition: 'First Expired, First Out — Nguyên tắc xuất kho hàng có hạn sử dụng gần trước.' },
  { term: 'CTR', definition: 'Click-Through Rate — Tỷ lệ nhấp vào sản phẩm trên lượt hiển thị.' },
  { term: 'CR', definition: 'Conversion Rate — Tỷ lệ chuyển đổi từ lượt xem sang đơn hàng.' },
  { term: 'AOV', definition: 'Average Order Value — Giá trị đơn hàng trung bình.' },
  { term: 'ROAS', definition: 'Return on Ad Spend — Doanh thu tạo ra trên mỗi đồng chi phí quảng cáo.' },
  { term: 'CIR', definition: 'Cost-to-Income Ratio — Tỷ lệ chi phí quảng cáo trên doanh thu.' }
];

export const OVERVIEW_KEY_BULLETS = [
  {
    label: 'Thương hiệu & sản phẩm',
    text: 'NutiFood (thành lập 29/03/2000); GrowPLUS+ Đỏ là thực phẩm dùng cho chế độ ăn đặc biệt cho trẻ suy dinh dưỡng, thấp còi trên 1 tuổi (CBSP 56-26/NTF/2025).'
  },
  {
    label: 'Lợi thế khoa học',
    text: 'Công thức FDI (Foundation of Digestion & Immunity – Nền tảng Tiêu hóa & Miễn dịch) do Viện NNRIS Thụy Điển phát triển, được USPTO (Cơ quan Sáng chế & Nhãn hiệu Hoa Kỳ) cấp bằng bảo hộ.'
  },
  {
    label: 'Tập trung 3 sàn TMĐT',
    text: 'Shopee (60%) và TikTok Shop (30%) tạo 90% doanh thu mục tiêu, Lazada (10%) mở rộng tệp khách ưu tiên chính hãng.'
  },
  {
    label: '3 rào cản shop mới cần gỡ',
    text: 'Chứng minh nguồn gốc chính hãng, cam kết date mới theo FEFO (hàng hạn gần xuất trước) và đóng gói 2 lớp bóng khí chống móp lon.'
  }
];

export const DEFAULT_GROUP_INFO = {
  school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
  faculty: 'Khoa Kinh tế',
  subject: 'Thương mại điện tử',
  classCode: 'Nhóm thực hiện: 10 thành viên',
  groupName: 'Đề tài: Kế hoạch bán hàng Nutifood GrowPLUS+ Đỏ trên sàn TMĐT',
  academicYear: 'Niên khóa: 2025 – 2028',
  members: [
    {
      id: 1,
      name: 'Nguyễn Đăng Khôi',
      mssv: '23002305',
      role: 'Phần 1 · Tổng quan đề tài',
      tasks: 'Lý do chọn sản phẩm, mục đích, phạm vi và phương pháp nghiên cứu'
    },
    {
      id: 2,
      name: 'Huỳnh Vũ Uyên Thy',
      mssv: '23003374',
      role: 'Phần 2 · Thương hiệu & Sản phẩm',
      tasks: 'Giới thiệu NutiFood, dòng GrowPLUS+ Đỏ, phân biệt sữa bột/pha sẵn và 8 dưỡng chất'
    },
    {
      id: 3,
      name: 'Nguyễn Lưu Thanh Trúc',
      mssv: '23000044',
      role: 'Phần 3 · Thị trường & Khách hàng',
      tasks: 'Tổng quan thị trường sữa Việt Nam, xu hướng mua online, chân dung khách hàng & 5 yếu tố quyết định'
    },
    {
      id: 4,
      name: 'Nguyễn Trọng Hoàng',
      mssv: '23002303',
      role: 'Phần 4 · Đối thủ & SWOT',
      tasks: 'So sánh PediaSure, Dielac Grow Plus 2+, đối thủ thứ cấp và ma trận SWOT'
    },
    {
      id: 5,
      name: 'Nguyễn Đình Khoa',
      mssv: '23001379',
      role: 'Phần 5 · Từ khóa & SEO sản phẩm',
      tasks: 'Công thức đặt tên chuẩn SEO Shopee, 5 nguyên tắc viết tiêu đề và ví dụ tối ưu'
    },
    {
      id: 6,
      name: 'Nguyễn Quốc Duy',
      mssv: '23002304',
      role: 'Phần 6 · Giá, KM & Vận chuyển',
      tasks: 'So sánh giá 4 kênh, chiến lược giá cạnh tranh, voucher/combo, FEFO & chống giả'
    },
    {
      id: 7,
      name: 'Nguyễn Hoàng Hải',
      mssv: '23002296',
      role: 'Phần 7 · Kế hoạch bán hàng 3 sàn',
      tasks: 'Mở gian hàng Shopee/Lazada/TikTok Shop, quản lý đơn hàng, CSKH và tăng chuyển đổi'
    },
    {
      id: 8,
      name: 'Huỳnh Nghĩa Hiếu',
      mssv: '23002410',
      role: 'Phần 8 · Kế hoạch 3 tháng & Ngân sách',
      tasks: 'Lộ trình 420 lon, dự toán doanh thu 159,18 Tr, ngân sách 29,6 Tr và lợi nhuận ròng 5,68 Tr'
    },
    {
      id: 9,
      name: 'Nguyễn Lê Yến Trang',
      mssv: '23000023',
      role: 'Phần 9 · Rủi ro, Tổng kết & Tham khảo',
      tasks: 'Bảng 5 rủi ro & phương án kiểm soát, tổng kết kế hoạch theo Phần 8 và tài liệu tham khảo'
    },
    {
      id: 10,
      name: 'Hoàng Trọng Tín',
      mssv: '23000063',
      role: 'Nhóm trưởng · Thiết kế Website Báo cáo & Điều phối tổng thể',
      tasks: 'Tổng hợp 9 chuyên đề, xây dựng website báo cáo và đồng bộ số liệu quy mô shop (159,18 Tr / 420 lon)'
    }
  ]
};

export const HERO_KPIS = [
  {
    id: 'revenue',
    label: 'Doanh thu mục tiêu 3 tháng',
    target: 159.18,
    decimals: 2,
    suffix: ' Tr',
    sublabel: 'Dự toán quy mô shop · 420 lon × 379.000đ',
    accent: 'red'
  },
  {
    id: 'orders',
    label: 'Tổng sản lượng bán dự kiến',
    target: 420,
    decimals: 0,
    suffix: ' lon',
    sublabel: 'T1: 80 · T2: 140 · T3: 200 lon (850g/900g)',
    accent: 'navy'
  },
  {
    id: 'budget',
    label: 'Ngân sách vận hành & MKT',
    target: 29.6,
    decimals: 1,
    suffix: ' Tr',
    sublabel: 'Ads & truyền thông 17 Tr · Phí/VC/ĐG 12,6 Tr',
    accent: 'gold'
  },
  {
    id: 'profit',
    label: 'Lợi nhuận ròng ước tính',
    target: 5.68,
    decimals: 2,
    suffix: ' Tr',
    sublabel: 'Biên gộp 22,2% · Biên ròng 3,6% DT',
    accent: 'emerald'
  }
];

/* PHẦN 1 – NGUYỄN ĐĂNG KHÔI: Tổng quan đề tài */
export const PROJECT_OVERVIEW_TABS = [
  {
    id: 'reason',
    tabLabel: 'Lý do chọn sản phẩm',
    title: 'Vì sao chọn sữa Nutifood GrowPLUS+ Đỏ?',
    summary:
      'Dòng sản phẩm dinh dưỡng quen thuộc, khách hàng mục tiêu rõ ràng và giàu tiềm năng tiếp cận trên các sàn TMĐT Việt Nam.',
    items: [
      {
        heading: 'Sản phẩm quen thuộc & đúng nhu cầu',
        detail:
          'GrowPLUS+ Đỏ của NutiFood được nhiều phụ huynh Việt quan tâm khi tìm giải pháp dinh dưỡng cho trẻ suy dinh dưỡng, thấp còi.'
      },
      {
        heading: 'Thị trường cạnh tranh sôi động',
        detail:
          'Phân khúc sữa dinh dưỡng trẻ em có mức cạnh tranh cao, tạo điều kiện phân tích thực tế về giá bán, bao bì và chiến lược quảng bá.'
      },
      {
        heading: 'Phù hợp kinh doanh trên sàn TMĐT',
        detail:
          'Người mua dễ tìm kiếm thông tin, so sánh giá, xem đánh giá và đặt mua trực tuyến qua Shopee, Lazada và TikTok Shop.'
      },
      {
        heading: 'Vận dụng kiến thức thực tiễn',
        detail:
          'Kết hợp nghiên cứu thị trường, marketing số và quản trị vận hành sàn để đề xuất kế hoạch bán hàng khả thi.'
      }
    ]
  },
  {
    id: 'purpose',
    tabLabel: 'Mục đích kế hoạch',
    title: '6 mục tiêu xây dựng kế hoạch bán hàng',
    summary:
      'Xác định hướng kinh doanh tinh gọn, tiếp cận đúng phụ huynh mục tiêu và đảm bảo hiệu quả kinh tế trên sàn TMĐT.',
    items: [
      {
        heading: 'Nghiên cứu thị trường',
        detail: 'Tìm hiểu nhu cầu sữa dinh dưỡng, xu hướng mua trực tuyến và mức độ quan tâm đối với GrowPLUS+ Đỏ.'
      },
      {
        heading: 'Xác định khách hàng mục tiêu',
        detail: 'Tập trung vào phụ huynh có con nhỏ: nhu cầu, khả năng chi trả và yếu tố ảnh hưởng quyết định mua.'
      },
      {
        heading: 'Chiến lược bán hàng',
        detail: 'Lựa chọn Shopee, Lazada và TikTok Shop; xây dựng giá bán, ưu đãi và chính sách chăm sóc khách hàng.'
      },
      {
        heading: 'Chiến lược marketing',
        detail: 'Đề xuất hoạt động quảng cáo, video/nội dung giới thiệu sản phẩm và chương trình khuyến mãi kéo đơn.'
      },
      {
        heading: 'Dự toán hiệu quả kinh doanh',
        detail: 'Xác định chi phí vốn, vận hành, doanh thu và lợi nhuận dự kiến để đánh giá tính khả thi tài chính.'
      },
      {
        heading: 'Nâng cao khả năng cạnh tranh',
        detail: 'Tạo khác biệt về đóng gói, tư vấn và date mới để xây dựng uy tín và tệp khách mua lặp lại.'
      }
    ]
  },
  {
    id: 'scope',
    tabLabel: 'Phạm vi nghiên cứu',
    title: '5 giới hạn phạm vi nghiên cứu đề tài',
    summary:
      'Khoanh vùng rõ thị trường, sản phẩm, khách hàng, kênh bán và nội dung để đảm bảo kế hoạch sát thực tế.',
    items: [
      {
        heading: 'Phạm vi thị trường',
        detail: 'Thị trường Việt Nam, tập trung hoạt động mua sắm trực tuyến trên các sàn TMĐT.'
      },
      {
        heading: 'Phạm vi sản phẩm',
        detail: 'Sữa dinh dưỡng GrowPLUS+ Đỏ của NutiFood (trọng tâm quy mô shop: lon 850g/900g cho trẻ 1+ tuổi).'
      },
      {
        heading: 'Phạm vi khách hàng',
        detail: 'Các bậc phụ huynh có con nhỏ và người trực tiếp chăm sóc, mua sữa dinh dưỡng cho trẻ em.'
      },
      {
        heading: 'Phạm vi kênh bán hàng',
        detail: 'Shopee, TikTok Shop (2 kênh chủ lực) và Lazada (kênh mở rộng).'
      },
      {
        heading: 'Phạm vi nội dung',
        detail: 'Nhu cầu thị trường, khách hàng, đối thủ, giá bán, SEO, quảng cáo, khuyến mãi và dự toán 3 tháng.'
      }
    ]
  },
  {
    id: 'methods',
    tabLabel: 'Phương pháp nghiên cứu',
    title: '5 phương pháp thu thập & phân tích dữ liệu',
    summary:
      'Kết hợp dữ liệu thứ cấp đáng tin cậy với quan sát thực tế các gian hàng để tạo cơ sở cho kế hoạch.',
    items: [
      {
        heading: 'Thu thập thông tin thứ cấp',
        detail: 'Tổng hợp từ website NutiFood, báo cáo thị trường (Metric VN, NielsenIQ) và dữ liệu trên Shopee, Lazada, TikTok Shop.'
      },
      {
        heading: 'Khảo sát thị trường & khách hàng',
        detail: 'Tìm hiểu nhu cầu, mức giá phù hợp, tần suất mua và tiêu chí lựa chọn sữa của phụ huynh có con nhỏ.'
      },
      {
        heading: 'Phân tích đối thủ cạnh tranh',
        detail: 'So sánh giá bán, hình ảnh, quảng cáo, ưu đãi, chính sách giao hàng và đánh giá của các sản phẩm cùng phân khúc.'
      },
      {
        heading: 'Quan sát thực tế trên sàn',
        detail: 'Theo dõi cách gian hàng trình bày sản phẩm, phản hồi bình luận, tư vấn chat và triển khai khuyến mãi.'
      },
      {
        heading: 'Tổng hợp & phân tích dữ liệu',
        detail: 'Phân loại, đối chiếu số liệu để xác định mục tiêu, chọn kênh và lập bảng dự toán chi phí – doanh thu – lợi nhuận.'
      }
    ]
  }
];

/* PHẦN 2 – HUỲNH VŨ UYÊN THY: Giới thiệu thương hiệu & sản phẩm */
export const BRAND_PROFILE = {
  companyName: 'Công ty Cổ phần Thực phẩm Dinh dưỡng NutiFood',
  foundedDate: '29/03/2000',
  productName: 'NutiFood GrowPLUS+ Suy Dinh Dưỡng (Màu Đỏ)',
  targetGroup: 'Trẻ suy dinh dưỡng, thấp còi (trọng tâm truyền thông: trẻ trên 1 tuổi / 1–10 tuổi)',
  distinctionNote:
    'Cần phân biệt rõ GrowPLUS+ Đỏ (dành cho trẻ suy dinh dưỡng, thấp còi) với các dòng màu khác như Vàng (sữa non đề kháng), Xanh (tăng cân khỏe mạnh) hay trắng/A2 (tiêu hóa êm dịu).',
  milestones: [
    { year: '2000', label: 'Chính thức thành lập ngày 29/03/2000 tại Việt Nam.' },
    { year: 'Mở rộng', label: 'Phát triển danh mục đa dạng sữa và thực phẩm dinh dưỡng.' },
    { year: 'Đầu tư', label: 'Xây dựng nhà máy, công nghệ hiện đại và nghiên cứu dinh dưỡng.' },
    { year: 'Hiện nay', label: 'Hệ thống phân phối trong nước & quốc tế, nổi bật với GrowPLUS+.' }
  ]
};

export const PRODUCT_FORMATS_COMPARE = [
  {
    type: 'Sữa bột (Lon thiếc)',
    badge: 'SKU chủ lực quy mô shop',
    isPrimary: true,
    form: 'Dạng bột, cần pha với nước ấm đúng hướng dẫn.',
    packaging: 'Lon thiếc màu đỏ chủ đạo, có nắp đậy kín, in rõ logo NutiFood, công thức FDI và độ tuổi.',
    sizes: '350g, 400g, 850g, 900g, 1,5kg (kế hoạch shop tập trung 850g & 900g).',
    usage: 'Phù hợp cho bé uống đều đặn tại nhà, tối ưu chi phí mỗi ly sữa.'
  },
  {
    type: 'Sữa pha sẵn (Hộp giấy)',
    badge: 'Bán kèm / mở rộng',
    isPrimary: false,
    form: 'Dạng lỏng, uống trực tiếp không cần pha chế.',
    packaging: 'Hộp giấy nhỏ gọn màu đỏ đặc trưng, có ống hút đi kèm tiện lợi.',
    sizes: 'Dung tích phổ biến: 110ml và 180ml (lốc 4 hộp hoặc thùng 48 hộp).',
    usage: 'Thuận tiện cho bé mang đi học, đi chơi hoặc bổ sung bữa phụ nhanh.'
  }
];

export const NUTRITION_TABLE = [
  { nutrient: 'MCT', benefit: 'Bổ sung năng lượng nhanh, dễ hấp thu cho trẻ nhẹ cân' },
  { nutrient: 'DHA', benefit: 'Hỗ trợ phát triển não bộ và thị giác' },
  { nutrient: 'Canxi, Vitamin D3', benefit: 'Hỗ trợ phát triển hệ xương chắc khỏe và chiều cao' },
  { nutrient: 'Sắt', benefit: 'Hỗ trợ tạo hồng cầu và phát triển thể chất' },
  { nutrient: 'Kẽm', benefit: 'Hỗ trợ tăng trưởng, ăn ngon miệng và tăng miễn dịch' },
  { nutrient: 'FOS, Inulin', benefit: 'Chất xơ hòa tan hỗ trợ tiêu hóa và giảm táo bón' },
  { nutrient: "2'-FL HMO", benefit: 'Hỗ trợ sức khỏe đường ruột và sức đề kháng' },
  { nutrient: 'Lysin', benefit: 'Góp phần hỗ trợ hấp thu và tăng trưởng' }
];

/* PHẦN 3 – NGUYỄN LƯU THANH TRÚC: Thị trường sữa VN & xu hướng mua online */
export const BRAND_PILLARS = [
  {
    title: 'Thị trường 133.000 tỷ & TMĐT tăng +63%',
    badge: 'Thực tế · Metric.vn 2024–2025',
    description:
      'Ngành sữa VN đạt ~133.000 tỷ (2025); sữa công thức TMĐT gần 7.000 tỷ/12 tháng (+63%). Mức tiêu thụ 27–29 lít/người/năm vẫn thấp hơn Thái Lan (35 lít) và Singapore (45 lít).'
  },
  {
    title: 'Xu hướng "Shop Mall hóa" & hành vi AISAS',
    badge: 'Thực tế · 84,7% doanh thu',
    description:
      'Hơn 73% đơn online qua điện thoại; trên Shopee, nhóm Mall chiếm 84,7% doanh thu sữa nước. Phụ huynh mua theo AISAS: xem video → tra thành phần/review → chốt đơn.'
  },
  {
    title: '4 động lực dẫn dắt tăng trưởng ngành hàng',
    badge: 'Thực tế · Metric.vn',
    description:
      'Cao cấp hóa chuyên biệt (+77% phân khúc > 900K), sữa pha sẵn tiện lợi (+130%), mua theo combo (+78%) và chăm sóc tái mua qua Live Chat/Zalo OA.'
  }
];

export const TOP_DAIRY_GROUPS = [
  {
    group: 'Abbott (Ensure, PediaSure, Similac)',
    positioning: 'Cao cấp, dinh dưỡng chuyên biệt & tăng trưởng',
    edge: 'Dẫn đầu thị phần sữa công thức VN, uy tín toàn cầu, giá TB cao'
  },
  {
    group: 'Vinamilk (Optimum Gold, Dielac, YokoGold)',
    positioning: 'Đa dạng từ đại chúng đến cao cấp',
    edge: 'Phủ sóng toàn quốc, sản lượng cao trên TMĐT, tự chủ nguyên liệu'
  },
  {
    group: 'FrieslandCampina (Friso, Dutch Lady)',
    positioning: 'Đại chúng và trung – cao cấp cho trẻ em',
    edge: 'Tiêu chuẩn châu Âu, mạnh về tiêu hóa và miễn dịch'
  },
  {
    group: 'Nestlé (NAN, Lactogen, Cerelac)',
    positioning: 'Đại chúng đến cao cấp',
    edge: 'Thế mạnh đạm Optipro, sữa mát nhập khẩu'
  },
  {
    group: 'NutiFood (GrowPLUS+)',
    positioning: 'Dinh dưỡng nhi khoa nội địa, đặc trị suy dinh dưỡng',
    edge: 'Nghiên cứu riêng cho thể trạng trẻ Việt, tăng trưởng mạnh online',
    isHero: true
  }
];

export const TARGET_PERSONA = {
  name: 'Cha mẹ trẻ & Người chăm sóc trẻ (25 – 38 tuổi)',
  locations: 'TP.HCM, Hà Nội, Đà Nẵng, Cần Thơ, Bình Dương & đô thị',
  income: 'Hộ gia đình trung bình khá (12 – 30 triệu/tháng · chi 15–25% cho sữa)',
  childAge: 'Con nhỏ 1 – 6 tuổi (tần suất mua lặp lại 1–2 lần/tháng)',
  demographicsBreakdown: [
    {
      group: 'Độ tuổi',
      segments: [
        { label: '25 – 35 tuổi (Cốt lõi)', share: '65% – 70%', note: 'Millennials & Gen Z thành thạo app TMĐT, mua hàng tuần.' },
        { label: '36 – 45 tuổi (Mở rộng)', share: '20% – 25%', note: 'Ưu tiên ổn định, ít đổi sữa khi con uống hợp.' },
        { label: 'Trên 45 tuổi', share: '< 10%', note: 'Ông bà/người chăm trẻ, thường nhờ con cái đặt hộ.' }
      ]
    },
    {
      group: 'Nghề nghiệp',
      segments: [
        { label: 'Văn phòng / công chức / giáo viên', share: '50% – 55%', note: 'Thu nhập ổn định, đặt hàng giờ trưa hoặc buổi tối.' },
        { label: 'Kinh doanh tự do / Freelancer', share: '25% – 30%', note: 'Thời gian linh hoạt, hay xem livestream săn mã.' },
        { label: 'Nội trợ / nghỉ thai sản', share: '15% – 20%', note: 'Nghiên cứu kỹ bảng thành phần & hội nhóm review.' }
      ]
    },
    {
      group: 'Thu nhập hộ gia đình',
      segments: [
        { label: 'Trung bình khá (12 – 25 Tr)', share: '55% – 60%', note: 'Cân nhắc giá/chất lượng, chuộng combo & freeship.' },
        { label: 'Thu nhập cao (> 25 Tr)', share: '25% – 30%', note: 'Ít nhạy cảm giá, sẵn sàng mua dòng chuyên biệt.' },
        { label: 'Trung bình (< 12 Tr)', share: '10% – 15%', note: 'Ưu tiên thương hiệu nội địa uy tín, săn sale ngày đôi.' }
      ]
    }
  ],
  painPoints: [
    'Lo sợ mua nhầm sữa giả, hàng cận date hoặc bảo quản kém ảnh hưởng sức khỏe của bé.',
    'Lo ngại sữa không hợp cơ địa gây rối loạn tiêu hóa, táo bón hoặc bé không hợp vị.',
    'Ngại phí vận chuyển cao do lon sữa/thùng sữa nặng và rủi ro móp méo khi giao hàng xa.'
  ],
  shoppingBehaviors: [
    'Nữ giới (mẹ) chiếm 75–85% quyết định chọn sữa; nam giới (bố) chiếm 15–25% đặt lại hoặc thanh toán.',
    'Kiểm tra kỹ đánh giá ≥ 4,8★, bình luận kèm ảnh/video thật và lời khuyên từ bác sĩ/KOC trước khi chốt.',
    'Chuộng mua combo 2–3 lon vào Ngày Đôi (9/9, 10/10, 11/11, 12/12) hoặc ngày lương về 15 & 25.'
  ],
  expectations: [
    'Cam kết 100% chính hãng, hóa đơn & nguồn gốc rõ ràng, hạn sử dụng xa.',
    'Tư vấn nhanh tình trạng thể chất của bé (tăng cân, chiều cao, tiêu hóa) qua Live Chat/Zalo.',
    'Giá minh bạch kèm voucher/freeship, đóng gói chống sốc kỹ và đổi trả linh hoạt khi lỗi vận chuyển.'
  ]
};

export const PURCHASE_FACTORS = [
  {
    factor: 'Nguồn gốc xuất xứ',
    role: 'Điều kiện cần (Lọc gian hàng)',
    impact: 'Rất cao',
    score: 95,
    criteria: 'Nhãn Mall/chính hãng, hóa đơn VAT, cam kết hoàn tiền và hạn sử dụng mới.'
  },
  {
    factor: 'Thành phần dinh dưỡng',
    role: 'Đáp ứng thể chất của trẻ',
    impact: 'Rất cao',
    score: 92,
    criteria: 'Công thức FDI (2\'-FL HMO, FOS/Inulin), hỗ trợ tăng cân, chiều cao và tiêu hóa.'
  },
  {
    factor: 'Thương hiệu',
    role: 'Bảo chứng uy tín & an toàn',
    impact: 'Cao',
    score: 85,
    criteria: 'Thương hiệu có bằng chứng khoa học, được chuyên gia/viện dinh dưỡng đánh giá.'
  },
  {
    factor: 'Đánh giá (Review / KOC)',
    role: 'Xác thực chất lượng thực tế',
    impact: 'Cao',
    score: 82,
    criteria: 'Điểm shop ≥ 4,8★, bình luận kèm ảnh/video thật về độ tan, vị và đóng gói.'
  },
  {
    factor: 'Giá & Khuyến mãi',
    role: 'Đòn bẩy chốt đơn & tái mua',
    impact: 'Trung bình – Cao',
    score: 72,
    criteria: 'Giá hợp lý sau voucher, hỗ trợ freeship đơn nặng, combo 2–3 lon tiết kiệm.'
  }
];

/* PHẦN 4 – NGUYỄN TRỌNG HOÀNG: Đối thủ cạnh tranh & SWOT */
export const COMPETITORS = [
  {
    brand: 'GrowPLUS+ Đỏ (Nutifood)',
    isHero: true,
    origin: 'Việt Nam · Công thức FDI (bằng sáng chế USPTO)',
    usp: 'Hỗ trợ tăng cân, đề kháng và tiêu hóa cho trẻ suy dinh dưỡng, thấp còi (1–10 tuổi).',
    priceRef: '~375.000đ (giá gốc 395.000đ · lon 850g tại Long Châu)',
    packaging: 'Lon 850g, 900g, 1,5kg, 1,65kg; có bản pha sẵn 110ml & 180ml.',
    channels: 'Nhà thuốc chuỗi (Long Châu), Lazada, Shopee, TikTok Shop, cửa hàng chính hãng.'
  },
  {
    brand: 'PediaSure (Abbott)',
    isHero: false,
    origin: 'Thương hiệu Mỹ · Có bản Úc & bản nội địa Mỹ',
    usp: 'Nhấn mạnh nghiên cứu lâm sàng về tăng trưởng cho trẻ 1–10 tuổi biếng ăn, còi xương.',
    priceRef: '~825.000đ (lon 850g bản Úc)',
    packaging: 'Lon 400g và 850g.',
    channels: 'Long Châu, Lazada, Chiaki, Bách hóa Xanh.'
  },
  {
    brand: 'Dielac Grow Plus 2+ (Vinamilk)',
    isHero: false,
    origin: 'Việt Nam · Sữa non 24h, lợi khuẩn BB-12',
    usp: 'Nhấn mạnh đáp ứng 100% nhu cầu canxi với 2 ly/ngày cho trẻ 2–10 tuổi thấp còi.',
    priceRef: 'Tham khảo ~714.200đ sau giảm 19% (gốc 892.700đ)*',
    packaging: 'Lon 850g, 1,4kg; có bản pha sẵn 110ml và 180ml.',
    channels: 'Website Vinamilk (giao 2h), Chiaki, Lazada, hệ thống bán lẻ.'
  }
];

export const SECONDARY_COMPETITORS = [
  'Nutren Junior (Nestlé)',
  'Dutch Lady Complete',
  'Anillac Grow A+'
];

export const COMPETITOR_NOTE =
  'Lưu ý: Giá tham khảo lon ~850g được khảo sát từ các kênh bán lẻ trực tuyến (thay đổi theo đợt khuyến mãi và biến thể nhập khẩu). *Mức giá Dielac Grow Plus 2+ cần đối chiếu lại quy cách lon/combo và nhãn chính thức của hãng trước khi thuyết trình.';

export const SWOT_DATA = [
  {
    key: 'S',
    title: 'Điểm mạnh (Strengths)',
    subtitle: 'Nội lực thương hiệu & bằng sáng chế',
    color: 'emerald',
    items: [
      'Nutifood GrowPLUS+ liên tục giữ top đầu thị phần doanh thu sữa bột & pha sẵn trẻ em 2019–2024 (NielsenIQ).',
      'Công thức FDI độc quyền được Cơ quan Sáng chế & Nhãn hiệu Hoa Kỳ (USPTO) cấp bằng sáng chế.',
      'Giá bán mềm hơn nhiều so với PediaSure (~375K–379K so với ~825K/lon 850g), dễ tiếp cận hộ gia đình Việt.',
      'Dải sản phẩm rộng (Đỏ, Vàng, Sữa non, A2, pha sẵn) và phủ tốt tại nhà thuốc lẫn sàn TMĐT.'
    ]
  },
  {
    key: 'W',
    title: 'Điểm yếu (Weaknesses)',
    subtitle: 'Giới hạn phân khúc & nhận thức',
    color: 'amber',
    items: [
      'Tệp khách hàng đặc thù tương đối hẹp: tập trung trẻ suy dinh dưỡng, thấp còi.',
      'Là thực phẩm dinh dưỡng bổ sung, không thay thế thuốc; hiệu quả tăng cân phụ thuộc cơ địa từng bé.',
      'Nhận thức "chuyên sâu y khoa" theo nhận định nhóm còn yếu hơn thương hiệu ngoại Abbott (cần kiểm chứng thêm bằng khảo sát).',
      'Phụ thuộc đáng kể vào uy tín tổng thể của thương hiệu mẹ NutiFood.'
    ]
  },
  {
    key: 'O',
    title: 'Cơ hội (Opportunities)',
    subtitle: 'Động lực mở rộng thị trường & kênh số',
    color: 'blue',
    items: [
      'Bằng sáng chế FDI tại Mỹ tạo câu chuyện truyền thông uy tín trong các hội nhóm mẹ và bé.',
      'Dòng A2 GrowPLUS+ mới giúp mở rộng tệp khách quan tâm tiêu hóa êm dịu & đề kháng.',
      'Chuỗi nhà thuốc và các sàn TMĐT (Shopee, TikTok Shop) đang tăng trưởng tốc độ cao.',
      'NutiFood đẩy mạnh mở rộng thị trường sang Mỹ và khu vực, nâng tầm hình ảnh thương hiệu.'
    ]
  },
  {
    key: 'T',
    title: 'Thách thức (Threats)',
    subtitle: 'Sức ép cạnh tranh & biên lợi nhuận sàn',
    color: 'rose',
    items: [
      'Abbott PediaSure có thương hiệu quốc tế lâu đời cùng nhiều dữ liệu nghiên cứu lâm sàng.',
      'Vinamilk Dielac Grow Plus sở hữu lợi thế kênh phân phối dày đặc và ngân sách quảng bá lớn.',
      'Nhóm thứ cấp (Nutren Junior, Dutch Lady Complete, Anillac Grow A+) liên tục giành thị phần online.',
      'Khuyến mãi sâu và phí sàn tăng trên TMĐT làm xói mòn biên lợi nhuận của gian hàng quy mô nhỏ.'
    ]
  }
];

/* PHẦN 5 – NGUYỄN ĐÌNH KHOA: Nghiên cứu từ khóa & tối ưu sản phẩm */
export const KEYWORDS_DATA = [
  {
    id: 1,
    keyword: 'sữa grow plus đỏ',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'TikTok Shop', 'Lazada'],
    volume: 49500,
    competition: 'Cao',
    intent: 'Tìm mua trực tiếp dòng GrowPLUS+ Đỏ',
    placement: 'Đầu tiêu đề sản phẩm + Shopee Search Ads'
  },
  {
    id: 2,
    keyword: 'sữa nutifood đỏ',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 24800,
    competition: 'Cao',
    intent: 'Tìm thương hiệu NutiFood dòng đỏ',
    placement: 'Tiêu đề SEO + Hashtag video TikTok'
  },
  {
    id: 3,
    keyword: 'sữa growplus 900g',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 16200,
    competition: 'Trung bình',
    intent: 'Mua lon bột 900g giá tiết kiệm (369K)',
    placement: 'Tiêu đề SKU lon 900g + Phân loại hàng'
  },
  {
    id: 4,
    keyword: 'sữa nutifood chính hãng',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 14500,
    competition: 'Trung bình',
    intent: 'Ưu tiên shop uy tín, loại trừ hàng giả',
    placement: 'Tên thương hiệu + Mô tả nguồn gốc/VAT'
  },
  {
    id: 5,
    keyword: 'sữa grow plus đỏ 850g date mới',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 8900,
    competition: 'Thấp',
    intent: 'Mua lon 850g yên tâm hạn sử dụng xa',
    placement: 'Tiêu đề lon 850g + Ảnh cận cảnh NSX/HSD'
  },
  {
    id: 6,
    keyword: 'sữa cho bé suy dinh dưỡng thấp còi',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 9600,
    competition: 'Thấp',
    intent: 'Phụ huynh có nỗi đau rõ, tỷ lệ chốt cao',
    placement: 'Đoạn đầu mô tả + Hook video ngắn'
  },
  {
    id: 7,
    keyword: 'sữa tăng cân cho bé 1 tuổi',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 33200,
    competition: 'Cao',
    intent: 'Tìm giải pháp tăng cân theo độ tuổi',
    placement: 'Shopee Discovery Ads + Script KOC'
  },
  {
    id: 8,
    keyword: 'combo 2 lon sữa growplus đỏ',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 11200,
    competition: 'Trung bình',
    intent: 'Mua combo tiết kiệm, kèm quà & freeship',
    placement: 'Tiêu đề Combo + Ghim giỏ hàng Live'
  },
  {
    id: 9,
    keyword: 'nutifood growplus fdi bằng sáng chế',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 6400,
    competition: 'Thấp',
    intent: 'Kiểm chứng cơ sở khoa học trước khi mua',
    placement: 'Ảnh số 2 Infographic + Kịch bản review'
  },
  {
    id: 10,
    keyword: 'sữa bột growplus đỏ 1+',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 13800,
    competition: 'Trung bình',
    intent: 'Tìm đúng phiên bản cho trẻ trên 1 tuổi',
    placement: 'Thuộc tính sản phẩm + Tiêu đề phân loại'
  },
  {
    id: 11,
    keyword: 'sữa grow plus cho bé biếng ăn chậm lớn',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 10800,
    competition: 'Trung bình',
    intent: 'Tìm sữa cải thiện cân nặng cho bé',
    placement: 'Caption TikTok + Text mở đầu video'
  },
  {
    id: 12,
    keyword: 'sữa pha sẵn nutifood 110ml 180ml',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 18400,
    competition: 'Trung bình',
    intent: 'Mua thêm sữa hộp giấy mang đi học',
    placement: 'SKU bán kèm + Gợi ý mua chéo'
  },
  {
    id: 13,
    keyword: 'lốc 4 hộp growplus đỏ dùng thử',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 5400,
    competition: 'Thấp',
    intent: 'Test vị trước khi mua lon hoặc combo',
    placement: 'SKU mồi kéo khách mới & review đầu tiên'
  },
  {
    id: 14,
    keyword: 'sữa bột growplus đỏ 1.5kg',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee', 'Lazada'],
    volume: 7300,
    competition: 'Thấp',
    intent: 'Gia đình uống thường xuyên chọn lon lớn',
    placement: 'Mô tả quy cách mở rộng của dòng đỏ'
  },
  {
    id: 15,
    keyword: 'sữa growplus đỏ giao nhanh chống móp',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee'],
    volume: 4200,
    competition: 'Thấp',
    intent: 'Lo ngại móp lon thiếc khi đặt online',
    placement: 'Ảnh đóng gói + Mô tả SLA xử lý 24h'
  }
];

export const SEO_TITLE_SEGMENTS = [
  {
    text: 'Sữa bột',
    role: 'Tên sản phẩm',
    description: 'Đặt từ khóa loại sản phẩm ngay đầu tiêu đề giúp công cụ tìm kiếm Shopee nhận diện tức thì.'
  },
  {
    text: 'GrowPLUS+ Đỏ',
    role: 'Dòng sản phẩm',
    description: 'Chứa từ khóa chính có lượng tìm kiếm cao và phân biệt đúng phiên bản màu đỏ.'
  },
  {
    text: 'Nutifood',
    role: 'Thương hiệu',
    description: 'Khẳng định tên hãng chính xác cho nhóm khách hàng gõ "sữa Nutifood chính hãng".'
  },
  {
    text: 'Suy Dinh Dưỡng, Thấp Còi',
    role: 'Đặc điểm nổi bật',
    description: 'Đánh trúng nhu cầu thực tế của phụ huynh đang tìm sữa hỗ trợ tăng cân, phát triển chiều cao.'
  },
  {
    text: '– Lon 900g',
    role: 'Khối lượng / Quy cách',
    description: 'Khớp chính xác truy vấn quy cách "sữa GrowPLUS+ 900g", giảm nhầm lẫn khi chọn phân loại.'
  }
];

export const SEO_TITLE_RULES = [
  'Đặt từ khóa chính ở ngay đầu tiêu đề để tăng khả năng khớp truy vấn.',
  'Ghi chính xác tên thương hiệu (Nutifood) và tên dòng sản phẩm (GrowPLUS+ Đỏ).',
  'Không viết hoa toàn bộ tiêu đề để giữ tính chuyên nghiệp, dễ đọc.',
  'Không nhồi nhét từ khóa lặp lại hoặc gắn ký tự rác gây phản cảm.',
  'Không đưa thông tin quảng cáo sai sự thật hay phóng đại công dụng.'
];

export const SEO_QUERY_EXAMPLES = [
  {
    query: '"sữa GrowPLUS+ đỏ"',
    action: 'Đưa nguyên cụm từ này lên đầu tiêu đề và lặp lại tự nhiên trong đoạn mô tả đầu.'
  },
  {
    query: '"sữa Nutifood chính hãng"',
    action: 'Thể hiện rõ thương hiệu Nutifood cùng thông tin nguồn gốc, hóa đơn VAT và tem xác thực.'
  },
  {
    query: '"sữa GrowPLUS+ 900g"',
    action: 'Ghi đúng khối lượng trong tiêu đề lẫn tên phân loại (850g / 900g / Combo 2–3 lon).'
  }
];

export const LISTING_SLIDES = [
  {
    id: 1,
    tabTitle: 'Ảnh 1: Ảnh Bìa',
    subtitle: 'Nhận diện lon đỏ rõ nét',
    goal: 'Tối ưu CTR trên trang tìm kiếm nhờ ảnh lon GrowPLUS+ Đỏ sắc nét, tem cam kết hàng chính hãng, date mới và dấu ấn FDI.',
    checklist: [
      'Nền sạch sáng, hiển thị rõ lon 850g / 900g (màu đỏ chủ đạo)',
      'Gắn nhãn "Chính hãng · Date mới · Đóng gói 2 lớp bóng khí"',
      'Không chèn quá nhiều chữ che khuất tên thương hiệu NutiFood'
    ]
  },
  {
    id: 2,
    tabTitle: 'Ảnh 2: Infographic USP',
    subtitle: '3 lợi ích cốt lõi FDI',
    goal: 'Giúp phụ huynh nắm ngay giá trị nổi bật trong 3 giây đầu khi lướt gian hàng trên điện thoại.',
    checklist: [
      'Tăng cân khỏe mạnh: Đạm chất lượng cao & MCT dễ hấp thu',
      "Đề kháng vững vàng: 2'-FL HMO kết hợp Kẽm, Vitamin A-C-E",
      'Tiêu hóa êm bụng: Chất xơ hòa tan FOS/Inulin'
    ]
  },
  {
    id: 3,
    tabTitle: 'Ảnh 3: Thành phần & Quy cách',
    subtitle: '850g • 900g • Pha sẵn 110ml/180ml',
    goal: 'Minh bạch bảng thành phần và giúp cha mẹ chọn đúng quy cách, độ tuổi cho bé.',
    checklist: [
      'Hiển thị đủ 8 dưỡng chất: MCT, DHA, Canxi/D3, Sắt, Kẽm, FOS, HMO, Lysin',
      'Phân biệt rõ dòng sữa bột (lon thiếc) và pha sẵn (hộp giấy 110ml/180ml)',
      'Ghi rõ độ tuổi khuyến nghị và hướng dẫn pha chuẩn'
    ]
  },
  {
    id: 4,
    tabTitle: 'Ảnh 4: Combo & Ưu đãi',
    subtitle: 'Combo 2–3 lon tiết kiệm',
    goal: 'Khuyến khích khách hàng nâng đơn từ 1 lon lẻ (TB 379K) lên Combo 2–3 lon để tối ưu phí vận chuyển và nhận quà.',
    checklist: [
      '1 lon lẻ: 369K (900g) / 389K (850g) · Voucher mở bán 15K–20K',
      'Combo 2 lon: 745.000đ · Hỗ trợ freeship + quà nhỏ cho bé',
      'Combo 3 lon: 1.105.000đ · Tối ưu chi phí định kỳ 2–3 tháng'
    ]
  },
  {
    id: 5,
    tabTitle: 'Ảnh 5: Date, Đóng gói & Cam kết',
    subtitle: 'Xóa bỏ rào cản shop mới',
    goal: 'Tăng niềm tin với khách hàng lần đầu mua tại shop mới thông qua minh bạch lô hàng và quy trình đóng gói.',
    checklist: [
      'Ảnh chụp cận cảnh đáy lon thể hiện rõ NSX – HSD (lô date mới)',
      'Minh họa đóng gói 2 lớp bóng khí + hộp carton cứng chống móp',
      'Quay video đóng hàng tại kho · Hỗ trợ đổi trả kèm video mở hộp'
    ]
  }
];

/* PHẦN 6 – NGUYỄN QUỐC DUY: Chiến lược giá, khuyến mãi & vận chuyển */
export const CHANNEL_PRICE_BENCHMARK = [
  {
    channel: 'Gian hàng chính hãng (Shopee Mall / LazMall)',
    pricingStyle: 'Giá niêm yết chuẩn, nhiều voucher chồng tầng + freeship',
    diff: 'Mốc chuẩn (0%)',
    note: 'Dễ săn deal ngày đôi, có bảo trợ đổi trả trực tiếp từ sàn.'
  },
  {
    channel: 'TikTok Shop Official',
    pricingStyle: 'Tập trung Flash Sale trong phiên livestream, deal sốc khung giờ',
    diff: '-5% đến -15%',
    note: 'Tốc độ chốt đơn nhanh nhưng phụ thuộc vào thời lượng phát live.'
  },
  {
    channel: 'Website / Kênh trực tiếp',
    pricingStyle: 'Giá ổn định, ưu đãi theo số lượng hoặc chương trình thành viên',
    diff: '0% đến -5%',
    note: 'Rõ hóa đơn và chính sách mua sỉ, ít mã trợ giá của sàn.'
  },
  {
    channel: 'Đại lý ủy quyền / Shop phân phối',
    pricingStyle: 'Cạnh tranh bằng quà tặng kèm, combo 2–3 lon hoặc chiết khấu cục bộ',
    diff: '-3% đến -10%',
    note: 'Tư vấn linh hoạt, cần minh bạch chứng từ để khách xác thực chính hãng.'
  }
];

export const PROMO_MECHANICS = [
  {
    title: 'Định giá neo (Anchor Pricing)',
    tag: 'Bảo vệ giá trị',
    details: [
      'Đặt giá niêm yết (395K–415K/lon) cạnh giá ưu đãi (369K–389K/lon) để minh bạch mức tiết kiệm.',
      'Tránh bán phá giá sâu gây nghi ngờ hàng giả trên sàn.'
    ]
  },
  {
    title: 'Phân tầng SKU & Combo 2–3 lon',
    tag: 'Tăng AOV (giá trị đơn)',
    details: [
      'Chia 3 tầng: 1 lon (369K/389K) · Combo 2 lon (745K) · Combo 3 lon (1.105K).',
      'Kéo AOV (giá trị đơn hàng trung bình) để chia sẻ chi phí đóng gói (4.000đ/lon) và vận chuyển.'
    ]
  },
  {
    title: 'Voucher 3 nấc & Flash Sale giờ vàng',
    tag: '0h • 12h • 20h',
    details: [
      'Giảm 15K–20K cho đơn đầu; ưu đãi sâu hơn ở Combo 2 và Combo 3 lon.',
      'Chạy Flash Sale ngắn 1–2 giờ khung 0h, 12h, 20h cho lon 850g/900g.'
    ]
  },
  {
    title: 'Cạnh tranh phi giá & giữ giá sàn',
    tag: 'Bảo vệ biên ròng',
    details: [
      'Ưu tiên quà tặng nhỏ, mã tái mua GROW20K và tư vấn nhanh thay vì giảm giá liên tục.',
      'Đồng bộ biên độ giảm trên cả 3 sàn để tránh tự phá giá chéo.'
    ]
  }
];

export const LOGISTICS_POLICIES = [
  {
    title: 'Giao hàng & SLA xử lý đơn',
    metric: 'Đóng gói ≤ 24h',
    description:
      'Bàn giao đơn trong ngày (tối đa 24h); hỗ trợ giao hỏa tốc nội thành khi bé hết sữa gấp.'
  },
  {
    title: 'Đổi trả minh bạch kèm video',
    metric: 'Bảo vệ 2 chiều',
    description:
      'Đổi trả nhanh nếu lỗi NSX, giao sai quy cách hoặc móp lon; đối soát bằng video mở hộp.'
  },
  {
    title: 'Bảo quản chuẩn kho sữa bột',
    metric: 'Khô ráo, thoáng mát',
    description:
      'Tránh nắng trực tiếp, kiểm soát nhiệt/ẩm kho; hướng dẫn bảo quản kín nắp sau khi mở.'
  },
  {
    title: 'Chính hãng, FEFO & chống giả',
    metric: 'CO-CQ · VAT · Date mới',
    description:
      'Xuất kho FEFO (First Expired, First Out – hàng hạn gần trước), lưu hóa đơn VAT và quay clip đóng gói.'
  }
];

/* PHẦN 7 – NGUYỄN HOÀNG HẢI: Kế hoạch bán hàng 3 sàn TMĐT */
export const PLATFORM_ROLLOUT_PLAN = [
  {
    platform: 'Shopee (Kênh chủ lực · 60%)',
    target: '252 lon · 95,51 Tr VNĐ',
    steps: [
      'Đăng ký tài khoản người bán, thiết lập thông tin gian hàng và danh mục ngành sữa.',
      'Đăng bộ SKU lon 850g/900g chuẩn SEO, gắn voucher mở bán 15K–20K và hỗ trợ freeship.',
      'Chạy Shopee Search Ads nhóm từ khóa chính kết hợp tham gia Flash Sale sàn.'
    ]
  },
  {
    platform: 'TikTok Shop (Tăng tốc · 30%)',
    target: '126 lon · 47,75 Tr VNĐ',
    steps: [
      'Đăng ký, xác minh giấy tờ cửa hàng và liên kết kênh TikTok nội dung mẹ & bé.',
      'Đăng video ngắn giới thiệu/review chân thực, hợp tác KOC gắn giỏ hàng.',
      'Tổ chức livestream khung giờ vàng 20h–22h kèm deal combo 2–3 lon giới hạn.'
    ]
  },
  {
    platform: 'Lazada (Mở rộng · 10%)',
    target: '42 lon · 15,92 Tr VNĐ',
    steps: [
      'Tạo tài khoản nhà bán hàng, hoàn thiện hồ sơ xác thực và trang trí gian hàng.',
      'Đồng bộ hình ảnh, giá bán và mô tả chuẩn hóa tránh chênh lệch giá chéo.',
      'Đăng ký các đợt khuyến mãi Ngày Đôi nhằm tiếp cận tệp phụ huynh chuộng hàng chính hãng.'
    ]
  }
];

export const PLATFORM_COMPLIANCE_NOTE =
  'Lưu ý ngành hàng sữa trẻ nhỏ: Trước khi đăng bán trên Shopee, Lazada và TikTok Shop cần kiểm tra kỹ điều kiện kinh doanh, hồ sơ pháp lý và yêu cầu phê duyệt ngành hàng dinh dưỡng trẻ em.';

export const ORDER_WORKFLOW_STEPS = [
  'Chuẩn bị bộ ảnh lon sữa sắc nét, ảnh date & video ngắn minh họa sản phẩm.',
  'Đặt tiêu đề chuẩn SEO và viết mô tả đầy đủ thành phần, đối tượng, hướng dẫn pha.',
  'Cập nhật chính xác giá bán, phân loại (850g/900g/Combo) và số lượng tồn kho.',
  'Tiếp nhận, xác nhận đơn, đóng gói 2 lớp bóng khí + carton cứng kèm quay video.',
  'Bàn giao đơn vị vận chuyển, theo dõi hành trình giao và hỗ trợ khiếu nại nếu phát sinh.'
];

export const CSKH_AND_GROWTH = {
  cskh: [
    'Tư vấn nhiệt tình, phản hồi tin nhắn khách hàng nhanh (mục tiêu dưới 5–15 phút).',
    'Hỗ trợ khách chọn đúng quy cách, áp mã giảm giá và theo dõi đơn hàng.',
    'Giải quyết minh bạch khiếu nại và đổi trả nếu lon sữa móp méo khi giao.',
    'Phản hồi lịch sự, cầu thị với cả đánh giá tích cực lẫn đánh giá tiêu cực.',
    'Ghi nhận góp ý thực tế của phụ huynh để cải thiện dịch vụ và đóng gói.'
  ],
  growth: [
    'Tối ưu từ khóa tìm kiếm trên tiêu đề, mô tả và thuộc tính sản phẩm.',
    'Đầu tư hình ảnh rõ nét, ảnh date thật và video ngắn mở hộp sản phẩm.',
    'Triển khai mã giảm giá mở bán, voucher tái mua và combo 2–3 lon.',
    'Chạy quảng cáo tìm kiếm/khám phá có giới hạn ngân sách ngày trên sàn.',
    'Tổ chức livestream 20h–22h để giới thiệu, tư vấn dinh dưỡng trực tiếp.',
    'Tích lũy đánh giá 5 sao kèm hình ảnh thật nhằm nâng điểm uy tín ≥ 4,8/5.'
  ]
};

export const VIDEO_STORYBOARD = [
  {
    scene: 'Cảnh 01',
    time: '0 – 3s',
    phase: 'Thu hút đúng phụ huynh',
    visual: 'Cận cảnh bảng theo dõi cân nặng của bé và chuyển nhanh sang lon GrowPLUS+ Đỏ 900g.',
    voiceover: 'Ba mẹ có bé trên 1 tuổi biếng ăn, nhẹ cân hay lo mua sữa online sợ móp lon?',
    onScreenText: 'Bé nhẹ cân? Xem ngay bí quyết chọn sữa',
    audio: 'Nhạc nền nhịp nhanh, rõ giọng thoại'
  },
  {
    scene: 'Cảnh 02',
    time: '3 – 15s',
    phase: 'Nỗi lo mua sữa online',
    visual: 'Hiển thị 3 rào cản: Sợ hàng giả · Sợ cận date · Sợ lon thiếc móp méo khi giao.',
    voiceover: 'Nhiều phụ huynh rất kỹ khi đặt sữa qua sàn vì lo date ngắn và lon sữa bị móp khi vận chuyển xa.',
    onScreenText: 'Lo hàng giả · Cận date · Móp lon thiếc',
    audio: 'Nhạc nền nhẹ đồng cảm cùng phụ huynh'
  },
  {
    scene: 'Cảnh 03',
    time: '15 – 30s',
    phase: 'Giải pháp GrowPLUS+ Đỏ',
    visual: 'Mở nắp lon NutiFood GrowPLUS+ Đỏ, chiếu bảng thành phần 2\'-FL HMO, FOS/Inulin, MCT, DHA, Kẽm, Canxi.',
    voiceover: 'GrowPLUS+ Đỏ sở hữu công thức FDI được cấp bằng sáng chế USPTO, hỗ trợ tăng cân, tiêu hóa và đề kháng cho bé.',
    onScreenText: 'Công thức FDI · 2\'-FL HMO + FOS + MCT + DHA',
    audio: 'Nhạc tươi sáng, chuyển cảnh mượt'
  },
  {
    scene: 'Cảnh 04',
    time: '30 – 40s',
    phase: 'Chứng thực đóng gói & giá',
    visual: 'Quay cận đáy lon date mới, quấn 2 lớp bóng khí đặt vào hộp carton cứng và bảng giá combo 2–3 lon.',
    voiceover: 'Tại shop luôn quay video đóng gói 2 lớp bóng khí, hộp carton cứng, date mới và có voucher mở bán 15K–20K.',
    onScreenText: 'Giá TB 379K/lon · Đóng gói 2 lớp bóng khí',
    audio: 'Nhạc nhịp đều làm nổi bật ưu đãi'
  },
  {
    scene: 'Cảnh 05',
    time: '40 – 45s',
    phase: 'Kêu gọi hành động',
    visual: 'Chỉ vào giỏ hàng góc trái (TikTok Shop / Shopee), hiển thị khung giờ livestream 20h–22h.',
    voiceover: 'Ba mẹ bấm giỏ hàng chọn lon 850g/900g hoặc combo tiết kiệm kèm freeship nhé.',
    onScreenText: 'Chạm giỏ hàng · Xem live 20h–22h',
    audio: 'Kết nhạc gọn, rõ ràng'
  }
];

export const SOCIAL_POSTS = {
  facebook: {
    pageName: 'GrowPLUS+ Đỏ · Gian hàng TMĐT Chính hãng',
    time: '2 giờ trước · Công khai',
    headline: 'Sữa bột Nutifood GrowPLUS+ Đỏ (1+ tuổi) – Đóng gói 2 lớp chống móp, date mới mỗi lô',
    body: [
      'Ba mẹ đang tìm dòng sữa hỗ trợ bé trên 1 tuổi suy dinh dưỡng, thấp còi tăng cân khỏe và đề kháng tốt?',
      'Nutifood GrowPLUS+ Đỏ nổi bật với công thức FDI được cấp bằng sáng chế tại Mỹ (USPTO), bổ sung 2\'-FL HMO, chất xơ FOS/Inulin, MCT, DHA, Canxi/D3, Sắt, Kẽm và Lysin.',
      'Ưu đãi khi đặt tại gian hàng trên Shopee & TikTok Shop:',
      '• Lon 900g: 369.000đ · Lon 850g: 389.000đ (trung bình 379.000đ/lon).',
      '• Combo 2 lon: 745.000đ · Combo 3 lon: 1.105.000đ kèm quà tặng nhỏ & hỗ trợ freeship.',
      '• Áp voucher mở bán giảm 15K–20K cho đơn đầu tiên; gửi mã GROW20K tri ân khách mua lại sau 3–4 tuần.',
      'Cam kết đóng gói 2 lớp bóng khí + hộp carton cứng, quay video đóng hàng đối soát và tư vấn phản hồi dưới 5–15 phút.'
    ],
    ctaLabel: 'Đặt mua trên Shopee / TikTok Shop',
    hashtags: '#Nutifood #GrowPLUSDo #SuaBot900g #CongThucFDI #SuaChoBeSuyDinhDuong #ShopeeVN #TikTokShop',
    stats: { likes: '428', comments: '64 bình luận', shares: '31 lượt chia sẻ' }
  },
  tiktok: {
    handle: '@growplus.do.shop',
    caption:
      'Quay thực tế quy trình đóng gói 2 lớp bóng khí + carton cứng cho lon GrowPLUS+ Đỏ 900g trước khi giao. Hàng date mới, tư vấn nhanh, có combo 2–3 lon tiết kiệm hơn trên giỏ hàng livestream 20h–22h tối nay.',
    cartTitle: 'Combo 2 Lon GrowPLUS+ Đỏ (850g/900g)',
    cartPrice: '745.000đ',
    cartOriginal: '790.000đ',
    hashtags: '#GrowPLUSDo #Nutifood #ReviewSuaChoBe #MeVaBe #TikTokShopVN #DongGoiChongMop',
    stats: { views: '24,8K', likes: '1,9K', comments: '148', saves: '312' }
  }
};

export const ZALO_OA_FLOW = {
  accountName: 'GrowPLUS+ Đỏ Shop Official',
  triggerTiming: 'Ngày thứ 21 – 25 sau khi giao lon 850g/900g (chu kỳ 3–4 tuần/lon)',
  logicExplanation:
    'Một lon sữa bột 850g/900g thường được bé dùng hết trong 3–4 tuần. Gửi tin nhắn chăm sóc kèm voucher tri ân đúng thời điểm giúp kéo tỷ lệ khách quay lại đạt ≥ 20% vào Tháng 3 mà không tốn thêm chi phí quảng cáo.',
  customerName: 'Mẹ Minh Anh',
  messageTime: '09:30 · Hôm nay',
  greeting: 'Chào mẹ Minh Anh',
  body:
    'Lon Nutifood GrowPLUS+ Đỏ (850g/900g) của bé sắp dùng hết rồi ạ. Mẹ đặt sớm hoặc chọn combo 2–3 lon để giữ đều lộ trình dinh dưỡng FDI, cam kết date mới và đóng gói 2 lớp bóng khí chống móp.',
  offerBoxTitle: 'Ưu đãi tri ân khách đã mua tại shop',
  offerBullets: [
    'Tặng Voucher 20.000đ khi đặt lại lon 850g/900g hoặc combo 2–3 lon',
    'Hỗ trợ kiểm tra hạn sử dụng lô hàng mới trước khi đóng gói',
    'Đóng gói 2 lớp bóng khí + hộp carton cứng kèm video đối soát'
  ],
  voucherCode: 'GROW20K',
  ctaButton: 'Nhận Voucher 20K tái mua'
};

/* PHẦN 8 – HUỲNH NGHĨA HIẾU: Kế hoạch 3 tháng, ngân sách & P&L */
export const MONTHLY_FORECAST = [
  {
    month: 'Tháng 1',
    phase: 'Khởi tạo & Chuẩn hóa',
    revenue: 30.32,
    cogs: 23.6,
    grossProfit: 6.72,
    adsMedia: 3.5,
    feesPromoPack: 2.4,
    marketing: 5.9,
    totalCost: 29.5,
    profit: 0.82,
    orders: 80,
    aov: 379000,
    roas: 8.66,
    focus: 'Xây dựng gian hàng uy tín, tối ưu hiển thị tự nhiên, có đơn & đánh giá đầu tiên',
    kpiSummary: '80 lon · Đánh giá ≥ 4,8/5 · 20–30 review kèm ảnh',
    milestones: [
      'Hoàn thiện Shopee & TikTok Shop chuẩn SEO (từ khóa, ảnh thật, hồ sơ ngành sữa).',
      'Mở bán kèm voucher 15K–20K, freeship và video đóng gói thật.',
      'Test Shopee Ads 3,5 Tr · Mục tiêu: 80 lon, ≥ 4,8/5★ và 20–30 review có ảnh.'
    ]
  },
  {
    month: 'Tháng 2',
    phase: 'Tăng tốc & Chuyển đổi',
    revenue: 53.06,
    cogs: 41.3,
    grossProfit: 11.76,
    adsMedia: 6.0,
    feesPromoPack: 4.2,
    marketing: 10.2,
    totalCost: 51.5,
    profit: 1.56,
    orders: 140,
    aov: 379000,
    roas: 8.84,
    focus: 'Đẩy mạnh lưu lượng truy cập (traffic) và tối ưu tỷ lệ chuyển đổi (CVR)',
    kpiSummary: '140 lon (+75%) · DT ~53 Tr · Hủy đơn < 3%',
    milestones: [
      'Tăng quảng cáo 6,0 Tr vào nhóm từ khóa tìm kiếm có chuyển đổi tốt.',
      'Đẩy combo 2–3 lon quà nhỏ có kiểm soát để giữ vững biên lợi nhuận.',
      'Booking KOC mẹ & bé, live 20h–22h, chat < 5–15 phút · Mục tiêu: 140 lon (+75%).'
    ]
  },
  {
    month: 'Tháng 3',
    phase: 'Giữ chân & Mở rộng',
    revenue: 75.8,
    cogs: 59.0,
    grossProfit: 16.8,
    adsMedia: 7.5,
    feesPromoPack: 6.0,
    marketing: 13.5,
    totalCost: 72.5,
    profit: 3.3,
    orders: 200,
    aov: 379000,
    roas: 10.11,
    focus: 'Tăng tỷ lệ khách mua lại (repeat) và tối ưu lợi nhuận ròng',
    kpiSummary: '200 lon (+43%) · Khách quay lại ≥ 20% · Lãi 3,30 Tr',
    milestones: [
      'Remarketing & gửi mã GROW20K cho khách T1–T2 đúng chu kỳ 3–4 tuần/lon.',
      'Cắt giảm từ khóa kém hiệu quả; khuyến khích đánh giá trung thực kèm ảnh.',
      'Xuất kho FEFO (hàng hạn gần trước) · Mục tiêu: 200 lon, quay lại ≥ 20%.'
    ]
  }
];

export const PNL_SUMMARY_ROWS = [
  { label: 'Sản lượng bán (lon)', m1: '80', m2: '140', m3: '200', total: '420', pct: '—', highlight: false },
  { label: 'Doanh thu dự kiến (VNĐ)', m1: '30.320.000', m2: '53.060.000', m3: '75.800.000', total: '159.180.000', pct: '100,0%', highlight: 'revenue' },
  { label: 'Giá vốn hàng bán – COGS (295K/lon)', m1: '23.600.000', m2: '41.300.000', m3: '59.000.000', total: '123.900.000', pct: '77,8%', highlight: false },
  { label: 'Lợi nhuận gộp (84K/lon)', m1: '6.720.000', m2: '11.760.000', m3: '16.800.000', total: '35.280.000', pct: '22,2%', highlight: false },
  { label: 'Chi phí Ads & truyền thông', m1: '3.500.000', m2: '6.000.000', m3: '7.500.000', total: '17.000.000', pct: '10,7%', highlight: false },
  { label: 'Phí sàn, voucher, đóng gói', m1: '2.400.000', m2: '4.200.000', m3: '6.000.000', total: '12.600.000', pct: '7,9%', highlight: false },
  { label: 'Tổng chi phí (COGS + VH)', m1: '29.500.000', m2: '51.500.000', m3: '72.500.000', total: '153.500.000', pct: '96,4%', highlight: false },
  { label: 'Lợi nhuận ròng ước tính', m1: '820.000', m2: '1.560.000', m3: '3.300.000', total: '5.680.000', pct: '3,6%', highlight: 'profit' }
];

export const BUDGET_ALLOCATION = [
  { name: 'Quảng cáo sàn (Shopee/TikTok Ads)', share: 37.2, amount: 11.0, purpose: 'Chạy từ khóa tìm kiếm, quảng cáo khám phá & phiên live' },
  { name: 'Phí sàn TMĐT & thanh toán (~5% DT)', share: 26.9, amount: 7.96, purpose: 'Phí cố định, phí thanh toán trên đơn hàng thành công' },
  { name: 'KOC / Video / Seeding truyền thông', share: 20.3, amount: 6.0, purpose: 'Sản xuất video ngắn, hợp tác KOC mẹ & bé review' },
  { name: 'Voucher / Freeship / Khuyến mãi', share: 10.0, amount: 2.96, purpose: 'Mã giảm giá đơn đầu, combo 2–3 lon, ưu đãi khách quay lại' },
  { name: 'Đóng gói chống sốc & bao bì (~4K/lon)', share: 5.6, amount: 1.68, purpose: 'Hộp carton, xốp bóng khí bảo vệ lon thiếc' }
];

export const CHANNEL_MIX = [
  { channel: 'Shopee', share: 60, revenue: 95.51, orders: 252, color: '#136F43' },
  { channel: 'TikTok Shop', share: 30, revenue: 47.75, orders: 126, color: '#2D8A5B' },
  { channel: 'Lazada', share: 10, revenue: 15.92, orders: 42, color: '#8CCCAE' }
];

export const ESTIMATOR_ITEMS = [
  {
    id: 'units',
    label: 'Sản lượng bán dự kiến (3 tháng)',
    description: 'Mặc định: T1 80 + T2 140 + T3 200 = 420 lon (COGS 295K/lon)',
    unit: 'lon',
    defaultAmount: 420,
    min: 180,
    max: 900,
    step: 20
  },
  {
    id: 'ads',
    label: 'Quảng cáo sàn (Shopee / TikTok Ads)',
    description: 'Từ khóa tìm kiếm, quảng cáo khám phá & đẩy phiên livestream',
    unit: 'Tr',
    defaultAmount: 11,
    min: 4,
    max: 24,
    step: 1
  },
  {
    id: 'koc',
    label: 'KOC / Video / Seeding truyền thông',
    description: 'Video ngắn giới thiệu, KOC mẹ & bé review tạo độ tin cậy',
    unit: 'Tr',
    defaultAmount: 6,
    min: 2,
    max: 14,
    step: 0.5
  },
  {
    id: 'promo',
    label: 'Voucher / Freeship / Khuyến mãi',
    description: 'Mã giảm 15K–20K đơn đầu, combo 2–3 lon & mã khách quay lại',
    unit: 'Tr',
    defaultAmount: 2.96,
    min: 1,
    max: 8,
    step: 0.5
  }
];

/* PHẦN 9 – NGUYỄN LÊ YẾN TRANG: Rủi ro, đạo đức, tổng kết & tài liệu tham khảo */
export const RISKS_DATA = [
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
];

export const ETHICS_POINTS = [
  {
    title: 'Tuân thủ Nghị định 100/2014/NĐ-CP về dinh dưỡng trẻ nhỏ',
    detail:
      'Không quảng cáo sản phẩm thay thế sữa mẹ cho trẻ dưới 24 tháng tuổi; trọng tâm truyền thông hướng đến dòng GrowPLUS+ Đỏ cho trẻ trên 1 tuổi (1–10 tuổi) kèm khuyến nghị nuôi con bằng sữa mẹ.'
  },
  {
    title: 'Minh bạch thông tin dinh dưỡng & không phóng đại công dụng',
    detail:
      'Công bố đúng thành phần (MCT, DHA, Canxi/D3, Sắt, Kẽm, FOS, 2\'-FL HMO, Lysin) và nêu rõ sản phẩm là thực phẩm dinh dưỡng bổ sung, không thay thế thuốc.'
  },
  {
    title: 'Trung thực trong đánh giá & nội dung KOC / Seeding',
    detail:
      'Khuyến khích khách hàng để lại đánh giá trung thực kèm hình ảnh thực tế, không mua đánh giá ảo hay đăng thông tin sai lệch về sản phẩm đối thủ.'
  },
  {
    title: 'Minh bạch số liệu dự toán học thuật',
    detail:
      'Mức giá bán TB (379K/lon), giá vốn (295K/lon), sản lượng 420 lon và lợi nhuận ròng 5,68 Tr là giả định dự toán của bài tập nhóm, không phải số liệu kinh doanh thực tế của NutiFood.'
  }
];

export const REFERENCES_DATA = [
  {
    source: 'NutiFood Việt Nam · Nhãn lon 900g',
    title: 'Thông tin chính thức thương hiệu, thành phần & công bố CBSP 56-26/NTF/2025',
    detail: 'https://nutifood.com.vn/ · https://nutifoodsweden.com/ · Thực phẩm dùng cho chế độ ăn đặc biệt cho trẻ trên 1 tuổi, không thay thế thuốc.'
  },
  {
    source: 'NielsenIQ Việt Nam (NIQ · 2019–2024)',
    title: 'Báo cáo đo lường bán lẻ: GrowPLUS+ dẫn đầu thị phần doanh thu sữa bột & pha sẵn trẻ em 6 năm liền (2019–2024)',
    detail: 'Phạm vi: Toàn quốc · Số liệu thực tế trích dẫn trong định vị thương hiệu & SWOT (Phần 4).'
  },
  {
    source: 'USPTO Hoa Kỳ (công bố 05/2026)',
    title: 'Văn bằng bảo hộ độc quyền Công thức FDI (tỷ lệ 2\'-FL HMO & FOS/Inulin từ Viện NNRIS Thụy Điển)',
    detail: 'Hiệu quả công thức được đánh giá lâm sàng cùng Viện Dinh dưỡng Quốc gia Việt Nam (Phần 2 & 4).'
  },
  {
    source: 'Metric.vn (2024–2025)',
    title: 'Báo cáo thị trường TMĐT ngành Mẹ & Bé / Sữa công thức & Sữa nước trên Shopee, TikTok Shop, Lazada',
    detail: 'Cơ sở số liệu quy mô online (~7.000 tỷ, +63%) và xu hướng Shop Mall hóa (84,7% doanh thu sữa nước, Phần 3).'
  },
  {
    source: 'Chính phủ Việt Nam (Nghị định 100/2014/NĐ-CP)',
    title: 'Quy định về kinh doanh và sử dụng sản phẩm dinh dưỡng dùng cho trẻ nhỏ',
    detail: 'Cơ sở pháp lý chuẩn mực đạo đức quảng cáo (không quảng cáo thay thế sữa mẹ cho trẻ < 24 tháng).'
  },
  {
    source: 'Dự toán tài chính nội bộ · Phần 8 & 9',
    title: 'Mô hình giả định giá TB 379K/lon, COGS 295K/lon, ngân sách VH & MKT 29,6 Tr và P&L 3 tháng',
    detail: 'Số liệu giả định học thuật của nhóm — đồng bộ 159,18 Tr DT / 420 lon / 5,68 Tr lãi ròng.'
  }
];

export const ACADEMIC_DISCLAIMER =
  'Phân biệt số liệu: NielsenIQ (2019–2024), Metric.vn (2024–2025), USPTO (05/2026) và nhãn CBSP 56-26/NTF/2025 là dữ liệu tham chiếu thực tế. Giá bán TB (379K/lon), COGS – giá vốn (295K/lon), sản lượng (420 lon), doanh thu (159,18 Tr) và lãi ròng (5,68 Tr) là giả định và mục tiêu dự toán bài tập môn TMĐT.';
