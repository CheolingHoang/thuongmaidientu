import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { postTaskFeedback } from '../../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalTask,
  UserProfile
} from '../../types/portal';
import { formatVietnameseDateTime } from '../../utils/formatters';
import { AvatarBadge } from '../common/StatusBadges';

interface FeedbackThreadPanelProps {
  mode: BackendMode;
  task: PortalTask;
  currentUser: UserProfile;
  feedbacks: FeedbackItem[];
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function FeedbackThreadPanel({
  mode,
  task,
  currentUser,
  feedbacks,
  onNotify
}: FeedbackThreadPanelProps) {
  const [message, setMessage] = useState('');
  const [isRevisionRequest, setIsRevisionRequest] = useState(false);
  const [sending, setSending] = useState(false);

  const isLeader = currentUser.role === 'admin';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    try {
      await postTaskFeedback(
        mode,
        task.id,
        currentUser,
        message,
        isLeader ? isRevisionRequest : false
      );
      setMessage('');
      setIsRevisionRequest(false);
      onNotify(
        'success',
        isLeader && isRevisionRequest
          ? 'Đã gửi góp ý cần sửa lại cho thành viên.'
          : 'Đã gửi tin nhắn thành công.'
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa gửi được tin nhắn lúc này.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="portal-card flex flex-col rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-emerald-900/10 pb-3.5">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-[#0F5E3C]" strokeWidth={1.8} />
          <h3 className="text-sm font-semibold text-[#0C1B14]">
            Trao đổi với nhóm trưởng
          </h3>
        </div>
        {feedbacks.length > 0 && (
          <span className="text-xs text-slate-400 tabular-nums">
            {feedbacks.length} tin nhắn
          </span>
        )}
      </div>

      <div className="my-4 max-h-[340px] flex-1 space-y-3.5 overflow-y-auto pr-1">
        {feedbacks.length === 0 ? (
          <div className="rounded-2xl bg-[#F4FAF6] px-4 py-6 text-center text-xs leading-relaxed text-slate-500">
            Chưa có tin nhắn nào. Nếu bạn thắc mắc cách làm hoặc muốn báo đã xong, hãy nhắn ngay cho nhóm trưởng tại đây nhé.
          </div>
        ) : (
          feedbacks.map((fb) => {
            const isMine = fb.authorId === currentUser.uid;
            const isSenderLeader = fb.authorRole === 'admin';

            return (
              <div
                key={fb.id}
                className={`flex items-end gap-2.5 ${
                  isMine ? 'justify-end' : 'justify-start'
                }`}
              >
                {!isMine && (
                  <AvatarBadge
                    name={fb.authorName}
                    avatarUrl={fb.authorAvatarUrl}
                    size="sm"
                    isAdmin={isSenderLeader}
                  />
                )}

                <div
                  className={`max-w-[82%] space-y-1 ${
                    isMine ? 'items-end text-right' : 'items-start text-left'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-1.5 text-[11px] ${
                      isMine ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span className="font-semibold text-slate-700">
                      {isMine ? 'Bạn' : fb.authorName}
                    </span>
                    {isSenderLeader && (
                      <span className="rounded-full bg-[#EAF5EE] px-2 py-0.5 text-[10px] font-semibold text-[#0F5E3C]">
                        Nhóm trưởng
                      </span>
                    )}
                    <span className="text-slate-400">
                      {formatVietnameseDateTime(fb.createdAt)}
                    </span>
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-2.5 text-left text-xs leading-relaxed sm:text-sm ${
                      fb.isRevisionRequest && !fb.resolved
                        ? 'rounded-bl-md border border-amber-200 bg-amber-50 text-amber-950'
                        : isMine
                          ? 'rounded-br-md bg-[#0F5E3C] text-white'
                          : 'rounded-bl-md bg-[#F4FAF6] text-[#0C1B14]'
                    }`}
                  >
                    {fb.isRevisionRequest && (
                      <p
                        className={`mb-1 inline-flex items-center gap-1 text-[11px] font-semibold ${
                          fb.resolved ? 'text-[#0F5E3C]' : 'text-[#B45309]'
                        }`}
                      >
                        {fb.resolved ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" strokeWidth={1.8} />
                            <span>Đã sửa xong</span>
                          </>
                        ) : (
                          <span>Góp ý cần sửa thêm</span>
                        )}
                      </p>
                    )}
                    <p className="whitespace-pre-wrap">{fb.message}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 border-t border-emerald-900/10 pt-3.5">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              isLeader
                ? 'Nhắn góp ý hoặc lời khen cho thành viên...'
                : 'Nhập tin nhắn hỏi nhóm trưởng...'
            }
            className="min-h-[48px] flex-1 rounded-2xl border border-emerald-900/10 bg-[#F9FCFA] px-4 py-2.5 text-base text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            disabled={sending || !message.trim()}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0F5E3C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#157347] disabled:opacity-50"
          >
            <Send className="h-4 w-4" strokeWidth={1.6} />
            <span>{sending ? 'Đang gửi...' : 'Gửi trả lời'}</span>
          </button>
        </div>

        {isLeader && (
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#B45309]">
            <input
              type="checkbox"
              checked={isRevisionRequest}
              onChange={(e) => setIsRevisionRequest(e.target.checked)}
              className="h-4 w-4 rounded border-amber-300 text-[#D97706]"
            />
            <span>Gửi kèm yêu cầu thành viên chỉnh sửa lại bài này</span>
          </label>
        )}
      </form>
    </div>
  );
}
