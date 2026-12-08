import { Eye, Lock, X } from 'lucide-react';
import { useState } from 'react';
import { claimPortalTask } from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalTask,
  UserProfile
} from '../../types/portal';
import { countTaskDeliverables } from '../../utils/scoring';
import { AvatarBadge, TaskStatusBadge } from '../common/StatusBadges';
import { FeedbackThreadPanel } from '../workspace/FeedbackThreadPanel';
import { ClaimConfirmModal } from './ClaimConfirmModal';

interface TeamOverviewBoardProps {
  mode: BackendMode;
  tasks: PortalTask[];
  users: UserProfile[];
  currentUser: UserProfile;
  feedbacksByTask: Record<string, FeedbackItem[]>;
  onOpenMyWork: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function TeamOverviewBoard({
  mode,
  tasks,
  users,
  currentUser,
  feedbacksByTask,
  onOpenMyWork,
  onNotify
}: TeamOverviewBoardProps) {
  const [previewTaskId, setPreviewTaskId] = useState<string | null>(null);
  const [pendingClaimTask, setPendingClaimTask] = useState<PortalTask | null>(null);
  const [claiming, setClaiming] = useState(false);

  const claimedCount = tasks.filter((t) => Boolean(t.claimedBy)).length;
  const approvedCount = tasks.filter((t) => t.status === 'approved').length;
  const userHasTask = Boolean(currentUser.claimedTaskId);

  const previewTask = tasks.find((t) => t.id === previewTaskId) || null;

  const handleConfirmClaim = async () => {
    if (!pendingClaimTask) return;
    setClaiming(true);
    try {
      await claimPortalTask(mode, pendingClaimTask.id, currentUser);
      setPendingClaimTask(null);
      onNotify('success', `Bạn đã nhận việc "${pendingClaimTask.title}".`);
      onOpenMyWork();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa chọn được phần việc này.'
      );
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="portal-card rounded-3xl p-6 sm:p-8">
        <h1 className="text-xl font-bold text-[#0C1B14] sm:text-2xl">
          Tiến độ 9 phần việc của cả nhóm
        </h1>
        <p className="mt-1 text-sm text-slate-600 tabular-nums">
          Đã có {claimedCount}/9 phần việc được nhận · {approvedCount}/9 phần việc đã hoàn thành
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => {
          const isMine = task.claimedBy === currentUser.uid;
          const isLockedByOther =
            Boolean(task.claimedBy) && task.claimedBy !== currentUser.uid;
          const assignee = users.find((u) => u.uid === task.claimedBy);
          const deliv = countTaskDeliverables(task);

          return (
            <article
              key={task.id}
              className={`flex flex-col justify-between rounded-3xl p-6 transition-all ${
                isLockedByOther
                  ? 'border border-slate-200/70 bg-slate-50/80'
                  : 'portal-card'
              }`}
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
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {task.description}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-emerald-900/5 pt-4">
                {task.claimedBy ? (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <AvatarBadge
                        name={task.claimedByName || 'Thành viên'}
                        avatarUrl={assignee?.avatarUrl}
                        size="sm"
                      />
                      <span className="truncate text-xs font-semibold text-slate-700">
                        {isMine
                          ? 'Bạn đang phụ trách'
                          : task.claimedByName || 'Thành viên khác'}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 tabular-nums">
                      {deliv.completed}/{deliv.total} mục
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#0F5E3C]">
                    <span>Chưa có ai nhận</span>
                  </div>
                )}

                {isMine ? (
                  <button
                    type="button"
                    onClick={onOpenMyWork}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-[#0F5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#157347]"
                  >
                    Làm tiếp bài của tôi
                  </button>
                ) : !task.claimedBy && !userHasTask ? (
                  <button
                    type="button"
                    onClick={() => setPendingClaimTask(task)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-[#0F5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#157347]"
                  >
                    Chọn nhiệm vụ này
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPreviewTaskId(task.id)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm hover:bg-[#EAF5EE] hover:text-[#0F5E3C]"
                  >
                    {isLockedByOther ? (
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.6} />
                    ) : (
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
                    )}
                    <span>Xem chi tiết</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {previewTask && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0C1B14]/35 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-xl flex-col bg-[#F4FAF6] shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-900/10 bg-white px-6 py-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {previewTask.claimedByName
                    ? `Phụ trách: ${previewTask.claimedByName}`
                    : 'Chưa có người nhận'}
                </p>
                <h3 className="text-base font-semibold text-[#0C1B14]">
                  {previewTask.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTaskId(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              <div className="portal-card rounded-3xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700">
                    Mô tả công việc
                  </span>
                  <TaskStatusBadge status={previewTask.status} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {previewTask.description}
                </p>
              </div>

              <FeedbackThreadPanel
                mode={mode}
                task={previewTask}
                currentUser={currentUser}
                feedbacks={feedbacksByTask[previewTask.id] || []}
                onNotify={onNotify}
              />
            </div>
          </div>
        </div>
      )}

      <ClaimConfirmModal
        task={pendingClaimTask}
        claiming={claiming}
        onCancel={() => setPendingClaimTask(null)}
        onConfirm={handleConfirmClaim}
      />
    </div>
  );
}
