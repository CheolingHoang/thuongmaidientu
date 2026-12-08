import { TaskStatus, TaskType } from '../../types/portal';
import { getInitials } from '../../utils/formatters';

interface AvatarBadgeProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isAdmin?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<AvatarBadgeProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-xs',
  lg: 'h-12 w-12 text-sm',
  xl: 'h-16 w-16 text-lg'
};

export function AvatarBadge({
  name,
  avatarUrl,
  size = 'md',
  isAdmin = false
}: AvatarBadgeProps) {
  const sizeClass = SIZE_CLASSES[size];
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={`${sizeClass} shrink-0 rounded-full border border-emerald-900/10 object-cover`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full font-semibold tracking-tight ${
        isAdmin
          ? 'bg-[#0F5E3C] text-white'
          : 'border border-emerald-900/10 bg-[#EAF5EE] text-[#0F5E3C]'
      }`}
    >
      {getInitials(name)}
    </div>
  );
}

const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  available: {
    label: 'Còn trống',
    badgeClass: 'bg-emerald-50 text-[#0F5E3C]',
    dotClass: 'bg-[#157347]'
  },
  in_progress: {
    label: 'Đang làm',
    badgeClass: 'bg-slate-100 text-[#465950]',
    dotClass: 'bg-[#157347]'
  },
  submitted: {
    label: 'Chờ nhóm trưởng xem',
    badgeClass: 'bg-amber-50 text-[#B45309]',
    dotClass: 'bg-[#D97706]'
  },
  needs_revision: {
    label: 'Cần sửa thêm',
    badgeClass: 'bg-red-50 text-[#DC2626]',
    dotClass: 'bg-[#DC2626]'
  },
  approved: {
    label: 'Đã hoàn thành',
    badgeClass: 'bg-[#EAF5EE] text-[#0F5E3C]',
    dotClass: 'bg-[#0F5E3C]'
  }
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.available;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${cfg.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
      <span>{cfg.label}</span>
    </span>
  );
}

const TYPE_CONFIG: Record<TaskType, { label: string; className: string }> = {
  image: {
    label: 'Tải hình ảnh',
    className: 'bg-emerald-50 text-[#0F5E3C]'
  },
  content: {
    label: 'Viết nội dung',
    className: 'bg-teal-50 text-teal-800'
  },
  hybrid: {
    label: 'Ảnh & Nội dung',
    className: 'bg-amber-50 text-[#B45309]'
  }
};

export function TaskTypeBadge({ type }: { type: TaskType }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.content;
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}
