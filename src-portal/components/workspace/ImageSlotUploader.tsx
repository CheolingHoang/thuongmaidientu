import {
  CheckCircle2,
  ChevronDown,
  Image as ImageIcon,
  Link2,
  Loader2,
  Maximize2,
  RefreshCw,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import { ChangeEvent, DragEvent, useState } from 'react';
import {
  deletePortalStorageFile,
  uploadPortalImage
} from '../../services/portalService';
import {
  BackendMode,
  SubmittedImage,
  TaskSlot,
  UserProfile
} from '../../types/portal';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

interface ImageSlotUploaderProps {
  mode: BackendMode;
  taskId: string;
  slots: TaskSlot[];
  images: Record<string, SubmittedImage>;
  canEdit: boolean;
  currentUser: UserProfile;
  onChangeImages: (next: Record<string, SubmittedImage>, saveNow?: boolean) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function ImageSlotUploader({
  mode,
  taskId,
  slots,
  images,
  canEdit,
  currentUser,
  onChangeImages,
  onNotify
}: ImageSlotUploaderProps) {
  const [progressBySlot, setProgressBySlot] = useState<Record<string, number>>({});
  const [urlDraftBySlot, setUrlDraftBySlot] = useState<Record<string, string>>({});
  const [showLinkInput, setShowLinkInput] = useState<Record<string, boolean>>({});
  const [dragOverSlot, setDragOverSlot] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<{
    url: string;
    label: string;
  } | null>(null);

  const uploadedCount = slots.filter((slot) => Boolean(images[slot.id]?.url)).length;

  const handleUploadFile = async (slot: TaskSlot, file: File) => {
    if (!canEdit) return;
    if (!file.type.startsWith('image/')) {
      onNotify(
        'error',
        'Tệp này không phải hình ảnh. Bạn chọn ảnh JPG hoặc PNG giúp nhé.'
      );
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      onNotify(
        'error',
        'Tệp ảnh này lớn hơn 10MB. Bạn chọn ảnh nhẹ hơn để tải lên nhanh nhé.'
      );
      return;
    }

    setProgressBySlot((prev) => ({ ...prev, [slot.id]: 10 }));
    try {
      const storagePath = `tasks/${taskId}/${slot.id}_${Date.now()}_${file.name}`;
      const uploaded = await uploadPortalImage(mode, storagePath, file, (pct) => {
        setProgressBySlot((prev) => ({ ...prev, [slot.id]: pct }));
      });
      const prevEntry = images[slot.id];
      const nextEntry: SubmittedImage = {
        url: uploaded.url,
        storagePath: uploaded.storagePath,
        externalUrl: '',
        caption: prevEntry?.caption || '',
        fileName: file.name,
        uploadedAt: new Date().toISOString(),
        uploadedBy: currentUser.name
      };
      onChangeImages(
        {
          ...images,
          [slot.id]: nextEntry
        },
        true
      );
      onNotify('success', `Đã tải lên "${slot.label}".`);
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error
          ? err.message
          : 'Không tải ảnh lên được lúc này. Bạn thử lại nhé.'
      );
    } finally {
      setProgressBySlot((prev) => {
        const clone = { ...prev };
        delete clone[slot.id];
        return clone;
      });
    }
  };

  const handleFileChange = (slot: TaskSlot, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleUploadFile(slot, file);
    }
    e.target.value = '';
  };

  const handleDrop = (slot: TaskSlot, e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOverSlot(null);
    if (!canEdit) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleUploadFile(slot, file);
    }
  };

  const handleApplyExternalUrl = (slot: TaskSlot) => {
    if (!canEdit) return;
    const raw = (urlDraftBySlot[slot.id] || '').trim();
    if (!raw) return;
    if (!/^https?:\/\//i.test(raw)) {
      onNotify('error', 'Đường dẫn ảnh cần bắt đầu bằng http:// hoặc https://.');
      return;
    }
    const prevEntry = images[slot.id];
    onChangeImages(
      {
        ...images,
        [slot.id]: {
          url: raw,
          storagePath: '',
          externalUrl: raw,
          caption: prevEntry?.caption || '',
          fileName: 'Ảnh từ đường dẫn',
          uploadedAt: new Date().toISOString(),
          uploadedBy: currentUser.name
        }
      },
      true
    );
    setUrlDraftBySlot((prev) => ({ ...prev, [slot.id]: '' }));
    setShowLinkInput((prev) => ({ ...prev, [slot.id]: false }));
    onNotify('success', `Đã gắn ảnh cho "${slot.label}".`);
  };

  const handleRemoveImage = async (slot: TaskSlot) => {
    if (!canEdit) return;
    const existing = images[slot.id];
    if (existing?.storagePath) {
      await deletePortalStorageFile(mode, existing.storagePath);
    }
    const next = { ...images };
    delete next[slot.id];
    onChangeImages(next, true);
    onNotify('success', `Đã xóa ảnh ở mục "${slot.label}".`);
  };

  const handleCaptionChange = (slotId: string, caption: string) => {
    if (!canEdit) return;
    const existing = images[slotId] || {
      url: '',
      storagePath: '',
      externalUrl: '',
      caption: '',
      fileName: '',
      uploadedAt: '',
      uploadedBy: currentUser.name
    };
    onChangeImages(
      {
        ...images,
        [slotId]: {
          ...existing,
          caption
        }
      },
      false
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#0C1B14]">
          Danh sách ảnh cần nộp
        </h3>
        <span className="rounded-full bg-[#EAF5EE] px-3 py-1 text-xs font-semibold text-[#0F5E3C] tabular-nums">
          Đã tải {uploadedCount}/{slots.length} ảnh
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {slots.map((slot) => {
          const entry = images[slot.id];
          const hasImage = Boolean(entry && entry.url);
          const pct = progressBySlot[slot.id];
          const isUploading = typeof pct === 'number';
          const isDragOver = dragOverSlot === slot.id;
          const isLinkOpen = Boolean(showLinkInput[slot.id]);

          return (
            <div
              key={slot.id}
              onDragOver={(e) => {
                e.preventDefault();
                if (canEdit) setDragOverSlot(slot.id);
              }}
              onDragLeave={() => setDragOverSlot(null)}
              onDrop={(e) => handleDrop(slot, e)}
              className={`portal-card flex flex-col justify-between rounded-3xl p-5 transition-colors sm:p-6 ${
                isDragOver ? 'ring-2 ring-[#0F5E3C] bg-[#F4FAF6]' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold leading-snug text-[#0C1B14]">
                    {slot.label}
                  </h4>
                  {hasImage && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EAF5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5E3C]">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>Đã tải</span>
                    </span>
                  )}
                </div>

                {slot.hint && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {slot.hint}
                  </p>
                )}

                <div className="mt-4">
                  {hasImage ? (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewImage({ url: entry.url, label: slot.label })
                        }
                        className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100"
                      >
                        <img
                          src={entry.url}
                          alt={slot.label}
                          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white">
                          <Maximize2 className="h-3 w-3" strokeWidth={1.6} />
                          <span>Phóng to</span>
                        </span>
                      </button>

                      {canEdit && (
                        <div className="flex items-center gap-2">
                          <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#F4FAF6] px-3 py-2 text-xs font-semibold text-[#0F5E3C] transition-colors hover:bg-[#EAF5EE]">
                            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Đổi ảnh</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(slot, e)}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => void handleRemoveImage(slot)}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-red-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Xóa</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex min-h-[164px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-900/20 bg-[#F9FCFA] p-5 text-center">
                      {isUploading ? (
                        <div className="w-full max-w-[210px] space-y-2.5">
                          <Loader2
                            className="mx-auto h-6 w-6 animate-spin text-[#0F5E3C]"
                            strokeWidth={1.6}
                          />
                          <p className="text-xs font-semibold text-[#0F5E3C] tabular-nums">
                            Đang tải ảnh lên ({pct}%)...
                          </p>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-100">
                            <div
                              className="h-full bg-[#0F5E3C] transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      ) : canEdit ? (
                        <label className="flex w-full cursor-pointer flex-col items-center justify-center gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF5EE] text-[#0F5E3C]">
                            <Upload className="h-5 w-5" strokeWidth={1.6} />
                          </span>
                          <span className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#157347]">
                            Chọn ảnh từ điện thoại / máy tính
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Hoặc kéo thả ảnh vào đây (dưới 10MB)
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(slot, e)}
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="space-y-1.5">
                          <ImageIcon
                            className="mx-auto h-7 w-7 text-slate-300"
                            strokeWidth={1.5}
                          />
                          <p className="text-xs text-slate-400">Chưa có ảnh tải lên</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {canEdit && (
                <div className="mt-4 space-y-2.5 border-t border-emerald-900/5 pt-3.5">
                  <input
                    type="text"
                    value={entry?.caption || ''}
                    onChange={(e) => handleCaptionChange(slot.id, e.target.value)}
                    placeholder="Ghi chú ngắn cho ảnh này (không bắt buộc)..."
                    className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2 text-xs text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowLinkInput((prev) => ({
                        ...prev,
                        [slot.id]: !isLinkOpen
                      }))
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#0F5E3C]"
                  >
                    <Link2 className="h-3 w-3" strokeWidth={1.6} />
                    <span>Hoặc dán link ảnh có sẵn</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${
                        isLinkOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>

                  {isLinkOpen && (
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={urlDraftBySlot[slot.id] || ''}
                        onChange={(e) =>
                          setUrlDraftBySlot((prev) => ({
                            ...prev,
                            [slot.id]: e.target.value
                          }))
                        }
                        placeholder="https://..."
                        className="min-h-[42px] flex-1 rounded-xl border border-emerald-900/10 bg-white px-3 py-2 text-xs text-[#0C1B14]"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyExternalUrl(slot)}
                        className="min-h-[42px] rounded-xl bg-[#EAF5EE] px-3.5 py-2 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100"
                      >
                        Dùng ảnh này
                      </button>
                    </div>
                  )}
                </div>
              )}

              {!canEdit && entry?.caption && (
                <p className="mt-3 rounded-xl bg-[#F4FAF6] px-3 py-2 text-xs text-slate-600">
                  {entry.caption}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-white p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-2">
              <p className="text-xs font-semibold text-[#0C1B14]">{previewImage.label}</p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
                aria-label="Đóng ảnh phóng to"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
            <img
              src={previewImage.url}
              alt={previewImage.label}
              className="max-h-[78vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
