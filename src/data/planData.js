export const SECTIONS = [
  { id: 'section-01', num: '01', shortLabel: 'Tổng quan', title: 'Trang Bìa & Tổng Quan' },
  { id: 'section-02', num: '02', shortLabel: 'Thị trường', title: 'Thương Hiệu, Sản Phẩm & Thị Trường' },
  { id: 'section-03', num: '03', shortLabel: 'Từ khóa', title: 'Nghiên Cứu Từ Khóa SEO Sàn' },
  { id: 'section-04', num: '04', shortLabel: 'Gian hàng', title: 'Tối Ưu Hình Ảnh & Nội Dung Sản Phẩm' },
  { id: 'section-05', num: '05', shortLabel: 'Giá & KM', title: 'Chính Sách Giá, Khuyến Mãi & Vận Chuyển' },
  { id: 'section-06', num: '06', shortLabel: 'Nội dung', title: 'Thiết Kế Nội Dung Truyền Thông Đa Kênh' },
  { id: 'section-07', num: '07', shortLabel: 'Dự báo 3T', title: 'Kế Hoạch Triển Khai & Dự Kiến 3 Tháng' },
  { id: 'section-08', num: '08', shortLabel: 'Rủi ro', title: 'Quản Trị Rủi Ro, Đạo Đức & Tài Liệu' }
];

export const DEFAULT_GROUP_INFO = {
  school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
  faculty: 'Khoa Kinh tế',
  subject: 'Thương mại điện tử',
  classCode: 'Lớp: [Điền mã lớp]',
  groupName: 'Nhóm thực hiện: [Nhóm ...]',
  lecturer: 'Giảng viên hướng dẫn: [Họ tên Giảng viên]',
  academicYear: 'Niên khóa: 2025 – 2028',
  members: [
    {
      id: 1,
      name: 'Thành viên 01 (Nhóm trưởng)',
      mssv: '2500XXXX',
      role: 'Nhóm trưởng & Điều phối kế hoạch',
      tasks: 'Tổng quan đề tài, kiểm soát tiến độ, tổng hợp tài chính & thuyết trình'
    },
    {
      id: 2,
      name: 'Thành viên 02',
      mssv: '2500XXXX',
      role: 'Phân tích Thị trường & Đối thủ',
      tasks: 'Phân tích thương hiệu Nutifood, chân dung mẹ bỉm, đối thủ & ma trận SWOT'
    },
    {
      id: 3,
      name: 'Thành viên 03',
      mssv: '2500XXXX',
      role: 'Chuyên viên SEO Sàn & Tối ưu Listing',
      tasks: 'Nghiên cứu bộ 15 từ khóa SEO sàn, tối ưu tiêu đề & bộ 5 ảnh chuẩn Mall'
    },
    {
      id: 4,
      name: 'Thành viên 04',
      mssv: '2500XXXX',
      role: 'Chuyên viên Giá, Khuyến mãi & Logistics',
      tasks: 'Xây dựng ma trận giá SKU, lịch Voucher/Flash Sale & quy chuẩn đóng gói FMCG'
    },
    {
      id: 5,
      name: 'Thành viên 05',
      mssv: '2500XXXX',
      role: 'Sáng tạo Nội dung Đa kênh',
      tasks: 'Viết kịch bản Video 45s, thiết kế Poster, bài Facebook/TikTok & Zalo OA'
    },
    {
      id: 6,
      name: 'Thành viên 06',
      mssv: '2500XXXX',
      role: 'Quản trị Rủi ro & Dự báo Tài chính',
      tasks: 'Lập lộ trình 3 tháng, giả lập ROAS/ngân sách, đạo đức tiếp thị & tài liệu'
    }
  ]
};

export const HERO_KPIS = [
  {
    id: 'revenue',
    label: 'Mục tiêu doanh thu 3 tháng',
    target: 1.85,
    decimals: 2,
    suffix: ' Tỷ VNĐ',
    sublabel: 'Tổng quy mô 3 sàn TMĐT (1.850 Tr)',
    accent: 'red'
  },
  {
    id: 'orders',
    label: 'Tổng đơn hàng dự kiến',
    target: 3850,
    decimals: 0,
    suffix: '+ đơn',
    sublabel: 'Kế hoạch chi tiết: 3.854 đơn • AOV 480K',
    accent: 'navy'
  },
  {
    id: 'roas',
    label: 'ROAS mục tiêu toàn chiến dịch',
    target: 4.2,
    decimals: 1,
    suffix: 'x',
    sublabel: 'Ngân sách Marketing 440 Tr (23,8% DT)',
    accent: 'gold'
  },
  {
    id: 'repeat',
    label: 'Tỷ lệ mua lại sau 25 ngày',
    target: 28,
    decimals: 0,
    suffix: '%',
    sublabel: 'Chu kỳ hết 1 thùng 48 hộp + Zalo OA',
    accent: 'emerald'
  }
];

