import { Camera, Link2, Loader2, Phone, Save, User, X } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  updateMemberProfile,
  uploadPortalImage
} from '../../services/portalService';
import { BackendMode, UserProfile } from '../../types/portal';
import { AvatarBadge } from '../common/StatusBadges';

interface EditProfileModalProps {
  isOpen: boolean;
  mode: BackendMode;
  user: UserProfile;
  onClose: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function EditProfileModal({
  isOpen,
  mode,
  user,
  onClose,
  onNotify
}: EditProfileModalProps) {
  const [name, setName] = useState(user.name);
  const [mssv, setMssv] = useState(user.mssv);
  const [phone, setPhone] = useState(user.phone);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName(user.name);
      setMssv(user.mssv);
      setPhone(user.phone);
      setAvatarUrl(user.avatarUrl);
      setUploadPct(null);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleAvatarFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('error', 'Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WEBP).');
      return;
    }
    setUploadPct(5);
    try {
      const path = `avatars/${user.uid}/avatar_${Date.now()}_${file.name}`;
      const uploaded = await uploadPortalImage(mode, path, file, (pct) => {
        setUploadPct(pct);
      });
      setAvatarUrl(uploaded.url);
      onNotify('success', 'Đã tải ảnh đại diện lên thành công.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Không thể tải ảnh đại diện lên.'
      );
    } finally {
      setUploadPct(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify('error', 'Họ và tên không được để trống.');
      return;
    }
    setSaving(true);
    try {
      await updateMemberProfile(
        mode,
        user.uid,
        {
          name: name.trim(),
          mssv: mssv.trim(),
          phone: phone.trim(),
          avatarUrl: avatarUrl.trim()
        },
        user.claimedTaskId
      );
      onNotify('success', 'Đã cập nhật hồ sơ cá nhân thành công.');
      onClose();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Không thể lưu hồ sơ cá nhân.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B14]/45 p-4 backdrop-blur-sm">
      <div className="portal-card-elevated w-full max-w-lg overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-emerald-900/10 bg-[#0F5E3C] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <User className="h-5 w-5 text-emerald-100" strokeWidth={1.6} />
            <h3 className="text-base font-semibold">Chỉnh sửa hồ sơ cá nhân</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-900/10 bg-[#F3FAF6] p-4 sm:flex-row">
            <AvatarBadge
              name={name || user.name}
              avatarUrl={avatarUrl}
              size="xl"
              isAdmin={user.role === 'admin'}
            />
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <p className="text-xs font-semibold text-[#0C1B14]">
                Ảnh đại diện thành viên
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#157347]">
                  {uploadPct !== null ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                  ) : (
                    <Camera className="h-3.5 w-3.5" strokeWidth={1.6} />
                  )}
                  <span>
                    {uploadPct !== null ? `Đang tải ${uploadPct}%` : 'Tải ảnh từ máy'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarFile}
                    className="hidden"
                  />
                </label>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl('')}
                    className="rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2]"
                  >
                    Xóa ảnh
                  </button>
                )}
              </div>
              {uploadPct !== null && (
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-100">
                  <div
                    className="h-full bg-[#0F5E3C] transition-all"
                    style={{ width: `${uploadPct}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-profile-name"
              className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
            >
              Họ và tên hiển thị
            </label>
            <input
              id="edit-profile-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-profile-mssv"
                className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
              >
                Mã số sinh viên (MSSV)
              </label>
              <input
                id="edit-profile-mssv"
                type="text"
                value={mssv}
                onChange={(e) => setMssv(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] px-3.5 py-2.5 text-sm text-[#0C1B14] tabular-nums focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="edit-profile-phone"
                className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
              >
                Số Zalo / Điện thoại
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7F75]"
                  strokeWidth={1.6}
                />
                <input
                  id="edit-profile-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] py-2.5 pl-9 pr-3.5 text-sm text-[#0C1B14] tabular-nums focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-profile-avatar-url"
              className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
            >
              Hoặc dán liên kết ảnh đại diện
            </label>
            <div className="relative">
              <Link2
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7F75]"
                strokeWidth={1.6}
              />
              <input
                id="edit-profile-avatar-url"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-emerald-900/15 bg-[#F9FCFA] py-2.5 pl-9 pr-3.5 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-emerald-900/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-emerald-900/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#465950] hover:bg-slate-50"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F5E3C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
            >
              <Save className="h-4 w-4" strokeWidth={1.6} />
              <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
