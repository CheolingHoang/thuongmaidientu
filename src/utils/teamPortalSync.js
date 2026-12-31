import { useEffect, useState } from 'react';

const LOCAL_PORTAL_STORAGE_KEY = 'nutifood_growplus_portal_demo_v4';
const PORTAL_SYNC_CHANNEL = 'nutifood_growplus_portal_sync_v1';

export const ACADEMIC_INFO = {
  school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
  faculty: 'Khoa Kinh tế',
  subject: 'Thương mại điện tử',
  academicYear: '2025 – 2028',
  teamScale: '10 thành viên · 9 chuyên đề kế hoạch TMĐT'
};

export const CONTRIBUTION_PALETTE = [
  '#136F43',
  '#18804E',
  '#1E8C56',
  '#0E7490',
  '#1D6FD8',
  '#D97706',
  '#C8102E',
  '#0D9488',
  '#4F46E5',
  '#7C3AED'
];

export const DEFAULT_WEIGHTS = {
  taskClaimed: 1,
  submissionItem: 4,
  taskApproved: 3,
  feedbackReply: 0.5,
  revisionResolved: 0.5
};

const ROLE_LABELS_BY_UID = {
  'user-admin-tin': 'Thiết kế Website Báo cáo',
  'user-member-01': 'Tổng quan đề tài',
  'user-member-02': 'Thương hiệu & Sản phẩm',
  'user-member-03': 'Phân tích thị trường & Khách hàng',
  'user-member-04': 'Đối thủ cạnh tranh & SWOT',
  'user-member-05': 'Từ khóa & Tối ưu SEO sàn',
  'user-member-06': 'Chiến lược giá, KM & Vận chuyển',
  'user-member-07': 'Kế hoạch bán hàng trên 3 sàn',
  'user-member-08': 'Kế hoạch 3 tháng & Ngân sách',
  'user-member-09': 'Rủi ro, Tổng kết & Tham khảo'
};