export const BRAND_PILLARS = [
  {
    title: 'Viện Nghiên Cứu Dinh Dưỡng Nutifood Thụy Điển (NNRIS)',
    badge: 'Chuẩn khoa học Châu Âu',
    description:
      'Quy tụ hơn 50 chuyên gia dinh dưỡng hàng đầu Châu Âu và Việt Nam, nghiên cứu công thức chuyên biệt cho thể trạng trẻ em Việt.'
  },
  {
    title: 'Công thức FDI độc quyền: Đề kháng khỏe – Tiêu hóa tốt',
    badge: 'Nền tảng hấp thu vượt trội',
    description:
      'Bộ đôi HMO (2\'-FL) kết hợp FOS/Inulin cùng Kẽm, Vitamin A-C-E giúp củng cố miễn dịch đường ruột và tăng cân đều đặn.'
  },
  {
    title: 'Vị thế #1 Sữa bột pha sẵn trẻ em tại Việt Nam',
    badge: 'Chứng nhận NielsenIQ',
    description:
      'Thừa hưởng độ nhận diện thương hiệu hơn 10 năm dẫn đầu phân khúc trẻ suy dinh dưỡng thấp còi, tạo niềm tin tuyệt đối trên Gian hàng Mall.'
  }
];

export const TARGET_PERSONA = {
  name: 'Mẹ Bỉm Hiện Đại (24 – 38 tuổi)',
  locations: 'TP.HCM, Hà Nội, Đà Nẵng, Cần Thơ & đô thị vệ tinh',
  income: 'Thu nhập hộ gia đình trung bình – khá (15 – 35 triệu/tháng)',
  childAge: 'Có con nhỏ từ 1 – 6 tuổi (giai đoạn vàng tăng cân & đi nhà trẻ)',
  painPoints: [
    'Lo lắng con biếng ăn, chậm tăng cân, hay ốm vặt khi thời tiết thay đổi hoặc đi học.',
    'Sợ mua phải sữa giả, hàng cận date hoặc thùng sữa bị móp méo khi đặt online.',
    'Cần sữa pha sẵn 110ml/180ml tiện lợi để bé mang đi học hoặc uống dặm ban đêm.'
  ],
  shoppingBehaviors: [
    'Săn deal theo thùng vào Ngày Đôi (8.8, 9.9, 10.10) và khung giờ Flash Sale 12h – 20h.',
    'Tham khảo kỹ đánh giá 5 sao, video review KOC mẹ bỉm và bác sĩ nhi khoa trên TikTok.',
    'Ưu tiên tuyệt đối Shopee Mall, Lazada Mall, TikTok Shop Mall có Freeship & Hỏa tốc 2H.'
  ]
};

export const COMPETITORS = [
  {
    brand: 'Nutifood GrowPLUS+ Đỏ',
    isHero: true,
    priceSegment: 'Trung cấp – Phổ thông (389K – 635K/thùng hoặc lon)',
    coreStrength: 'Công thức FDI Thụy Điển (NNRIS), chuyên biệt tăng cân & đề kháng, dẫn đầu sữa pha sẵn 110ml/180ml.',
    ecommerceChannel: 'Shopee Mall, TikTok Shop, Lazada Mall (phủ mạnh combo theo thùng)',
    competitiveEdge: 'Thế mạnh sản phẩm chủ lực quốc dân + giá dễ tiếp cận khi mua thùng'
  },
  {
    brand: 'Vinamilk Dielac Grow Plus',
    isHero: false,
    priceSegment: 'Phổ thông (310K – 490K)',
    coreStrength: 'Mạng lưới phân phối rộng, thương hiệu lâu đời, giá thành cạnh tranh ở phân khúc bình dân.',
    ecommerceChannel: 'Shopee Mall & Gian hàng Giấc Mơ Sữa Việt',
    competitiveEdge: 'Nutifood vượt trội hơn ở định vị Viện NNRIS Thụy Điển & bộ đôi dưỡng chất FDI'
  },
  {
    brand: 'Abbott PediaSure',
    isHero: false,
    priceSegment: 'Cao cấp (620K – 950K+)',
    coreStrength: 'Thương hiệu Mỹ uy tín, công thức cao năng lượng cho trẻ biếng ăn, độ phủ quảng cáo lớn.',
    ecommerceChannel: 'Shopee Mall, Lazada Mall, chuỗi Mẹ & Bé trực tuyến',
    competitiveEdge: 'Nutifood tiết kiệm hơn ~35–40% chi phí/thùng, phù hợp mua lặp lại hàng tháng'
  },
  {
    brand: 'Friso Gold',
    isHero: false,
    priceSegment: 'Cận cao cấp – Cao cấp (520K – 820K)',
    coreStrength: 'Đạm mềm tự nhiên từ Hà Lan giúp tiêu hóa êm, hạn chế táo bón, bao bì nắp thông minh.',
    ecommerceChannel: 'Lazada Mall & Shopee Mall',
    competitiveEdge: 'Nutifood đa dạng quy cách pha sẵn 110ml/180ml tiện lợi hơn trên TikTok Shop'
  },
  {
    brand: 'VitaDairy ColosBaby',
    isHero: false,
    priceSegment: 'Cận cao cấp (480K – 690K)',
    coreStrength: 'Sữa non ColosIgG 24h nhập khẩu Mỹ tập trung miễn dịch, hoa hồng Affiliate cao cho KOC.',
    ecommerceChannel: 'TikTok Shop & Shopee Mall',
    competitiveEdge: 'Nutifood có thị phần sữa pha sẵn #1 (NielsenIQ) và giải quyết đồng thời Tăng cân + Đề kháng'
  }
];

