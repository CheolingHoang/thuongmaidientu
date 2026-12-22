import {
  FeedbackItem,
  PortalTask,
  PresetAccountCredential,
  ScoringSettings,
  UserProfile
} from '../types/portal';

export const MAIN_SITE_URL = 'https://thuongmaidientu-eosin.vercel.app';

export const DEFAULT_ADMIN_PASSWORD = 'TinAdmin@2026';

export const DEFAULT_TEAM_PASSWORD = 'GrowPlus@2026';

export const DEFAULT_SCORING_SETTINGS: ScoringSettings = {
  weights: {
    taskClaimed: 1,
    submissionItem: 4,
    taskApproved: 3,
    feedbackReply: 0.5,
    revisionResolved: 0.5
  }
};

export const PRESET_TEAM_ACCOUNTS: PresetAccountCredential[] = [
  {
    uid: 'user-admin-tin',
    name: 'Hoàng Trọng Tín',
    email: 'admin.tin@nutifood-bkc.vn',
    password: DEFAULT_ADMIN_PASSWORD,
    mssv: '23000063',
    phone: '',
    role: 'admin',
    basePoints: 8,
    note: 'Nhóm trưởng · Thiết kế Website Báo cáo & Điều phối tổng thể 9 chuyên đề'
  },
  {
    uid: 'user-member-01',
    name: 'Nguyễn Đăng Khôi',
    email: 'tv01@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23002305',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 1 · Tổng quan đề tài'
  },
  {
    uid: 'user-member-02',
    name: 'Huỳnh Vũ Uyên Thy',
    email: 'tv02@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23003374',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 2 · Thương hiệu & Sản phẩm'
  },
  {
    uid: 'user-member-03',
    name: 'Nguyễn Lưu Thanh Trúc',
    email: 'tv03@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23000044',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 3 · Thị trường & Khách hàng'
  },
  {
    uid: 'user-member-04',
    name: 'Nguyễn Trọng Hoàng',
    email: 'tv04@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23002303',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 4 · Đối thủ & SWOT'
  },
  {
    uid: 'user-member-05',
    name: 'Nguyễn Đình Khoa',
    email: 'tv05@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23001379',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 5 · Từ khóa & SEO sàn'
  },
  {
    uid: 'user-member-06',
    name: 'Nguyễn Quốc Duy',
    email: 'tv06@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23002304',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 6 · Giá, KM & Vận chuyển'
  },
  {
    uid: 'user-member-07',
    name: 'Nguyễn Hoàng Hải',
    email: 'tv07@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23002296',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 7 · Kế hoạch bán hàng 3 sàn'
  },
  {
    uid: 'user-member-08',
    name: 'Huỳnh Nghĩa Hiếu',
    email: 'tv08@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23002410',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 8 · Kế hoạch 3 tháng & Ngân sách'
  },
  {
    uid: 'user-member-09',
    name: 'Nguyễn Lê Yến Trang',
    email: 'tv09@nutifood-bkc.vn',
    password: DEFAULT_TEAM_PASSWORD,
    mssv: '23000023',
    phone: '',
    role: 'member',
    basePoints: 0,
    note: 'Phần 9 · Rủi ro, Tổng kết & Tham khảo'
  }
];

const CLAIMED_TASK_BY_UID: Record<string, string | null> = {
  'user-admin-tin': null,
  'user-member-01': 'task-01',
  'user-member-02': 'task-02',
  'user-member-03': 'task-03',
  'user-member-04': 'task-04',
  'user-member-05': 'task-05',
  'user-member-06': 'task-06',
  'user-member-07': 'task-07',
  'user-member-08': 'task-08',
  'user-member-09': 'task-09'
};

export function createInitialUserProfiles(nowIso: string): UserProfile[] {
  return PRESET_TEAM_ACCOUNTS.map((account) => ({
    uid: account.uid,
    name: account.name,
    email: account.email,
    mssv: account.mssv,
    phone: account.phone,
    avatarUrl: '',
    role: account.role,
    claimedTaskId: CLAIMED_TASK_BY_UID[account.uid] ?? null,
    bonusPoints: 1,
    basePoints: account.basePoints,
    createdAt: nowIso,
    updatedAt: nowIso
  }));
}

