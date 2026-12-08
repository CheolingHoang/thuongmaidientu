import { Unlock, UserCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { unlockOrReassignTask } from '../../services/portalService';
import { BackendMode, PortalTask, UserProfile } from '../../types/portal';

interface TaskReassignModalProps {
  mode: BackendMode;
  task: PortalTask | null;
  users: UserProfile[];
  onClose: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function TaskReassignModal({
  mode,
  task,
  users,
  onClose,
  onNotify
}: TaskReassignModalProps) {
  const [selectedUid, setSelectedUid] = useState<string>('');
  const [clearSubmissions, setClearSubmissions] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setSelectedUid(task.claimedBy || '');
      setClearSubmissions(false);
    }
  }, [task]);

  if (!task) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const targetUid = selectedUid ? selectedUid : null;
      await unlockOrReassignTask(mode, task.id, targetUid, clearSubmissions);
      onNotify(
        'success',
        targetUid
          ? `Đã phân công lại Nhiệm vụ ${task.order}.`
          : `Đã mở khóa Nhiệm vụ ${task.order} về trạng thái Chưa nhận.`
      );
      onClose();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Không thể thay đổi người nhận nhiệm vụ.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B14]/45 p-4 backdrop-blur-sm">
      <div className="portal-card-elevated w-full max-w-md overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-emerald-900/10 bg-[#0F5E3C] px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <Unlock className="h-5 w-5 text-emerald-100" strokeWidth={1.6} />
            <h3 className="text-base font-semibold">
              Mở khóa / Giao lại Nhiệm vụ {String(task.order).padStart(2, '0')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="rounded-2xl border border-emerald-900/10 bg-[#F3FAF6] p-3.5">
            <p className="text-xs font-semibold text-[#0C1B14]">{task.title}</p>
            <p className="mt-1 text-[11px] text-[#465950]">
              Người giữ hiện tại: {task.claimedByName || 'Chưa có người nhận'}
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#0C1B14]">
              Chọn thành viên phụ trách mới (hoặc để mở khóa)
            </label>
            <select
              value={selectedUid}
              onChange={(e) => setSelectedUid(e.target.value)}
              className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-xs font-medium text-[#0C1B14]"
            >
              <option value="">-- Mở khóa (Trả về Chưa nhận) --</option>
              {users
                .filter((u) => u.role === 'member')
                .map((u) => (
                  <option key={u.uid} value={u.uid}>
                    {u.name} ({u.mssv})
                    {u.claimedTaskId && u.claimedTaskId !== task.id
                      ? ' — Đang giữ việc khác'
                      : ''}
                  </option>
                ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#DC2626]">
            <input
              type="checkbox"
              checked={clearSubmissions}
              onChange={(e) => setClearSubmissions(e.target.checked)}
              className="h-4 w-4 rounded border-red-300 text-[#DC2626]"
            />
            <span>Xóa toàn bộ ảnh và nội dung đã nộp nháp trước đó</span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-emerald-900/15 bg-white px-4 py-2 text-xs font-semibold text-[#465950]"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
            >
              <UserCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>{saving ? 'Đang cập nhật...' : 'Áp dụng thay đổi'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
