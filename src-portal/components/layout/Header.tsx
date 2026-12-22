import {
  ClipboardCheck,
  ExternalLink,
  Globe,
  LayoutGrid,
  LogOut,
  PieChart,
  ShieldCheck,
  Users
} from 'lucide-react';
import { PortalSurface, PortalTab, UserProfile } from '../../types/portal';
import { MAIN_SITE_URL } from '../../utils/seedData';
import { AvatarBadge } from '../common/StatusBadges';

interface HeaderProps {
  surface: PortalSurface;
  currentUser: UserProfile;
  activeTab: PortalTab;
  onChangeTab: (tab: PortalTab) => void;
  onEditProfile: () => void;
  onSignOut: () => void;
}

export function Header({
  surface,
  currentUser,
  activeTab,
  onChangeTab,
  onEditProfile,
  onSignOut
}: HeaderProps) {
  const isLeader = surface === 'admin' && currentUser.role === 'admin';

  const navItems: Array<{
    id: PortalTab;
    label: string;
    shortLabel: string;
    icon: typeof ClipboardCheck;
  }> = isLeader
    ? [
        { id: 'admin_tasks', label: 'Duyệt bài (9 việc)', shortLabel: 'Duyệt bài', icon: ShieldCheck },
        { id: 'admin_site', label: 'Trang chính', shortLabel: 'Trang chính', icon: Globe },
        { id: 'contributions', label: 'Đóng góp', shortLabel: 'Đóng góp', icon: PieChart },
        { id: 'admin_members', label: 'Thành viên & Dữ liệu', shortLabel: 'Thành viên', icon: Users }
      ]
    : [
        { id: 'my_work', label: 'Việc của tôi', shortLabel: 'Việc của tôi', icon: ClipboardCheck },
        { id: 'team_tasks', label: 'Cả nhóm (9 việc)', shortLabel: 'Cả nhóm', icon: LayoutGrid },
        { id: 'contributions', label: 'Đóng góp', shortLabel: 'Đóng góp', icon: PieChart }
      ];

  return (
    <header className="portal-header-glass sticky top-0 z-40">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onChangeTab(isLeader ? 'admin_tasks' : 'my_work')}
            className="flex min-w-0 items-center gap-2 text-left"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/nutifood-logo-sm.webp`}
              alt="Nutifood"
              className="h-6 w-auto shrink-0 object-contain sm:h-7"
            />
            <span className="hidden h-4 w-px bg-emerald-900/15 sm:inline-block" />
            <span className="hidden truncate text-sm font-semibold text-[#0C1B14] sm:inline-block">
              GrowPLUS+ Đỏ
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={onEditProfile}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F4FAF6] py-1 pl-1 pr-2.5 text-xs font-medium text-[#0C1B14]"
              aria-label="Sửa thông tin cá nhân"
            >
              <AvatarBadge
                name={currentUser.name}
                avatarUrl={currentUser.avatarUrl}
                size="sm"
                isAdmin={isLeader}
              />
              <span className="max-w-[110px] truncate">{currentUser.name}</span>
            </button>

            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0F5E3C] shadow-sm"
              aria-label="Xem trang báo cáo chính"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
            </a>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600"
              aria-label="Thoát"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Điều hướng chính"
          className={`no-scrollbar grid gap-1 rounded-full bg-[#F4FAF6] p-1 md:flex md:items-center ${
            isLeader ? 'grid-cols-4' : 'grid-cols-3'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTab(item.id)}
                className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all sm:px-3.5 ${
                  isActive
                    ? 'bg-[#0F5E3C] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-[#0C1B14]'
                }`}
              >
                <Icon className="hidden h-3.5 w-3.5 sm:inline-block" strokeWidth={1.6} />
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={MAIN_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0F5E3C] shadow-sm transition-colors hover:bg-[#EAF5EE]"
          >
            <span>Trang báo cáo</span>
            <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
          </a>

          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center gap-2 rounded-full bg-[#F4FAF6] py-1 pl-1 pr-3 text-xs font-medium text-[#0C1B14] transition-colors hover:bg-[#EAF5EE]"
            title="Nhấn để cập nhật họ tên, MSSV, số Zalo"
          >
            <AvatarBadge
              name={currentUser.name}
              avatarUrl={currentUser.avatarUrl}
              size="sm"
              isAdmin={isLeader}
            />
            <span className="max-w-[120px] truncate">{currentUser.name}</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-red-50 hover:text-[#DC2626]"
            title="Đăng xuất"
            aria-label="Thoát"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </header>
  );
}