export function createInitialTasks(nowIso: string): PortalTask[] {
  return [
    {
      id: 'task-01',
      order: 1,
      title: 'Tổng quan đề tài GrowPLUS+ Đỏ trên sàn TMĐT',
      description:
        'Trình bày lý do chọn sản phẩm GrowPLUS+ Đỏ, 6 mục đích xây dựng kế hoạch bán hàng, 5 phạm vi nghiên cứu và 5 phương pháp thu thập thông tin.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-01-reason',
          label: 'Lý do chọn sản phẩm GrowPLUS+ Đỏ',
          placeholder: 'Nêu tính phổ biến, tiềm năng TMĐT và giá trị thực tiễn của đề tài...',
          required: true
        },
        {
          id: 'f-01-purpose',
          label: '6 mục đích xây dựng kế hoạch bán hàng',
          placeholder: 'Nghiên cứu thị trường, khách hàng, bán hàng, marketing, tài chính...',
          required: true
        },
        {
          id: 'f-01-scope',
          label: 'Phạm vi nghiên cứu: Việt Nam & sàn TMĐT',
          placeholder: 'Thị trường Việt Nam, lon 850g/900g, Shopee/TikTok Shop/Lazada...',
          required: true
        },
        {
          id: 'f-01-methods',
          label: '5 phương pháp nghiên cứu & thu thập thông tin',
          placeholder: 'Thứ cấp, khảo sát, phân tích đối thủ, quan sát thực tế, tổng hợp...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-01',
      claimedByName: 'Nguyễn Đăng Khôi',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-01-reason':
            'GrowPLUS+ Đỏ là dòng dinh dưỡng quen thuộc cho trẻ suy dinh dưỡng, thấp còi, cạnh tranh cao và rất phù hợp triển khai trên Shopee, TikTok Shop, Lazada.',
          'f-01-purpose':
            'Gồm 6 mục tiêu: nghiên cứu thị trường, xác định khách hàng, chiến lược bán hàng, chiến lược marketing, dự toán tài chính và nâng cao khả năng cạnh tranh.',
          'f-01-scope':
            'Thị trường Việt Nam, tập trung kinh doanh online sữa bột GrowPLUS+ Đỏ (1+ tuổi) lon 850g/900g trên Shopee, TikTok Shop và Lazada.',
          'f-01-methods':
            'Kết hợp 5 phương pháp: thu thập thông tin thứ cấp, khảo sát phụ huynh, phân tích đối thủ cạnh tranh, quan sát thực tế gian hàng và tổng hợp số liệu.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-02',
      order: 2,
      title: 'Giới thiệu thương hiệu NutiFood & sản phẩm GrowPLUS+ Đỏ',
      description:
        'Tổng hợp lịch sử hình thành NutiFood (29/03/2000), phân biệt đúng dòng GrowPLUS+ Đỏ với các dòng màu khác, so sánh sữa bột vs sữa pha sẵn và bảng 8 dưỡng chất.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-02-brand',
          label: 'Hồ sơ & lịch sử phát triển NutiFood (29/03/2000)',
          placeholder: 'Tên doanh nghiệp, ngày thành lập và các cột mốc chính...',
          required: true
        },
        {
          id: 'f-02-format',
          label: 'Phân biệt sữa bột (lon thiếc) vs pha sẵn (hộp giấy)',
          placeholder: 'So sánh dạng dùng, bao bì, quy cách 850g/900g vs 110ml/180ml...',
          required: true
        },
        {
          id: 'f-02-nutrition',
          label: 'Bảng 8 thành phần dinh dưỡng & công dụng FDI',
          placeholder: 'MCT, DHA, Canxi/D3, Sắt, Kẽm, FOS/Inulin, 2-FL HMO, Lysin...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-02',
      claimedByName: 'Huỳnh Vũ Uyên Thy',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-02-brand':
            'Công ty CP Thực phẩm Dinh dưỡng NutiFood thành lập ngày 29/03/2000, phát triển hệ thống nhà máy, nghiên cứu dinh dưỡng và dòng chủ lực GrowPLUS+ Đỏ.',
          'f-02-format':
            'Sữa bột lon thiếc đỏ (350g, 400g, 850g, 900g, 1,5kg) pha với nước; sữa pha sẵn hộp giấy có ống hút (110ml, 180ml) uống trực tiếp tiện lợi.',
          'f-02-nutrition':
            'Tổng hợp 8 dưỡng chất FDI chính thức: MCT, DHA, Canxi/Vitamin D3, Sắt, Kẽm, FOS/Inulin, 2-FL HMO và Lysin; phân biệt rõ dòng Đỏ với Vàng/Xanh/A2.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-03',
      order: 3,
      title: 'Phân tích thị trường sữa Việt Nam & chân dung khách hàng',
      description:
        'Tổng hợp quy mô ngành sữa (133.000 tỷ), tăng trưởng TMĐT +63% (Metric VN), xu hướng Shop Mall hóa, chân dung cha mẹ 25–38 tuổi và bảng 5 yếu tố quyết định mua.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-03-market',
          label: 'Tổng quan thị trường sữa trẻ em & 5 tập đoàn lớn',
          placeholder: 'Quy mô 133.000 tỷ, Metric VN +63%, 5 tập đoàn ~67% thị phần...',
          required: true
        },
        {
          id: 'f-03-trends',
          label: 'Xu hướng mua sữa online, Mall hóa & AISAS',
          placeholder: 'M-Commerce > 73%, Shop Mall 84,7%, mô hình hành vi AISAS...',
          required: true
        },
        {
          id: 'f-03-persona',
          label: 'Chân dung khách hàng (độ tuổi, nghề nghiệp, thu nhập)',
          placeholder: 'Phụ huynh 25–38 tuổi, nữ 75–85%, thu nhập 12–30 triệu/tháng...',
          required: true
        },
        {
          id: 'f-03-factors',
          label: 'Bảng 5 yếu tố tác động quyết định mua hàng',
          placeholder: 'Nguồn gốc, thành phần, thương hiệu, đánh giá và giá/khuyến mãi...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-03',
      claimedByName: 'Nguyễn Lưu Thanh Trúc',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-03-market':
            'Ngành sữa VN đạt ~133.000 tỷ đồng (2025); doanh thu sữa công thức trên TMĐT gần 7.000 tỷ (+63% theo Metric VN); 5 tập đoàn lớn chiếm ~67% thị phần.',
          'f-03-trends':
            'Hơn 73% giao dịch qua di động; gian hàng Mall chiếm 84,7% doanh thu sữa nước Shopee; hành vi mua sữa tuân thủ 5 bước AISAS và chuộng combo freeship.',
          'f-03-persona':
            'Trọng tâm cha mẹ trẻ 25–38 tuổi (nữ chiếm 75–85%), văn phòng 50–55%, thu nhập hộ gia đình 12–30 triệu/tháng, chi 15–25% cho dinh dưỡng bé.',
          'f-03-factors':
            'Xếp hạng 5 yếu tố tác động: Nguồn gốc (rất cao), Thành phần (rất cao), Thương hiệu (cao), Đánh giá ≥ 4,8★ (cao) và Giá & khuyến mãi (TB–cao).'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-04',
      order: 4,
      title: 'Phân tích đối thủ cạnh tranh & ma trận SWOT',
      description:
        'So sánh GrowPLUS+ Đỏ với Abbott PediaSure, Vinamilk Dielac Grow Plus 2+ và nhóm thứ cấp; xây dựng SWOT 4 ô gắn với NielsenIQ 2019–2024 và bằng sáng chế USPTO.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-04-comp',
          label: 'So sánh 3 thương hiệu trực tiếp & 3 đối thủ thứ cấp',
          placeholder: 'GrowPLUS+ Đỏ vs PediaSure vs Dielac Grow Plus 2+...',
          required: true
        },
        {
          id: 'f-04-swot',
          label: 'Ma trận SWOT 4 ô cho GrowPLUS+ Đỏ',
          placeholder: 'Điểm mạnh, điểm yếu, cơ hội và thách thức của sản phẩm...',
          required: true
        },
        {
          id: 'f-04-evidence',
          label: 'Ghi nhận NielsenIQ 2019–2024 & bằng sáng chế FDI',
          placeholder: 'Các dữ kiện có nguồn và lưu ý đối chiếu giá tham khảo...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-04',
      claimedByName: 'Nguyễn Trọng Hoàng',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-04-comp':
            'So sánh trực tiếp GrowPLUS+ Đỏ (~375K/lon 850g), Abbott PediaSure (~825K), Vinamilk Dielac Grow Plus 2+ cùng nhóm thứ cấp Nutren Junior, Dutch Lady, Anillac.',
          'f-04-swot':
            'Hoàn thiện ma trận SWOT 4 ô (S–W–O–T) với lợi thế giá mềm và sáng chế FDI, thách thức khuyến mãi sâu bào mòn biên lợi nhuận và đối thủ mạnh kênh bán.',
          'f-04-evidence':
            'Trích dẫn NielsenIQ top đầu thị phần doanh thu 2019–2024 và bằng sáng chế USPTO cho công thức FDI; lưu ý nhóm đối chiếu lại nhãn giá Dielac Grow Plus.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-05',
      order: 5,
      title: 'Nghiên cứu từ khóa & tối ưu tên sản phẩm chuẩn SEO',
      description:
        'Xây dựng công thức đặt tên 5 thành phần chuẩn SEO trên Shopee (ví dụ lon 900g), 5 nguyên tắc viết tiêu đề và 3 ví dụ tối ưu theo truy vấn tìm kiếm.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-05-formula',
          label: 'Công thức đặt tên sản phẩm 5 mảnh ghép chuẩn SEO',
          placeholder: 'Tên SP + Dòng sản phẩm + Thương hiệu + Đặc điểm + Khối lượng...',
          required: true
        },
        {
          id: 'f-05-rules',
          label: '5 nguyên tắc viết tiêu đề sản phẩm trên sàn',
          placeholder: 'Từ khóa đầu, đúng tên hãng, không viết hoa hết, không nhồi từ khóa...',
          required: true
        },
        {
          id: 'f-05-examples',
          label: '3 ví dụ tối ưu theo từ khóa tìm kiếm',
          placeholder: 'sữa GrowPLUS+ đỏ, sữa Nutifood chính hãng, sữa GrowPLUS+ 900g...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-05',
      claimedByName: 'Nguyễn Đình Khoa',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-05-formula':
            'Công thức chuẩn SEO: Sữa bột + GrowPLUS+ Đỏ + Nutifood + Suy Dinh Dưỡng, Thấp Còi + Lon 900g giúp tăng khả năng khớp truy vấn và nhận diện đúng SKU.',
          'f-05-rules':
            'Đủ 5 quy tắc: đặt từ khóa chính ở đầu, ghi chính xác tên thương hiệu, không viết hoa toàn bộ, không nhồi nhét từ khóa và không quảng cáo sai sự thật.',
          'f-05-examples':
            'Minh họa tối ưu 3 truy vấn trọng tâm: "sữa GrowPLUS+ đỏ", "sữa Nutifood chính hãng" và "sữa GrowPLUS+ 900g" trên tiêu đề, phân loại và mô tả.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-06',
      order: 6,
      title: 'Chiến lược giá, khuyến mãi, vận chuyển & chống giả',
      description:
        'So sánh mặt bằng giá 4 nhóm gian hàng, thiết kế 4 chiến lược giá cạnh tranh, cơ chế voucher 3 nấc/combo và chính sách giao hàng SLA 24h, đổi trả, bảo quản & FEFO.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-06-benchmark',
          label: 'So sánh mặt bằng giá giữa 4 nhóm gian hàng',
          placeholder: 'Shopee Mall/LazMall, TikTok Shop Official, Website, Đại lý...',
          required: true
        },
        {
          id: 'f-06-pricing',
          label: '4 chiến lược giá & khuyến mãi voucher/combo',
          placeholder: 'Anchor Pricing, Good–Better–Best, cạnh tranh phi giá, kiểm soát kênh...',
          required: true
        },
        {
          id: 'f-06-logistics',
          label: 'Chính sách giao hàng, đổi trả video & FEFO/CO-CQ',
          placeholder: 'SLA 24h, đổi trả kèm video mở hộp, bảo quản, xuất hàng FEFO...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-06',
      claimedByName: 'Nguyễn Quốc Duy',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-06-benchmark':
            'Đối chiếu chênh lệch MSRP: Mall (0%), TikTok Shop Official (-5% đến -15%), Website trực tiếp (0% đến -5%) và Đại lý ủy quyền (-3% đến -10%).',
          'f-06-pricing':
            'Áp dụng định giá neo (Anchor Pricing), phân tầng lon lẻ/combo 2–3 lon, voucher 3 nấc, Flash Sale 1–2 giờ và ưu tiên quà tặng thay vì phá giá.',
          'f-06-logistics':
            'Xử lý đơn SLA 24h, đổi trả có video mở hộp, bảo quản khô ráo thoáng mát, lưu chứng từ CO-CQ/VAT, kiểm soát date FEFO và quay clip đóng gói tại kho.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-07',
      order: 7,
      title: 'Kế hoạch mở gian hàng & vận hành Shopee, Lazada, TikTok Shop',
      description:
        'Lập quy trình mở gian hàng trên 3 sàn (kèm lưu ý phê duyệt ngành sữa trẻ nhỏ), 5 bước đăng sản phẩm – xử lý đơn, CSKH và 6 cách tăng lưu lượng chuyển đổi.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-07-platforms',
          label: 'Kế hoạch mở gian hàng Shopee, Lazada, TikTok Shop',
          placeholder: 'Đăng ký, xác minh, hồ sơ ngành sữa trẻ nhỏ trên từng sàn...',
          required: true
        },
        {
          id: 'f-07-workflow',
          label: 'Quy trình 5 bước đăng sản phẩm & quản lý đơn',
          placeholder: 'Chuẩn bị ảnh, đặt tên SEO, cập nhật kho, đóng gói và bàn giao...',
          required: true
        },
        {
          id: 'f-07-cskh',
          label: 'CSKH phản hồi đánh giá & 6 cách tăng chuyển đổi',
          placeholder: 'Tư vấn nhanh, xử lý khiếu nại, tối ưu từ khóa, ads, livestream...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-07',
      claimedByName: 'Nguyễn Hoàng Hải',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-07-platforms':
            'Hoàn thiện lộ trình mở gian hàng Shopee (60%), TikTok Shop (30%) và Lazada (10%), lưu ý kiểm tra điều kiện phê duyệt hồ sơ ngành hàng sữa trẻ nhỏ.',
          'f-07-workflow':
            'Chuẩn hóa 5 bước: chuẩn bị ảnh/video, đặt tên & mô tả SEO, cập nhật giá/tồn kho, xác nhận đóng gói 2 lớp bóng khí + video và bàn giao vận chuyển.',
          'f-07-cskh':
            'Phản hồi chat dưới 5–15 phút, xử lý đổi trả lịch sự và triển khai 6 đòn bẩy: SEO, ảnh/video, voucher/combo, ads sàn, livestream 20h–22h và review 5★.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-08',
      order: 8,
      title: 'Lộ trình triển khai 3 tháng, ngân sách & dự toán P&L',
      description:
        'Xây dựng bộ giả định chuẩn toàn báo cáo (379K/lon, COGS 295K/lon), lộ trình 80→140→200 lon, doanh thu 159,18 Tr, ngân sách VH & MKT 29,6 Tr và lãi ròng 5,68 Tr.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-08-roadmap',
          label: 'Lộ trình 3 tháng (80 → 140 → 200 lon)',
          placeholder: 'Tháng 1 khởi tạo, Tháng 2 tăng tốc, Tháng 3 giữ chân...',
          required: true
        },
        {
          id: 'f-08-pnl',
          label: 'Bảng P&L 3 tháng (DT 159,18 Tr · Lãi ròng 5,68 Tr)',
          placeholder: 'Doanh thu, COGS 123,9 Tr, lãi gộp 35,28 Tr, lãi ròng 5,68 Tr...',
          required: true
        },
        {
          id: 'f-08-budget',
          label: 'Phân bổ ngân sách 29,6 Tr (5 khoản mục)',
          placeholder: 'Ads 11 Tr, Phí sàn 7,96 Tr, KOC 6 Tr, Voucher 2,96 Tr, Đóng gói 1,68 Tr...',
          required: true
        },
        {
          id: 'f-08-control',
          label: 'Rủi ro & kiểm soát ngân sách quảng cáo',
          placeholder: 'Giới hạn ngân sách ngày, rà ROAS/CIR và ngắt từ khóa kém...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-08',
      claimedByName: 'Huỳnh Nghĩa Hiếu',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-08-roadmap':
            'Chia 3 giai đoạn rõ KPI: T1 bán 80 lon (30,32 Tr), T2 bán 140 lon (53,06 Tr, +75%) và T3 bán 200 lon (75,80 Tr, +43%, khách quay lại ≥ 20%).',
          'f-08-pnl':
            'Tổng 420 lon × 379K = 159,18 Tr; COGS 123,90 Tr; lãi gộp 35,28 Tr (22,2%); Ads & TT 17 Tr; phí/voucher/đóng gói 12,6 Tr; lãi ròng 5,68 Tr (3,6%).',
          'f-08-budget':
            'Phân bổ 29,60 Tr (không tính COGS): Ads sàn 11 Tr (37,2%), phí sàn 7,96 Tr (26,9%), KOC/Video 6 Tr (20,3%), voucher 2,96 Tr (10%) và đóng gói 1,68 Tr (5,6%).',
          'f-08-control':
            'Đặt giới hạn chi tiêu Ads theo ngày, rà soát ROAS/CIR hàng tuần, đóng gói 2 lớp bóng khí chống móp lon và không chạy đua phá giá gây lỗ.'
        },
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-09',
      order: 9,
      title: 'Quản trị rủi ro, tổng kết theo Phần 8 & tài liệu tham khảo',
      description:
        'Đồng bộ bảng dự toán Phần 8, xây dựng bảng 5 rủi ro vận hành & phương án kiểm soát, tổng kết kế hoạch 3 tháng và danh mục nguồn tham khảo kèm ghi chú giả định.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'f-09-risks',
          label: 'Bảng 5 rủi ro & phương án kiểm soát',
          placeholder: 'Móp lon, cạnh tranh giá, vượt ngân sách Ads, niềm tin shop mới, cận date...',
          required: true
        },
        {
          id: 'f-09-sync',
          label: 'Tổng hợp doanh thu & lợi nhuận đồng bộ Phần 8',
          placeholder: 'Đối chiếu số liệu 420 lon, 159,18 Tr DT và 5,68 Tr lãi ròng...',
          required: true
        },
        {
          id: 'f-09-refs',
          label: 'Tổng kết 3 giai đoạn & tài liệu tham khảo',
          placeholder: 'NutiFood, NielsenIQ, USPTO, Metric VN, NĐ 100 & ghi chú giả định...',
          required: true
        }
      ],
      status: 'approved',
      claimedBy: 'user-member-09',
      claimedByName: 'Nguyễn Lê Yến Trang',
      claimedAt: nowIso,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {
          'f-09-risks':
            'Lập bảng 5 rủi ro trọng yếu (móp lon, cạnh tranh giá Mall, vượt ngân sách Ads, niềm tin gian hàng mới và tồn kho/cận date) kèm phương án kiểm soát cụ thể.',
          'f-09-sync':
            'Khớp 100% số liệu Phần 8: 420 lon, doanh thu 159.180.000đ, tổng chi phí 153.500.000đ và lợi nhuận ròng ước tính 5.680.000đ (820K → 1,56 Tr → 3,30 Tr).',
          'f-09-refs':
            'Tổng kết 3 giai đoạn triển khai, danh mục nguồn tham khảo chính thức và ghi chú minh bạch số liệu giả định phục vụ học thuật.'
        },
        links: []
      },
      updatedAt: nowIso
    }
  ];
}

