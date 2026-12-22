import {
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  FileSpreadsheet,
  Link2,
  Pencil,
  Sliders,
  UserPlus
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  createMemberAccount,
  seedFullTeamAndTasks,
  updateMemberScoring,
  updateScoringSettings
} from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  MemberContributionBreakdown,
  PortalTask,
  ScoringSettings,
  UserProfile
} from '../../types/portal';
import {
  buildMemberShareLink,
  formatNumberVi,
  slugifyEmailPrefix
} from '../../utils/formatters';
import { buildAdminPortalUrl, buildMemberPortalUrl } from '../../utils/routing';
import { countTaskDeliverables } from '../../utils/scoring';
import { DEFAULT_TEAM_PASSWORD, PRESET_TEAM_ACCOUNTS } from '../../utils/seedData';
import { AvatarBadge, TaskStatusBadge } from '../common/StatusBadges';
import { AdminReviewDrawer } from './AdminReviewDrawer';
import { MemberEditModal } from './MemberEditModal';
import { TaskEditModal } from './TaskEditModal';
import { TaskReassignModal } from './TaskReassignModal';

type AdminFilter = 'all' | 'submitted' | 'needs_revision' | 'approved' | 'available';

interface AdminDashboardViewProps {
  section: 'tasks' | 'members';
  mode: BackendMode;
  currentUser: UserProfile;
  users: UserProfile[];
  tasks: PortalTask[];
  feedbacksByTask: Record<string, FeedbackItem[]>;
  scoringSettings: ScoringSettings;
  contributions: MemberContributionBreakdown[];
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function AdminDashboardView({
  section,
  mode,
  currentUser,
  users,
  tasks,
  feedbacksByTask,
  scoringSettings,
  contributions,
  onNotify
}: AdminDashboardViewProps) {
  const [filter, setFilter] = useState<AdminFilter>('all');
  const [reviewTaskId, setReviewTaskId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<PortalTask | null>(null);
  const [reassigningTask, setReassigningTask] = useState<PortalTask | null>(null);
  const [editingMember, setEditingMember] = useState<UserProfile | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [weightsDraft, setWeightsDraft] = useState(scoringSettings.weights);
  const [savingWeights, setSavingWeights] = useState(false);

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newMssv, setNewMssv] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPassword, setNewPassword] = useState(DEFAULT_TEAM_PASSWORD);
  const [creatingMember, setCreatingMember] = useState(false);
  const [seedingAll, setSeedingAll] = useState(false);

  const reviewTask = tasks.find((t) => t.id === reviewTaskId) || null;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const filterOptions: Array<{ id: AdminFilter; label: string; count: number }> = [
    { id: 'all', label: 'Tất cả', count: tasks.length },
    {
      id: 'submitted',
      label: 'Chờ duyệt',
      count: tasks.filter((t) => t.status === 'submitted').length
    },
    {
      id: 'needs_revision',
      label: 'Cần sửa',
      count: tasks.filter((t) => t.status === 'needs_revision').length
    },
    {
      id: 'approved',
      label: 'Hoàn thành',
      count: tasks.filter((t) => t.status === 'approved').length
    },
    {
      id: 'available',
      label: 'Chưa ai nhận',
      count: tasks.filter((t) => t.status === 'available').length
    }
  ];

  const handleSaveWeights = async (e: FormEvent) => {
    e.preventDefault();
    setSavingWeights(true);
    try {
      await updateScoringSettings(mode, { weights: weightsDraft });
      onNotify('success', 'Đã lưu quy tắc tính điểm đóng góp.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa lưu được quy tắc tính điểm.'
      );
    } finally {
      setSavingWeights(false);
    }
  };

  const handleScoreChange = async (
    uid: string,
    field: 'basePoints' | 'bonusPoints',
    rawVal: string
  ) => {
    const parsed = Math.max(0, Number(rawVal) || 0);
    const bounded = field === 'bonusPoints' ? Math.min(1, parsed) : Math.min(10, parsed);
    try {
      await updateMemberScoring(mode, uid, { [field]: bounded });
      onNotify('success', 'Đã cập nhật ghi nhận đóng góp.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa cập nhật được điểm.'
      );
    }
  };

