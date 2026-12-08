import {
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import { useState } from 'react';
import { seedFullTeamAndTasks } from '../../services/portalService';
import { BackendMode } from '../../types/portal';
import { DEFAULT_TEAM_PASSWORD, PRESET_TEAM_ACCOUNTS } from '../../utils/seedData';

interface SeedAccountsModalProps {
  isOpen: boolean;
  mode: BackendMode;
  isFirebaseConfigured: boolean;
  onClose: () => void;
  onSelectCredential: (email: string, password: string) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export function SeedAccountsModal({
  isOpen,
  mode,
  isFirebaseConfigured,
  onClose,
  onSelectCredential,
  onNotify
}: SeedAccountsModalProps) {
  const [seeding, setSeeding] = useState(false);
  const [adminPassword, setAdminPassword] = useState(DEFAULT_TEAM_PASSWORD);
  const [seedSummary, setSeedSummary] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRunSeed = async () => {
    setSeeding(true);
    setSeedSummary(null);
    try {
      const result = await seedFullTeamAndTasks(mode, {
        adminEmail: PRESET_TEAM_ACCOUNTS[0].email,
        adminPassword
      });
      const text =
        mode === 'firebase' && isFirebaseConfigured
          ? `Đã tạo ${result.createdAccounts} tài khoản và ${result.seededTasks} phần việc cho nhóm.`
          : 'Đã chuẩn bị xong danh sách 10 thành viên và 9 phần việc dùng thử.';
      setSeedSummary(text);
      onNotify('success', text);
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa tạo được danh sách tài khoản.'
      );
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B14]/40 p-4 backdrop-blur-sm">
      <div className="portal-card-elevated flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-emerald-900/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#0F5E3C]" strokeWidth={1.6} />
            <div>
              <h3 className="text-base font-semibold text-[#0C1B14]">
                Danh sách 10 tài khoản nhóm
              </h3>
              <p className="text-xs text-slate-500">
                Chọn 1 tài khoản để điền nhanh email và mật khẩu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="rounded-2xl bg-[#F4FAF6] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0C1B14]">
                  Khởi tạo dữ liệu nhóm lần đầu
                </p>
                <p className="text-xs text-slate-600">
                  Mật khẩu chung của cả nhóm: <span className="font-semibold text-[#0F5E3C]">{DEFAULT_TEAM_PASSWORD}</span>
                </p>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={handleRunSeed}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{seeding ? 'Đang khởi tạo...' : 'Tạo sẵn 10 tài khoản'}</span>
              </button>
            </div>

            {mode === 'firebase' && isFirebaseConfigured && (
              <div className="mt-3">
                <label className="mb-1 block text-[11px] font-medium text-slate-600">
                  Mật khẩu nhóm trưởng khi khởi tạo
                </label>
                <input
                  type="text"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full rounded-xl border border-emerald-900/10 bg-white px-3 py-2 text-xs text-[#0C1B14] sm:w-64"
                />
              </div>
            )}

            {seedSummary && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-medium text-[#0F5E3C]">
                <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>{seedSummary}</span>
              </div>
            )}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {PRESET_TEAM_ACCOUNTS.map((acc) => (
              <button
                key={acc.uid}
                type="button"
                onClick={() => {
                  onSelectCredential(acc.email, acc.password);
                  onClose();
                }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white p-3.5 text-left transition-colors hover:border-[#0F5E3C]/35 hover:bg-[#F4FAF6]"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-[#0C1B14]">
                      {acc.name}
                    </span>
                    {acc.role === 'admin' && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#0F5E3C] px-2 py-0.5 text-[10px] font-medium text-white">
                        <ShieldCheck className="h-2.5 w-2.5" strokeWidth={1.8} />
                        <span>Nhóm trưởng</span>
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-500">{acc.email}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#EAF5EE] px-2.5 py-1.5 text-[11px] font-semibold text-[#0F5E3C]">
                  <KeyRound className="h-3 w-3" strokeWidth={1.6} />
                  <span>Chọn</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
