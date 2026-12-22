import { AlertCircle, ArrowRight, CheckCircle2, LogOut, ShieldCheck, Users, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { SiteContentManagerView } from './components/admin/SiteContentManagerView';
import { LoginScreen } from './components/auth/LoginScreen';
import { ContributionChartView } from './components/contributions/ContributionChartView';
import { Header } from './components/layout/Header';
import { MemberJourneyView } from './components/member/MemberJourneyView';
import { EditProfileModal } from './components/profile/EditProfileModal';
import { TeamOverviewBoard } from './components/tasks/TeamOverviewBoard';
import { usePortalData } from './hooks/usePortalData';
import { signOutPortal } from './services/portalService';
import { PortalTab } from './types/portal';
import { buildAdminPortalUrl, buildMemberPortalUrl } from './utils/routing';

interface ToastMessage {
  id: number;
  type: 'success' | 'error';
  text: string;
}

export default function App() {
  const {
    surface,
    mode,
    authUid,
    authReady,
    currentUser,
    users,
    tasks,
    feedbacksByTask,
    contributions,
    scoringSettings,
    siteContent,
    dataError,
    switchToDemoMode,
    refreshSessionUid
  } = usePortalData();

  const [activeTab, setActiveTab] = useState<PortalTab>(() =>
    surface === 'admin' ? 'admin_tasks' : 'my_work'
  );
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (surface === 'admin') {
      document.title = 'Quản Trị Nhóm Trưởng — Nutifood GrowPLUS+ Đỏ | BKC';
    } else {
      document.title = 'Trang Thành Viên — Nhóm Nutifood GrowPLUS+ Đỏ | BKC';
    }
  }, [surface]);

  useEffect(() => {
    if (!currentUser) return;
    if (surface === 'admin') {
      if (activeTab === 'my_work' || activeTab === 'team_tasks') {
        setActiveTab('admin_tasks');
      }
    } else if (
      activeTab === 'admin_tasks' ||
      activeTab === 'admin_members' ||
      activeTab === 'admin_site'
    ) {
      setActiveTab('my_work');
    }
  }, [currentUser, activeTab, surface]);

  const handleSignOut = async () => {
    await signOutPortal(mode, surface);
    if (mode === 'demo' || mode === 'cloud') {
      refreshSessionUid(null);
    }
    setEditProfileOpen(false);
    setActiveTab(surface === 'admin' ? 'admin_tasks' : 'my_work');
    notify('success', 'Bạn đã thoát khỏi tài khoản.');
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="portal-card rounded-3xl px-8 py-6 text-center">
          <p className="text-sm font-semibold text-[#0F5E3C]">
            Đang tải không gian làm việc nhóm...
          </p>
        </div>
      </div>
    );
  }

  if (!authUid || !currentUser) {
    return (
      <>
        <LoginScreen
          surface={surface}
          mode={mode}
          onSwitchToDemoMode={switchToDemoMode}
          onSessionSignedIn={(uid) => refreshSessionUid(uid)}
          onNotify={notify}
        />
        {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
      </>
    );
  }

  if (surface === 'admin' && currentUser.role !== 'admin') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="portal-card-elevated w-full max-w-md rounded-3xl p-8 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5EE] text-[#0F5E3C]">
            <Users className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#0C1B14]">
            Đây là trang dành riêng cho Nhóm trưởng
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Bạn đang đăng nhập bằng tài khoản Thành viên ({currentUser.name}). Vui lòng mở Trang Thành viên để làm và nộp bài của bạn.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={buildMemberPortalUrl()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#157347]"
            >
              <span>Đi tới Trang Thành viên</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
              <span>Đăng xuất để đăng nhập tài khoản khác</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (surface === 'member' && currentUser.role === 'admin') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="portal-card-elevated w-full max-w-md rounded-3xl p-8 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F5E3C] text-white">
            <ShieldCheck className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#0C1B14]">
            Bạn đang dùng tài khoản Nhóm trưởng
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Đây là Trang Thành viên. Bạn có thể chuyển sang Trang Quản trị để duyệt bài hoặc đăng xuất để đăng nhập bằng tài khoản thành viên.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={buildAdminPortalUrl()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#157347]"
            >
              <span>Đi tới Trang Quản trị</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
              <span>Đăng xuất khỏi Trang Thành viên</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const assignedTask =
    tasks.find(
      (item) =>
        item.claimedBy === currentUser.uid || item.id === currentUser.claimedTaskId
    ) || null;

  const isLeaderSurface = surface === 'admin' && currentUser.role === 'admin';

  return (
    <div className="min-h-screen pb-14">
      <Header
        surface={surface}
        currentUser={currentUser}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onEditProfile={() => setEditProfileOpen(true)}
        onSignOut={() => void handleSignOut()}
      />

      <main className="mx-auto max-w-5xl space-y-8 px-4 pt-6 sm:px-6 sm:pt-8">
        {dataError && (
          <div className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs text-[#DC2626]">
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            <span>Mạng tạm gián đoạn: {dataError}</span>
          </div>
        )}

        {!isLeaderSurface && activeTab === 'my_work' && (
          <MemberJourneyView
            mode={mode}
            currentUser={currentUser}
            assignedTask={assignedTask}
            tasks={tasks}
            feedbacksByTask={feedbacksByTask}
            onGoToTeamBoard={() => setActiveTab('team_tasks')}
            onNotify={notify}
          />
        )}

        {!isLeaderSurface && activeTab === 'team_tasks' && (
          <TeamOverviewBoard
            mode={mode}
            tasks={tasks}
            users={users}
            currentUser={currentUser}
            feedbacksByTask={feedbacksByTask}
            onOpenMyWork={() => setActiveTab('my_work')}
            onNotify={notify}
          />
        )}

        {activeTab === 'contributions' && (
          <ContributionChartView
            contributions={contributions}
            currentUserId={currentUser.uid}
          />
        )}

        {isLeaderSurface && (activeTab === 'admin_tasks' || activeTab === 'admin_members') && (
          <AdminDashboardView
            section={activeTab === 'admin_members' ? 'members' : 'tasks'}
            mode={mode}
            currentUser={currentUser}
            users={users}
            tasks={tasks}
            feedbacksByTask={feedbacksByTask}
            scoringSettings={scoringSettings}
            contributions={contributions}
            onNotify={notify}
          />
        )}

        {isLeaderSurface && activeTab === 'admin_site' && (
          <SiteContentManagerView
            mode={mode}
            siteContent={siteContent}
            onNotify={notify}
          />
        )}
      </main>

      <EditProfileModal
        isOpen={editProfileOpen}
        mode={mode}
        user={currentUser}
        onClose={() => setEditProfileOpen(false)}
        onNotify={notify}
      />

      {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

function ToastBanner({
  toast,
  onClose
}: {
  toast: ToastMessage;
  onClose: () => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[80] flex justify-end sm:inset-x-auto sm:right-6 sm:bottom-6">
      <div
        className={`pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-medium shadow-lg ${
          toast.type === 'success'
            ? 'border border-emerald-200 bg-white text-[#0F5E3C]'
            : 'border border-red-200 bg-red-50 text-[#DC2626]'
        }`}
      >
        {toast.type === 'success' ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#157347]" strokeWidth={1.8} />
        ) : (
          <AlertCircle className="h-4 w-4 shrink-0 text-[#DC2626]" strokeWidth={1.8} />
        )}
        <span className="leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-1 rounded-lg p-1 hover:bg-black/5"
          aria-label="Đóng thông báo"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
