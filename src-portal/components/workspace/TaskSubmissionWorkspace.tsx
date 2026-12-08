import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Send
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  resolveTaskFeedback,
  saveTaskSubmissions
} from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalTask,
  SubmittedImage,
  TaskStatus,
  TaskSubmissions,
  UserProfile
} from '../../types/portal';
import { TaskStatusBadge } from '../common/StatusBadges';
import { ContentFieldEditor } from './ContentFieldEditor';
import { FeedbackThreadPanel } from './FeedbackThreadPanel';
import { ImageSlotUploader } from './ImageSlotUploader';

interface TaskSubmissionWorkspaceProps {
  mode: BackendMode;
  task: PortalTask;
  currentUser: UserProfile;
  feedbacks: FeedbackItem[];
  onNotify: (type: 'success' | 'error', text: string) => void;
}

function formatClockTime(date: Date): string {
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

export function TaskSubmissionWorkspace({
  mode,
  task,
  currentUser,
  feedbacks,
  onNotify
}: TaskSubmissionWorkspaceProps) {
  const [draftSubmissions, setDraftSubmissions] = useState<TaskSubmissions>({
    images: { ...(task.submissions.images || {}) },
    texts: { ...(task.submissions.texts || {}) },
    links: [...(task.submissions.links || [])]
  });
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [resolvingRevision, setResolvingRevision] = useState(false);

  const loadedTaskIdRef = useRef<string | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const latestDraftRef = useRef<TaskSubmissions>(draftSubmissions);
  latestDraftRef.current = draftSubmissions;

  useEffect(() => {
    if (loadedTaskIdRef.current !== task.id) {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      setDraftSubmissions({
        images: { ...(task.submissions.images || {}) },
        texts: { ...(task.submissions.texts || {}) },
        links: [...(task.submissions.links || [])]
      });
      loadedTaskIdRef.current = task.id;
      setSaveState('idle');
    }
  }, [task.id, task.submissions]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const isLeader = currentUser.role === 'admin';
  const isOwner = task.claimedBy === currentUser.uid;
  const canEdit = isLeader || (isOwner && task.status !== 'approved');

  const showImages = task.type === 'image' || task.type === 'hybrid';
  const showFields = task.type === 'content' || task.type === 'hybrid';

  const unresolvedRevisions = feedbacks.filter(
    (fb) => fb.isRevisionRequest && !fb.resolved
  );

  const persistSubmissions = useCallback(
    async (submissions: TaskSubmissions, nextStatus?: TaskStatus) => {
      setSaveState('saving');
      try {
        const targetStatus: TaskStatus =
          nextStatus ||
          (task.status === 'available' && isLeader ? 'in_progress' : task.status);
        await saveTaskSubmissions(mode, task.id, submissions, targetStatus);
        setSaveState('saved');
        setLastSavedAt(formatClockTime(new Date()));
      } catch (err) {
        setSaveState('idle');
        onNotify(
          'error',
          err instanceof Error
            ? err.message
            : 'Chưa tự động lưu được. Bạn kiểm tra lại mạng nhé.'
        );
      }
    },
    [mode, task.id, task.status, isLeader, onNotify]
  );

  const scheduleAutoSave = useCallback(
    (nextDraft: TaskSubmissions) => {
      if (!canEdit) return;
      setSaveState('saving');
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(() => {
        debounceTimerRef.current = null;
        void persistSubmissions(nextDraft);
      }, 1500);
    },
    [canEdit, persistSubmissions]
  );

  const handleChangeImages = (
    images: Record<string, SubmittedImage>,
    saveImmediately = false
  ) => {
    const nextDraft: TaskSubmissions = {
      ...latestDraftRef.current,
      images
    };
    setDraftSubmissions(nextDraft);
    if (saveImmediately) {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      void persistSubmissions(nextDraft);
    } else {
      scheduleAutoSave(nextDraft);
    }
  };

  const handleChangeTexts = (texts: Record<string, string>) => {
    const nextDraft: TaskSubmissions = {
      ...latestDraftRef.current,
      texts
    };
    setDraftSubmissions(nextDraft);
    scheduleAutoSave(nextDraft);
  };

  const handleChangeLinks = (links: string[]) => {
    const nextDraft: TaskSubmissions = {
      ...latestDraftRef.current,
      links
    };
    setDraftSubmissions(nextDraft);
    scheduleAutoSave(nextDraft);
  };

  const handleSubmitForReview = async () => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    setSubmitting(true);
    try {
      await saveTaskSubmissions(mode, task.id, latestDraftRef.current, 'submitted');
      setSaveState('saved');
      setLastSavedAt(formatClockTime(new Date()));
      onNotify(
        'success',
        'Đã gửi bài cho nhóm trưởng Hoàng Trọng Tín xem duyệt!'
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa gửi bài được lúc này.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkRevisionsDone = async () => {
    if (unresolvedRevisions.length === 0) return;
    setResolvingRevision(true);
    try {
      await Promise.all(
        unresolvedRevisions.map((fb) =>
          resolveTaskFeedback(mode, task.id, fb.id, currentUser)
        )
      );
      if (task.status === 'needs_revision') {
        await saveTaskSubmissions(mode, task.id, latestDraftRef.current, 'submitted');
      }
      onNotify('success', 'Đã báo nhóm trưởng rằng bạn đã chỉnh sửa xong.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa cập nhật được trạng thái sửa bài.'
      );
    } finally {
      setResolvingRevision(false);
    }
  };

  return (
    <div className="space-y-6">
      {(task.status === 'needs_revision' || unresolvedRevisions.length > 0) && (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
                strokeWidth={1.8}
              />
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-amber-950">
                  Nhóm trưởng góp ý cần chỉnh sửa thêm:
                </h3>
                {unresolvedRevisions.length > 0 ? (
                  <ul className="space-y-1 text-sm leading-relaxed text-amber-900">
                    {unresolvedRevisions.map((fb) => (
                      <li key={fb.id}>{fb.message}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-amber-900">
                    Bạn xem lại phần ghi chú bên dưới, chỉnh sửa lại rồi bấm nút xác nhận nhé.
                  </p>
                )}
              </div>
            </div>

            {isOwner && (
              <button
                type="button"
                disabled={resolvingRevision}
                onClick={() => void handleMarkRevisionsDone()}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.8} />
                <span>
                  {resolvingRevision ? 'Đang gửi...' : 'Tôi đã sửa xong'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="portal-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <TaskStatusBadge status={task.status} />
              {canEdit && (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  {saveState === 'saving' ? (
                    <>
                      <Clock className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={1.6} />
                      <span>Đang tự động lưu...</span>
                    </>
                  ) : saveState === 'saved' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F5E3C]" strokeWidth={1.8} />
                      <span>Đã tự động lưu lúc {lastSavedAt}</span>
                    </>
                  ) : (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F5E3C]" strokeWidth={1.8} />
                      <span>Bài làm được tự động lưu khi bạn nhập</span>
                    </>
                  )}
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold leading-snug text-[#0C1B14] sm:text-2xl">
              {task.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {task.description}
            </p>
          </div>
        </div>
      </div>

      {showImages && (
        <ImageSlotUploader
          mode={mode}
          taskId={task.id}
          slots={task.slots}
          images={draftSubmissions.images}
          canEdit={canEdit}
          currentUser={currentUser}
          onChangeImages={handleChangeImages}
          onNotify={onNotify}
        />
      )}

      {showFields && (
        <ContentFieldEditor
          fields={task.fields}
          texts={draftSubmissions.texts}
          links={draftSubmissions.links}
          canEdit={canEdit}
          onChangeTexts={handleChangeTexts}
          onChangeLinks={handleChangeLinks}
        />
      )}

      <FeedbackThreadPanel
        mode={mode}
        task={task}
        currentUser={currentUser}
        feedbacks={feedbacks}
        onNotify={onNotify}
      />

      {!isLeader && isOwner && task.status !== 'approved' && (
        <div className="flex flex-col items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-portal sm:flex-row sm:p-6">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-[#0C1B14]">
              Hoàn tất phần việc của bạn?
            </p>
            <p className="text-xs text-slate-500">
              Bạn có thể gửi ngay khi xong để nhóm trưởng xem và góp ý sớm.
            </p>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={() => void handleSubmitForReview()}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F5E3C] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#157347] disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" strokeWidth={1.8} />
            <span>
              {submitting ? 'Đang gửi bài...' : 'Gửi nhóm trưởng duyệt'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