export const SWOT_DATA = [
  {
    key: 'S',
    title: 'Điểm mạnh (Strengths)',
    subtitle: 'Nội lực thương hiệu & sản phẩm',
    color: 'emerald',
    items: [
      'Thương hiệu số 1 phân khúc sữa bột pha sẵn trẻ em tại Việt Nam theo NielsenIQ.',
      'Công thức FDI độc quyền từ Viện NNRIS Thụy Điển giải quyết đúng 2 nỗi đau lớn nhất: Tăng cân & Đề kháng.',
      'Hệ sinh thái SKU đa dạng từ Lốc 4 hộp dùng thử đến Thùng 48 hộp và Lon 850g/900g giúp tối ưu phễu AOV.',
      'Biên độ nhận diện tự nhiên cao giúp giảm CPC quảng cáo tìm kiếm thương hiệu trên sàn.'
    ]
  },
  {
    key: 'W',
    title: 'Điểm yếu (Weaknesses)',
    subtitle: 'Hạn chế vận hành đặc thù FMCG',
    color: 'amber',
    items: [
      'Sản phẩm dạng thùng 48 hộp nặng (5,5 – 9 kg) dẫn đến phí vận chuyển cao và rủi ro móp hộp nếu đóng gói sơ sài.',
      'Nhiều đại lý nhỏ lẻ bán phá giá trên sàn thường làm khách hàng phân vân nếu gian hàng Mall không làm nổi bật ưu đãi.',
      'Tệp sản phẩm sữa trẻ em bị siết chặt nội dung quảng cáo theo quy định pháp lý, khó chạy thông điệp phóng đại.'
    ]
  },
  {
    key: 'O',
    title: 'Cơ hội (Opportunities)',
    subtitle: 'Động lực tăng trưởng TMĐT',
    color: 'blue',
    items: [
      'Ngành hàng Mẹ & Bé dẫn đầu tốc độ tăng trưởng chi tiêu lặp lại trên Shopee và TikTok Shop tại Việt Nam.',
      'Xu hướng Shoppertainment & Livestream bác sĩ nhi khoa/Hot Mom giúp chốt đơn Combo 2 thùng cực nhanh.',
      'Zalo OA & ZNS cho phép tự động nhắc tái mua sau 25 ngày (khớp đúng chu kỳ bé uống hết 1 thùng 48 hộp).'
    ]
  },
  {
    key: 'T',
    title: 'Thách thức (Threats)',
    subtitle: 'Rủi ro cạnh tranh & chính sách sàn',
    color: 'rose',
    items: [
      'Chiết khấu và phí sàn Shopee, TikTok Shop có xu hướng tăng theo quý, bào mòn biên lợi nhuận nếu thiếu kiểm soát voucher.',
      'Đối thủ nội địa và ngoại nhập (VitaDairy, Vinamilk, Abbott) cạnh tranh gay gắt trong các ngày Mega Sale.',
      'Rủi ro hàng giả, hàng cận date trà trộn ảnh hưởng uy tín nếu không truyền thông rõ tem kiểm định chính hãng.'
    ]
  }
];

