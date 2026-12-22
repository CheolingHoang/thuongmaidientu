import {
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Users
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  enterQuickDemoAsUid,
  fetchPublicMemberDirectory,
  signInPortal
} from '../../services/portalService';
import { BackendMode, PortalSurface } from '../../types/portal';
import { buildMemberPortalUrl } from '../../utils/routing';
import {
  MAIN_SITE_URL,
  PRESET_TEAM_ACCOUNTS
} from '../../utils/seedData';

interface LoginScreenProps {
  surface: PortalSurface;
  mode: BackendMode;
  onSwitchToDemoMode: () => void;
  onSessionSignedIn: (uid: string) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function LoginScreen({
  surface,
  mode,
  onSwitchToDemoMode,
  onSessionSignedIn,
  onNotify
}: LoginScreenProps) {
  const isAdminSurface = surface === 'admin';
  const [email, setEmail] = useState(
    isAdminSurface ? PRESET_TEAM_ACCOUNTS[0].email : ''
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [memberOptions, setMemberOptions] = useState(() =>
    PRESET_TEAM_ACCOUNTS.filter((acc) => acc.role === 'member').map((acc) => ({
      uid: acc.uid,
      name: acc.name,
      email: acc.email,
      mssv: acc.mssv
    }))
  );

  useEffect(() => {
    document.title = isAdminSurface
      ? 'Quản Trị Nhóm Trưởng — Nutifood GrowPLUS+ Đỏ | BKC'
      : 'Trang Thành Viên — Nhóm Nutifood GrowPLUS+ Đỏ | BKC';
    if (!isAdminSurface) {
      const params = new URLSearchParams(window.location.search);
      const prefilled = params.get('email');
      if (prefilled) {
        setEmail(prefilled);
      }
    }
  }, [isAdminSurface]);

  useEffect(() => {
    if (isAdminSurface) return undefined;
    let active = true;
    void fetchPublicMemberDirectory(mode).then((users) => {
      if (!active || users.length === 0) return;
      const members = users
        .filter((u) => u.role === 'member')
        .map((u) => ({ uid: u.uid, name: u.name, email: u.email, mssv: u.mssv }));
      if (members.length > 0) {
        setMemberOptions(members);
      }
    });
    return () => {
      active = false;
    };
  }, [isAdminSurface, mode]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    setLoading(true);
    try {
      const profile = await signInPortal(mode, email, password, surface);
      if (mode === 'demo' || mode === 'cloud') {
        onSessionSignedIn(profile.uid);
      }
      onNotify('success', `Chào mừng ${profile.name} đã vào không gian làm việc.`);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Email hoặc mật khẩu chưa đúng. Bạn kiểm tra lại giúp nhé.';
      setErrorText(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoEntry = (uid: string, name: string) => {
    onSwitchToDemoMode();
    enterQuickDemoAsUid(uid);
    onSessionSignedIn(uid);
    onNotify('success', `Bạn đang mở bản dùng thử với tài khoản ${name}.`);
  };

  return (
    <div className="flex min-h-screen flex-col justify-between px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`}
            alt="Nutifood"
            className="h-7 w-auto object-contain"
          />
          <span className="h-4 w-px bg-emerald-900/15" />
          <span className="text-xs font-semibold text-[#0F5E3C]">
            {isAdminSurface ? 'Trang Quản trị' : 'Trang Thành viên'}
          </span>
        </div>

        <a
          href={MAIN_SITE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-medium text-[#0F5E3C] shadow-sm transition-colors hover:bg-[#EAF5EE]"
        >
          <span>Trang báo cáo chính</span>
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
        </a>
      </div>

      <main className="mx-auto my-8 w-full max-w-md">
        <div className="portal-card-elevated rounded-3xl p-6 sm:p-8">
          <div className="space-y-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isAdminSurface
                  ? 'bg-[#0F5E3C] text-white'
                  : 'bg-[#EAF5EE] text-[#0F5E3C]'
              }`}
            >
              {isAdminSurface ? (
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.7} />
              ) : (
                <Users className="h-3.5 w-3.5" strokeWidth={1.7} />
              )}
              <span>
                {isAdminSurface
                  ? 'Khu vực Quản trị · Hoàng Trọng Tín'
                  : 'Trang dành riêng cho Thành viên'}
              </span>
            </span>

            <h1 className="text-2xl font-bold leading-snug text-[#0C1B14]">
              {isAdminSurface
                ? 'Bảng điều hành & Duyệt bài nhóm'
                : 'Chào mừng bạn đến với nhóm GrowPLUS+ Đỏ'}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              {isAdminSurface
                ? 'Đăng nhập tài khoản Nhóm trưởng để kiểm tra 9 đầu việc, phản hồi chỉnh sửa, mở khóa nhiệm vụ và xuất dữ liệu.'
                : 'Chọn tên của bạn hoặc nhập Email và Mật khẩu nhóm trưởng gửi qua Zalo để nhận nhiệm vụ và nộp bài nhé.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {!isAdminSurface && (
              <div>
                <label
                  htmlFor="member-picker"
                  className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
                >
                  Chọn nhanh tên của bạn
                </label>
                <select
                  id="member-picker"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorText(null);
                  }}
                  className="min-h-[48px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3.5 py-2.5 text-sm font-medium text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                >
                  <option value="">-- Bấm chọn tên thành viên --</option>
                  {memberOptions.map((member) => (
                    <option key={member.uid} value={member.email}>
                      {member.name} ({member.mssv})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
              >
                {isAdminSurface ? 'Email Nhóm trưởng' : 'Email thành viên'}
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  strokeWidth={1.6}
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    isAdminSurface
                      ? 'admin.tin@nutifood-bkc.vn'
                      : 'tv01@nutifood-bkc.vn'
                  }
                  className="min-h-[48px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] py-3 pl-10 pr-4 text-base text-[#0C1B14] transition-colors focus:border-[#0F5E3C] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold text-[#0C1B14]"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  strokeWidth={1.6}
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    isAdminSurface ? 'Nhập mật khẩu Nhóm trưởng' : 'Nhập mật khẩu được cấp'
                  }
                  className="min-h-[48px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] py-3 pl-10 pr-12 text-base text-[#0C1B14] transition-colors focus:border-[#0F5E3C] focus:bg-white focus:outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-[#0C1B14]"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>

            {errorText && (
              <div className="flex items-start gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-xs text-[#DC2626]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>{errorText}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F5E3C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#157347] disabled:opacity-60"
            >
              <span>
                {loading
                  ? 'Đang kiểm tra...'
                  : isAdminSurface
                    ? 'Đăng nhập Quản trị'
                    : 'Vào làm việc'}
              </span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </form>

          {isAdminSurface ? (
            <div className="mt-6 border-t border-emerald-900/10 pt-4 text-center">
              <a
                href={buildMemberPortalUrl()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5E3C] hover:underline"
              >
                <span>Bạn là thành viên? Mở Trang Thành viên</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          ) : mode === 'demo' ? (
            <div className="mt-6 space-y-2 border-t border-emerald-900/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  handleQuickDemoEntry(
                    PRESET_TEAM_ACCOUNTS[1].uid,
                    PRESET_TEAM_ACCOUNTS[1].name
                  )
                }
                className="min-h-[42px] w-full rounded-xl bg-[#F4FAF6] px-3 py-2 text-xs font-semibold text-[#0F5E3C] hover:bg-[#EAF5EE]"
              >
                Xem thử giao diện Thành viên (Bản offline)
              </button>
            </div>
          ) : null}
        </div>
      </main>

      <p className="mx-auto text-center text-xs text-slate-400">
        Cao đẳng Bách Khoa Sài Gòn (BKC) · Kế hoạch Nutifood GrowPLUS+ Đỏ
      </p>
    </div>
  );
}
