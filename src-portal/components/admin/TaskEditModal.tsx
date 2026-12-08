import { Plus, Save, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { updateTaskMeta } from '../../services/portalService';
import {
  BackendMode,
  PortalTask,
  TaskField,
  TaskSlot,
  TaskType
} from '../../types/portal';

interface TaskEditModalProps {
  mode: BackendMode;
  task: PortalTask | null;
  onClose: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function TaskEditModal({
  mode,
  task,
  onClose,
  onNotify
}: TaskEditModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TaskType>('content');
  const [deadline, setDeadline] = useState('');
  const [slots, setSlots] = useState<TaskSlot[]>([]);
  const [fields, setFields] = useState<TaskField[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setType(task.type);
      setDeadline(task.deadline);
      setSlots([...task.slots]);
      setFields([...task.fields]);
    }
  }, [task]);

  if (!task) return null;

  const showSlots = type === 'image' || type === 'hybrid';
  const showFields = type === 'content' || type === 'hybrid';

  const handleAddSlot = () => {
    setSlots((prev) => [
      ...prev,
      {
        id: `slot-${task.id}-${Date.now()}`,
        label: `Khung ảnh ${prev.length + 1}`,
        required: true,
        hint: ''
      }
    ]);
  };

  const handleAddField = () => {
    setFields((prev) => [
      ...prev,
      {
        id: `field-${task.id}-${Date.now()}`,
        label: `Mục nội dung ${prev.length + 1}`,
        placeholder: 'Nhập nội dung chi tiết...',
        required: true
      }
    ]);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      onNotify('error', 'Tiêu đề nhiệm vụ không được để trống.');
      return;
    }
    setSaving(true);
    try {
      await updateTaskMeta(mode, task.id, {
        title: title.trim(),
        description: description.trim(),
        type,
        deadline,
        slots,
        fields
      });
      onNotify('success', `Đã cập nhật cấu hình nhiệm vụ ${task.order}.`);
      onClose();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Không thể lưu chỉnh sửa nhiệm vụ.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B14]/45 p-4 backdrop-blur-sm">
      <div className="portal-card-elevated flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-emerald-900/10 bg-[#0F5E3C] px-6 py-4 text-white">
          <h3 className="text-base font-semibold">
            Chỉnh sửa cấu hình Nhiệm vụ {String(task.order).padStart(2, '0')}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 space-y-4 overflow-y-auto p-6">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#0C1B14]">
              Tên nhiệm vụ
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-sm text-[#0C1B14]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#0C1B14]">
              Mô tả chi tiết yêu cầu
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-xs leading-relaxed text-[#0C1B14]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0C1B14]">
                Loại không gian làm việc
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TaskType)}
                className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-xs font-medium text-[#0C1B14]"
              >
                <option value="image">Chỉ Hình ảnh (Image Slots)</option>
                <option value="content">Chỉ Nội dung (Content Fields)</option>
                <option value="hybrid">Kết hợp (Cả Ảnh &amp; Nội dung)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0C1B14]">
                Hạn nộp dự kiến
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-xs text-[#0C1B14]"
              />
            </div>
          </div>

          {showSlots && (
            <div className="space-y-2.5 rounded-2xl border border-emerald-900/10 bg-[#F3FAF6] p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-[#0C1B14]">
                  Các khung tải ảnh ({slots.length})
                </h4>
                <button
                  type="button"
                  onClick={handleAddSlot}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F5E3C] px-2.5 py-1.5 text-[11px] font-semibold text-white"
                >
                  <Plus className="h-3 w-3" strokeWidth={1.6} />
                  <span>Thêm khung ảnh</span>
                </button>
              </div>
              {slots.map((slot, idx) => (
                <div
                  key={slot.id}
                  className="flex items-center gap-2 rounded-xl border border-emerald-900/10 bg-white p-2.5"
                >
                  <span className="text-xs font-semibold text-[#0F5E3C] tabular-nums">
                    #{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={slot.label}
                    onChange={(e) =>
                      setSlots((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    className="flex-1 rounded-lg border border-emerald-900/10 px-2.5 py-1.5 text-xs"
                    placeholder="Nhãn khung ảnh"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSlots((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="rounded-lg p-1.5 text-[#DC2626] hover:bg-red-50"
                    aria-label="Xóa khung ảnh"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {showFields && (
            <div className="space-y-2.5 rounded-2xl border border-emerald-900/10 bg-[#F3FAF6] p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-[#0C1B14]">
                  Các mục nội dung ({fields.length})
                </h4>
                <button
                  type="button"
                  onClick={handleAddField}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F5E3C] px-2.5 py-1.5 text-[11px] font-semibold text-white"
                >
                  <Plus className="h-3 w-3" strokeWidth={1.6} />
                  <span>Thêm mục nội dung</span>
                </button>
              </div>
              {fields.map((field, idx) => (
                <div
                  key={field.id}
                  className="flex items-center gap-2 rounded-xl border border-emerald-900/10 bg-white p-2.5"
                >
                  <span className="text-xs font-semibold text-[#0F5E3C] tabular-nums">
                    #{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={field.label}
                    onChange={(e) =>
                      setFields((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    className="flex-1 rounded-lg border border-emerald-900/10 px-2.5 py-1.5 text-xs"
                    placeholder="Tiêu đề mục nội dung"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setFields((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="rounded-lg p-1.5 text-[#DC2626] hover:bg-red-50"
                    aria-label="Xóa mục nội dung"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2.5 border-t border-emerald-900/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-emerald-900/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#465950]"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
            >
              <Save className="h-4 w-4" strokeWidth={1.6} />
              <span>{saving ? 'Đang lưu...' : 'Lưu cấu hình nhiệm vụ'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
