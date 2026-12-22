import {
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
    taskClaimed: 5,
    submissionItem: 4,
    taskApproved: 15,
    feedbackReply: 2,
    revisionResolved: 4
  }
};

export const PRESET_TEAM_ACCOUNTS: PresetAccountCredential[] = [
  {
    uid: 'user-admin-tin',
    name: 'Hoàng Trọng Tín',
    email: 'admin.tin@nutifood-bkc.vn',
    password: DEFAULT_ADMIN_PASSWORD,
    mssv: '25000101',
    phone: '0901000101',
    role: 'admin',
    basePoints: 20,
    note: 'Nhóm trưởng · Đã hoàn thành trang web báo cáo chính & điều phối 9 nhiệm vụ'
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

export function createInitialUserProfiles(nowIso: string): UserProfile[] {
  return PRESET_TEAM_ACCOUNTS.map((account) => ({
    uid: account.uid,
    name: account.name,
    email: account.email,
    mssv: account.mssv,
    phone: account.phone,
    avatarUrl: '',
    role: account.role,
    claimedTaskId: null,
    bonusPoints: 0,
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
      title: 'Ảnh sản phẩm & Bộ 5 ảnh chuẩn Mall',
      description:
        'Chuẩn bị trọn bộ 5 ảnh giới thiệu sản phẩm Nutifood GrowPLUS+ Đỏ (hộp 110ml, 180ml và thùng 48 hộp) để đăng lên gian hàng chính hãng Shopee Mall và Lazada Mall.',
      type: 'image',
      slots: [
        {
          id: 'slot-01-cover',
          label: 'Ảnh 1: Ảnh bìa sản phẩm chính',
          required: true,
          hint: 'Ảnh vuông 1:1, nền sáng sạch, có tem chính hãng Nutifood và thông tin nổi bật.'
        },
        {
          id: 'slot-01-usp',
          label: 'Ảnh 2: Điểm nổi bật của sữa (Công thức FDI Thụy Điển)',
          required: true,
          hint: 'Nêu rõ bộ đôi HMO và chất xơ FOS giúp bé tăng cân khỏe và tăng đề kháng.'
        },
        {
          id: 'slot-01-ingredients',
          label: 'Ảnh 3: Bảng thành phần & Độ tuổi dùng sữa',
          required: true,
          hint: 'Ghi rõ thành phần Kẽm, Vitamin A-C-E, Lysin và độ tuổi khuyến nghị cho bé trên 1 tuổi.'
        },
        {
          id: 'slot-01-combo',
          label: 'Ảnh 4: Combo tiết kiệm & Quà tặng kèm theo',
          required: true,
          hint: 'Minh họa gói mua 2 thùng hoặc 4 thùng kèm quà tặng balo, đồ chơi cho bé.'
        },
        {
          id: 'slot-01-trust',
          label: 'Ảnh 5: Chứng nhận chất lượng & Cam kết chính hãng',
          required: true,
          hint: 'Thể hiện chứng nhận đứng đầu thị trường sữa pha sẵn, hỗ trợ xuất hóa đơn và đổi trả 15 ngày.'
        }
      ],
      fields: [],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-15',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-02',
      order: 2,
      title: 'Ảnh áp phích chiến dịch & Bìa trang trí gian hàng',
      description:
        'Thiết kế bộ hình ảnh quảng bá cho chiến dịch 3 tháng của Nutifood GrowPLUS+ Đỏ để gắn lên đầu gian hàng Shopee Mall, TikTok Shop và các ngày giảm giá lớn.',
      type: 'image',
      slots: [
        {
          id: 'slot-02-main-poster',
          label: 'Ảnh 1: Áp phích chính chiến dịch 3 tháng',
          required: true,
          hint: 'Thể hiện thông điệp chủ đạo: Tăng cân khỏe – Đề kháng vững, đồng hành cùng mẹ bỉm Việt.'
        },
        {
          id: 'slot-02-shopee-banner',
          label: 'Ảnh 2: Ảnh bìa trang chủ Shopee Mall',
          required: true,
          hint: 'Khổ chữ nhật ngang 1200x600, bố cục gọn gàng kèm mã giảm giá nổi bật.'
        },
        {
          id: 'slot-02-tiktok-banner',
          label: 'Ảnh 3: Ảnh bìa TikTok Shop & Khung phát trực tiếp',
          required: true,
          hint: 'Ưu tiên chữ to rõ để xem trên màn hình điện thoại khi phát trực tiếp.'
        },
        {
          id: 'slot-02-double-day',
          label: 'Ảnh 4: Hình ảnh ngày hội khuyến mãi (12.12 / Ngày lương về)',
          required: true,
          hint: 'Khung giờ săn ưu đãi, miễn phí vận chuyển và combo quà tặng số lượng có hạn.'
        }
      ],
      fields: [],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-16',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-03',
      order: 3,
      title: 'Ảnh đóng gói vận chuyển, giao hàng 2H & Phản hồi mẹ bỉm',
      description:
        'Sưu tầm hoặc chụp ảnh minh họa quy trình đóng gói thùng sữa chống móp méo, giao hỏa tốc 2 giờ và đánh giá thực tế từ các mẹ đã mua hàng.',
      type: 'image',
      slots: [
        {
          id: 'slot-03-carton',
          label: 'Ảnh 1: Thùng carton 5 lớp & Chèn chống sốc',
          required: true,
          hint: 'Ảnh minh họa bọc màng co, chèn xốp khí bảo vệ thùng 48 hộp sữa nước khi giao xa.'
        },
        {
          id: 'slot-03-express',
          label: 'Ảnh 2: Quy trình giao hàng hỏa tốc trong 2 giờ',
          required: true,
          hint: 'Ảnh minh họa đóng đơn ưu tiên và tài xế nhận giao nhanh tại TP.HCM / Hà Nội.'
        },
        {
          id: 'slot-03-feedback',
          label: 'Ảnh 3: Phản hồi mẹ bỉm & Đánh giá 5 sao thực tế',
          required: true,
          hint: 'Ảnh chụp bé uống sữa hoặc ảnh đánh giá thật của người mua trên sàn.'
        },
        {
          id: 'slot-03-warehouse',
          label: 'Ảnh 4: Kho bảo quản & Kiểm tra hạn sử dụng',
          required: true,
          hint: 'Kho sạch sẽ, thoáng mát, kiểm tra kỹ hạn sử dụng mới trước khi xuất kho.'
        }
      ],
      fields: [],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-17',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-04',
      order: 4,
      title: 'Nội dung Nghiên cứu Thị trường, Đối thủ & Ma trận SWOT',
      description:
        'Tổng hợp thông tin so sánh các hãng sữa pha sẵn trên sàn, phác họa chân dung mẹ bỉm 24–38 tuổi và phân tích điểm mạnh, điểm yếu, cơ hội, thách thức (SWOT).',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-04-competitors',
          label: 'So sánh 5 thương hiệu sữa pha sẵn trên sàn',
          placeholder:
            'Ví dụ: So sánh Nutifood GrowPLUS+ Đỏ với Vinamilk Optimum Gold, Abbott Grow, Friso Gold và PediaSure về giá một thùng, điểm mạnh công thức và ưu đãi trên gian hàng chính hãng...',
          required: true
        },
        {
          id: 'field-04-persona',
          label: 'Chân dung khách hàng Mẹ Bỉm (24–38 tuổi)',
          placeholder:
            'Ví dụ: Mẹ có con 1–6 tuổi đang lo con chậm tăng cân hoặc hay ốm vặt, thường mua lặp lại mỗi 25 ngày sau khi uống hết 1 thùng 48 hộp và ưu tiên gian hàng chính hãng...',
          required: true
        },
        {
          id: 'field-04-swot',
          label: 'Phân tích SWOT & Hướng đi 3 tháng',
          placeholder:
            'Ví dụ: Liệt kê 4 nhóm Điểm mạnh, Điểm yếu, Cơ hội, Thách thức và cách phối hợp để đẩy mạnh doanh số trên Shopee Mall, TikTok Shop, Lazada Mall...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-14',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-05',
      order: 5,
      title: 'Nội dung Bộ 15 Từ khóa tìm kiếm & Cách viết trang sản phẩm',
      description:
        'Tìm 15 từ khóa mẹ bỉm hay gõ nhất trên Shopee, TikTok Shop, Lazada; viết mẫu đặt tên sản phẩm dễ lên top tìm kiếm và bài mô tả thuyết phục người mua.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-05-keywords',
          label: 'Danh sách 15 từ khóa tìm kiếm theo từng sàn',
          placeholder:
            'Ví dụ: Liệt kê 15 từ khóa (như sữa grow plus đỏ 180ml, thùng sữa pha sẵn tăng cân cho bé...) kèm mức độ tìm kiếm và sàn ưu tiên...',
          required: true
        },
        {
          id: 'field-05-naming',
          label: 'Công thức đặt tên sản phẩm chuẩn gian hàng chính hãng',
          placeholder:
            'Ví dụ: [Thương hiệu] + [Tên dòng sữa] + [Công dụng chính] + [Dung tích/Số hộp] + [Quà tặng kèm], kèm 5 tên sản phẩm mẫu...',
          required: true
        },
        {
          id: 'field-05-description',
          label: 'Bài mô tả chi tiết trang sản phẩm',
          placeholder:
            'Ví dụ: Mở đầu đúng nỗi lo của mẹ, giới thiệu công thức FDI Thụy Điển, hướng dẫn lượng uống mỗi ngày theo độ tuổi và cam kết đóng gói kỹ, đổi trả dễ...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-15',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-06',
      order: 6,
      title: 'Nội dung Kịch bản Video ngắn 45 giây & Phát trực tiếp',
      description:
        'Soạn lời thoại video ngắn 45 giây dễ quay trên TikTok, kịch bản buổi phát trực tiếp bán hàng và bộ câu hỏi khách hàng thường hỏi để trả lời nhanh.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-06-video45s',
          label: 'Kịch bản Video 45 giây (Mở đầu thu hút – Nội dung – Chốt đơn)',
          placeholder:
            'Ví dụ: 3 giây đầu đặt câu hỏi trúng tâm lý mẹ bỉm; giây 4–18 giải thích công thức FDI; giây 19–35 quay cảnh bé uống ngon; giây 36–45 nhắc bấm giỏ hàng nhận quà...',
          required: true
        },
        {
          id: 'field-06-livestream',
          label: 'Kịch bản buổi phát trực tiếp 90–120 phút',
          placeholder:
            'Ví dụ: 15 phút đầu chào hỏi & tặng quà giữ mắt xem; 30 phút tư vấn chọn sữa theo tuổi bé; 30 phút tung giá ưu đãi thùng 48 hộp; 15 phút nhắc chốt đơn cuối buổi...',
          required: true
        },
        {
          id: 'field-06-faq',
          label: 'Bộ câu hỏi khách hay hỏi & Câu trả lời mẫu',
          placeholder:
            'Ví dụ: Bé mấy tháng uống được? Sữa có ngọt quá không? Hạn sử dụng còn xa không? Nếu giao móp hộp có được đổi mới không?...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-16',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-07',
      order: 7,
      title: 'Nội dung Bài đăng Facebook, TikTok & Tin nhắn Zalo OA',
      description:
        'Lập lịch đăng bài hàng tuần trên Facebook/TikTok để kéo khách về gian hàng và soạn tin nhắn Zalo chăm sóc mẹ bỉm mua lại vào Ngày 25.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-07-social-plan',
          label: 'Kế hoạch bài đăng Facebook & TikTok hàng tuần',
          placeholder:
            'Ví dụ: Chia 4 chủ đề chính mỗi tuần (Kiến thức dinh dưỡng, Chia sẻ thật từ mẹ bỉm, Trò chơi nhỏ nhận quà, Thông báo ngày giảm giá) kèm 2 mẫu bài viết hoàn chỉnh...',
          required: true
        },
        {
          id: 'field-07-zalo-day25',
          label: 'Chuỗi tin nhắn chăm sóc mua lại trên Zalo OA (Ngày 25)',
          placeholder:
            'Ví dụ: Ngày 1 cảm ơn và hướng dẫn bảo quản; Ngày 10 hỏi thăm bé uống hợp không; Ngày 25 nhắc mẹ sắp hết thùng 48 hộp và gửi tặng mã giảm 40.000đ (GROW40K)...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-17',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-08',
      order: 8,
      title: 'Nội dung Bảng giá sản phẩm, Gói Combo & Lộ trình 3 tháng',
      description:
        'Xây dựng bảng giá 5 gói sản phẩm giúp tăng giá trị mỗi đơn đạt khoảng 480.000đ, thiết kế mã giảm giá/quà tặng và chia kế hoạch chạy trong 3 tháng.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-08-sku-matrix',
          label: 'Bảng giá 5 gói sản phẩm & Vai trò từng gói',
          placeholder:
            'Ví dụ: Lốc dùng thử 4 hộp, Thùng 48 hộp 110ml, Thùng 48 hộp 180ml, Combo 2 Thùng kèm quà, Combo 4 Thùng gia đình kèm giá niêm yết và giá bán ưu đãi...',
          required: true
        },
        {
          id: 'field-08-voucher-mechanics',
          label: 'Chương trình mã giảm giá, miễn phí ship & Quà tặng',
          placeholder:
            'Ví dụ: Đơn từ 350.000đ giảm 15.000đ, đơn từ 600.000đ tặng balo cho bé, đơn từ 1.100.000đ giảm thêm 60.000đ trong ngân sách tiếp thị 440 Triệu...',
          required: true
        },
        {
          id: 'field-08-roadmap',
          label: 'Lộ trình triển khai 3 tháng (Tháng 1 – Tháng 2 – Tháng 3)',
          placeholder:
            'Ví dụ: Phân bổ mục tiêu tổng 1,85 Tỷ (3.854 đơn hàng) qua 3 tháng và 3 sàn Shopee Mall 55%, TikTok Shop 32%, Lazada Mall 13%...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    },
    {
      id: 'task-09',
      order: 9,
      title: 'Nội dung Phòng ngừa rủi ro, Quy định quảng cáo (NĐ 100) & Nguồn trích dẫn',
      description:
        'Nêu 4 rủi ro dễ gặp khi bán sữa trên mạng và cách xử lý, kiểm tra nội dung đúng quy định Nghị định 100/2014/NĐ-CP và liệt kê nguồn tài liệu tham khảo.',
      type: 'content',
      slots: [],
      fields: [
        {
          id: 'field-09-risks',
          label: '4 Rủi ro thường gặp & Cách phòng tránh',
          placeholder:
            'Ví dụ: (1) Vỡ/móp hộp khi giao xa, (2) Hết hàng vào ngày giảm giá lớn, (3) Hàng giả bán phá giá ngoài gian hàng chính hãng, (4) Phản hồi chưa tốt từ khách hàng...',
          required: true
        },
        {
          id: 'field-09-nd100',
          label: 'Tuân thủ đạo đức truyền thông & Nghị định 100/2014/NĐ-CP',
          placeholder:
            'Ví dụ: Ghi rõ độ tuổi khuyến nghị cho bé trên 1 tuổi, không quảng cáo sai sự thật hay phóng đại công dụng chữa bệnh, thông tin thành phần trung thực...',
          required: true
        },
        {
          id: 'field-09-references',
          label: 'Danh mục nguồn tài liệu tham khảo',
          placeholder:
            'Ví dụ: Báo cáo NielsenIQ Việt Nam, tài liệu Viện Nghiên Cứu Dinh Dưỡng Nutifood Thụy Điển (NNRIS), số liệu thị trường TMĐT Việt Nam và Nghị định 100/2014/NĐ-CP...',
          required: true
        }
      ],
      status: 'available',
      claimedBy: null,
      claimedByName: null,
      claimedAt: null,
      deadline: '2026-12-18',
      submissions: {
        images: {},
        texts: {},
        links: []
      },
      updatedAt: nowIso
    }
  ];
}