export const KEYWORDS_DATA = [
  {
    id: 1,
    keyword: 'sữa grow plus đỏ',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'TikTok Shop', 'Lazada'],
    volume: 49500,
    competition: 'Cao',
    intent: 'Tìm mua trực tiếp thương hiệu',
    placement: 'Tiêu đề đầu + Shopee Search Ads'
  },
  {
    id: 2,
    keyword: 'sữa bột pha sẵn nutifood 110ml',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 18400,
    competition: 'Trung bình',
    intent: 'Chốt đơn theo lốc/thùng 110ml',
    placement: 'Tiêu đề SKU + Mô tả thông số'
  },
  {
    id: 3,
    keyword: 'sữa tăng cân cho bé 1 tuổi',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 33200,
    competition: 'Cao',
    intent: 'Tìm giải pháp dinh dưỡng theo nhu cầu',
    placement: 'Shopee Discovery Ads + Video Hook'
  },
  {
    id: 4,
    keyword: 'thùng sữa growplus đỏ 180ml chính hãng',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 14800,
    competition: 'Trung bình',
    intent: 'Mua số lượng lớn tại Gian hàng Mall',
    placement: 'Tiêu đề Mall + Thẻ cam kết chính hãng'
  },
  {
    id: 5,
    keyword: 'sữa cho bé suy dinh dưỡng thấp còi',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 9600,
    competition: 'Thấp',
    intent: 'Khách hàng có nỗi đau rõ rệt, tỷ lệ chốt cao',
    placement: 'Đoạn đầu mô tả + Hashtag TikTok'
  },
  {
    id: 6,
    keyword: 'combo sữa growplus tặng quà',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 11200,
    competition: 'Trung bình',
    intent: 'Săn ưu đãi quà tặng kèm & ngày đôi',
    placement: 'Tiêu đề Combo + Ghim giỏ hàng Livestream'
  },
  {
    id: 7,
    keyword: 'sữa grow plus đỏ 850g date mới',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 8900,
    competition: 'Thấp',
    intent: 'Mua sữa bột lon cho bé uống lâu dài',
    placement: 'Tiêu đề lon 850g + Ảnh cam kết HSD'
  },
  {
    id: 8,
    keyword: 'nutifood growplus fdi thụy điển',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 6400,
    competition: 'Thấp',
    intent: 'Kiểm chứng công thức khoa học trước khi mua',
    placement: 'Infographic ảnh số 2 + Kịch bản KOC'
  },
  {
    id: 9,
    keyword: 'thùng 48 hộp sữa grow plus đỏ 110ml',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 22100,
    competition: 'Cao',
    intent: 'Mua hàng chủ lực best-seller',
    placement: 'Từ khóa chính xác Shopee Ads'
  },
  {
    id: 10,
    keyword: 'sữa pha sẵn tăng đề kháng cho bé đi học',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['TikTok Shop'],
    volume: 7300,
    competition: 'Thấp',
    intent: 'Tìm sữa tiện lợi mang đến trường mẫu giáo',
    placement: 'Caption TikTok + Bộ hashtag mẹ bỉm'
  },
  {
    id: 11,
    keyword: 'sữa nutifood grow plus chính hãng mall',
    category: 'high-conversion',
    categoryLabel: 'Chuyển đổi cao',
    platforms: ['Shopee', 'Lazada'],
    volume: 12700,
    competition: 'Trung bình',
    intent: 'Loại trừ hàng giả, ưu tiên shop uy tín',
    placement: 'Tên gian hàng + Tiêu đề sản phẩm'
  },
  {
    id: 12,
    keyword: 'lốc 4 hộp growplus đỏ dùng thử',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee', 'TikTok Shop'],
    volume: 5400,
    competition: 'Thấp',
    intent: 'Khách hàng mới test vị cho bé',
    placement: 'SKU mồi + Flash Sale 0h/12h'
  },
  {
    id: 13,
    keyword: 'sữa grow plus cho bé biếng ăn chậm lớn',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['TikTok Shop', 'Shopee'],
    volume: 10800,
    competition: 'Trung bình',
    intent: 'Tìm giải pháp cải thiện cân nặng cho bé',
    placement: 'Text mở đầu video review KOC'
  },
  {
    id: 14,
    keyword: 'sữa bột nutifood growplus 900g',
    category: 'head',
    categoryLabel: 'Từ khóa chính',
    platforms: ['Shopee', 'Lazada'],
    volume: 16200,
    competition: 'Cao',
    intent: 'Tìm kiếm quy cách lon lớn tiết kiệm',
    placement: 'Tiêu đề SKU lon bột + Lazada Ads'
  },
  {
    id: 15,
    keyword: 'giao hỏa tốc sữa growplus đỏ hcm',
    category: 'long-tail',
    categoryLabel: 'Từ khóa ngách',
    platforms: ['Shopee'],
    volume: 4200,
    competition: 'Thấp',
    intent: 'Cần sữa gấp trong 2 giờ, chốt đơn tức thì',
    placement: 'Tag Hỏa Tốc 2H + Mô tả vận chuyển'
  }
];

export const SEO_TITLE_SEGMENTS = [
  {
    text: '[Mall]',
    role: 'Tín hiệu chính hãng',
    color: 'bg-brand-red text-white',
    legendColor: 'bg-brand-red',
    description: 'Khẳng định gian hàng chính hãng, tăng tỷ lệ nhấp (CTR) ngay từ kết quả tìm kiếm.'
  },
  {
    text: 'Thùng 48 Hộp Sữa Bột Pha Sẵn',
    role: 'Từ khóa quy cách',
    color: 'bg-brand-navy text-white',
    legendColor: 'bg-brand-navy',
    description: 'Khớp chính xác truy vấn mua số lượng lớn và định dạng sản phẩm phổ biến.'
  },
  {
    text: 'Nutifood GrowPLUS+ Đỏ 110ml/180ml',
    role: 'Từ khóa thương hiệu & dung tích',
    color: 'bg-amber-500 text-slate-950',
    legendColor: 'bg-amber-500',
    description: 'Chứa từ khóa chính có lượng tìm kiếm cao nhất (49.500 lượt/tháng).'
  },
  {
    text: '- Công Thức FDI Thụy Điển Giúp Bé Tăng Cân Khỏe Mạnh',
    role: 'USP & Từ khóa chuyển đổi',
    color: 'bg-emerald-600 text-white',
    legendColor: 'bg-emerald-600',
    description: 'Nhấn mạnh công nghệ NNRIS và lợi ích trực diện giúp mẹ bỉm chốt đơn ngay.'
  }
];

