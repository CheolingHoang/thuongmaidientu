import { useEffect, useState } from 'react';

const LOCAL_PORTAL_STORAGE_KEY = 'nutifood_growplus_portal_demo_v1';

export const ACADEMIC_INFO = {
  school: 'Trường Cao đẳng Bách Khoa Sài Gòn (BKC)',
  faculty: 'Khoa Kinh tế',
  subject: 'Thương mại điện tử',
  academicYear: '2025 – 2028',
  teamScale: '10 thành viên · 1 Nhóm trưởng & 9 hạng mục chuyên môn'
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
  taskClaimed: 5,
  submissionItem: 4,
  taskApproved: 15,
  feedbackReply: 2,
  revisionResolved: 4
};

const ROLE_LABELS_BY_UID = {
  'user-admin-tin': 'Nhóm trưởng & Điều phối dự án',
  'user-member-01': 'Thiết kế Hình ảnh Chuẩn Mall',
  'user-member-02': 'Thiết kế Key Visual & Banner',
  'user-member-03': 'Hình ảnh Kho vận & Trải nghiệm',
  'user-member-04': 'Phân tích Thị trường & Đối thủ',
  'user-member-05': 'Chuyên viên SEO Sàn & Listing',
  'user-member-06': 'Biên kịch Video & Livestream',
  'user-member-07': 'Truyền thông Đa kênh & Zalo OA',
  'user-member-08': 'Chiến lược Giá SKU & Khuyến mãi',
  'user-member-09': 'Quản trị Rủi ro & Pháp lý NĐ 100'
};

