import {
  BarChart3,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  TrendingUp,
  Type,
  Upload
} from 'lucide-react';
import { ChangeEvent, useEffect, useState } from 'react';
import { updateSiteContent, uploadPortalImage } from '../../services/portalService';
import {
  BackendMode,
  SiteContentConfig,
  SiteContentOverrides,
  SiteRiskItem,
  SiteSkuItem
} from '../../types/portal';
import { mergeSiteContent } from '../../utils/siteContentDefaults';

interface SiteContentManagerViewProps {
  mode: BackendMode;
  siteContent: SiteContentOverrides;
  onNotify: (type: 'success' | 'error', text: string) => void;
}

type CmsTab = 'general' | 'kpis' | 'media' | 'overview_sku' | 'forecast_conclusion';

const CMS_TABS: Array<{ id: CmsTab; label: string; icon: typeof Type }> = [
  { id: 'general', label: 'Chung & Học phần', icon: Type },
  { id: 'kpis', label: 'KPI & 3 Sàn', icon: BarChart3 },
  { id: 'media', label: 'Hình ảnh & Hiển thị', icon: ImageIcon },
  { id: 'overview_sku', label: 'Tổng quan & Giá SKU', icon: Layers },
  { id: 'forecast_conclusion', label: 'Dự báo 3T & Kết luận', icon: TrendingUp }
];

const SECTION_TOGGLES: Array<{
  key: keyof SiteContentConfig['visibleSections'];
  label: string;
  desc: string;
}> = [
  { key: 'overview', label: '01 · Tổng quan', desc: 'Biểu đồ 3 sàn, chỉ số #1 và chân dung mẹ bỉm' },
  { key: 'pillarsMarket', label: '02 · Chiến lược & Thị trường', desc: 'Trụ cột NNRIS, so sánh đối thủ trực tiếp & ma trận SWOT' },
  { key: 'keywordListing', label: '03 · SEO & Gian hàng', desc: '15 từ khóa tìm kiếm, công thức tiêu đề & 5 ảnh Mall' },
  { key: 'pricingCreative', label: '04 · Giá & Đa kênh', desc: 'Bảng giá SKU, khuyến mãi, Video 45s & Zalo OA' },
  { key: 'financialRoadmap', label: '05 · Tài chính & Lộ trình', desc: 'Dự báo 3 tháng, phân bổ ngân sách & giả lập ROAS' },
  { key: 'conclusionRisk', label: '06 · Rủi ro & Kết luận', desc: '5 rủi ro vận hành, đạo đức NĐ 100 & banner tổng kết' }
];

const IMAGE_SLOTS: Array<{
  key: keyof SiteContentConfig['images'];
  label: string;
  defaultPath: string;
}> = [
  {
    key: 'heroFarmUrl',
    label: 'Ảnh Hero (Trang trại Nutifood)',
    defaultPath: '/images/hero-nutifood-farm.webp'
  },
  {
    key: 'productShowcaseUrl',
    label: 'Ảnh sản phẩm chuẩn Mall (Mục 03 & Poster 01)',
    defaultPath: '/images/product-studio-showcase.webp'
  },
  {
    key: 'seoAnalyticsUrl',
    label: 'Ảnh phân tích SEO sàn (Mục 03)',
    defaultPath: '/images/bento-seo-analytics.webp'
  },
  {
    key: 'livestreamUrl',
    label: 'Ảnh Livestream Mega Sale (Poster 02)',
    defaultPath: '/images/bento-livestream.webp'
  },
  {
    key: 'fastDeliveryUrl',
    label: 'Ảnh giao Hỏa tốc 2H & đóng gói (Mục 04)',
    defaultPath: '/images/bento-fast-delivery.webp'
  }
];

