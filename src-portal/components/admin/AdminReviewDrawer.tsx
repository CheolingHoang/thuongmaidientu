import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Unlock,
  X
} from 'lucide-react';
import { useState } from 'react';
import { updateTaskStatus } from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalTask,
  TaskStatus,
  UserProfile
} from '../../types/portal';
import { TaskSubmissionWorkspace } from '../workspace/TaskSubmissionWorkspace';

interface AdminReviewDrawerProps {
  mode: BackendMode;
  task: PortalTask | null;
  currentUser: UserProfile;
  feedbacks: FeedbackItem[];
  onClose: () => void;
  onEditTaskMeta: (task: PortalTask) => void;
  onReassignTask: (task: PortalTask) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function AdminReviewDrawer({
  mode,
  task,
  currentUser,
  feedbacks,
  onClose,
  onEditTaskMeta,
  onReassignTask,
  onNotify
}: AdminReviewDrawerProps) {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  if (!task) return null;

  const handleDecision = async (nextStatus: TaskStatus) => {
    setUpdatingStatus(true);
    try {
      await updateTaskStatus(mode, task.id, nextStatus);
      onNotify(
        'success',
        nextStatus === 'approved'
          ? `Đã duyệt hoàn thành phần việc "${task.title}".`
          : `Đã chuyển "${task.title}" sang trạng thái Cần sửa thêm.`
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa cập nhật được trạng thái bài.'
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0C1B14]/40 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-3xl flex-col bg-[#F4FAF6] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-900/10 bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">
              {task.claimedByName
                ? `Người làm: ${task.claimedByName}`
                : 'Chưa có thành viên nhận'}
            </p>
            <h3 className="truncate text-base font-bold text-[#0C1B14]">
              Kiểm tra: {task.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            aria-label="Đóng khung kiểm tra"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-emerald-900/10 bg-white/80 px-5 py-3 sm:px-6">
          <button
            type="button"
            disabled={updatingStatus}
            onClick={() => void handleDecision('approved')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
          >
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Duyệt hoàn thành</span>
          </button>

          <button
            type="button"
            disabled={updatingStatus}
            onClick={() => void handleDecision('needs_revision')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-semibold text-[#B45309] hover:bg-amber-100 disabled:opacity-60"
          >
            <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Yêu cầu sửa thêm</span>
          </button>

          <button
            type="button"
            onClick={() => onReassignTask(task)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            <Unlock className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Mở khóa / Đổi người</span>
          </button>

          <button
            type="button"
            onClick={() => onEditTaskMeta(task)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            <Edit3 className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Sửa đề bài</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <TaskSubmissionWorkspace
            mode={mode}
            task={task}
            currentUser={currentUser}
            feedbacks={feedbacks}
            onNotify={onNotify}
          />
        </div>
      </div>
    </div>
  );
}