export const FALLBACK_MEMBERS = [
  {
    uid: 'user-admin-tin',
    name: 'Hoàng Trọng Tín',
    mssv: '25000101',
    avatarUrl: '',
    role: 'admin',
    roleLabel: 'Nhóm trưởng & Điều phối dự án',
    taskId: 'lead-coordination',
    taskOrder: 0,
    taskCode: 'ĐP 00',
    taskTitle: 'Kiến trúc Website Báo cáo chính & Điều phối tổng thể',
    taskDescription:
      'Thiết kế, phát triển Website Báo cáo TMĐT Nutifood GrowPLUS+ Đỏ, tổng hợp mô hình tài chính 3 tháng và rà soát chất lượng toàn bộ 9 gói công việc.',
    taskType: 'hybrid',
    taskStatus: 'approved',
    taskDeadline: '2026-12-18',
    deliverableLabels: [
      'Website Báo cáo TMĐT 6 chuyên đề tương tác',
      'Tổng hợp mô hình ROAS 4,20x & ngân sách 440 Triệu',
      'Điều phối tiến độ & nghiệm thu 9 nhiệm vụ nhóm'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 20,
    taskClaimPoints: 0,
    submissionPoints: 0,
    approvalPoints: 0,
    feedbackReplyCount: 9,
    feedbackPoints: 18,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 14,
    totalPoints: 52
  },
  {
    uid: 'user-member-01',
    name: 'Nguyễn Minh Anh',
    mssv: '25000102',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Thiết kế Hình ảnh Chuẩn Mall',
    taskId: 'task-01',
    taskOrder: 1,
    taskCode: 'NV 01',
    taskTitle: 'Ảnh sản phẩm & Bộ 5 ảnh chuẩn Mall',
    taskDescription:
      'Thiết kế trọn bộ 5 ảnh sản phẩm chuẩn Shopee Mall & Lazada Mall cho dòng GrowPLUS+ Đỏ (110ml, 180ml, thùng 48 hộp), làm rõ công thức FDI Thụy Điển.',
    taskType: 'image',
    taskStatus: 'approved',
    taskDeadline: '2026-12-15',
    deliverableLabels: [
      'Slide 1: Ảnh bìa sản phẩm khung Mall chính thức',
      'Slide 2: Infographic USP (HMO + FOS + Tăng cân khỏe)',
      'Slide 3: Thành phần dinh dưỡng & Độ tuổi sử dụng',
      'Slide 4: Combo tiết kiệm & Quà tặng kèm theo',
      'Slide 5: Chứng nhận NielsenIQ #1 & Cam kết chính hãng'
    ],
    completedDeliverables: 5,
    totalDeliverables: 5,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 20,
    approvalPoints: 15,
    feedbackReplyCount: 2,
    feedbackPoints: 4,
    resolvedRevisionCount: 1,
    revisionPoints: 4,
    bonusPoints: 0,
    totalPoints: 48
  },
  {
    uid: 'user-member-02',
    name: 'Trần Gia Bảo',
    mssv: '25000103',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Thiết kế Key Visual & Banner',
    taskId: 'task-02',
    taskOrder: 2,
    taskCode: 'NV 02',
    taskTitle: 'Ảnh Poster chiến dịch & Banner gian hàng',
    taskDescription:
      'Thực hiện bộ ấn phẩm key visual cho chiến dịch 3 tháng đồng bộ trên Shopee Mall, TikTok Shop và các kỳ Mega Sale ngày đôi.',
    taskType: 'image',
    taskStatus: 'approved',
    taskDeadline: '2026-12-16',
    deliverableLabels: [
      'Poster chính chiến dịch 3 tháng',
      'Banner trang trí gian hàng Shopee Mall (1200x600px)',
      'Banner TikTok Shop & Khung phiên Live',
      'Visual ngày đôi & Mega Campaign (Freeship Xtra)'
    ],
    completedDeliverables: 4,
    totalDeliverables: 4,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 16,
    approvalPoints: 15,
    feedbackReplyCount: 3,
    feedbackPoints: 6,
    resolvedRevisionCount: 1,
    revisionPoints: 4,
    bonusPoints: 0,
    totalPoints: 46
  },
  {
    uid: 'user-member-03',
    name: 'Lê Thảo Vy',
    mssv: '25000104',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Hình ảnh Kho vận & Trải nghiệm',
    taskId: 'task-03',
    taskOrder: 3,
    taskCode: 'NV 03',
    taskTitle: 'Ảnh Vận hành, Đóng gói & Feedback thực tế',
    taskDescription:
      'Biên tập hình ảnh quy trình kho vận, đóng gói carton 5 lớp chống móp hộp sữa pha sẵn, giao Hỏa tốc 2H và đánh giá thực tế từ mẹ bỉm.',
    taskType: 'image',
    taskStatus: 'approved',
    taskDeadline: '2026-12-17',
    deliverableLabels: [
      'Quy chuẩn thùng carton 5 lớp & Chống sốc',
      'Quy trình giao Hỏa tốc 2H nội thành',
      'Ảnh feedback mẹ bỉm & Đánh giá 5 sao',
      'Ảnh kho bảo quản đạt chuẩn & Kiểm định lô hàng'
    ],
    completedDeliverables: 4,
    totalDeliverables: 4,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 16,
    approvalPoints: 15,
    feedbackReplyCount: 2,
    feedbackPoints: 4,
    resolvedRevisionCount: 1,
    revisionPoints: 4,
    bonusPoints: 0,
    totalPoints: 44
  },
  {
    uid: 'user-member-04',
    name: 'Phạm Quốc Huy',
    mssv: '25000105',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Phân tích Thị trường & Đối thủ',
    taskId: 'task-04',
    taskOrder: 4,
    taskCode: 'NV 04',
    taskTitle: 'Nội dung Nghiên cứu Thị trường, Đối thủ & SWOT',
    taskDescription:
      'Tổng hợp phân tích cạnh tranh ngành sữa bột pha sẵn trẻ em, chân dung mẹ bỉm 24–38 tuổi và ma trận SWOT chiến lược cho GrowPLUS+ Đỏ.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-14',
    deliverableLabels: [
      'So sánh 5 thương hiệu đối thủ chính trên TMĐT',
      'Chân dung khách hàng Mẹ Bỉm (24–38 tuổi)',
      'Ma trận SWOT & Định hướng chiến lược 3 tháng'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 12,
    approvalPoints: 15,
    feedbackReplyCount: 3,
    feedbackPoints: 6,
    resolvedRevisionCount: 1,
    revisionPoints: 4,
    bonusPoints: 0,
    totalPoints: 42
  },
  {
    uid: 'user-member-08',
    name: 'Bùi Đức Mạnh',
    mssv: '25000109',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Chiến lược Giá SKU & Khuyến mãi',
    taskId: 'task-08',
    taskOrder: 8,
    taskCode: 'NV 08',
    taskTitle: 'Nội dung Ma trận Giá SKU, Combo & Khuyến mãi',
    taskDescription:
      'Hoàn thiện bảng giá 5 nhóm SKU đạt AOV mục tiêu 480.000đ, cơ chế Voucher bậc thang và lộ trình doanh thu 3 tháng 1,85 Tỷ.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-18',
    deliverableLabels: [
      'Bảng giá 5 nhóm SKU & Biên lợi nhuận mục tiêu',
      'Cơ chế Voucher, Freeship Xtra & Quà tặng bậc thang',
      'Lộ trình triển khai 3 tháng (Shopee 55%, TikTok 32%, Lazada 13%)'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 12,
    approvalPoints: 15,
    feedbackReplyCount: 2,
    feedbackPoints: 4,
    resolvedRevisionCount: 1,
    revisionPoints: 4,
    bonusPoints: 0,
    totalPoints: 40
  },
  {
    uid: 'user-member-05',
    name: 'Võ Ngọc Hân',
    mssv: '25000106',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Chuyên viên SEO Sàn & Listing',
    taskId: 'task-05',
    taskOrder: 5,
    taskCode: 'NV 05',
    taskTitle: 'Nội dung Bộ 15 Từ khóa SEO & Tối ưu Gian hàng',
    taskDescription:
      'Nghiên cứu bộ 15 từ khóa trọng tâm trên Shopee, TikTok Shop, Lazada; thiết kế công thức đặt tên SKU và mô tả chuẩn Mall.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-15',
    deliverableLabels: [
      'Danh sách 15 từ khóa SEO theo sàn (Short-tail & Long-tail)',
      'Cấu trúc đặt tên sản phẩm chuẩn SEO Mall',
      'Mô tả sản phẩm chuẩn Mall thuyết phục mẹ bỉm'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 12,
    approvalPoints: 15,
    feedbackReplyCount: 3,
    feedbackPoints: 6,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 0,
    totalPoints: 38
  },
  {
    uid: 'user-member-06',
    name: 'Đặng Tuấn Kiệt',
    mssv: '25000107',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Biên kịch Video & Livestream',
    taskId: 'task-06',
    taskOrder: 6,
    taskCode: 'NV 06',
    taskTitle: 'Nội dung Kịch bản Video TikTok 45s & Livestream',
    taskDescription:
      'Xây dựng kịch bản video ngắn 45 giây theo cấu trúc Hook–Body–CTA, timeline phiên Livestream 90–120 phút và bộ câu hỏi FAQ.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-16',
    deliverableLabels: [
      'Kịch bản Video TikTok 45s (Hook – Body – CTA)',
      'Kịch bản phiên Livestream 90–120 phút',
      'Danh sách câu hỏi FAQ khách hàng & Mẫu trả lời'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 12,
    approvalPoints: 15,
    feedbackReplyCount: 2,
    feedbackPoints: 4,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 0,
    totalPoints: 36
  },
  {
    uid: 'user-member-09',
    name: 'Đỗ Khánh Ngân',
    mssv: '25000110',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Quản trị Rủi ro & Pháp lý NĐ 100',
    taskId: 'task-09',
    taskOrder: 9,
    taskCode: 'NV 09',
    taskTitle: 'Nội dung Rủi ro, Đạo đức (NĐ 100) & Nguồn tham khảo',
    taskDescription:
      'Xây dựng khung kiểm soát 4 rủi ro vận hành TMĐT, rà soát tuân thủ Nghị định 100/2014/NĐ-CP và chuẩn hóa tài liệu tham khảo.',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-18',
    deliverableLabels: [
      '4 Rủi ro trọng yếu & Phương án kiểm soát',
      'Tuân thủ đạo đức tiếp thị & Nghị định 100/2014/NĐ-CP',
      'Danh mục tài liệu tham khảo chuẩn học thuật'
    ],
    completedDeliverables: 3,
    totalDeliverables: 3,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 12,
    approvalPoints: 15,
    feedbackReplyCount: 1,
    feedbackPoints: 2,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 0,
    totalPoints: 34
  },
  {
    uid: 'user-member-07',
    name: 'Huỳnh Phương Linh',
    mssv: '25000108',
    avatarUrl: '',
    role: 'member',
    roleLabel: 'Truyền thông Đa kênh & Zalo OA',
    taskId: 'task-07',
    taskOrder: 7,
    taskCode: 'NV 07',
    taskTitle: 'Nội dung Truyền thông Facebook, TikTok & Zalo OA',
    taskDescription:
      'Lập kế hoạch nội dung đa kênh kéo traffic ngoại sàn về Mall và kịch bản chăm sóc tái mua Zalo OA Ngày 25 (mã GROW40K).',
    taskType: 'content',
    taskStatus: 'approved',
    taskDeadline: '2026-12-17',
    deliverableLabels: [
      'Kế hoạch bài đăng Facebook & TikTok 4 tuyến nội dung',
      'Kịch bản chăm sóc tái mua Zalo OA Ngày 25 (GROW40K)'
    ],
    completedDeliverables: 2,
    totalDeliverables: 2,
    baseCredit: 0,
    taskClaimPoints: 5,
    submissionPoints: 8,
    approvalPoints: 15,
    feedbackReplyCount: 2,
    feedbackPoints: 4,
    resolvedRevisionCount: 0,
    revisionPoints: 0,
    bonusPoints: 0,
    totalPoints: 32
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
        item.roleLabel ||
        ROLE_LABELS_BY_UID[item.uid] ||
        (isAdmin ? 'Nhóm trưởng & Điều phối' : 'Thành viên chuyên môn'),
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
  if (users.length === 0 || !tasks.some((t) => Boolean(t.claimedBy))) {
    return null;
  }

  const weights = {
    ...DEFAULT_WEIGHTS,
    ...(state?.scoring?.weights || {})
  };
  const allFeedbacks = Object.values(state?.feedbacksByTask || {}).flat();

  const rawMembers = users.map((user) => {
    const assignedTask =
      tasks.find((t) => t.claimedBy === user.uid || t.id === user.claimedTaskId) || null;
    const baseCredit = Math.max(0, Number(user.basePoints) || 0);
    const taskClaimPoints = assignedTask ? weights.taskClaimed : 0;
    const deliverables = countTaskDeliverables(assignedTask);
    const submissionPoints = deliverables.completed * weights.submissionItem;

    let approvalPoints = 0;
    if (assignedTask) {
      if (assignedTask.status === 'approved') {
        approvalPoints = weights.taskApproved;
      } else if (assignedTask.status === 'submitted') {
        approvalPoints = Math.round(weights.taskApproved * 0.4);
      }
    }

    const meaningfulReplies = allFeedbacks.filter(
      (fb) => fb.authorId === user.uid && String(fb.message || '').trim().length >= 5
    );
    const feedbackReplyCount = Math.min(meaningfulReplies.length, 10);
    const feedbackPoints = feedbackReplyCount * weights.feedbackReply;

    const resolvedRevisions = allFeedbacks.filter((fb) => {
      if (!fb.isRevisionRequest || !fb.resolved) return false;
      if (fb.resolvedBy === user.uid) return true;
      return Boolean(assignedTask && fb.taskId === assignedTask.id && user.role === 'member');
    });
    const resolvedRevisionCount = resolvedRevisions.length;
    const revisionPoints = resolvedRevisionCount * weights.revisionResolved;
    const bonusPoints = Math.min(20, Math.max(0, Number(user.bonusPoints) || 0));

    const totalPoints =
      baseCredit +
      taskClaimPoints +
      submissionPoints +
      approvalPoints +
      feedbackPoints +
      revisionPoints +
      bonusPoints;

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
      const cloudIntervalId = window.setInterval(fetchCloudPortalSummary, 15000);
      return () => {
        cancelled = true;
        if (activeController) {
          activeController.abort();
        }
        window.clearInterval(cloudIntervalId);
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
