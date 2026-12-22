import {
  AlertCircle,
  AlertTriangle,
  KeyRound,
  Save,
  Trash2,
  X
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { deleteMemberAccount, updateMemberAccount } from '../../services/portalService';
import { BackendMode, UserProfile, UserRole } from '../../types/portal';

interface MemberEditModalProps {
  mode: BackendMode;
  member: UserProfile | null;
  currentUser: UserProfile;
  onClose: () => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function MemberEditModal({
  mode,
  member,
  currentUser,
  onClose,
  onNotify
}: MemberEditModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mssv, setMssv] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('member');
  const [basePoints, setBasePoints] = useState('0');
  const [bonusPoints, setBonusPoints] = useState('0');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    if (!member) return;
    setName(member.name);
    setEmail(member.email);
    setMssv(member.mssv);
    setPhone(member.phone);
    setRole(member.role);
    setBasePoints(String(member.basePoints ?? 0));
    setBonusPoints(String(member.bonusPoints ?? 0));
    setNewPassword('');
    setConfirmDelete(false);
    setErrorText(null);
  }, [member]);

  if (!member) return null;

  const isSelf = member.uid === currentUser.uid;
  const isFirebaseMode = mode === 'firebase';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    if (!name.trim()) {
      setErrorText('Họ và tên không được để trống.');
      return;
    }
    if (!isFirebaseMode && newPassword.trim().length > 0 && newPassword.trim().length < 4) {
      setErrorText('Mật khẩu mới phải có ít nhất 4 ký tự.');
      return;
    }
    setSaving(true);
    try {
      await updateMemberAccount(mode, member.uid, {
        name: name.trim(),
        email: email.trim(),
        mssv: mssv.trim(),
        phone: phone.trim(),
        role,
        basePoints: Math.max(0, Number(basePoints) || 0),
        bonusPoints: Math.min(20, Math.max(0, Number(bonusPoints) || 0)),
        newPassword: !isFirebaseMode && newPassword.trim() ? newPassword.trim() : undefined
      });
      onNotify('success', `Đã cập nhật thông tin tài khoản ${name.trim()}.`);
      onClose();
    } catch (err) {
      setErrorText(
        err instanceof Error ? err.message : 'Chưa lưu được thay đổi tài khoản.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (isSelf) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setErrorText(null);
    setDeleting(true);
    try {
      await deleteMemberAccount(mode, member.uid);
      onNotify('success', `Đã xóa tài khoản ${member.name}.`);
      onClose();
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : 'Chưa xóa được tài khoản.');
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Chỉnh sửa tài khoản ${member.name}`}
    >
      <div className="portal-card-elevated max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0C1B14]">
              Chỉnh sửa tài khoản thành viên
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Cập nhật tên hiển thị, email, MSSV, vai trò, điểm và mật khẩu.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#0C1B14]"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs sm:col-span-2">
              <span className="font-semibold text-[#0C1B14]">Họ và tên</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs sm:col-span-2">
              <span className="font-semibold text-[#0C1B14]">Email đăng nhập</span>
              <input
                type="email"
                required
                disabled={isFirebaseMode}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#0C1B14]">MSSV</span>
              <input
                type="text"
                value={mssv}
                onChange={(e) => setMssv(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#0C1B14]">Số Zalo / SĐT</span>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#0C1B14]">Vai trò</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value === 'admin' ? 'admin' : 'member')}
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              >
                <option value="member">Thành viên</option>
                <option value="admin">Nhóm trưởng (Admin)</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-[#0C1B14]">Điểm nền tảng</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={basePoints}
                  onChange={(e) => setBasePoints(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm font-semibold text-[#0C1B14] tabular-nums focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-[#0C1B14]">Thưởng thêm</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={bonusPoints}
                  onChange={(e) => setBonusPoints(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm font-semibold text-[#0F5E3C] tabular-nums focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="space-y-1 text-xs sm:col-span-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0C1B14]">
                <KeyRound className="h-3.5 w-3.5 text-[#0F5E3C]" strokeWidth={1.6} />
                <span>Đặt mật khẩu mới (tùy chọn)</span>
              </span>
              <input
                type="text"
                disabled={isFirebaseMode}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Để trống nếu giữ mật khẩu cũ"
                className="min-h-[42px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </label>
          </div>

          {isFirebaseMode && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-800">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              <span>
                Đang dùng Firebase: bạn có thể cập nhật họ tên, MSSV, SĐT, vai trò và điểm trực tiếp trên Firestore. Đổi email hoặc mật khẩu đăng nhập cần thực hiện trong Firebase Console.
              </span>
            </div>
          )}

          {errorText && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-[#DC2626]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>{errorText}</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 border-t border-emerald-900/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {!isSelf && (
                <button
                  type="button"
                  disabled={deleting || saving}
                  onClick={() => void handleDelete()}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                    confirmDelete
                      ? 'bg-[#DC2626] text-white hover:bg-red-700'
                      : 'bg-red-50 text-[#DC2626] hover:bg-red-100'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>
                    {deleting
                      ? 'Đang xóa...'
                      : confirmDelete
                        ? 'Xác nhận xóa tài khoản'
                        : 'Xóa tài khoản'}
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-slate-100 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving || deleting}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