export const FALLBACK_MEMBERS = [
  {
    uid: 'user-admin-tin',
    name: 'Hoàng Trọng Tín',
    mssv: '23000063',
    avatarUrl: '',
    role: 'admin',
    roleLabel: 'Thiết kế Website Báo cáo',
    taskId: 'lead-coordination',
    taskOrder: 0,
    taskCode: 'ĐP 00',
    taskTitle: 'Thiết kế Website Báo cáo & Điều phối tổng thể 9 chuyên đề',
    taskDescription:
      'Tổng hợp nội dung 9 chuyên đề, xây dựng website báo cáo TMĐT Nutifood GrowPLUS+ Đỏ và đồng bộ toàn bộ số liệu quy mô shop (159,18 Tr VNĐ, 420 lon, ngân sách 29,6 Tr).',
    taskType: 'hybrid',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Website Báo cáo TMĐT 6 section tương tác đầy đủ 9 phần',
      'Đồng bộ mô hình tài chính quy mô shop (159,18 Tr · 420 lon · 29,6 Tr)',
      'Điều phối tiến độ & rà soát chất lượng 9 chuyên đề nhóm'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 8,
    taskClaimPoints: 0,
    submissionPoints: 0,
    approvalPoints: 0,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-01',
    name: 'Nguyễn Đăng Khôi',
    mssv: '23002305',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Tổng quan đề tài',
    taskId: 'part-01',
    taskOrder: 1,
    taskCode: 'P01',
    taskTitle: 'Tổng quan đề tài GrowPLUS+ Đỏ trên sàn TMĐT',
    taskDescription:
      'Trình bày lý do chọn sản phẩm GrowPLUS+ Đỏ, 6 mục đích xây dựng kế hoạch bán hàng, 5 phạm vi nghiên cứu và 5 phương pháp thu thập thông tin.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Lý do chọn sản phẩm GrowPLUS+ Đỏ',
      '6 mục đích xây dựng kế hoạch bán hàng',
      'Phạm vi nghiên cứu: Việt Nam & sàn TMĐT',
      '5 phương pháp nghiên cứu & thu thập thông tin'
    ],
    completedDeliverables: 4,
    totalDeliverables: 4,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-02',
    name: 'Huỳnh Vũ Uyên Thy',
    mssv: '23003374',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Thương hiệu & Sản phẩm',
    taskId: 'part-02',
    taskOrder: 2,
    taskCode: 'P02',
    taskTitle: 'Giới thiệu thương hiệu NutiFood & sản phẩm GrowPLUS+ Đỏ',
    taskDescription:
      'Tổng hợp lịch sử hình thành NutiFood (29/03/2000), phân biệt đúng dòng GrowPLUS+ Đỏ với các dòng màu khác, so sánh sữa bột vs sữa pha sẵn và bảng 8 dưỡng chất.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Hồ sơ & lịch sử phát triển NutiFood (29/03/2000)',
      'Phân biệt sữa bột (lon thiếc) vs pha sẵn (hộp giấy)',
      'Bảng 8 thành phần dinh dưỡng & công dụng FDI'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-03',
    name: 'Nguyễn Lưu Thanh Trúc',
    mssv: '23000044',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Phân tích thị trường & Khách hàng',
    taskId: 'part-03',
    taskOrder: 3,
    taskCode: 'P03',
    taskTitle: 'Phân tích thị trường sữa Việt Nam & chân dung khách hàng',
    taskDescription:
      'Tổng hợp quy mô ngành sữa (133.000 tỷ), tăng trưởng TMĐT +63% (Metric VN), xu hướng Shop Mall hóa, chân dung cha mẹ 25–38 tuổi và bảng 5 yếu tố quyết định mua.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Tổng quan thị trường sữa trẻ em & 5 tập đoàn lớn',
      'Xu hướng mua sữa online, Mall hóa & AISAS',
      'Chân dung khách hàng (độ tuổi, nghề nghiệp, thu nhập)',
      'Bảng 5 yếu tố tác động quyết định mua hàng'
    ],
    completedDeliverables: 4,
    totalDeliverables: 4,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-04',
    name: 'Nguyễn Trọng Hoàng',
    mssv: '23002303',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Đối thủ cạnh tranh & SWOT',
    taskId: 'part-04',
    taskOrder: 4,
    taskCode: 'P04',
    taskTitle: 'Phân tích đối thủ cạnh tranh & ma trận SWOT',
    taskDescription:
      'So sánh GrowPLUS+ Đỏ với Abbott PediaSure, Vinamilk Dielac Grow Plus 2+ và nhóm thứ cấp; xây dựng SWOT 4 ô gắn với NielsenIQ 2019–2024 và bằng sáng chế USPTO.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'So sánh 3 thương hiệu trực tiếp & 3 đối thủ thứ cấp',
      'Ma trận SWOT 4 ô cho GrowPLUS+ Đỏ',
      'Ghi nhận NielsenIQ 2019–2024 & bằng sáng chế FDI'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-05',
    name: 'Nguyễn Đình Khoa',
    mssv: '23001379',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Từ khóa & Tối ưu SEO sàn',
    taskId: 'part-05',
    taskOrder: 5,
    taskCode: 'P05',
    taskTitle: 'Nghiên cứu từ khóa & tối ưu tên sản phẩm chuẩn SEO',
    taskDescription:
      'Xây dựng công thức đặt tên 5 thành phần chuẩn SEO trên Shopee (ví dụ lon 900g), 5 nguyên tắc viết tiêu đề và 3 ví dụ tối ưu theo truy vấn tìm kiếm.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Công thức đặt tên sản phẩm 5 mảnh ghép chuẩn SEO',
      '5 nguyên tắc viết tiêu đề sản phẩm trên sàn',
      '3 ví dụ tối ưu theo từ khóa tìm kiếm'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-06',
    name: 'Nguyễn Quốc Duy',
    mssv: '23002304',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Chiến lược giá, KM & Vận chuyển',
    taskId: 'part-06',
    taskOrder: 6,
    taskCode: 'P06',
    taskTitle: 'Chiến lược giá, khuyến mãi, vận chuyển & chống giả',
    taskDescription:
      'So sánh mặt bằng giá 4 nhóm gian hàng, thiết kế 4 chiến lược giá cạnh tranh, cơ chế voucher 3 nấc/combo và chính sách giao hàng SLA 24h, đổi trả, bảo quản & FEFO.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'So sánh mặt bằng giá giữa 4 nhóm gian hàng',
      '4 chiến lược giá & khuyến mãi voucher/combo',
      'Chính sách giao hàng, đổi trả video & FEFO/CO-CQ'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-07',
    name: 'Nguyễn Hoàng Hải',
    mssv: '23002296',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Kế hoạch bán hàng trên 3 sàn',
    taskId: 'part-07',
    taskOrder: 7,
    taskCode: 'P07',
    taskTitle: 'Kế hoạch mở gian hàng & vận hành Shopee, Lazada, TikTok Shop',
    taskDescription:
      'Lập quy trình mở gian hàng trên 3 sàn (kèm lưu ý phê duyệt ngành sữa trẻ nhỏ), 5 bước đăng sản phẩm – xử lý đơn, CSKH và 6 cách tăng lưu lượng chuyển đổi.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Kế hoạch mở gian hàng Shopee, Lazada, TikTok Shop',
      'Quy trình 5 bước đăng sản phẩm & quản lý đơn',
      'CSKH phản hồi đánh giá & 6 cách tăng chuyển đổi'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-08',
    name: 'Huỳnh Nghĩa Hiếu',
    mssv: '23002410',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Kế hoạch 3 tháng & Ngân sách',
    taskId: 'part-08',
    taskOrder: 8,
    taskCode: 'P08',
    taskTitle: 'Lộ trình triển khai 3 tháng, ngân sách & dự toán P&L',
    taskDescription:
      'Xây dựng bộ giả định chuẩn toàn báo cáo (379K/lon, COGS 295K/lon), lộ trình 80→140→200 lon, doanh thu 159,18 Tr, ngân sách VH & MKT 29,6 Tr và lãi ròng 5,68 Tr.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Lộ trình 3 tháng (80 → 140 → 200 lon)',
      'Bảng P&L 3 tháng (DT 159,18 Tr · Lãi ròng 5,68 Tr)',
      'Phân bổ ngân sách 29,6 Tr (5 khoản mục)',
      'Rủi ro & kiểm soát ngân sách quảng cáo'
    ],
    completedDeliverables: 4,
    totalDeliverables: 4,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  },
  {
    uid: 'user-member-09',
    name: 'Nguyễn Lê Yến Trang',
    mssv: '23000023',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Rủi ro, Tổng kết & Tham khảo',
    taskId: 'part-09',
    taskOrder: 9,
    taskCode: 'P09',
    taskTitle: 'Quản trị rủi ro, tổng kết theo Phần 8 & tài liệu tham khảo',
    taskDescription:
      'Đồng bộ bảng dự toán Phần 8, xây dựng bảng 5 rủi ro vận hành & phương án kiểm soát, tổng kết kế hoạch 3 tháng và danh mục nguồn tham khảo kèm ghi chú giả định.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '',
    deliverableLabels: [
      'Bảng 5 rủi ro & phương án kiểm soát',
      'Tổng hợp doanh thu & lợi nhuận đồng bộ Phần 8',
      'Tổng kết 3 giai đoạn & tài liệu tham khảo'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 1,
    submissionPoints: 4,
    approvalPoints: 3,
    feedbackReplyCount: 2,
    feedbackPoints: 1,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 1,
    totalPoints: 10
  }
];

