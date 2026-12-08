import { CheckCircle2, FileText, Image as ImageIcon, X } from 'lucide-react';
import { PortalTask } from '../../types/portal';

interface ClaimConfirmModalProps {
  task: PortalTask | null;
  claiming: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ClaimConfirmModal({
  task,
  claiming,
  onCancel,
  onConfirm
}: ClaimConfirmModalProps) {
  if (!task) return null;

  const isImageTask = task.type === 'image';
  const count = isImageTask
    ? task.slots.length
    : task.type === 'content'
      ? task.fields.length
      : task.slots.length + task.fields.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B14]/40 p-4 backdrop-blur-sm">
      <div className="portal-card-elevated w-full max-w-md overflow-hidden rounded-3xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5EE] text-[#0F5E3C]">
            {isImageTask ? (
              <ImageIcon className="h-5 w-5" strokeWidth={1.7} />
            ) : (
              <FileText className="h-5 w-5" strokeWidth={1.7} />
            )}
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={claiming}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <h3 className="mt-4 text-xl font-bold text-[#0C1B14]">
          Bạn muốn nhận nhiệm vụ này nhé?
        </h3>

        <div className="mt-4 rounded-2xl bg-[#F4FAF6] p-4">
          <p className="text-sm font-semibold text-[#0C1B14]">{task.title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {isImageTask
              ? `Ở phần việc này, bạn chỉ cần tải lên ${count} tấm ảnh theo gợi ý có sẵn.`
              : `Ở phần việc này, bạn chỉ cần viết ${count} mục nội dung ngắn theo gợi ý có sẵn.`}
          </p>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Sau khi đồng ý, hệ thống sẽ giữ riêng phần việc này cho bạn để không ai chọn trùng. Nếu lỡ chọn nhầm, bạn cứ nhắn nhóm trưởng Hoàng Trọng Tín đổi lại giúp nhé.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={claiming}
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            Xem lại việc khác
          </button>
          <button
            type="button"
            disabled={claiming}
            onClick={onConfirm}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F5E3C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.8} />
            <span>{claiming ? 'Đang giữ phần việc...' : 'Đồng ý nhận việc này'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