export function createInitialFeedbacks(nowIso: string): Record<string, FeedbackItem[]> {
  const byTask: Record<string, FeedbackItem[]> = {};
  const add = (
    id: string,
    taskId: string,
    authorId: string,
    authorName: string,
    authorRole: 'admin' | 'member',
    message: string
  ) => {
    if (!byTask[taskId]) byTask[taskId] = [];
    byTask[taskId].push({
      id,
      taskId,
      authorId,
      authorName,
      authorAvatarUrl: '',
      authorRole,
      message,
      isRevisionRequest: false,
      resolved: false,
      resolvedBy: null,
      resolvedByName: null,
      resolvedAt: null,
      createdAt: nowIso
    });
  };

  // Nhóm trưởng xác nhận & phản hồi điều phối (2 lượt hợp lệ → +1 đ)
  add('fb-admin-1', 'task-01', 'user-admin-tin', 'Hoàng Trọng Tín', 'admin', 'Đã kiểm duyệt và đưa Phần 1 lên giao diện trang chính.');
  add('fb-admin-2', 'task-08', 'user-admin-tin', 'Hoàng Trọng Tín', 'admin', 'Đã đồng bộ bộ số liệu 159,18 Tr / 420 lon trên toàn website.');

  const memberNotes: Array<[string, string, string, string, string]> = [
    ['task-01', 'user-member-01', 'Nguyễn Đăng Khôi', 'Đã gửi đầy đủ 4 mục tổng quan đề tài GrowPLUS+ Đỏ.', 'Đã rà soát lại phạm vi nghiên cứu theo quy mô shop 3 sàn.'],
    ['task-02', 'user-member-02', 'Huỳnh Vũ Uyên Thy', 'Đã hoàn thiện lịch sử NutiFood và bảng 8 dưỡng chất.', 'Đã bổ sung lưu ý phân biệt đúng dòng GrowPLUS+ Đỏ.'],
    ['task-03', 'user-member-03', 'Nguyễn Lưu Thanh Trúc', 'Đã đính kèm đầy đủ file 3.Phân tích thị trường khách hàng.docx.', 'Đã chốt chân dung 25–38 tuổi và bảng 5 yếu tố mua hàng.'],
    ['task-04', 'user-member-04', 'Nguyễn Trọng Hoàng', 'Đã hoàn thành bảng so sánh đối thủ và ma trận SWOT 4 ô.', 'Đã bổ sung nguồn NielsenIQ 2019–2024 và bằng sáng chế USPTO.'],
    ['task-05', 'user-member-05', 'Nguyễn Đình Khoa', 'Đã gửi công thức đặt tên chuẩn SEO 5 thành phần lon 900g.', 'Đã kiểm tra 5 nguyên tắc viết tiêu đề tránh nhồi từ khóa.'],
    ['task-06', 'user-member-06', 'Nguyễn Quốc Duy', 'Đã hoàn thiện so sánh giá 4 kênh và chiến lược voucher/combo.', 'Đã chuẩn hóa quy trình FEFO, VAT và đổi trả kèm video.'],
    ['task-07', 'user-member-07', 'Nguyễn Hoàng Hải', 'Đã gửi kế hoạch mở gian hàng Shopee, Lazada, TikTok Shop.', 'Đã thêm lưu ý kiểm tra hồ sơ phê duyệt ngành sữa trẻ nhỏ.'],
    ['task-08', 'user-member-08', 'Huỳnh Nghĩa Hiếu', 'Đã chốt dự toán 420 lon, doanh thu 159,18 Tr, lãi ròng 5,68 Tr.', 'Đã đối chiếu tỷ trọng phân bổ ngân sách VH & MKT 29,6 Tr.'],
    ['task-09', 'user-member-09', 'Nguyễn Lê Yến Trang', 'Đã đồng bộ file Phan_9_Yen_Trang_theo_so_lieu_Phan_8.docx.', 'Đã hoàn thiện bảng 5 rủi ro và ghi chú số liệu giả định.']
  ];

  memberNotes.forEach(([taskId, uid, name, msg1, msg2], idx) => {
    add(`fb-m${idx + 1}-a`, taskId, uid, name, 'member', msg1);
    add(`fb-m${idx + 1}-b`, taskId, uid, name, 'member', msg2);
  });

  return byTask;
}