const TASK_STATUS_META = {
  approved: {
    label: 'Đã duyệt',
    badgeClass: 'border-[#136F43]/20 bg-[#EAF5EF] text-[#136F43]'
  },
  submitted: {
    label: 'Chờ duyệt',
    badgeClass: 'border-[#1D6FD8]/20 bg-[#EBF3FF] text-[#1D6FD8]'
  },
  in_progress: {
    label: 'Đang thực hiện',
    badgeClass: 'border-amber-600/20 bg-amber-50 text-amber-800'
  },
  needs_revision: {
    label: 'Cần bổ sung',
    badgeClass: 'border-[#C8102E]/20 bg-[#FDF0F2] text-[#C8102E]'
  },
  available: {
    label: 'Chưa nhận',
    badgeClass: 'border-black/10 bg-black/[0.04] text-[#465950]'
  }
};

export function getTaskStatusMeta(status) {
  return TASK_STATUS_META[status] || TASK_STATUS_META.available;
}

export function formatPercentVi(value) {
  return `${Number(value || 0).toFixed(1).replace('.', ',')}%`;
}

export function getInitials(name) {
  const parts = String(name || 'TV')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'TV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildTaskCode(member) {
  if (member.taskCode) return member.taskCode;
  if (member.taskOrder !== null && member.taskOrder !== undefined && Number(member.taskOrder) > 0) {
    return `NV ${String(member.taskOrder).padStart(2, '0')}`;
  }
  return member.role === 'admin' ? 'ĐP 00' : 'NV --';
}