export const LISTING_SLIDES = [
  {
    id: 1,
    tabTitle: 'Ảnh 1: Ảnh Bìa',
    subtitle: 'Hero Shot Chuẩn Mall',
    goal: 'Tối ưu CTR trên trang tìm kiếm nhờ khung đỏ đồng bộ Nutifood, tem Mall chính hãng, dấu ấn FDI Thụy Điển và badge Quà tặng + Freeship.',
    checklist: [
      'Khung viền Mall đỏ-vàng nổi bật giữa 20 đối thủ trên kết quả tìm kiếm',
      'Hiển thị rõ Thùng 48 hộp + 2 quy cách 110ml & 180ml',
      'Tem chứng nhận Công thức FDI Viện NNRIS Thụy Điển ở góc trên'
    ]
  },
  {
    id: 2,
    tabTitle: 'Ảnh 2: Infographic USP',
    subtitle: '3 Lợi Ích Cốt Lõi FDI',
    goal: 'Giải thích trực quan trong 3 giây lý do mẹ nên chọn GrowPLUS+ Đỏ cho bé nhẹ cân, biếng ăn hoặc mới ốm dậy.',
    checklist: [
      'Tăng cân khỏe mạnh: Đạm chất lượng cao & MCT hấp thu nhanh',
      'Đề kháng vững vàng: HMO (2\'-FL) kết hợp Kẽm, Vitamin A-C-E',
      'Tiêu hóa êm bụng: Chất xơ FOS/Inulin hỗ trợ hệ vi sinh đường ruột'
    ]
  },
  {
    id: 3,
    tabTitle: 'Ảnh 3: Thành Phần & Độ Tuổi',
    subtitle: 'So Sánh 110ml • 180ml • 850g/900g',
    goal: 'Giúp mẹ chọn đúng dung tích theo độ tuổi của bé, giảm tỷ lệ thoát trang và hạn chế hỏi đáp lặp lại ở mục chat.',
    checklist: [
      '110ml pha sẵn: Gọn nhẹ cho bé 1 – 2 tuổi tập uống & mang đi nhà trẻ',
      '180ml pha sẵn: Đủ năng lượng cho bé trên 2 tuổi uống dặm sau giờ học',
      'Lon sữa bột 850g/900g: Pha ấm mỗi tối tại nhà, tiết kiệm chi phí dài hạn'
    ]
  },
  {
    id: 4,
    tabTitle: 'Ảnh 4: Combo & Quà Tặng',
    subtitle: 'Đẩy Giá Trị Đơn Hàng (AOV)',
    goal: 'Kích thích khách hàng nâng giỏ hàng từ 1 thùng lên Combo 2 Thùng bằng quà tặng thiết thực (Balo trẻ em / Bộ đồ chơi phát triển trí tuệ).',
    checklist: [
      'Mua 1 Thùng 110ml: Tặng Voucher 20K + Freeship Xtra',
      'Mua Combo 2 Thùng 110ml: Giá ưu đãi 769K + Tặng Balo gấu Nutifood',
      'Chốt đơn Livestream Ngày Đôi: Tặng thêm 2 hộp dùng thử + Quà bí mật'
    ]
  },
  {
    id: 5,
    tabTitle: 'Ảnh 5: Chứng Nhận & Cam Kết',
    subtitle: 'Bảo Chứng Niềm Tin 100%',
    goal: 'Xóa bỏ hoàn toàn rào cản lo ngại hàng giả, cận date hoặc móp méo khi đặt sữa online.',
    checklist: [
      'Phát triển bởi Viện NNRIS Thụy Điển • Thương hiệu #1 NielsenIQ',
      'Cam kết Date mới nhất (còn tối thiểu 80% hạn sử dụng khi giao)',
      'Đóng gói Carton 5 lớp + xốp góc • Đổi trả miễn phí 15 ngày nếu lỗi vận chuyển'
    ]
  }
];

export const SKU_PRICING = [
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
];

export const PROMO_MECHANICS = [
  {
    title: 'Voucher Theo Tầng (Tiered Vouchers)',
    tag: 'Kích thích nâng giỏ hàng',
    details: [
      'Giảm 20.000đ cho đơn từ 350.000đ (áp dụng ngay cho 1 thùng 110ml hoặc 1 lon 850g).',
      'Giảm 50.000đ cho đơn từ 700.000đ (đẩy mẹ nâng từ 1 thùng lên Combo 2 thùng).'
    ]
  },
  {
    title: 'Flash Sale Khung Giờ Vàng',
    tag: '0h • 12h • 20h hàng ngày',
    details: [
      '0h – 2h: Săn deal mẹ bỉm thức chăm con, tung số lượng giới hạn Lốc 4 hộp giá 35K.',
      '12h – 14h & 20h – 22h: Flash Sale Thùng 48 hộp + ghim giỏ hàng TikTok Live.'
    ]
  },
  {
    title: 'Mega Sale Ngày Đôi (D-Day)',
    tag: '8.8 • 9.9 • 10.10 & Lương về 25',
    details: [
      'Tung mã độc quyền cộng dồn cùng Voucher Xtra của sàn (tổng ưu đãi đến 14%).',
      'Tổ chức phiên Mega Livestream 4 tiếng có chuyên gia dinh dưỡng tư vấn trực tiếp.'
    ]
  },
  {
    title: 'Quà Tặng Kèm Theo Đơn (GWP)',
    tag: 'Khuyến khích mua theo thùng',
    details: [
      'Thay vì giảm giá sâu làm ảnh hưởng định vị thương hiệu, tặng Balo/Đồ chơi trí tuệ cho đơn từ 750K.',
      'Tăng giá trị cảm nhận với bé, thúc đẩy mẹ quay lại sưu tầm đủ bộ quà cho con.'
    ]
  }
];