  const handleCreateMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    setCreatingMember(true);
    try {
      await createMemberAccount(mode, {
        name: newName,
        email: newEmail,
        password: newPassword,
        mssv: newMssv || '2500XXXX',
        phone: newPhone,
        role: 'member',
        basePoints: 0
      });
      setNewName('');
      setNewEmail('');
      setNewMssv('');
      setNewPhone('');
      onNotify('success', `Đã thêm thành viên ${newName}.`);
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa thêm được thành viên mới.'
      );
    } finally {
      setCreatingMember(false);
    }
  };

  const handleSeedRemaining = async () => {
    setSeedingAll(true);
    try {
      const res = await seedFullTeamAndTasks(mode, {
        adminEmail: PRESET_TEAM_ACCOUNTS[0].email,
        adminPassword: DEFAULT_TEAM_PASSWORD
      });
      onNotify(
        'success',
        `Đã đồng bộ ${res.createdAccounts} tài khoản (bỏ qua ${res.skippedAccounts} tài khoản đã có).`
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa đồng bộ được tài khoản.'
      );
    } finally {
      setSeedingAll(false);
    }
  };

  const handleCopyLink = async (url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      onNotify('success', `Đã sao chép đường dẫn ${label}.`);
    } catch {
      onNotify('error', 'Trình duyệt chưa cho phép tự động sao chép.');
    }
  };

  const handleCopyInvite = async (user: UserProfile) => {
    const shareUrl = buildMemberShareLink(user.email);
    const inviteText = `Nhóm Nutifood GrowPLUS+ Đỏ\nChào ${user.name}, bạn mở link này để vào chọn phần việc nhé: ${shareUrl}\nEmail: ${user.email}\nMật khẩu: ${DEFAULT_TEAM_PASSWORD}`;
    try {
      await navigator.clipboard.writeText(inviteText);
      onNotify('success', `Đã chép tin nhắn mời cho ${user.name}.`);
    } catch {
      onNotify('error', 'Trình duyệt chưa cho phép tự động sao chép.');
    }
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      campaign: 'Nutifood GrowPLUS+ Đỏ — Kế hoạch TMĐT 3 Tháng',
      contributions: contributions.map((c) => ({
        name: c.user.name,
        email: c.user.email,
        mssv: c.user.mssv,
        role: c.user.role,
        assignedTask: c.assignedTask ? c.assignedTask.title : null,
        totalPoints: c.totalPoints,
        percentage: Number(c.percentage.toFixed(2))
      })),
      tasks: tasks.map((t) => ({
        id: t.id,
        order: t.order,
        title: t.title,
        type: t.type,
        status: t.status,
        claimedByName: t.claimedByName,
        submissions: t.submissions,
        feedbacks: feedbacksByTask[t.id] || []
      }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nutifood-du-lieu-nhom-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('success', 'Đã tải về tệp dữ liệu tổng hợp.');
  };

  const handleExportCsv = () => {
    const escapeCsv = (val: string | number) => {
      const str = String(val ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };
    const header = [
      'Hạng',
      'Họ và tên',
      'MSSV',
      'Vai trò',
      'Nhiệm vụ phụ trách',
      'Trạng thái',
      'Tỷ lệ đóng góp (%)'
    ];
    const rows = contributions.map((item, idx) => [
      idx + 1,
      item.user.name,
      item.user.mssv,
      item.user.role === 'admin' ? 'Nhóm trưởng' : 'Thành viên',
      item.assignedTask ? item.assignedTask.title : 'Điều phối & Website chính',
      item.assignedTask ? item.assignedTask.status : 'approved',
      item.percentage.toFixed(1)
    ]);
    const csvContent =
      '\uFEFF' +
      [header, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nutifood-dong-gop-nhom-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify('success', 'Đã tải về bảng đóng góp Excel.');
  };

  return (
    <div className="space-y-8">
      {section === 'tasks' && (
        <>
          <div className="portal-card rounded-3xl p-6 sm:p-8">
            <h1 className="text-2xl font-bold text-[#0C1B14]">
              Duyệt bài 9 phần việc của nhóm
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Chọn vào bất kỳ phần việc nào để xem bài làm, sửa trực tiếp, nhắn góp ý hoặc duyệt hoàn thành.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    filter === opt.id
                      ? 'bg-[#0F5E3C] text-white'
                      : 'bg-[#F4FAF6] text-slate-600 hover:bg-[#EAF5EE]'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="tabular-nums">({opt.count})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTasks.map((task) => {
              const deliv = countTaskDeliverables(task);
              const assignee = users.find((u) => u.uid === task.claimedBy);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setReviewTaskId(task.id)}
                  className="portal-card flex flex-col justify-between rounded-3xl p-6 text-left transition-all hover:shadow-portalHover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        Phần việc {task.order}
                      </span>
                      <TaskStatusBadge status={task.status} />
                    </div>
                    <h2 className="mt-3 text-base font-semibold leading-snug text-[#0C1B14]">
                      {task.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {task.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-emerald-900/5 pt-4">
                    <div className="flex min-w-0 items-center gap-2">
                      {task.claimedBy ? (
                        <>
                          <AvatarBadge
                            name={task.claimedByName || 'Thành viên'}
                            avatarUrl={assignee?.avatarUrl}
                            size="sm"
                          />
                          <span className="truncate text-xs font-semibold text-slate-700">
                            {task.claimedByName}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400">Chưa có người nhận</span>
                      )}
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#0F5E3C] tabular-nums">
                      {deliv.completed}/{deliv.total} mục
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {section === 'members' && (
        <>
          <div className="portal-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#0C1B14]">
                  Thành viên &amp; Tải dữ liệu tổng hợp
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Sao chép tin nhắn mời gửi qua Zalo, thưởng thêm điểm chất lượng và xuất bài làm về máy.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#157347]"
                >
                  <FileSpreadsheet className="h-4 w-4" strokeWidth={1.6} />
                  <span>Tải bảng đóng góp (Excel)</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#F4FAF6] px-4 py-2.5 text-xs font-semibold text-[#0F5E3C] hover:bg-[#EAF5EE]"
                >
                  <FileJson className="h-4 w-4" strokeWidth={1.6} />
                  <span>Tải toàn bộ bài nộp</span>
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 border-t border-emerald-900/10 pt-5 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-2.5 rounded-2xl bg-[#F4FAF6] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5E3C]">
                    <Link2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span>Link Trang Thành viên (Gửi nhóm Zalo)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyLink(buildMemberPortalUrl(), 'Trang Thành viên')
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F5E3C] shadow-sm hover:bg-emerald-50"
                  >
                    <Copy className="h-3 w-3" strokeWidth={1.6} />
                    <span>Chép link</span>
                  </button>
                </div>
                <a
                  href={buildMemberPortalUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 truncate text-xs text-slate-600 hover:text-[#0F5E3C] hover:underline"
                >
                  <span className="truncate">{buildMemberPortalUrl()}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" strokeWidth={1.6} />
                </a>
              </div>

              <div className="flex flex-col justify-between gap-2.5 rounded-2xl bg-[#F9FCFA] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C1B14]">
                    <Link2 className="h-3.5 w-3.5 text-[#0F5E3C]" strokeWidth={1.7} />
                    <span>Link Trang Quản trị (Chỉ dành cho Nhóm trưởng)</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyLink(buildAdminPortalUrl(), 'Trang Quản trị')
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0C1B14] shadow-sm hover:bg-slate-50"
                  >
                    <Copy className="h-3 w-3" strokeWidth={1.6} />
                    <span>Chép link</span>
                  </button>
                </div>
                <p className="truncate text-xs text-slate-500">{buildAdminPortalUrl()}</p>
              </div>
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#0C1B14]">
                Danh sách 10 thành viên ({contributions.length})
              </h2>
              <button
                type="button"
                disabled={seedingAll}
                onClick={handleSeedRemaining}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F4FAF6] px-3.5 py-2 text-xs font-semibold text-[#0F5E3C] hover:bg-[#EAF5EE] disabled:opacity-60"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{seedingAll ? 'Đang tạo...' : 'Đồng bộ đủ 10 tài khoản'}</span>
              </button>
            </div>

            <div className="space-y-3">
              {contributions.map((entry) => (
                <div
                  key={entry.uid}
                  className="flex flex-col gap-3 rounded-2xl bg-[#F9FCFA] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <AvatarBadge
                      name={entry.user.name}
                      avatarUrl={entry.user.avatarUrl}
                      size="md"
                      isAdmin={entry.user.role === 'admin'}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-semibold text-[#0C1B14]">
                          {entry.user.name}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            entry.user.role === 'admin'
                              ? 'bg-[#0F5E3C] text-white'
                              : 'bg-[#EAF5EE] text-[#0F5E3C]'
                          }`}
                        >
                          {entry.user.role === 'admin' ? 'Nhóm trưởng' : 'Thành viên'}
                        </span>
                      </div>
                      <p className="truncate text-xs text-slate-500">
                        {entry.user.mssv} · {entry.user.email} · {formatNumberVi(entry.percentage, 1)}% đóng góp
                      </p>
                      {entry.assignedTask && (
                        <p className="mt-0.5 truncate text-[11px] font-medium text-[#0F5E3C]">
                          Đang phụ trách: {entry.assignedTask.title}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs shadow-sm">
                      <span className="text-slate-500">Nền tảng:</span>
                      <input
                        key={`${entry.uid}-base-${entry.user.basePoints}`}
                        type="number"
                        min={0}
                        max={10}
                        step="0.5"
                        defaultValue={entry.user.basePoints}
                        onBlur={(e) =>
                          void handleScoreChange(entry.uid, 'basePoints', e.target.value)
                        }
                        className="w-12 text-right font-semibold text-[#0C1B14] tabular-nums focus:outline-none"
                      />
                    </label>

                    <label className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs shadow-sm">
                      <span className="text-slate-500">Thưởng thêm:</span>
                      <input
                        key={`${entry.uid}-bonus-${entry.user.bonusPoints}`}
                        type="number"
                        min={0}
                        max={1}
                        step="0.5"
                        defaultValue={entry.user.bonusPoints}
                        onBlur={(e) =>
                          void handleScoreChange(entry.uid, 'bonusPoints', e.target.value)
                        }
                        className="w-12 text-right font-semibold text-[#0F5E3C] tabular-nums focus:outline-none"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setEditingMember(entry.user)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#157347]"
                    >
                      <Pencil className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Sửa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyInvite(entry.user)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#EAF5EE] px-3 py-2 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100"
                    >
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Chép tin mời Zalo</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#0C1B14]">
                  Thêm thành viên mới &amp; Tùy chỉnh quy tắc tính điểm
                </h3>
                <p className="text-xs text-slate-500">
                  Mở rộng khi cần tạo thêm tài khoản hoặc điều chỉnh mức điểm đóng góp.
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-slate-500 transition-transform ${
                  showAdvanced ? 'rotate-180' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>

            {showAdvanced && (
              <div className="mt-6 grid gap-6 border-t border-emerald-900/10 pt-6 md:grid-cols-2">
                <form onSubmit={handleCreateMember} className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0C1B14]">
                    <UserPlus className="h-4 w-4 text-[#0F5E3C]" strokeWidth={1.6} />
                    <span>Thêm tài khoản mới</span>
                  </div>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewName(val);
                      if (!newEmail) {
                        setNewEmail(`${slugifyEmailPrefix(val)}@nutifood-bkc.vn`);
                      }
                    }}
                    placeholder="Họ và tên"
                    className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-xs"
                  />
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Email đăng nhập"
                    className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newMssv}
                      onChange={(e) => setNewMssv(e.target.value)}
                      placeholder="MSSV"
                      className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-xs"
                    />
                    <input
                      type="text"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="Số Zalo"
                      className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Mật khẩu"
                    className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={creatingMember}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.6} />
                    <span>{creatingMember ? 'Đang thêm...' : 'Tạo tài khoản'}</span>
                  </button>
                </form>

                <form onSubmit={handleSaveWeights} className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0C1B14]">
                    <Sliders className="h-4 w-4 text-[#0F5E3C]" strokeWidth={1.6} />
                    <span>Trọng số quy đổi phần trăm</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <label className="space-y-1">
                      <span className="text-slate-500">Nhận phần việc</span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={weightsDraft.taskClaimed}
                        onChange={(e) =>
                          setWeightsDraft((prev) => ({
                            ...prev,
                            taskClaimed: Number(e.target.value) || 0
                          }))
                        }
                        className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Mỗi ảnh / mục viết</span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={weightsDraft.submissionItem}
                        onChange={(e) =>
                          setWeightsDraft((prev) => ({
                            ...prev,
                            submissionItem: Number(e.target.value) || 0
                          }))
                        }
                        className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Duyệt hoàn thành</span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={weightsDraft.taskApproved}
                        onChange={(e) =>
                          setWeightsDraft((prev) => ({
                            ...prev,
                            taskApproved: Number(e.target.value) || 0
                          }))
                        }
                        className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Mỗi tin góp ý</span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={weightsDraft.feedbackReply}
                        onChange={(e) =>
                          setWeightsDraft((prev) => ({
                            ...prev,
                            feedbackReply: Number(e.target.value) || 0
                          }))
                        }
                        className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold tabular-nums"
                      />
                    </label>
                    <label className="col-span-2 space-y-1">
                      <span className="text-slate-500">Sửa xong theo góp ý</span>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={weightsDraft.revisionResolved}
                        onChange={(e) =>
                          setWeightsDraft((prev) => ({
                            ...prev,
                            revisionResolved: Number(e.target.value) || 0
                          }))
                        }
                        className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold tabular-nums"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={savingWeights}
                    className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#EAF5EE] px-4 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100 disabled:opacity-60"
                  >
                    {savingWeights ? 'Đang lưu...' : 'Lưu quy tắc tính'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </>
      )}

      <AdminReviewDrawer
        mode={mode}
        task={reviewTask}
        currentUser={currentUser}
        feedbacks={reviewTask ? feedbacksByTask[reviewTask.id] || [] : []}
        onClose={() => setReviewTaskId(null)}
        onEditTaskMeta={(t) => setEditingTask(t)}
        onReassignTask={(t) => setReassigningTask(t)}
        onNotify={onNotify}
      />

      <TaskEditModal
        mode={mode}
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onNotify={onNotify}
      />

      <TaskReassignModal
        mode={mode}
        task={reassigningTask}
        users={users}
        onClose={() => setReassigningTask(null)}
        onNotify={onNotify}
      />

      <MemberEditModal
        mode={mode}
        member={editingMember}
        currentUser={currentUser}
        onClose={() => setEditingMember(null)}
        onNotify={onNotify}
      />
    </div>
  );
}