function normalizeMembersWithStats(rawList) {
  const sorted = [...rawList].sort((a, b) => Number(b.totalPoints || 0) - Number(a.totalPoints || 0));
  const totalTeamPoints = sorted.reduce((sum, item) => sum + Math.max(0, Number(item.totalPoints || 0)), 0);

  const members = sorted.map((item, idx) => {
    const totalPoints = Math.max(0, Number(item.totalPoints || 0));
    const percentage = totalTeamPoints > 0 ? (totalPoints / totalTeamPoints) * 100 : 0;
    const isAdmin = item.role === 'admin';
    return {
      uid: String(item.uid || `member-${idx + 1}`),
      name: String(item.name || `Thành viên ${idx + 1}`),
      mssv: String(item.mssv || '2500XXXX'),
      avatarUrl: String(item.avatarUrl || ''),
      role: isAdmin ? 'admin' : 'member',
      roleLabel:
        String(
          item.roleLabel ||
            ROLE_LABELS_BY_UID[item.uid] ||
            (isAdmin ? 'Thiết kế Website & Tổng hợp' : 'Thành viên chuyên môn')
        ).replace(/^Nhóm trưởng\s*[&·-]\s*/i, ''),
      taskId: item.taskId || null,
      taskOrder: item.taskOrder ?? null,
      taskCode: buildTaskCode(item),
      taskTitle:
        item.taskTitle ||
        (isAdmin
          ? 'Kiến trúc Website Báo cáo chính & Điều phối tổng thể'
          : 'Chưa nhận nhiệm vụ cụ thể'),
      taskDescription:
        item.taskDescription ||
        (isAdmin
          ? 'Điều phối tiến độ, tổng hợp số liệu và kiểm duyệt nội dung báo cáo TMĐT 3 tháng.'
          : 'Đang chờ phân công hoặc nhận gói nhiệm vụ trên Cổng Nhiệm Vụ Nhóm.'),
      taskType: item.taskType || 'content',
      taskStatus: item.taskStatus || (isAdmin ? 'approved' : 'available'),
      taskDeadline: item.taskDeadline || '',
      deliverableLabels: Array.isArray(item.deliverableLabels) ? item.deliverableLabels : [],
      completedDeliverables: Number(item.completedDeliverables || 0),
      totalDeliverables: Number(item.totalDeliverables || 0),
      baseCredit: Number(item.baseCredit || 0),
      taskClaimPoints: Number(item.taskClaimPoints || 0),
      submissionPoints: Number(item.submissionPoints || 0),
      approvalPoints: Number(item.approvalPoints || 0),
      feedbackReplyCount: Number(item.feedbackReplyCount || 0),
      feedbackPoints: Number(item.feedbackPoints || 0),
      resolvedRevisionCount: Number(item.resolvedRevisionCount || 0),
      revisionPoints: Number(item.revisionPoints || 0),
      bonusPoints: Number(item.bonusPoints || 0),
      totalPoints,
      percentage,
      color: CONTRIBUTION_PALETTE[idx % CONTRIBUTION_PALETTE.length]
    };
  });

  return { members, totalTeamPoints };
}

