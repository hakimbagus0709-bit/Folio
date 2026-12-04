import { X } from 'lucide-react';
import { I18N, Lang } from '../data/books';

export type InfoModalType = 'about' | 'privacy' | null;

interface InfoModalProps {
  type: InfoModalType;
  lang: Lang;
  onClose: () => void;
}

export function InfoModal({ type, lang, onClose }: InfoModalProps) {
  if (!type) return null;

  const t = I18N[lang];
  const title = type === 'about' ? t.aboutModalTitle : t.privacyModalTitle;
  const paragraphs =
    type === 'about' ? t.aboutModalParagraphs : t.privacyModalParagraphs;

  return (
    <div
      id="infoModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="infoModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
    >
      <div className="glass-panel w-full max-w-lg rounded-3xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/70">
          <h3
            id="infoModalTitle"
            className="text-base sm:text-lg font-semibold text-slate-900"
          >
            {title}
          </h3>
          <button
            id="closeInfoModalBtn"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition cursor-pointer"
            aria-label={t.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm text-slate-600 leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-slate-200/70 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-medium transition shadow-sm cursor-pointer"
          >
            {t.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
