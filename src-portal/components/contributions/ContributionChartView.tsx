import { CheckCircle2, MessageCircle, PieChart as PieChartIcon, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { MemberContributionBreakdown } from '../../types/portal';
import { formatNumberVi } from '../../utils/formatters';
import { CONTRIBUTION_PALETTE } from '../../utils/scoring';
import { AvatarBadge, TaskStatusBadge } from '../common/StatusBadges';

interface ContributionChartViewProps {
  contributions: MemberContributionBreakdown[];
  currentUserId: string;
}

interface CustomTooltipPayload {
  payload?: MemberContributionBreakdown & { color: string };
}

function ContributionTooltip({
  active,
  payload
}: {
  active?: boolean;
  payload?: CustomTooltipPayload[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  if (!item) return null;

  return (
    <div className="portal-card-elevated rounded-2xl bg-white px-4 py-3 text-xs">
      <p className="font-semibold text-[#0C1B14]">{item.user.name}</p>
      <p className="mt-1 font-semibold text-[#0F5E3C] tabular-nums">
        Đóng góp {formatNumberVi(item.percentage, 1)}%
      </p>
    </div>
  );
}

function getStatusDescription(item: MemberContributionBreakdown): string {
  if (item.user.role === 'admin' && !item.assignedTask) {
    return 'Đã hoàn thành trang web báo cáo chính & điều phối 9 nhiệm vụ của nhóm';
  }
  if (!item.assignedTask) {
    return 'Chưa chọn nhiệm vụ';
  }
  switch (item.assignedTask.status) {
    case 'approved':
      return 'Đã hoàn thành nhiệm vụ được giao';
    case 'submitted':
      return 'Đã gửi bài, đang chờ nhóm trưởng xem duyệt';
    case 'needs_revision':
      return 'Đang chỉnh sửa thêm theo góp ý của nhóm trưởng';
    default:
      return 'Đang thực hiện phần việc đã nhận';
  }
}

export function ContributionChartView({
  contributions,
  currentUserId
}: ContributionChartViewProps) {
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedUid && contributions.length > 0) {
      setSelectedUid(currentUserId || contributions[0].uid);
    }
  }, [contributions, currentUserId, selectedUid]);

  const chartData = contributions.map((item, idx) => ({
    ...item,
    value: item.totalPoints > 0 ? item.totalPoints : 0.1,
    color: CONTRIBUTION_PALETTE[idx % CONTRIBUTION_PALETTE.length]
  }));

  const selectedMember =
    chartData.find((item) => item.uid === selectedUid) || chartData[0] || null;

  return (
    <div className="space-y-8">
      <div className="portal-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F5E3C]">
          <PieChartIcon className="h-4 w-4" strokeWidth={1.7} />
          <span>Vòng tròn đóng góp cả nhóm</span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold text-[#0C1B14]">
          Mức độ đóng góp của {contributions.length} thành viên
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Chạm vào tên từng người hoặc từng phần trên biểu đồ tròn để xem những việc người đó đã hoàn thành cho nhóm.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="portal-card flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div>
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Biểu đồ tỷ lệ đóng góp
            </h2>

            <div className="relative mt-4 h-[270px] w-full min-w-0 sm:h-[310px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="user.name"
                    cx="50%"
                    cy="50%"
                    innerRadius="58%"
                    outerRadius="86%"
                    paddingAngle={2}
                    cornerRadius={6}
                    onClick={(entry: { uid?: string }) => {
                      if (entry?.uid) setSelectedUid(entry.uid);
                    }}
                  >
                    {chartData.map((entry) => {
                      const isSelected = selectedMember?.uid === entry.uid;
                      return (
                        <Cell
                          key={entry.uid}
                          fill={entry.color}
                          stroke={isSelected ? '#0C1B14' : '#FFFFFF'}
                          strokeWidth={isSelected ? 2.5 : 1.5}
                          className="cursor-pointer transition-opacity hover:opacity-90"
                        />
                      );
                    })}
                  </Pie>
                  <Tooltip content={<ContributionTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
                {selectedMember && (
                  <>
                    <span className="max-w-[140px] truncate text-xs font-medium text-slate-500">
                      {selectedMember.user.name}
                    </span>
                    <span className="mt-1 text-2xl font-bold text-[#0F5E3C] tabular-nums">
                      {formatNumberVi(selectedMember.totalPoints, 1)} / 10 đ
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                      Đóng góp {formatNumberVi(selectedMember.percentage, 1)}%
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {selectedMember && (
            <div className="mt-4 rounded-2xl bg-[#F4FAF6] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <AvatarBadge
                    name={selectedMember.user.name}
                    avatarUrl={selectedMember.user.avatarUrl}
                    size="md"
                    isAdmin={selectedMember.user.role === 'admin'}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0C1B14]">
                      {selectedMember.user.name}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      MSSV: {selectedMember.user.mssv}
                    </p>
                  </div>
                </div>
                {selectedMember.assignedTask && (
                  <TaskStatusBadge status={selectedMember.assignedTask.status} />
                )}
              </div>

              <div className="mt-3.5 space-y-2 text-xs text-slate-600">
                <p className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5E3C]"
                    strokeWidth={1.8}
                  />
                  <span>{getStatusDescription(selectedMember)}</span>
                </p>

                {selectedMember.assignedTask && (
                  <p className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5E3C]"
                      strokeWidth={1.8}
                    />
                    <span>
                      {selectedMember.assignedTask.type === 'image'
                        ? `Đã tải ${selectedMember.completedDeliverables}/${selectedMember.totalDeliverables} tấm ảnh`
                        : `Đã điền ${selectedMember.completedDeliverables}/${selectedMember.totalDeliverables} mục nội dung`}
                    </span>
                  </p>
                )}

                {selectedMember.feedbackReplyCount > 0 && (
                  <p className="flex items-start gap-2 leading-relaxed">
                    <MessageCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5E3C]"
                      strokeWidth={1.8}
                    />
                    <span>
                      Đã trao đổi {selectedMember.feedbackReplyCount} lượt góp ý
                      {selectedMember.resolvedRevisionCount > 0
                        ? ` và sửa xong ${selectedMember.resolvedRevisionCount} góp ý`
                        : ''}
                    </span>
                  </p>
                )}

                {selectedMember.bonusPoints > 0 && (
                  <p className="flex items-start gap-2 leading-relaxed text-[#0F5E3C]">
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.8}
                    />
                    <span>Được nhóm trưởng ghi nhận thêm nhờ bài làm chất lượng</span>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="portal-card min-w-0 overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-base font-semibold text-[#0C1B14]">
            Danh sách 10 thành viên theo mức đóng góp
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Tự động cập nhật khi bạn tải ảnh, viết nội dung, trao đổi và hoàn thành nhiệm vụ.
          </p>

          <div className="mt-5 space-y-2.5">
            {chartData.map((item, rankIndex) => {
              const isSelected = selectedMember?.uid === item.uid;
              const isMe = item.uid === currentUserId;
              return (
                <button
                  key={item.uid}
                  type="button"
                  onClick={() => setSelectedUid(item.uid)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#EAF5EE]'
                      : 'bg-[#F9FCFA] hover:bg-[#F4FAF6]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white tabular-nums"
                      style={{ backgroundColor: item.color }}
                    >
                      {rankIndex + 1}
                    </span>

                    <AvatarBadge
                      name={item.user.name}
                      avatarUrl={item.user.avatarUrl}
                      size="md"
                      isAdmin={item.user.role === 'admin'}
                    />

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-semibold text-[#0C1B14]">
                          {item.user.name}
                        </span>
                        {item.user.role === 'admin' && (
                          <span className="rounded-full bg-[#0F5E3C] px-2 py-0.5 text-[10px] font-medium text-white">
                            Nhóm trưởng
                          </span>
                        )}
                        {isMe && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0F5E3C]">
                            Bạn
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {item.assignedTask
                          ? item.assignedTask.title
                          : item.user.role === 'admin'
                            ? 'Hoàn thành trang web chính & điều phối nhóm'
                            : 'Chưa chọn nhiệm vụ'}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F5E3C] shadow-sm tabular-nums">
                    {formatNumberVi(item.percentage, 1)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