function readFirestoreNumber(field, fallback) {
  if (!field) return fallback;
  if (field.integerValue !== undefined) return Number(field.integerValue);
  if (field.doubleValue !== undefined) return Number(field.doubleValue);
  return fallback;
}

function parseFirestoreSummary(doc) {
  const fields = doc?.fields;
  if (!fields || !fields.membersJson?.stringValue) return null;

  const parsedMembers = JSON.parse(fields.membersJson.stringValue);
  if (!Array.isArray(parsedMembers) || parsedMembers.length === 0) return null;

  const weightFields = fields.weights?.mapValue?.fields || {};
  const weights = {
    taskClaimed: readFirestoreNumber(weightFields.taskClaimed, DEFAULT_WEIGHTS.taskClaimed),
    submissionItem: readFirestoreNumber(weightFields.submissionItem, DEFAULT_WEIGHTS.submissionItem),
    taskApproved: readFirestoreNumber(weightFields.taskApproved, DEFAULT_WEIGHTS.taskApproved),
    feedbackReply: readFirestoreNumber(weightFields.feedbackReply, DEFAULT_WEIGHTS.feedbackReply),
    revisionResolved: readFirestoreNumber(
      weightFields.revisionResolved,
      DEFAULT_WEIGHTS.revisionResolved
    )
  };

  const { members, totalTeamPoints } = normalizeMembersWithStats(parsedMembers);
  return {
    members,
    totalTeamPoints,
    weights,
    updatedAt: fields.updatedAt?.stringValue || null
  };
}

function countTaskDeliverables(task) {
  if (!task) return { completed: 0, total: 0 };
  const showImages = task.type === 'image' || task.type === 'hybrid';
  const showFields = task.type === 'content' || task.type === 'hybrid';
  let completed = 0;
  let total = 0;

  if (showImages && Array.isArray(task.slots)) {
    total += task.slots.length;
    for (const slot of task.slots) {
      const img = task.submissions?.images?.[slot.id];
      if (img && img.url && String(img.url).trim().length > 0) {
        completed += 1;
      }
    }
  }

  if (showFields && Array.isArray(task.fields)) {
    total += task.fields.length;
    for (const field of task.fields) {
      const val = task.submissions?.texts?.[field.id] || '';
      if (String(val).trim().length >= 20) {
        completed += 1;
      }
    }
  }

  return { completed, total };
}