export function SiteContentManagerView({
  mode,
  siteContent,
  onNotify
}: SiteContentManagerViewProps) {
  const [activeTab, setActiveTab] = useState<CmsTab>('general');
  const [draft, setDraft] = useState<SiteContentConfig>(() =>
    mergeSiteContent(siteContent)
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) {
      setDraft(mergeSiteContent(siteContent));
    }
  }, [siteContent, siteContent?.updatedAt, dirty]);

  const updateDraft = (updater: (prev: SiteContentConfig) => SiteContentConfig) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
    setConfirmReset(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSiteContent(mode, draft);
      setDirty(false);
      setConfirmReset(false);
      onNotify('success', 'Đã lưu và đồng bộ nội dung lên Trang chính.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa lưu được nội dung Trang chính.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setSaving(true);
    try {
      await updateSiteContent(mode, null);
      setDraft(mergeSiteContent(null));
      setDirty(false);
      setConfirmReset(false);
      onNotify('success', 'Đã khôi phục nội dung mặc định cho Trang chính.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Chưa khôi phục được nội dung mặc định.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    key: keyof SiteContentConfig['images'],
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('error', 'Vui lòng chọn đúng định dạng ảnh (JPG, PNG, WEBP).');
      return;
    }
    setUploadingKey(key);
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const res = await uploadPortalImage(
        mode,
        `site/${key}-${Date.now()}-${safeName}`,
        file,
        () => {}
      );
      updateDraft((prev) => ({
        ...prev,
        images: { ...prev.images, [key]: res.url }
      }));
      onNotify('success', 'Đã tải ảnh lên. Bấm "Lưu thay đổi" để áp dụng lên Trang chính.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Chưa tải ảnh lên được.');
    } finally {
      setUploadingKey(null);
    }
  };

  const totalChannelShare = draft.channels.reduce(
    (sum, item) => sum + (Number(item.share) || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="portal-card sticky top-[76px] z-30 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#0C1B14] sm:text-2xl">
                Quản lý nội dung Trang chính
              </h1>
              {dirty && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  Có thay đổi chưa lưu
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Chỉnh sửa tiêu đề, số liệu KPI, hình ảnh, giá SKU, lộ trình 3 tháng và ẩn/hiện từng mục trên trang báo cáo chính.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F4FAF6] px-3.5 text-xs font-semibold text-[#0F5E3C] hover:bg-[#EAF5EE]"
            >
              <span>Mở trang chính</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleReset()}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                confirmReset
                  ? 'bg-[#DC2626] text-white hover:bg-red-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{confirmReset ? 'Xác nhận khôi phục' : 'Khôi phục mặc định'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 text-xs font-semibold text-white hover:bg-[#157347] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
            </button>
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto border-t border-emerald-900/10 pt-4">
          {CMS_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F5E3C] text-white'
                    : 'bg-[#F4FAF6] text-slate-600 hover:bg-[#EAF5EE]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'general' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="portal-card space-y-4 rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Thương hiệu, Hero &amp; Chân trang
            </h2>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Tên nhãn góc trái (Navbar &amp; Footer)</span>
              <input
                type="text"
                value={draft.brandLabel}
                onChange={(e) => updateDraft((p) => ({ ...p, brandLabel: e.target.value }))}
                className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Dòng nhãn nhỏ trên tiêu đề Hero</span>
              <input
                type="text"
                value={draft.heroEyebrow}
                onChange={(e) => updateDraft((p) => ({ ...p, heroEyebrow: e.target.value }))}
                className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Tiêu đề phần 1</span>
                <input
                  type="text"
                  value={draft.heroTitlePrefix}
                  onChange={(e) => updateDraft((p) => ({ ...p, heroTitlePrefix: e.target.value }))}
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Chữ gạch vàng</span>
                <input
                  type="text"
                  value={draft.heroTitleHighlight}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, heroTitleHighlight: e.target.value }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Chữ xanh nhấn mạnh</span>
                <input
                  type="text"
                  value={draft.heroTitleAccent}
                  onChange={(e) => updateDraft((p) => ({ ...p, heroTitleAccent: e.target.value }))}
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Đoạn mô tả Hero</span>
              <textarea
                rows={3}
                value={draft.heroSubtitle}
                onChange={(e) => updateDraft((p) => ({ ...p, heroSubtitle: e.target.value }))}
                className="w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Huy hiệu góc trên ảnh Hero</span>
              <input
                type="text"
                value={draft.heroBadgeTop}
                onChange={(e) => updateDraft((p) => ({ ...p, heroBadgeTop: e.target.value }))}
                className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Tác giả ở Footer</span>
                <input
                  type="text"
                  value={draft.footerAuthor}
                  onChange={(e) => updateDraft((p) => ({ ...p, footerAuthor: e.target.value }))}
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Dòng mô tả phải Footer</span>
                <input
                  type="text"
                  value={draft.footerRightText}
                  onChange={(e) => updateDraft((p) => ({ ...p, footerRightText: e.target.value }))}
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="portal-card space-y-4 rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Thông tin học phần (Hiển thị trong Danh sách nhóm)
            </h2>

            {(
              [
                ['school', 'Tên trường'],
                ['faculty', 'Khoa'],
                ['subject', 'Môn học'],
                ['academicYear', 'Niên khóa'],
                ['classCode', 'Mã lớp (tùy chọn)'],
                ['groupName', 'Tên nhóm (tùy chọn)'],
                ['lecturer', 'Giảng viên hướng dẫn (tùy chọn)']
              ] as Array<[keyof SiteContentConfig['academic'], string]>
            ).map(([field, label]) => (
              <label key={field} className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700">{label}</span>
                <input
                  type="text"
                  value={draft.academic[field]}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      academic: { ...p.academic, [field]: e.target.value }
                    }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
                />
              </label>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'kpis' && (
        <div className="space-y-6">
          <div className="portal-card rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              4 chỉ số KPI cột phải Hero &amp; Banner kết luận
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {draft.heroKpis.map((kpi, idx) => (
                <div key={idx} className="space-y-3 rounded-2xl bg-[#F9FCFA] p-4">
                  <div className="text-xs font-semibold text-[#0F5E3C]">KPI 0{idx + 1}</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <label className="space-y-1">
                      <span className="text-slate-500">Số liệu</span>
                      <input
                        type="number"
                        step="any"
                        value={kpi.target}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            heroKpis: p.heroKpis.map((item, i) =>
                              i === idx ? { ...item, target: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Số lẻ</span>
                      <input
                        type="number"
                        min={0}
                        max={2}
                        value={kpi.decimals}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            heroKpis: p.heroKpis.map((item, i) =>
                              i === idx
                                ? { ...item, decimals: Math.max(0, Math.min(2, Number(e.target.value) || 0)) }
                                : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Hậu tố</span>
                      <input
                        type="text"
                        value={kpi.suffix}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            heroKpis: p.heroKpis.map((item, i) =>
                              i === idx ? { ...item, suffix: e.target.value } : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                      />
                    </label>
                  </div>
                  <label className="block space-y-1 text-xs">
                    <span className="text-slate-500">Nhãn mô tả</span>
                    <input
                      type="text"
                      value={kpi.label}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          heroKpis: p.heroKpis.map((item, i) =>
                            i === idx ? { ...item, label: e.target.value } : item
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0C1B14]">
                Phân bổ 3 sàn TMĐT (Hero &amp; Biểu đồ Mục 01)
              </h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                  totalChannelShare === 100
                    ? 'bg-[#EAF5EE] text-[#0F5E3C]'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                Tổng tỷ trọng: {totalChannelShare}%
              </span>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {draft.channels.map((ch, idx) => (
                <div key={idx} className="space-y-3 rounded-2xl bg-[#F9FCFA] p-4 text-xs">
                  <label className="block space-y-1">
                    <span className="font-semibold text-[#0C1B14]">Tên sàn {idx + 1}</span>
                    <input
                      type="text"
                      value={ch.name}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          channels: p.channels.map((item, i) =>
                            i === idx ? { ...item, name: e.target.value } : item
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold"
                    />
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="space-y-1">
                      <span className="text-slate-500">Tỷ trọng %</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={ch.share}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            channels: p.channels.map((item, i) =>
                              i === idx ? { ...item, share: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">DT (Tr)</span>
                      <input
                        type="number"
                        step="any"
                        value={ch.revenue}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            channels: p.channels.map((item, i) =>
                              i === idx ? { ...item, revenue: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Đơn hàng</span>
                      <input
                        type="number"
                        value={ch.orders}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            channels: p.channels.map((item, i) =>
                              i === idx ? { ...item, orders: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-slate-500">Mô tả ngắn</span>
                    <textarea
                      rows={2}
                      value={ch.detail}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          channels: p.channels.map((item, i) =>
                            i === idx ? { ...item, detail: e.target.value } : item
                          )
                        }))
                      }
                      className="w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 py-2"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'media' && (
        <div className="space-y-6">
          <div className="portal-card rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Bật / tắt hiển thị từng mục trên Trang chính
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SECTION_TOGGLES.map((item) => {
                const checked = draft.visibleSections[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                      checked
                        ? 'border-[#0F5E3C]/25 bg-[#F4FAF6]'
                        : 'border-slate-200 bg-slate-50 opacity-75'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          visibleSections: {
                            ...p.visibleSections,
                            [item.key]: e.target.checked
                          }
                        }))
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F5E3C] focus:ring-[#0F5E3C]"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#0C1B14]">{item.label}</div>
                      <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {item.desc}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Thay đổi hình ảnh chính (Tải ảnh hoặc dán URL)
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {IMAGE_SLOTS.map((slot) => {
                const currentUrl = draft.images[slot.key];
                const previewSrc = currentUrl || slot.defaultPath;
                const isUploading = uploadingKey === slot.key;
                return (
                  <div
                    key={slot.key}
                    className="flex flex-col gap-3 rounded-2xl bg-[#F9FCFA] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0C1B14]">
                        {slot.label}
                      </span>
                      {currentUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              images: { ...p.images, [slot.key]: '' }
                            }))
                          }
                          className="text-[11px] font-semibold text-[#0F5E3C] hover:underline"
                        >
                          Dùng ảnh gốc
                        </button>
                      )}
                    </div>

                    <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-emerald-900/10 bg-slate-100">
                      <img
                        src={previewSrc}
                        alt={slot.label}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="Dán link https://... hoặc để trống dùng ảnh gốc"
                        value={currentUrl}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            images: { ...p.images, [slot.key]: e.target.value }
                          }))
                        }
                        className="min-h-[38px] min-w-0 flex-1 rounded-xl border border-emerald-900/10 bg-white px-3 text-xs focus:border-[#0F5E3C] focus:outline-none"
                      />
                      <label className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#EAF5EE] px-3 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100">
                        <Upload className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>{isUploading ? 'Đang tải...' : 'Tải ảnh'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploading}
                          onChange={(e) => void handleImageUpload(slot.key, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'overview_sku' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="portal-card space-y-3 rounded-3xl p-6 text-xs">
              <h2 className="text-base font-semibold text-[#0C1B14]">Nội dung Mục 01 · Tổng quan</h2>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Tiêu đề dòng 1</span>
                <input
                  type="text"
                  value={draft.overviewTitleLine1}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, overviewTitleLine1: e.target.value }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Tiêu đề dòng 2</span>
                <input
                  type="text"
                  value={draft.overviewTitleLine2}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, overviewTitleLine2: e.target.value }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Tiêu đề biểu đồ 3 sàn</span>
                <input
                  type="text"
                  value={draft.overviewChartHeadline}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, overviewChartHeadline: e.target.value }))
                  }
                  className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Đoạn giới thiệu 1</span>
                <textarea
                  rows={3}
                  value={draft.overviewParagraph1}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, overviewParagraph1: e.target.value }))
                  }
                  className="w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2 text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Đoạn giới thiệu 2</span>
                <textarea
                  rows={3}
                  value={draft.overviewParagraph2}
                  onChange={(e) =>
                    updateDraft((p) => ({ ...p, overviewParagraph2: e.target.value }))
                  }
                  className="w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="space-y-6">
              <div className="portal-card space-y-3 rounded-3xl p-6 text-xs">
                <h2 className="text-base font-semibold text-[#0C1B14]">
                  Chân dung khách hàng mục tiêu
                </h2>
                {(
                  [
                    ['name', 'Tên nhóm khách hàng'],
                    ['locations', 'Khu vực địa lý'],
                    ['income', 'Mức thu nhập'],
                    ['childAge', 'Độ tuổi con nhỏ']
                  ] as Array<[keyof SiteContentConfig['persona'], string]>
                ).map(([field, label]) => (
                  <label key={field} className="block space-y-1">
                    <span className="font-semibold text-slate-700">{label}</span>
                    <input
                      type="text"
                      value={draft.persona[field]}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          persona: { ...p.persona, [field]: e.target.value }
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
                    />
                  </label>
                ))}
              </div>

              <div className="portal-card space-y-3 rounded-3xl p-6 text-xs">
                <h2 className="text-base font-semibold text-[#0C1B14]">
                  Kịch bản Zalo OA Ngày 25
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Tên Zalo OA</span>
                    <input
                      type="text"
                      value={draft.zaloOa.accountName}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          zaloOa: { ...p.zaloOa, accountName: e.target.value }
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Mã voucher</span>
                    <input
                      type="text"
                      value={draft.zaloOa.voucherCode}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          zaloOa: { ...p.zaloOa, voucherCode: e.target.value }
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 font-semibold"
                    />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Thời điểm gửi tin</span>
                  <input
                    type="text"
                    value={draft.zaloOa.triggerTiming}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        zaloOa: { ...p.zaloOa, triggerTiming: e.target.value }
                      }))
                    }
                    className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3"
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Lời chào</span>
                    <input
                      type="text"
                      value={draft.zaloOa.greeting}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          zaloOa: { ...p.zaloOa, greeting: e.target.value }
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Nút CTA</span>
                    <input
                      type="text"
                      value={draft.zaloOa.ctaButton}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          zaloOa: { ...p.zaloOa, ctaButton: e.target.value }
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3"
                    />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">Nội dung tin nhắn</span>
                  <textarea
                    rows={2}
                    value={draft.zaloOa.body}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        zaloOa: { ...p.zaloOa, body: e.target.value }
                      }))
                    }
                    className="w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0C1B14]">
                Bảng giá SKU ({draft.skuPricing.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((p) => ({
                    ...p,
                    skuPricing: [
                      ...p.skuPricing,
                      {
                        sku: 'SKU mới',
                        spec: 'Quy cách mới',
                        listPrice: 100000,
                        salePrice: 90000,
                        role: 'Mở rộng giỏ hàng',
                        roleTone: 'blue',
                        note: ''
                      }
                    ]
                  }))
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EAF5EE] px-3 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Thêm SKU</span>
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {draft.skuPricing.map((row, idx) => (
                <div
                  key={idx}
                  className="grid gap-2.5 rounded-2xl bg-[#F9FCFA] p-4 text-xs md:grid-cols-12"
                >
                  <label className="space-y-1 md:col-span-3">
                    <span className="text-slate-500">Tên SKU</span>
                    <input
                      type="text"
                      value={row.sku}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, sku: e.target.value } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-2">
                    <span className="text-slate-500">Quy cách</span>
                    <input
                      type="text"
                      value={row.spec}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, spec: e.target.value } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-2">
                    <span className="text-slate-500">Giá niêm yết</span>
                    <input
                      type="number"
                      min={0}
                      value={row.listPrice}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, listPrice: Number(e.target.value) || 0 } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 tabular-nums"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-2">
                    <span className="text-slate-500">Giá bán Mall</span>
                    <input
                      type="number"
                      min={0}
                      value={row.salePrice}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, salePrice: Number(e.target.value) || 0 } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold text-[#0F5E3C] tabular-nums"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-2">
                    <span className="text-slate-500">Màu nhãn</span>
                    <select
                      value={row.roleTone}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx
                              ? { ...s, roleTone: e.target.value as SiteSkuItem['roleTone'] }
                              : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2"
                    >
                      <option value="blue">Xanh lá nhạt</option>
                      <option value="red">Đỏ nổi bật</option>
                      <option value="gold">Vàng cam</option>
                      <option value="navy">Xám đậm</option>
                      <option value="emerald">Ngọc bích</option>
                    </select>
                  </label>
                  <div className="flex items-end justify-end md:col-span-1">
                    <button
                      type="button"
                      disabled={draft.skuPricing.length <= 1}
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.filter((_, i) => i !== idx)
                        }))
                      }
                      className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-red-50 text-[#DC2626] hover:bg-red-100 disabled:opacity-30"
                      aria-label="Xóa SKU"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                  <label className="space-y-1 md:col-span-4">
                    <span className="text-slate-500">Vai trò chiến lược</span>
                    <input
                      type="text"
                      value={row.role}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, role: e.target.value } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-8">
                    <span className="text-slate-500">Ghi chú vận hành</span>
                    <input
                      type="text"
                      value={row.note}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          skuPricing: p.skuPricing.map((s, i) =>
                            i === idx ? { ...s, note: e.target.value } : s
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'forecast_conclusion' && (
        <div className="space-y-6">
          <div className="portal-card rounded-3xl p-6">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Dự báo lộ trình 3 tháng
            </h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {draft.monthlyForecast.map((m, idx) => (
                <div key={idx} className="space-y-2.5 rounded-2xl bg-[#F9FCFA] p-4 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="text-slate-500">Tháng</span>
                      <input
                        type="text"
                        value={m.month}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, month: e.target.value } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Giai đoạn</span>
                      <input
                        type="text"
                        value={m.phase}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, phase: e.target.value } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                      />
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="space-y-1">
                      <span className="text-slate-500">DT (Tr)</span>
                      <input
                        type="number"
                        value={m.revenue}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, revenue: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">MKT (Tr)</span>
                      <input
                        type="number"
                        value={m.marketing}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, marketing: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">Lãi (Tr)</span>
                      <input
                        type="number"
                        value={m.profit}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, profit: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="space-y-1">
                      <span className="text-slate-500">Đơn hàng</span>
                      <input
                        type="number"
                        value={m.orders}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, orders: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">AOV</span>
                      <input
                        type="number"
                        value={m.aov}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, aov: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-500">ROAS</span>
                      <input
                        type="number"
                        step="0.01"
                        value={m.roas}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            monthlyForecast: p.monthlyForecast.map((item, i) =>
                              i === idx ? { ...item, roas: Number(e.target.value) || 0 } : item
                            )
                          }))
                        }
                        className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2 tabular-nums"
                      />
                    </label>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-slate-500">Trọng tâm</span>
                    <input
                      type="text"
                      value={m.focus}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          monthlyForecast: p.monthlyForecast.map((item, i) =>
                            i === idx ? { ...item, focus: e.target.value } : item
                          )
                        }))
                      }
                      className="min-h-[36px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-slate-500">Đầu việc (mỗi dòng 1 ý)</span>
                    <textarea
                      rows={4}
                      value={m.milestones.join('\n')}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          monthlyForecast: p.monthlyForecast.map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  milestones: e.target.value.split('\n')
                                }
                              : item
                          )
                        }))
                      }
                      className="w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 py-2"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="portal-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0C1B14]">
                Quản trị rủi ro ({draft.risks.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateDraft((p) => ({
                    ...p,
                    risks: [
                      ...p.risks,
                      {
                        risk: 'Rủi ro mới',
                        severity: 'Trung bình',
                        impact: '',
                        mitigation: ''
                      }
                    ]
                  }))
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EAF5EE] px-3 text-xs font-semibold text-[#0F5E3C] hover:bg-emerald-100"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Thêm rủi ro</span>
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {draft.risks.map((item, idx) => (
                <div
                  key={idx}
                  className="grid gap-2.5 rounded-2xl bg-[#F9FCFA] p-4 text-xs md:grid-cols-12"
                >
                  <label className="space-y-1 md:col-span-8">
                    <span className="text-slate-500">Tên rủi ro</span>
                    <input
                      type="text"
                      value={item.risk}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          risks: p.risks.map((r, i) =>
                            i === idx ? { ...r, risk: e.target.value } : r
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 font-semibold"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-3">
                    <span className="text-slate-500">Mức độ</span>
                    <select
                      value={item.severity}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          risks: p.risks.map((r, i) =>
                            i === idx
                              ? { ...r, severity: e.target.value as SiteRiskItem['severity'] }
                              : r
                          )
                        }))
                      }
                      className="min-h-[38px] w-full rounded-xl border border-emerald-900/10 bg-white px-2"
                    >
                      <option value="Cao">Cao</option>
                      <option value="Trung bình – Cao">Trung bình – Cao</option>
                      <option value="Trung bình">Trung bình</option>
                    </select>
                  </label>
                  <div className="flex items-end justify-end md:col-span-1">
                    <button
                      type="button"
                      disabled={draft.risks.length <= 1}
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          risks: p.risks.filter((_, i) => i !== idx)
                        }))
                      }
                      className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-red-50 text-[#DC2626] hover:bg-red-100 disabled:opacity-30"
                      aria-label="Xóa rủi ro"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                  <label className="space-y-1 md:col-span-6">
                    <span className="text-slate-500">Tác động</span>
                    <textarea
                      rows={2}
                      value={item.impact}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          risks: p.risks.map((r, i) =>
                            i === idx ? { ...r, impact: e.target.value } : r
                          )
                        }))
                      }
                      className="w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 py-2"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-6">
                    <span className="text-slate-500">Phương án kiểm soát</span>
                    <textarea
                      rows={2}
                      value={item.mitigation}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          risks: p.risks.map((r, i) =>
                            i === idx ? { ...r, mitigation: e.target.value } : r
                          )
                        }))
                      }
                      className="w-full rounded-xl border border-emerald-900/10 bg-white px-2.5 py-2"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="portal-card space-y-3 rounded-3xl p-6 text-xs">
            <h2 className="text-base font-semibold text-[#0C1B14]">
              Banner tổng kết cuối trang
            </h2>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Dòng nhãn trên</span>
              <input
                type="text"
                value={draft.conclusionTag}
                onChange={(e) => updateDraft((p) => ({ ...p, conclusionTag: e.target.value }))}
                className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Tiêu đề banner</span>
              <input
                type="text"
                value={draft.conclusionTitle}
                onChange={(e) =>
                  updateDraft((p) => ({ ...p, conclusionTitle: e.target.value }))
                }
                className="min-h-[40px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 text-sm"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700">Mô tả banner</span>
              <textarea
                rows={2}
                value={draft.conclusionDescription}
                onChange={(e) =>
                  updateDraft((p) => ({ ...p, conclusionDescription: e.target.value }))
                }
                className="w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] px-3 py-2 text-sm"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