export const LOGISTICS_POLICIES = [
  {
    title: 'Freeship Xtra & Voucher Xtra',
    metric: 'Tiết kiệm đến 50K phí ship',
    description:
      'Đăng ký gói Freeship Xtra trên Shopee/TikTok để bù đắp cước vận chuyển nặng (5,5 – 9 kg/thùng), tránh rào cản bỏ giỏ hàng ở bước thanh toán.'
  },
  {
    title: 'Giao Hỏa Tốc 2H (TP.HCM & Hà Nội)',
    metric: 'Nhận hàng trong 120 phút',
    description:
      'Kích hoạt kho nội thành TP.HCM & Hà Nội giao hỏa tốc cho mẹ cần gấp sữa khi bé hết sữa đột ngột hoặc chuẩn bị đi du lịch.'
  },
  {
    title: 'Đóng Gói Carton 5 Lớp + Xốp Góc',
    metric: 'Tỷ lệ móp/rò rỉ < 0,5%',
    description:
      'Bọc màng co chống thấm và chèn xốp 4 góc cho lon thiếc & thùng giấy, dán tem "Hàng Dễ Móp – Vui Lòng Nhẹ Tay" giảm tối đa hoàn đơn.'
  },
  {
    title: 'Cam Kết Date Mới Nhất',
    metric: 'Tối thiểu 80% hạn sử dụng',
    description:
      'Áp dụng quy trình xuất kho FEFO nghiêm ngặt, hoàn tiền 100% và tặng voucher xin lỗi nếu sản phẩm giao đến có hạn sử dụng dưới 80%.'
  }
];

export const VIDEO_STORYBOARD = [
  {
    scene: 'Cảnh 01',
    time: '0 – 3s',
    phase: 'Mở đầu thu hút mẹ bỉm',
    visual: 'Cận cảnh bé lắc đầu trước bát cơm nguội, mẹ nhìn bảng theo dõi cân nặng. Chuyển cảnh nhanh hộp sữa GrowPLUS+ Đỏ.',
    voiceover: 'Mẹ ơi, con biếng ăn chậm tăng cân, hễ đi học lại sụt ký đúng không?',
    onScreenText: 'Con biếng ăn, chậm lớn? Xem ngay bí quyết',
    audio: 'Nhạc nền nhịp nhanh kết hợp hiệu ứng chuyển cảnh nhẹ'
  },
  {
    scene: 'Cảnh 02',
    time: '3 – 15s',
    phase: 'Nỗi đau thường gặp',
    visual: 'Mẹ loay hoay pha sữa lúc sáng vội đi làm; bé nghỉ học vì ốm vặt. Hiển thị 3 điểm: Hấp thu kém · Đề kháng yếu · Táo bón.',
    voiceover: 'Bé nhà mình trước đây ốm vặt liên miên, tiêu hóa kém nên ăn nhiều vẫn khó lên cân, sáng đi học mẹ lại tất bật không kịp pha sữa.',
    onScreenText: 'Hấp thu kém · Hay ốm vặt · Sáng vội đi học',
    audio: 'Nhạc nền dịu nhẹ đồng cảm cùng mẹ'
  },
  {
    scene: 'Cảnh 03',
    time: '15 – 30s',
    phase: 'Giải pháp Công thức FDI',
    visual: 'Mẹ mở thùng Nutifood GrowPLUS+ Đỏ 110ml từ Shopee Mall. Minh họa công thức FDI (2\'-FL HMO + FOS) và cảnh bé uống hết hộp.',
    voiceover: 'Từ ngày chuyển sang GrowPLUS+ Đỏ pha sẵn, bé uống rất hợp tác. Công thức FDI độc quyền từ Viện NNRIS Thụy Điển giúp đề kháng khỏe, tiêu hóa tốt để hấp thu trọn vẹn.',
    onScreenText: 'Công thức FDI Thụy Điển · Đề kháng khỏe – Tiêu hóa tốt',
    audio: 'Nhạc tươi sáng cùng âm thanh tự nhiên'
  },
  {
    scene: 'Cảnh 04',
    time: '30 – 40s',
    phase: 'Chứng thực & Ưu đãi giỏ hàng',
    visual: 'Quay quy trình đóng gói Carton 5 lớp chắc chắn, Balo quà tặng và màn hình chốt đơn Mall giá 395K + Voucher 50K.',
    voiceover: 'Mua nguyên thùng tại Gian hàng Mall được đóng gói 5 lớp chống móp, date mới, chọn combo 2 thùng còn được tặng thêm Balo cho bé đi học.',
    onScreenText: 'Freeship Xtra · Voucher 50K · Tặng Balo cho bé',
    audio: 'Nhạc nhịp đều rõ ràng phần ưu đãi'
  },
  {
    scene: 'Cảnh 05',
    time: '40 – 45s',
    phase: 'Lời kêu gọi đặt hàng',
    visual: 'Mẹ chỉ tay về nút Giỏ hàng góc trái (TikTok/Shopee) hiển thị thông tin Flash Sale khung giờ vàng.',
    voiceover: 'Mẹ chạm ngay giỏ hàng góc trái để đặt hàng chính hãng cho bé nhé.',
    onScreenText: 'Chạm giỏ hàng góc trái · Săn deal chính hãng',
    audio: 'Chốt nhạc gọn và rõ ràng'
  }
];