function computeSummaryFromPortalState(state) {
  const users = Array.isArray(state?.users) ? state.users : [];
  const tasks = Array.isArray(state?.tasks) ? state.tasks : [];
  if (users.length === 0) {
    return null;
  }

  const weights = {
    ...DEFAULT_WEIGHTS,
    ...(state?.scoring?.weights || {})
  };
  const allFeedbacks = Object.values(state?.feedbacksByTask || {}).flat();

  const round1 = (value) => Math.round(value * 10) / 10;

  const rawMembers = users.map((user) => {
    const assignedTask =
      tasks.find((t) => t.claimedBy === user.uid || t.id === user.claimedTaskId) || null;
    const baseCredit = Math.max(0, round1(Number(user.basePoints) || 0));
    const taskClaimPoints = assignedTask ? weights.taskClaimed : 0;
    const deliverables = countTaskDeliverables(assignedTask);
    const submissionPoints =
      deliverables.total > 0
        ? round1((deliverables.completed / deliverables.total) * weights.submissionItem)
        : 0;

    let approvalPoints = 0;
    if (assignedTask) {
      if (assignedTask.status === 'approved') {
        approvalPoints = weights.taskApproved;
      } else if (assignedTask.status === 'submitted') {
        approvalPoints = round1(weights.taskApproved * 0.5);
      }
    }

    const meaningfulReplies = allFeedbacks.filter(
      (fb) => fb.authorId === user.uid && String(fb.message || '').trim().length >= 5
    );
    const feedbackReplyCount = Math.min(meaningfulReplies.length, 10);
    const rawFeedbackPoints = feedbackReplyCount * weights.feedbackReply;

    const resolvedRevisions = allFeedbacks.filter((fb) => {
      if (!fb.isRevisionRequest || !fb.resolved) return false;
      if (fb.resolvedBy === user.uid) return true;
      return Boolean(assignedTask && fb.taskId === assignedTask.id && user.role === 'member');
    });
    const resolvedRevisionCount = resolvedRevisions.length;
    const rawRevisionPoints = resolvedRevisionCount * weights.revisionResolved;
    const interactionCap = 1;
    const feedbackPoints = Math.min(interactionCap, round1(rawFeedbackPoints));
    const revisionPoints = Math.min(
      Math.max(0, round1(interactionCap - feedbackPoints)),
      round1(rawRevisionPoints)
    );
    const bonusPoints = Math.min(1, Math.max(0, round1(Number(user.bonusPoints) || 0)));

    const totalPoints = Math.min(
      10,
      round1(
        baseCredit +
          taskClaimPoints +
          submissionPoints +
          approvalPoints +
          feedbackPoints +
          revisionPoints +
          bonusPoints
      )
    );

    return {
      uid: user.uid,
      name: user.name,
      mssv: user.mssv,
      avatarUrl: user.avatarUrl || '',
      role: user.role,
      taskId: assignedTask ? assignedTask.id : null,
      taskOrder: assignedTask ? assignedTask.order : null,
      taskTitle: assignedTask ? assignedTask.title : null,
      taskDescription: assignedTask ? assignedTask.description : null,
      taskType: assignedTask ? assignedTask.type : null,
      taskStatus: assignedTask ? assignedTask.status : null,
      taskDeadline: assignedTask ? assignedTask.deadline : null,
      deliverableLabels: assignedTask
        ? [
            ...(assignedTask.slots || []).map((s) => s.label),
            ...(assignedTask.fields || []).map((f) => f.label)
          ]
        : [],
      completedDeliverables: deliverables.completed,
      totalDeliverables: deliverables.total,
      baseCredit,
      taskClaimPoints,
      submissionPoints,
      approvalPoints,
      feedbackReplyCount,
      feedbackPoints,
      resolvedRevisionCount,
      revisionPoints,
      bonusPoints,
      totalPoints
    };
  });

  const { members, totalTeamPoints } = normalizeMembersWithStats(rawMembers);
  return { members, totalTeamPoints, weights };
}

function readLocalPortalSummary() {
  try {
    const raw = window.localStorage.getItem(LOCAL_PORTAL_STORAGE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw);
    return computeSummaryFromPortalState(state);
  } catch {
    return null;
  }
}

function getDefaultSnapshot() {
  const localPortal = readLocalPortalSummary();
  if (localPortal) {
    return {
      members: localPortal.members,
      totalTeamPoints: localPortal.totalTeamPoints,
      weights: localPortal.weights,
      source: 'local_portal',
      updatedAt: null
    };
  }
  const { members, totalTeamPoints } = normalizeMembersWithStats(FALLBACK_MEMBERS);
  return {
    members,
    totalTeamPoints,
    weights: DEFAULT_WEIGHTS,
    source: 'fallback',
    updatedAt: null
  };
}

