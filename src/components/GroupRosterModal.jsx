import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GraduationCap, Plus, RotateCcw, Trash2, Users, X } from 'lucide-react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';
import { DEFAULT_GROUP_INFO } from '../data/planData';

const STORAGE_KEY = 'bkc_nutifood_roster_v1';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function GroupRosterModal({ isOpen, onClose }) {
  const reduce = useShouldReduceMotion();
  const { transition } = useMotionTokens();
  const overlayTransition = useTempoTransition(transition.overlay);
  const sheetInTransition = useTempoTransition(transition.sheet);
  const sheetOutTransition = useTempoTransition(transition.dismiss);

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);
  const didMountRef = useRef(false);

  const [groupInfo, setGroupInfo] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      return DEFAULT_GROUP_INFO;
    }
    return DEFAULT_GROUP_INFO;
  });

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(groupInfo));
    } catch {
      return;
    }
  }, [groupInfo]);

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

  const updateMeta = (field, value) => {
    setGroupInfo((prev) => ({ ...prev, [field]: value }));
  };

  const updateMember = (id, field, value) => {
    setGroupInfo((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    }));
  };

  const addMember = () => {
    const nextId =
      groupInfo.members.length > 0
        ? Math.max(...groupInfo.members.map((m) => m.id)) + 1
        : 1;
    setGroupInfo((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        {
          id: nextId,
          name: `Thành viên ${String(nextId).padStart(2, '0')}`,
          mssv: '2500XXXX',
          role: 'Thành viên hỗ trợ',
          tasks: 'Nhập nhiệm vụ phân công cụ thể'
        }
      ]
    }));
  };

  const removeMember = (id) => {
    setGroupInfo((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id)
    }));
  };

  const resetDefaults = () => {
    setGroupInfo(DEFAULT_GROUP_INFO);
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
            className="fixed inset-0 bg-[#0C1B14]/40 sm:backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Thông tin nhóm và phân công nhiệm vụ"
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
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/75 bg-white/85 shadow-2xl backdrop-blur-2xl"
          >
            <div
              className="flex items-center justify-between border-b border-black/10 bg-[#136F43] px-5 pb-4 text-white sm:px-6"
              style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 shrink-0 text-emerald-100" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-base font-semibold">
                    Thông tin nhóm &amp; phân công nhiệm vụ
                  </h3>
                  <p className="text-xs text-emerald-100">
                    Dữ liệu được tự động lưu trên trình duyệt khi trình chiếu
                  </p>
                </div>
              </div>
              <Button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <div className="liquid-glass-surface mb-6 rounded-2xl p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#0C1B14]">
                  <GraduationCap className="h-4 w-4 text-[#136F43]" strokeWidth={1.5} />
                  <span>Thông tin học phần</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 block text-xs text-[#465950]">
                      Trường / Khoa
                    </div>
                    <div className="flex min-h-[44px] items-center rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-xs font-semibold text-[#0C1B14] sm:min-h-0">
                      {groupInfo.school} &middot; {groupInfo.faculty}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="roster-group-name"
                      className="mb-1 block text-xs text-[#465950]"
                    >
                      Tên Nhóm
                    </label>
                    <input
                      id="roster-group-name"
                      type="text"
                      value={groupInfo.groupName}
                      onChange={(e) => updateMeta('groupName', e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-base font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="roster-class-code"
                      className="mb-1 block text-xs text-[#465950]"
                    >
                      Mã lớp &amp; Niên khóa
                    </label>
                    <input
                      id="roster-class-code"
                      type="text"
                      value={groupInfo.classCode}
                      onChange={(e) => updateMeta('classCode', e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-base font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="roster-lecturer"
                      className="mb-1 block text-xs text-[#465950]"
                    >
                      Giảng viên hướng dẫn
                    </label>
                    <input
                      id="roster-lecturer"
                      type="text"
                      value={groupInfo.lecturer}
                      onChange={(e) => updateMeta('lecturer', e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-base font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="font-display text-sm font-semibold text-[#0C1B14] tabular-nums">
                  Danh sách thành viên ({groupInfo.members.length})
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    onClick={resetDefaults}
                    className="liquid-glass-pill inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold text-[#465950] transition-colors hover:text-[#0C1B14] sm:min-h-[36px] sm:py-1.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    <span>Khôi phục</span>
                  </Button>
                  <Button
                    type="button"
                    onClick={addMember}
                    className="liquid-glass-btn-primary inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold text-white sm:min-h-[36px] sm:py-1.5"
                  >
                    <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                    <span>Thêm thành viên</span>
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {groupInfo.members.map((member, index) => (
                  <div
                    key={member.id}
                    className="liquid-glass-inset rounded-2xl p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#136F43] tabular-nums">
                        Thành viên #{index + 1}
                      </span>
                      {groupInfo.members.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMember(member.id)}
                          className="-my-1.5 -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#465950] transition-colors hover:bg-rose-50 hover:text-[#C8102E]"
                          aria-label="Xóa thành viên"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label
                          htmlFor={`roster-member-${member.id}-name`}
                          className="mb-1 block text-[11px] text-[#465950]"
                        >
                          Họ và tên sinh viên
                        </label>
                        <input
                          id={`roster-member-${member.id}-name`}
                          type="text"
                          value={member.name}
                          onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                          className="min-h-[44px] w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-base font-semibold text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor={`roster-member-${member.id}-mssv`}
                          className="mb-1 block text-[11px] text-[#465950]"
                        >
                          MSSV
                        </label>
                        <input
                          id={`roster-member-${member.id}-mssv`}
                          type="text"
                          value={member.mssv}
                          onChange={(e) => updateMember(member.id, 'mssv', e.target.value)}
                          className="min-h-[44px] w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-base font-normal text-[#0C1B14] tabular-nums transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label
                          htmlFor={`roster-member-${member.id}-role`}
                          className="mb-1 block text-[11px] text-[#465950]"
                        >
                          Vai trò chính
                        </label>
                        <input
                          id={`roster-member-${member.id}-role`}
                          type="text"
                          value={member.role}
                          onChange={(e) => updateMember(member.id, 'role', e.target.value)}
                          className="min-h-[44px] w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-base font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                        />
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <label
                        htmlFor={`roster-member-${member.id}-tasks`}
                        className="mb-1 block text-[11px] text-[#465950]"
                      >
                        Nhiệm vụ phụ trách trong đề tài
                      </label>
                      <input
                        id={`roster-member-${member.id}-tasks`}
                        type="text"
                        value={member.tasks}
                        onChange={(e) => updateMember(member.id, 'tasks', e.target.value)}
                        className="min-h-[44px] w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-base font-normal text-[#465950] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15 sm:min-h-0 sm:text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="flex items-center justify-end border-t border-black/10 bg-white/60 px-5 pt-3.5 backdrop-blur-xl sm:px-6"
              style={{ paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom))' }}
            >
              <Button
                type="button"
                onClick={onClose}
                className="liquid-glass-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-xs font-semibold text-white sm:min-h-[38px]"
              >
                Hoàn tất &amp; Đóng
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
