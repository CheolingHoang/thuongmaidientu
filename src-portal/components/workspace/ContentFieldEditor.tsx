import { CheckCircle2, ExternalLink, Link2, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { TaskField } from '../../types/portal';
import { countWords } from '../../utils/formatters';

interface ContentFieldEditorProps {
  fields: TaskField[];
  texts: Record<string, string>;
  links: string[];
  canEdit: boolean;
  onChangeTexts: (next: Record<string, string>) => void;
  onChangeLinks: (next: string[]) => void;
}

export function ContentFieldEditor({
  fields,
  texts,
  links,
  canEdit,
  onChangeTexts,
  onChangeLinks
}: ContentFieldEditorProps) {
  const [newLink, setNewLink] = useState('');
  const [showLinkAdder, setShowLinkAdder] = useState(links.length > 0);

  const filledCount = fields.filter(
    (field) => (texts[field.id] || '').trim().length >= 20
  ).length;

  const handleAddLink = () => {
    const trimmed = newLink.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed)) return;
    if (links.includes(trimmed)) return;
    onChangeLinks([...links, trimmed]);
    setNewLink('');
  };

  const handleRemoveLink = (target: string) => {
    onChangeLinks(links.filter((item) => item !== target));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#0C1B14]">
          Nội dung cần viết
        </h3>
        <span className="rounded-full bg-[#EAF5EE] px-3 py-1 text-xs font-semibold text-[#0F5E3C] tabular-nums">
          Đã điền {filledCount}/{fields.length} mục
        </span>
      </div>

      <div className="space-y-5">
        {fields.map((field, index) => {
          const val = texts[field.id] || '';
          const wordCount = countWords(val);
          const isFilled = val.trim().length >= 20;

          return (
            <div key={field.id} className="portal-card rounded-3xl p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`content-field-${field.id}`}
                  className="text-sm font-semibold text-[#0C1B14]"
                >
                  {index + 1}. {field.label}
                </label>

                <div className="flex items-center gap-2">
                  {isFilled && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF5EE] px-2.5 py-0.5 text-[11px] font-medium text-[#0F5E3C]">
                      <CheckCircle2 className="h-3 w-3" strokeWidth={1.8} />
                      <span>Đã có nội dung</span>
                    </span>
                  )}
                  <span className="text-xs text-slate-400 tabular-nums">
                    {wordCount} chữ
                  </span>
                </div>
              </div>

              <textarea
                id={`content-field-${field.id}`}
                rows={5}
                readOnly={!canEdit}
                value={val}
                onChange={(e) =>
                  onChangeTexts({
                    ...texts,
                    [field.id]: e.target.value
                  })
                }
                placeholder={field.placeholder}
                className={`w-full rounded-2xl border border-emerald-900/10 p-4 text-base leading-relaxed text-[#0C1B14] transition-colors sm:text-sm ${
                  canEdit
                    ? 'bg-[#F9FCFA] focus:border-[#0F5E3C] focus:bg-white focus:outline-none'
                    : 'cursor-default bg-slate-50'
                }`}
              />
            </div>
          );
        })}
      </div>

      <div className="portal-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-[#0C1B14]">
              Đính kèm đường dẫn tài liệu (nếu có)
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Bạn có thể dán link Google Docs, Canva hoặc bài báo bạn tham khảo.
            </p>
          </div>
          {canEdit && !showLinkAdder && (
            <button
              type="button"
              onClick={() => setShowLinkAdder(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F4FAF6] px-3.5 py-2 text-xs font-semibold text-[#0F5E3C] hover:bg-[#EAF5EE]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Thêm link tài liệu</span>
            </button>
          )}
        </div>

        {canEdit && showLinkAdder && (
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Link2
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                strokeWidth={1.6}
              />
              <input
                type="url"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="https://docs.google.com/..."
                className="min-h-[44px] w-full rounded-xl border border-emerald-900/10 bg-[#F9FCFA] py-2.5 pl-10 pr-3 text-sm text-[#0C1B14] focus:border-[#0F5E3C] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleAddLink}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0F5E3C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#157347]"
            >
              <Plus className="h-4 w-4" strokeWidth={1.6} />
              <span>Gắn link</span>
            </button>
          </div>
        )}

        {links.length > 0 && (
          <div className="mt-3 space-y-2">
            {links.map((url) => (
              <div
                key={url}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#F4FAF6] px-3.5 py-2.5 text-xs"
              >
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-2 font-medium text-[#0F5E3C] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                  <span className="truncate">{url}</span>
                </a>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(url)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-[#DC2626]"
                    aria-label="Xóa đường dẫn"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
