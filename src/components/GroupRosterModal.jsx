import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  ListChecks,
  PieChart,
  Sparkles,
  TrendingUp,
  Users,
  X
} from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';
import { formatDecimalVi } from '../utils/formatters';
import { useSiteContent } from '../context/SiteContentContext';
import {
  ACADEMIC_INFO,
  formatPercentVi,
  getInitials,
  getTaskStatusMeta,
  useTeamContributions
} from '../utils/teamPortalSync';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians)
  };
}

function describeDonutArc(cx, cy, innerRadius, outerRadius, startAngle, endAngle) {
  const sweep = Math.min(359.5, Math.max(0.5, endAngle - startAngle));
  const clampedEnd = startAngle + sweep;
  const outerStart = polarToCartesian(cx, cy, outerRadius, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, clampedEnd);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, clampedEnd);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);
  const largeArcFlag = sweep > 180 ? '1' : '0';

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z'
  ].join(' ');
}

const SOURCE_BADGES = {
  firebase: {
    label: 'Trực tiếp từ Firebase',
    badgeClass: 'border-white/30 bg-white/20 text-white'
  },
  cloud_portal: {
    label: 'Đồng bộ trực tiếp Cổng Nhiệm Vụ',
    badgeClass: 'border-white/30 bg-white/20 text-white'
  },
  local_portal: {
    label: 'Đồng bộ Portal nội bộ',
    badgeClass: 'border-white/30 bg-white/20 text-white'
  },
  fallback: {
    label: 'Danh sách chính thức 10 thành viên · Chế độ chỉ xem',
    badgeClass: 'border-white/25 bg-white/15 text-emerald-50'
  }
};

