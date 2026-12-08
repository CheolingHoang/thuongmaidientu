import { ArrowRight, Check, Lock } from 'lucide-react';
import { useState } from 'react';
import { claimPortalTask } from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalTask,
  UserProfile
} from '../../types/portal';
import { ClaimConfirmModal } from '../tasks/ClaimConfirmModal';
import { TaskSubmissionWorkspace } from '../workspace/TaskSubmissionWorkspace';

interface MemberJourneyViewProps {
  mode: BackendMode;
  currentUser: UserProfile;
  assignedTask: PortalTask | null;
  tasks: PortalTask[];
  feedbacksByTask: Record<string, FeedbackItem[]>;
  onGoToTeamBoard: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function MemberJourneyView({
  mode,
  currentUser,
  assignedTask,
  tasks,
  feedbacksByTask,
  onGoToTeamBoard,
  onNotify
}: MemberJourneyViewProps) {
  const [pendingClaimTask, setPendingClaimTask] = useState<PortalTask | null>(null);
  const [claiming, setClaiming] = useState(false);

  const currentStep = !assignedTask
    ? 1
    : assignedTask.status === 'in_progress'
      ? 2
      : 3;

  const steps = [
    { num: 1, label: '1. Chọn việc', shortLabel: '1. Chọn' },
    { num: 2, label: '2. Làm & Nộp bài', shortLabel: '2. Nộp bài' },
    { num: 3, label: '3. Xem góp ý', shortLabel: '3. Góp ý' }
  ];

  const availableTasks = tasks.filter((t) => !t.claimedBy);
  const lockedTasks = tasks.filter((t) => Boolean(t.claimedBy));

  const handleConfirmClaim = async () => {
    if (!pendingClaimTask) return;
    setClaiming(true);
    try {
      await claimPortalTask(mode, pendingClaimTask.id, currentUser);
      const chosenTitle = pendingClaimTask.title;
      setPendingClaimTask(null);
      onNotify(
        'success',
        `Bạn đã nhận việc "${chosenTitle}". Bây giờ có thể làm bài ngay bên dưới nhé.`
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa nhận được nhiệm vụ này.'
      );
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="portal-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#0C1B14] sm:text-2xl">
              {assignedTask
                ? `Nhiệm vụ của ${currentUser.name}`
                : `Chào ${currentUser.name}, chọn 1 nhiệm vụ bạn muốn phụ trách nhé!`}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {assignedTask
                ? 'Tất cả nội dung và ảnh bạn tải lên đều được lưu tự động.'
                : 'Mỗi thành viên chỉ nhận 1 việc vừa sức. Bấm vào phần việc bạn thích bên dưới để bắt đầu.'}
            </p>
          </div>

          {assignedTask && (
            <button
              type="button"
              onClick={onGoToTeamBoard}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#F4FAF6] px-4 py-2 text-xs font-semibold text-[#0F5E3C] transition-colors hover:bg-[#EAF5EE] md:self-auto"
            >
              <span>Xem tiến độ cả nhóm</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-emerald-900/5 pt-4">
          {steps.map((step) => {
            const isDone = currentStep > step.num;
            const isCurrent = currentStep === step.num;
            return (
              <div
                key={step.num}
                className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-center text-xs font-semibold transition-colors ${
                  isCurrent
                    ? 'bg-[#0F5E3C] text-white'
                    : isDone
                      ? 'bg-[#EAF5EE] text-[#0F5E3C]'
                      : 'bg-slate-50 text-slate-400'
                }`}
              >
                {isDone && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />}
                <span className="sm:hidden">{step.shortLabel}</span>
                <span className="hidden sm:inline">{step.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {assignedTask ? (
        <TaskSubmissionWorkspace
          mode={mode}
          task={assignedTask}
          currentUser={currentUser}
          feedbacks={feedbacksByTask[assignedTask.id] || []}
          onNotify={onNotify}
        />
      ) : (
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#0C1B14]">
                Các phần việc đang chờ bạn chọn ({availableTasks.length})
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {availableTasks.map((task) => {
                const countLabel =
                  task.type === 'image'
                    ? `Tải ${task.slots.length} ảnh`
                    : task.type === 'content'
                      ? `Viết ${task.fields.length} mục`
                      : `${task.slots.length} ảnh & ${task.fields.length} mục`;

                return (
                  <article
                    key={task.id}
                    className="portal-card flex flex-col justify-between rounded-3xl p-6 transition-all hover:shadow-portalHover"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#EAF5EE] px-3 py-1 text-xs font-medium text-[#0F5E3C]">
                        {countLabel}
                      </span>
                      <h3 className="mt-3 text-base font-semibold leading-snug text-[#0C1B14]">
                        {task.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {task.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPendingClaimTask(task)}
                      className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#157347]"
                    >
                      Chọn nhiệm vụ này
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {lockedTasks.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-500">
                Các phần việc đã có bạn khác nhận ({lockedTasks.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {lockedTasks.map((task) => (
                  <article
                    key={task.id}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200/70 bg-slate-50/80 p-6 opacity-75"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200/80 px-3 py-1 text-xs font-medium text-slate-600">
                        <Lock className="h-3 w-3" strokeWidth={1.8} />
                        <span>Đã có {task.claimedByName || 'bạn khác'} nhận</span>
                      </span>
                      <h3 className="mt-3 text-base font-semibold leading-snug text-slate-700">
                        {task.title}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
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