export function useTeamContributions(isOpen) {
  const [state, setState] = useState(() => ({
    ...getDefaultSnapshot(),
    loading: false
  }));

  useEffect(() => {
    if (!isOpen) return undefined;

    const projectId = String(import.meta.env.VITE_FIREBASE_PROJECT_ID || '').trim();
    const apiKey = String(import.meta.env.VITE_FIREBASE_API_KEY || '').trim();

    let cancelled = false;
    let activeController = null;

    if (!projectId) {
      const fetchCloudPortalSummary = async () => {
        if (activeController) {
          activeController.abort();
        }
        activeController = new AbortController();
        try {
          const response = await fetch('/api/portal', {
            cache: 'no-store',
            signal: activeController.signal
          });
          if (!response.ok) {
            throw new Error('Cloud portal unavailable');
          }
          const payload = await response.json();
          const parsed = computeSummaryFromPortalState(payload);
          if (!parsed) {
            throw new Error('No claimed cloud tasks yet');
          }
          if (!cancelled) {
            setState({
              members: parsed.members,
              totalTeamPoints: parsed.totalTeamPoints,
              weights: parsed.weights,
              source: 'cloud_portal',
              updatedAt: null,
              loading: false
            });
          }
        } catch {
          if (!cancelled) {
            setState((prev) => {
              if (prev.source === 'cloud_portal' && prev.members.length > 0) {
                return { ...prev, loading: false };
              }
              return {
                ...getDefaultSnapshot(),
                loading: false
              };
            });
          }
        }
      };

      setState({
        ...getDefaultSnapshot(),
        loading: true
      });
      fetchCloudPortalSummary();

      const syncFromLocalPortal = () => {
        if (cancelled) return;
        setState({
          ...getDefaultSnapshot(),
          loading: false
        });
      };
      const handleStorage = (event) => {
        if (!event.key || event.key === LOCAL_PORTAL_STORAGE_KEY) {
          syncFromLocalPortal();
        }
      };
      window.addEventListener('storage', handleStorage);
      let channel = null;
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        channel = new BroadcastChannel(PORTAL_SYNC_CHANNEL);
        channel.onmessage = () => syncFromLocalPortal();
      }

      return () => {
        cancelled = true;
        if (activeController) {
          activeController.abort();
        }
        window.removeEventListener('storage', handleStorage);
        channel?.close();
      };
    }

    const fetchSummary = async () => {
      if (activeController) {
        activeController.abort();
      }
      activeController = new AbortController();
      try {
        const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
          projectId
        )}/databases/(default)/documents/public/teamSummary${
          apiKey ? `?key=${encodeURIComponent(apiKey)}` : ''
        }`;
        const response = await fetch(endpoint, { signal: activeController.signal });
        if (!response.ok) {
          throw new Error('Firebase summary unavailable');
        }
        const doc = await response.json();
        const parsed = parseFirestoreSummary(doc);
        if (!parsed) {
          throw new Error('Empty summary');
        }
        if (!cancelled) {
          setState({
            members: parsed.members,
            totalTeamPoints: parsed.totalTeamPoints,
            weights: parsed.weights,
            source: 'firebase',
            updatedAt: parsed.updatedAt,
            loading: false
          });
        }
      } catch {
        if (!cancelled) {
          setState((prev) => {
            if (prev.source === 'firebase' && prev.members.length > 0) {
              return { ...prev, loading: false };
            }
            return {
              ...getDefaultSnapshot(),
              loading: false
            };
          });
        }
      }
    };

    setState((prev) => ({ ...prev, loading: true }));
    fetchSummary();
    const intervalId = window.setInterval(fetchSummary, 15000);

    return () => {
      cancelled = true;
      if (activeController) {
        activeController.abort();
      }
      window.clearInterval(intervalId);
    };
  }, [isOpen]);

  return state;
}
