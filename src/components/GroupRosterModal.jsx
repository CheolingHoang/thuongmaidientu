import React, { useEffect, useState } from 'react';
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

export default function GroupRosterModal({ isOpen, onClose }) {
  const reduce = useShouldReduceMotion();
  const { transition } = useMotionTokens();
  const overlayTransition = useTempoTransition(transition.overlay);
  const sheetInTransition = useTempoTransition(transition.sheet);
  const sheetOutTransition = useTempoTransition(transition.dismiss);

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(groupInfo));
    } catch {
      return;
    }
  }, [groupInfo]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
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
          name: `Thành viên 0${nextId}`,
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
            initial={{
              backgroundColor: 'rgba(12, 27, 20, 0)',
              backdropFilter: 'blur(0px)'
            }}
            animate={{
              backgroundColor: 'rgba(12, 27, 20, 0.35)',
              backdropFilter: 'blur(6px)',
              transition: overlayTransition
            }}
            exit={{
              backgroundColor: 'rgba(12, 27, 20, 0)',
              backdropFilter: 'blur(0px)',
              transition: overlayTransition
            }}
            className="fixed inset-0"
          />

          <motion.div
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
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/75 bg-white/80 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 bg-[#136F43] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-emerald-100" strokeWidth={1.5} />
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
                type="button"
                onClick={onClose}
                className="rounded-lg bg-white/15 p-2 text-white transition-colors hover:bg-white/25"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="liquid-glass-surface mb-6 rounded-2xl p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#0C1B14]">
                  <GraduationCap className="h-4 w-4 text-[#136F43]" strokeWidth={1.5} />
                  <span>Thông tin học phần</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-[#465950]">
                      Trường / Khoa
                    </label>
                    <div className="rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-xs font-semibold text-[#0C1B14]">
                      {groupInfo.school} &middot; {groupInfo.faculty}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#465950]">
                      Tên Nhóm
                    </label>
                    <input
                      type="text"
                      value={groupInfo.groupName}
                      onChange={(e) => updateMeta('groupName', e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-xs font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#465950]">
                      Mã lớp &amp; Niên khóa
                    </label>
                    <input
                      type="text"
                      value={groupInfo.classCode}
                      onChange={(e) => updateMeta('classCode', e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-xs font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#465950]">
                      Giảng viên hướng dẫn
                    </label>
                    <input
                      type="text"
                      value={groupInfo.lecturer}
                      onChange={(e) => updateMeta('lecturer', e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-white/85 px-3 py-2 text-xs font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold text-[#0C1B14] tabular-nums">
                  Danh sách thành viên ({groupInfo.members.length})
                </h4>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    onClick={resetDefaults}
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#465950] transition-colors hover:text-[#0C1B14]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Khôi phục</span>
                  </Button>
                  <Button
                    type="button"
                    onClick={addMember}
                    className="liquid-glass-btn-primary inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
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
                          className="text-[#465950] transition-colors hover:text-[#C8102E]"
                          aria-label="Xóa thành viên"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label className="mb-1 block text-[11px] text-[#465950]">
                          Họ và tên sinh viên
                        </label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                          className="w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-xs font-semibold text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[11px] text-[#465950]">
                          MSSV
                        </label>
                        <input
                          type="text"
                          value={member.mssv}
                          onChange={(e) => updateMember(member.id, 'mssv', e.target.value)}
                          className="w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-xs font-normal text-[#0C1B14] tabular-nums transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label className="mb-1 block text-[11px] text-[#465950]">
                          Vai trò chính
                        </label>
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) => updateMember(member.id, 'role', e.target.value)}
                          className="w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-xs font-normal text-[#0C1B14] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                        />
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <label className="mb-1 block text-[11px] text-[#465950]">
                        Nhiệm vụ phụ trách trong đề tài
                      </label>
                      <input
                        type="text"
                        value={member.tasks}
                        onChange={(e) => updateMember(member.id, 'tasks', e.target.value)}
                        className="w-full rounded-lg border border-black/10 bg-white/85 px-2.5 py-1.5 text-xs font-normal text-[#465950] transition-shadow focus:border-[#136F43] focus:outline-none focus:ring-2 focus:ring-[#136F43]/15"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end border-t border-black/10 bg-white/60 px-6 py-3.5 backdrop-blur-xl">
              <Button
                type="button"
                onClick={onClose}
                className="liquid-glass-btn-primary rounded-full px-5 py-2 text-xs font-semibold text-white"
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