export const SOCIAL_POSTS = {
  facebook: {
    pageName: 'Nutifood GrowPLUS+ Chính Hãng',
    time: '2 giờ trước · Công khai',
    headline: 'Con tăng cân đều, mẹ nhẹ gánh lo với ưu đãi Ngày Đôi tại Gian hàng Mall',
    body: [
      'Mẹ đang tìm dòng sữa vừa hỗ trợ bé tăng cân khỏe mạnh, vừa củng cố hàng rào đề kháng khi đi nhà trẻ?',
      'Nutifood GrowPLUS+ Đỏ với Công thức FDI độc quyền được phát triển bởi Viện Nghiên cứu Dinh dưỡng Nutifood Thụy Điển (NNRIS) là lựa chọn được hàng triệu gia đình Việt tin dùng:',
      'Đề kháng khỏe: Bổ sung HMO (2\'-FL), Kẽm và Vitamin A-C-E bảo vệ bé trước thời tiết giao mùa.',
      'Tiêu hóa tốt, hấp thu nhanh: Chất xơ hòa tan FOS/Inulin giúp êm bụng, hạn chế táo bón.',
      'Tiện lợi linh hoạt: Đủ quy cách Sữa bột pha sẵn 110ml/180ml mang đi học và Lon 850g/900g pha ấm buổi tối.',
      'Đặc quyền đặt hàng tại Gian hàng Mall hôm nay:',
      '• Thùng 48 hộp 110ml giá 395.000đ (Áp dụng Voucher 20K đơn từ 350K).',
      '• Combo 2 Thùng giá 769.000đ, tặng kèm Balo hoặc Bộ đồ chơi phát triển trí tuệ.',
      '• Giao Hỏa Tốc 2H tại TP.HCM & Hà Nội · Cam kết Date mới tối thiểu 80% HSD · Đóng thùng Carton 5 lớp chống móp.',
      'Chạm liên kết bên dưới để đặt hàng chính hãng và áp mã Freeship Xtra ngay hôm nay.'
    ],
    ctaLabel: 'Mua ngay tại Shopee Mall / TikTok Shop',
    hashtags: '#Nutifood #GrowPLUSDo #SuaBotPhaSan #CongThucFDI #NNRISThuyDien #MeBimSanSale #TangCanKhoeManh',
    stats: { likes: '2,4K', comments: '386 bình luận', shares: '194 lượt chia sẻ' }
  },
  tiktok: {
    handle: '@nutifood.growplus.official',
    caption:
      'Mẹ có con biếng ăn, hay ốm vặt lưu ngay lựa chọn này. Công thức FDI Thụy Điển giúp bé đề kháng khỏe và tiêu hóa tốt để tăng cân đều đặn. Đặt Combo 2 Thùng trên TikTok Shop Mall hôm nay được giảm 50K, Freeship Xtra và tặng Balo cho bé đi học. Chạm giỏ hàng góc trái trong khung giờ Flash Sale 20h.',
    cartTitle: 'Combo 2 Thùng GrowPLUS+ Đỏ 110ml + Quà',
    cartPrice: '769.000đ',
    cartOriginal: '870.000đ',
    hashtags: '#GrowPLUSDo #NutifoodOfficial #TikTokShopMall #MeVaBe #ReviewSuaChoBe #FDIThuyDien #SanSaleNgayDoi',
    stats: { views: '185,4K', likes: '14,2K', comments: '642', saves: '1,9K' }
  }
};

export const ZALO_OA_FLOW = {
  accountName: 'Nutifood GrowPLUS+ Official OA',
  triggerTiming: 'Ngày thứ 25 sau khi giao thành công Thùng 48 hộp',
  logicExplanation:
    'Trung bình bé uống 2 hộp/ngày, một thùng 48 hộp dùng hết sau 24 ngày. Tin nhắn ZNS/Broadcast gửi vào Ngày 25 đánh trúng thời điểm tủ sữa sắp cạn, thúc đẩy tỷ lệ mua lại đạt 28%.',
  customerName: 'Mẹ Minh Anh',
  messageTime: '09:30 · Hôm nay',
  greeting: 'Chào mẹ Minh Anh',
  body:
    'Thùng GrowPLUS+ Đỏ 48 hộp của bé sắp hết rồi ạ. Mẹ đặt bổ sung sớm để không gián đoạn lộ trình tăng cân và đề kháng FDI từ Thụy Điển của con nhé.',
  offerBoxTitle: 'Ưu đãi tái mua dành riêng qua Zalo OA',
  offerBullets: [
    'Tặng Voucher 40.000đ cho đơn Thùng 48 hộp hoặc Combo tiếp theo',
    'Miễn phí vận chuyển Hỏa tốc 2H tại TP.HCM & Hà Nội hoặc Freeship toàn quốc',
    'Cam kết Date mới nhất xuất trực tiếp từ kho Nutifood Mall'
  ],
  voucherCode: 'GROW40K',
  ctaButton: 'Nhận Voucher 40K ngay'
};