export default function GroupRosterModal({ isOpen, onClose }) {
  const content = useSiteContent();
  const academic = {
    school: content.academic?.school || ACADEMIC_INFO.school,
    faculty: content.academic?.faculty || ACADEMIC_INFO.faculty,
    subject: content.academic?.subject || ACADEMIC_INFO.subject,
    academicYear: content.academic?.academicYear || ACADEMIC_INFO.academicYear,
    classCode: content.academic?.classCode || '',
    groupName: content.academic?.groupName || '',
    lecturer: content.academic?.lecturer || ''
  };
  const reduce = useShouldReduceMotion();
  const { transition } = useMotionTokens();
  const overlayTransition = useTempoTransition(transition.overlay);
  const sheetInTransition = useTempoTransition(transition.sheet);
  const sheetOutTransition = useTempoTransition(transition.dismiss);

  const { members, totalTeamPoints, weights, source, loading } =
    useTeamContributions(isOpen);

  const [selectedUid, setSelectedUid] = useState(null);
  const [hoveredUid, setHoveredUid] = useState(null);
  const [expandedUid, setExpandedUid] = useState(null);
  const [expandAll, setExpandAll] = useState(false);
  const [mobileTab, setMobileTab] = useState('members');

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (members.length === 0) return;
    setSelectedUid((prev) =>
      prev && members.some((m) => m.uid === prev) ? prev : members[0].uid
    );
    setExpandedUid((prev) =>
      prev && members.some((m) => m.uid === prev) ? prev : members[0].uid
    );
  }, [members]);

  useEffect(() => {
    if (!isOpen) {
      setHoveredUid(null);
      setExpandAll(false);
      setMobileTab('members');
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusRaf = requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = Array.from(
            dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement;
          if (!dialogRef.current.contains(active)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
          }
          if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        cancelAnimationFrame(focusRaf);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const opener = previousFocusRef.current;
      previousFocusRef.current = null;
      if (opener && typeof opener.focus === 'function') {
        requestAnimationFrame(() => {
          opener.focus();
        });
      }
    }

    return undefined;
  }, [isOpen, onClose]);

  const donutSlices = useMemo(() => {
    let currentAngle = 0;
    return members.map((member) => {
      const fraction =
        totalTeamPoints > 0
          ? member.totalPoints / totalTeamPoints
          : 1 / Math.max(1, members.length);
      const sliceDeg = fraction * 360;
      const padDeg = Math.min(1.1, sliceDeg * 0.12);
      const startAngle = currentAngle + padDeg;
      const endAngle = currentAngle + sliceDeg - padDeg;
      currentAngle += sliceDeg;
      return {
        ...member,
        startAngle,
        endAngle
      };
    });
  }, [members, totalTeamPoints]);

  const activeUid = hoveredUid || selectedUid || members[0]?.uid || null;
  const activeMember =
    members.find((m) => m.uid === activeUid) || members[0] || null;
  const sourceBadge = SOURCE_BADGES[source] || SOURCE_BADGES.fallback;

  const selectMember = (uid) => {
    setSelectedUid(uid);
    setExpandedUid(uid);
    setMobileTab('members');
  };

  const toggleMemberCard = (uid) => {
    setSelectedUid(uid);
    if (expandAll) {
      setExpandAll(false);
      setExpandedUid(uid);
      return;
    }
    setExpandedUid((prev) => (prev === uid ? null : uid));
  };

  const shownTransform = 'translateX(0%)';
  const hiddenTransform = reduce ? shownTransform : 'translateX(100%)';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end">
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: overlayTransition
            }}
            exit={{
              opacity: 0,
              transition: overlayTransition
            }}
            className="fixed inset-0 bg-[#0C1B14]/45 sm:backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Bảng phân tích mức độ đóng góp và nhiệm vụ thành viên"
            initial={{ opacity: 0, transform: hiddenTransform }}
            animate={{
              opacity: 1,
              transform: shownTransform,
              transition: sheetInTransition
            }}
            exit={{
              opacity: 0,
              transform: hiddenTransform,
              transition: sheetOutTransition
            }}
            className="relative z-10 h-[100dvh] w-full max-w-4xl overflow-y-auto overscroll-contain border-l border-white/75 bg-[#F8FAF9] shadow-2xl"
          >
            <div
              className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-black/10 bg-[#136F43] px-4 pb-2.5 text-white sm:px-6 sm:pb-3.5"
              style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top))' }}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-emerald-100 sm:h-5 sm:w-5" strokeWidth={1.6} />
                <h3 className="truncate font-display text-[15px] font-semibold sm:text-base">
                  <span className="sm:hidden">Thành viên nhóm ({members.length})</span>
                  <span className="hidden sm:inline">Phân tích đóng góp &amp; Nhiệm vụ thành viên</span>
                </h3>
                <span
                  className={`hidden shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${sourceBadge.badgeClass}`}
                >
                  {loading ? 'Đang cập nhật dữ liệu...' : sourceBadge.label}
                </span>
              </div>
              <Button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </Button>
            </div>

            <div className="p-3.5 sm:p-6">
              <div className="mb-4 rounded-2xl border border-black/[0.08] bg-white p-3 shadow-sm sm:mb-5 sm:p-4">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-[#0C1B14]">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                    <span>Thông tin học phần</span>
                  </span>
                  <span className="truncate text-[10.5px] font-medium text-[#33453D] sm:hidden">
                    {loading ? 'Đang tải...' : 'Chế độ chỉ xem'}
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 sm:gap-2.5">
                  <div className="rounded-xl border border-black/[0.07] bg-[#F8FAF9] px-3 py-2">
                    <div className="text-[11px] text-[#33453D]">Đơn vị đào tạo</div>
                    <div className="mt-0.5 text-xs font-semibold leading-snug text-[#0C1B14]">
                      {academic.school} &middot; {academic.faculty}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/[0.07] bg-[#F8FAF9] px-3 py-2">
                    <div className="text-[11px] text-[#33453D]">Học phần &amp; Niên khóa</div>
                    <div className="mt-0.5 text-xs font-semibold leading-snug text-[#0C1B14]">
                      {academic.subject} &middot; {academic.academicYear}
                    </div>
                  </div>
                </div>
                {(academic.classCode || academic.groupName || academic.lecturer) && (
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#33453D]">
                    {academic.classCode && <span>Lớp: <strong className="text-[#0C1B14]">{academic.classCode}</strong></span>}
                    {academic.groupName && <span>Nhóm: <strong className="text-[#0C1B14]">{academic.groupName}</strong></span>}
                    {academic.lecturer && <span>GVHD: <strong className="text-[#0C1B14]">{academic.lecturer}</strong></span>}
                  </div>
                )}
              </div>

              <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-black/10 bg-white p-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTab('members')}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    mobileTab === 'members'
                      ? 'bg-[#136F43] text-white shadow-sm'
                      : 'text-[#33453D] hover:bg-black/[0.04]'
                  }`}
                >
                  <ListChecks className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Danh sách ({members.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('chart')}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    mobileTab === 'chart'
                      ? 'bg-[#136F43] text-white shadow-sm'
                      : 'text-[#33453D] hover:bg-black/[0.04]'
                  }`}
                >
                  <PieChart className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Biểu đồ đóng góp</span>
                </button>
              </div>

              <div className="grid gap-5 lg:grid-cols-12">
                <div className={`${mobileTab === 'chart' ? 'block' : 'hidden'} space-y-4 lg:col-span-5 lg:block`}>
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#0C1B14]">
                        <PieChart className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                        <span>Biểu đồ tỷ lệ đóng góp</span>
                      </div>
                      <span className="rounded-full bg-[#EAF5EF] px-2.5 py-1 text-[11px] font-semibold text-[#136F43] tabular-nums">
                        Tổng: {formatDecimalVi(totalTeamPoints, 1)} / {members.length * 10} điểm
                      </span>
                    </div>

                    <div className="relative mx-auto mt-4 flex h-[220px] w-[220px] items-center justify-center">
                      <svg
                        viewBox="0 0 210 210"
                        className="h-full w-full"
                        role="img"
                        aria-label={`Biểu đồ tròn tỷ lệ đóng góp ${members.length} thành viên`}
                      >
                        {donutSlices.map((slice) => {
                          const isSelected = activeUid === slice.uid;
                          const isDimmed = activeUid !== null && activeUid !== slice.uid;
                          const pathData = describeDonutArc(
                            105,
                            105,
                            isSelected ? 60 : 62,
                            isSelected ? 88 : 85,
                            slice.startAngle,
                            slice.endAngle
                          );
                          return (
                            <path
                              key={slice.uid}
                              d={pathData}
                              fill={slice.color}
                              stroke={isSelected ? '#0C1B14' : '#FFFFFF'}
                              strokeWidth={isSelected ? 1.8 : 1}
                              role="button"
                              tabIndex={0}
                              aria-pressed={selectedUid === slice.uid}
                              aria-label={`${slice.name}: ${formatDecimalVi(slice.totalPoints, 1)} / 10 điểm, ${formatPercentVi(slice.percentage)}`}
                              className="cursor-pointer focus:outline-none"
                              style={{
                                opacity: isDimmed ? 0.42 : 1,
                                transition: 'opacity 180ms ease'
                              }}
                              onPointerEnter={(e) => {
                                if (e.pointerType === 'mouse') setHoveredUid(slice.uid);
                              }}
                              onPointerLeave={(e) => {
                                if (e.pointerType === 'mouse') setHoveredUid(null);
                              }}
                              onClick={() => selectMember(slice.uid)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  selectMember(slice.uid);
                                }
                              }}
                            />
                          );
                        })}
                      </svg>

                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 text-center">
                        {activeMember && (
                          <>
                            <span className="max-w-[120px] truncate text-[11px] font-semibold text-[#33453D]">
                              {activeMember.name}
                            </span>
                            <span className="mt-0.5 font-display text-2xl font-semibold text-[#136F43] tabular-nums">
                              {formatDecimalVi(activeMember.totalPoints, 1)} / 10 đ
                            </span>
                            <span className="text-[11px] text-[#33453D] tabular-nums">
                              {formatPercentVi(activeMember.percentage)} &middot; {formatDecimalVi(totalTeamPoints, 1)}/{members.length * 10} đ
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-1.5 border-t border-black/10 pt-3 sm:grid-cols-2">
                      {members.map((member) => {
                        const isSelected = activeUid === member.uid;
                        return (
                          <button
                            key={member.uid}
                            type="button"
                            aria-pressed={selectedUid === member.uid}
                            onPointerEnter={(e) => {
                              if (e.pointerType === 'mouse') setHoveredUid(member.uid);
                            }}
                            onPointerLeave={(e) => {
                              if (e.pointerType === 'mouse') setHoveredUid(null);
                            }}
                            onClick={() => selectMember(member.uid)}
                            className={`flex min-h-[44px] min-w-0 items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors sm:min-h-[36px] ${
                              isSelected
                                ? 'bg-[#EAF5EF] font-semibold text-[#136F43]'
                                : 'text-[#0C1B14] hover:bg-black/[0.04]'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: member.color }}
                              />
                              <span className="truncate">{member.name}</span>
                            </span>
                            <span className="shrink-0 font-semibold text-[#136F43] tabular-nums">
                              {formatPercentVi(member.percentage)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#136F43]/15 bg-[#F4FAF6] p-4 text-xs text-[#33453D]">
                    <div className="flex items-center gap-2 font-semibold text-[#0C1B14]">
                      <TrendingUp className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                      <span>Thang điểm 10 / người &middot; Tổng {members.length * 10} điểm</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed tabular-nums">
                      Điểm cá nhân (tối đa 10 đ) = Nhận NV (1) + Hạng mục (4) + Duyệt bài (3) + Góp ý/Sửa (1) + Thưởng (1)
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] tabular-nums">
                      <span className="rounded-full border border-[#136F43]/15 bg-white px-2.5 py-1 text-[#0C1B14]">
                        Nhận NV +{formatDecimalVi(weights.taskClaimed, 1)}
                      </span>
                      <span className="rounded-full border border-[#136F43]/15 bg-white px-2.5 py-1 text-[#0C1B14]">
                        Hạng mục +{formatDecimalVi(weights.submissionItem, 1)}
                      </span>
                      <span className="rounded-full border border-[#136F43]/15 bg-white px-2.5 py-1 text-[#0C1B14]">
                        Duyệt bài +{formatDecimalVi(weights.taskApproved, 1)}
                      </span>
                      <span className="rounded-full border border-[#136F43]/15 bg-white px-2.5 py-1 text-[#0C1B14]">
                        Góp ý +{formatDecimalVi(weights.feedbackReply, 1)}
                      </span>
                      <span className="rounded-full border border-[#136F43]/15 bg-white px-2.5 py-1 text-[#0C1B14]">
                        Sửa xong +{formatDecimalVi(weights.revisionResolved, 1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`${mobileTab === 'members' ? 'block' : 'hidden'} lg:col-span-7 lg:block`}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ListChecks className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                      <h4 className="font-display text-sm font-semibold text-[#0C1B14] tabular-nums">
                        Danh sách thành viên &amp; Nhiệm vụ ({members.length})
                      </h4>
                    </div>
                    <Button
                      type="button"
                      onClick={() => setExpandAll((prev) => !prev)}
                      className="liquid-glass-pill inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#136F43] transition-colors hover:bg-[#EAF5EF] sm:min-h-[36px]"
                    >
                      <span>{expandAll ? 'Thu gọn danh sách' : 'Mở chi tiết tất cả'}</span>
                    </Button>
                  </div>

                  <div className="space-y-2.5">
                    {members.map((member, index) => {
                      const isExpanded = expandAll || expandedUid === member.uid;
                      const isSelected = selectedUid === member.uid;
                      const statusMeta = getTaskStatusMeta(member.taskStatus);
                      const barScale = Math.min(1, Math.max(0.04, member.totalPoints / 10));

                      return (
                        <div
                          key={member.uid}
                          className={`overflow-hidden rounded-2xl border transition-colors ${
                            isSelected
                              ? 'border-[#136F43]/35 bg-[#F5FBF7]'
                              : 'border-black/10 bg-white'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleMemberCard(member.uid)}
                            aria-expanded={isExpanded}
                            className="flex min-h-[44px] w-full items-start justify-between gap-3 p-3.5 text-left sm:p-4"
                          >
                            <div className="flex min-w-0 flex-1 items-start gap-3">
                              <span
                                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white tabular-nums"
                                style={{ backgroundColor: member.color }}
                              >
                                {String(index + 1).padStart(2, '0')}
                              </span>

                              {member.avatarUrl ? (
                                <img
                                  src={member.avatarUrl}
                                  alt={member.name}
                                  width={36}
                                  height={36}
                                  className="mt-0.5 hidden h-9 w-9 shrink-0 rounded-full object-cover sm:block"
                                />
                              ) : (
                                <span className="mt-0.5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-xs font-semibold text-[#136F43] sm:inline-flex">
                                  {getInitials(member.name)}
                                </span>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-sm font-semibold text-[#0C1B14]">
                                    {member.name}
                                  </span>
                                  <span className="text-[11px] text-[#33453D] tabular-nums">
                                    MSSV: {member.mssv}
                                  </span>
                                </div>

                                <div className="mt-0.5 text-xs text-[#33453D]">
                                  {member.roleLabel}
                                </div>

                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                  <span className="rounded-md bg-black/[0.05] px-2 py-0.5 text-[11px] font-semibold text-[#0C1B14] tabular-nums">
                                    {member.taskCode}
                                  </span>
                                  <span className="text-xs font-semibold text-[#0C1B14]">
                                    {member.taskTitle}
                                  </span>
                                  <span
                                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusMeta.badgeClass}`}
                                  >
                                    {statusMeta.label}
                                  </span>
                                </div>

                                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
                                  <div
                                    className="h-full w-full origin-left rounded-full transition-transform duration-300"
                                    style={{
                                      backgroundColor: member.color,
                                      transform: `scaleX(${barScale})`
                                    }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2 pt-0.5">
                              <div className="text-right">
                                <div className="whitespace-nowrap text-sm font-semibold text-[#136F43] tabular-nums">
                                  {formatDecimalVi(member.totalPoints, 1)} / 10 đ
                                </div>
                                <div className="text-xs text-[#33453D] tabular-nums">
                                  {formatPercentVi(member.percentage)}
                                </div>
                              </div>
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4 text-[#136F43]" strokeWidth={1.6} />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-[#33453D]" strokeWidth={1.6} />
                              )}
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-black/10 bg-white/85 px-4 py-3.5 text-xs">
                              <p className="leading-relaxed text-[#33453D]">
                                {member.taskDescription}
                              </p>

                              {member.deliverableLabels.length > 0 && (
                                <div className="mt-3 rounded-xl border border-black/[0.08] bg-[#F8FCF9] p-3">
                                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-semibold text-[#0C1B14]">
                                      Hạng mục bàn giao phụ trách
                                    </span>
                                    <span className="rounded-full bg-[#EAF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#136F43] tabular-nums">
                                      Hoàn thành {member.completedDeliverables}/
                                      {member.totalDeliverables}
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5">
                                    {member.deliverableLabels.map((label) => (
                                      <li
                                        key={label}
                                        className="flex items-start gap-2 text-[#0C1B14]"
                                      >
                                        <CheckCircle2
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#136F43]"
                                          strokeWidth={1.7}
                                        />
                                        <span>{label}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-white px-3 py-2">
                                  <span className="text-[#33453D]">1. Nền tảng / Điều phối</span>
                                  <span className="font-semibold text-[#0C1B14] tabular-nums">
                                    +{formatDecimalVi(member.baseCredit, 1)} đ
                                  </span>
                                </div>
                                <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-white px-3 py-2">
                                  <span className="text-[#33453D]">2. Tiến độ &amp; Duyệt bài</span>
                                  <span className="font-semibold text-[#0C1B14] tabular-nums">
                                    +
                                    {formatDecimalVi(
                                      member.taskClaimPoints +
                                        member.submissionPoints +
                                        member.approvalPoints,
                                      1
                                    )}{' '}
                                    đ
                                  </span>
                                </div>
                                <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-white px-3 py-2">
                                  <span className="text-[#33453D]">
                                    3. Phản hồi ({member.feedbackReplyCount}) &amp; Sửa (
                                    {member.resolvedRevisionCount})
                                  </span>
                                  <span className="font-semibold text-[#0C1B14] tabular-nums">
                                    +{formatDecimalVi(member.feedbackPoints + member.revisionPoints, 1)} đ
                                  </span>
                                </div>
                                <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-white px-3 py-2">
                                  <span className="inline-flex items-center gap-1 text-[#33453D]">
                                    <Sparkles className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={1.6} />
                                    <span>4. Điểm thưởng đánh giá</span>
                                  </span>
                                  <span className="font-semibold text-[#136F43] tabular-nums">
                                    +{formatDecimalVi(member.bonusPoints, 1)} đ
                                  </span>
                                </div>
                              </div>

                              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#EAF5EF] px-3 py-2 font-semibold text-[#136F43]">
                                <span className="inline-flex items-center gap-1.5">
                                  <Award className="h-3.5 w-3.5" strokeWidth={1.6} />
                                  <span>Tổng điểm quy đổi</span>
                                </span>
                                <span className="tabular-nums">
                                  {formatDecimalVi(member.totalPoints, 1)} / 10 điểm (
                                  {formatPercentVi(member.percentage)})
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-white px-4 pt-3.5 sm:px-6"
              style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
            >
              <span className="text-xs text-[#33453D]">
                Trang thông tin chỉ xem &middot; Dữ liệu đóng góp được quản lý từ Cổng Nhiệm Vụ Nhóm
              </span>
              <Button
                type="button"
                onClick={onClose}
                className="liquid-glass-btn-primary inline-flex min-h-[42px] items-center justify-center rounded-full px-5 py-2 text-xs font-semibold text-white sm:min-h-[38px]"
              >
                Đóng cửa sổ
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