export const ESTIMATOR_ITEMS = [
  {
    id: 'ads',
    label: 'Quảng cáo sàn (Shopee & TikTok Ads)',
    description: 'Đấu thầu từ khóa chính, Discovery Ads & quảng cáo video chuyển đổi',
    defaultAmount: 176,
    min: 60,
    max: 360,
    step: 10
  },
  {
    id: 'koc',
    label: 'Booking KOC & Affiliate Mẹ & Bé',
    description: '65+ KOC mẹ bỉm, bác sĩ nhi khoa review & gắn giỏ hàng TikTok Shop',
    defaultAmount: 110,
    min: 40,
    max: 240,
    step: 10
  },
  {
    id: 'promo',
    label: 'Voucher, Quà tặng (GWP) & Flash Sale',
    description: 'Voucher 20K/50K, quà Balo cho Combo 2 Thùng & trợ giá Ngày Đôi',
    defaultAmount: 88,
    min: 30,
    max: 200,
    step: 8
  },
  {
    id: 'live',
    label: 'Sản xuất Nội dung & Vận hành Live',
    description: '12 phiên Mega Livestream, quay dựng Video 45s & thiết kế gian hàng',
    defaultAmount: 66,
    min: 20,
    max: 160,
    step: 6
  }
];

export const MONTHLY_FORECAST = [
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
];

export const BUDGET_ALLOCATION = [
  { name: 'Quảng cáo sàn (Shopee & TikTok Ads)', share: 40, amount: 176, color: '#C8102E' },
  { name: 'Booking KOC & Affiliate Mẹ & Bé', share: 25, amount: 110, color: '#0F294A' },
  { name: 'Voucher, Quà tặng (GWP) & Flash Sale', share: 20, amount: 88, color: '#D99B26' },
  { name: 'Sản xuất Nội dung & Vận hành Live', share: 15, amount: 66, color: '#10B981' }
];

export const CHANNEL_MIX = [
  { channel: 'Shopee Mall', share: 55, revenue: 1017.5, orders: 2120, color: '#EE4D2D' },
  { channel: 'TikTok Shop', share: 32, revenue: 592.0, orders: 1233, color: '#0F294A' },
  { channel: 'Lazada Mall', share: 13, revenue: 240.5, orders: 501, color: '#1A40B8' }
];

export const RISKS_DATA = [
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
];

export const ETHICS_POINTS = [
  {
    title: 'Tuân thủ Nghị định về kinh doanh & quảng cáo sản phẩm dinh dưỡng cho trẻ nhỏ',
    detail:
      'Không quảng cáo sản phẩm thay thế sữa mẹ cho trẻ dưới 24 tháng tuổi; luôn hiển thị khuyến nghị nuôi con bằng sữa mẹ hoàn toàn trong 6 tháng đầu đời.'
  },
  {
    title: 'Minh bạch thông tin dinh dưỡng & không phóng đại công dụng',
    detail:
      'Mọi thông tin về công thức FDI, hàm lượng HMO/FOS/Canxi được trích dẫn trung thực theo công bố chính thức của Nutifood và Viện NNRIS Thụy Điển.'
  },
  {
    title: 'Trung thực trong đánh giá & nội dung KOC/Affiliate',
    detail:
      'Yêu cầu KOC sử dụng sản phẩm thực tế, gắn nhãn nội dung hợp tác thương mại rõ ràng theo chuẩn chính sách của TikTok Shop và Shopee.'
  },
  {
    title: 'Phát triển bền vững & bao bì thân thiện môi trường',
    detail:
      'Sử dụng thùng carton tái chế đạt chuẩn FSC và khuyến khích phụ huynh thu gom vỏ hộp sữa tái chế sau khi sử dụng.'
  }
];

export const REFERENCES_DATA = [
  {
    source: 'Nutifood Việt Nam (2025)',
    title: 'Thông tin sản phẩm Nutifood GrowPLUS+ Đỏ & Công thức FDI phát triển bởi Viện NNRIS Thụy Điển',
    detail: 'Cổng thông tin chính thức Nutifood (nutifood.com.vn)'
  },
  {
    source: 'NielsenIQ Việt Nam (2024 – 2025)',
    title: 'Báo cáo đo lường bán lẻ thị trường Sữa bột pha sẵn trẻ em tại Việt Nam',
    detail: 'Dữ liệu thị phần sản lượng và doanh thu ngành hàng Sữa trẻ em'
  },
  {
    source: 'Metric.vn (2025)',
    title: 'Báo cáo Toàn cảnh Thị trường Sàn Thương mại Điện tử Việt Nam – Ngành hàng Mẹ & Bé',
    detail: 'Thống kê doanh thu Shopee, TikTok Shop, Lazada nhóm ngành Sữa & Thực phẩm cho bé'
  },
  {
    source: 'Shopee Seller Education Hub',
    title: 'Tài liệu tối ưu SEO sản phẩm, Shopee Mall & Chiến lược đấu thầu Shopee Ads hiệu quả',
    detail: 'Học viện Shopee (banhang.shopee.vn)'
  },
  {
    source: 'TikTok Shop Academy Việt Nam',
    title: 'Cẩm nang Shoppertainment, Livestream chuyển đổi cao & Mạng lưới Tiếp thị Liên kết KOC',
    detail: 'Trung tâm Đào tạo Nhà bán hàng TikTok Shop'
  },
  {
    source: 'Chính phủ Việt Nam',
    title: 'Nghị định 100/2014/NĐ-CP quy định về kinh doanh và sử dụng các sản phẩm dinh dưỡng dùng cho trẻ nhỏ',
    detail: 'Cơ sở pháp lý chuẩn mực đạo đức truyền thông ngành sữa'
  }
];
