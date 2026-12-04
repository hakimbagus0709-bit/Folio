import { Bookmark, ExternalLink, X } from 'lucide-react';
import { Book, I18N, Lang } from '../data/books';

interface BookDetailModalProps {
  book: Book | null;
  lang: Lang;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (bookId: string) => void;
}

export function BookDetailModal({
  book,
  lang,
  isSaved,
  onClose,
  onToggleSave,
}: BookDetailModalProps) {
  if (!book) return null;

  const t = I18N[lang];
  const categoryLabel = lang === 'bm' ? book.categoryBm : book.category;

  return (
    <div
      id="bookModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
    >
      <div className="glass-panel w-full max-w-3xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/70 shrink-0">
          <span
            id="modalCategory"
            className="text-xs font-semibold uppercase tracking-wider text-blue-700"
          >
            {categoryLabel}
          </span>
          <button
            id="closeBookModalBtn"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          <div className="sm:col-span-4 max-w-[200px] sm:max-w-none mx-auto w-full">
            <div className="book-cover-frame shadow-md">
              <img
                id="modalCover"
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="sm:col-span-8 space-y-3.5">
            <div>
              <h3
                id="modalTitle"
                className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug"
              >
                {book.title}
              </h3>
              <p
                id="modalAuthor"
                className="text-sm font-medium text-slate-500 mt-0.5"
              >
                {book.author}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.modalSummaryHeading}
              </p>
              <p
                id="modalDescription"
                className="text-sm text-slate-600 leading-relaxed"
              >
                {book.fullDesc[lang]}
              </p>
            </div>

            <div className="bg-white/60 border border-slate-200/80 rounded-2xl p-3.5 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.modalTakeaways}
              </p>
              <ul
                id="modalTakeawaysList"
                className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc pl-4"
              >
                {book.takeaways[lang].map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white/60 border border-slate-200/80 rounded-2xl p-3.5 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.modalWhoShouldRead}
              </p>
              <p
                id="modalWhoShouldRead"
                className="text-xs sm:text-sm text-slate-700 leading-relaxed"
              >
                {book.whoShouldRead[lang]}
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-slate-200/70 bg-white/45 shrink-0 space-y-2.5">
          <p
            id="modalAffiliateDisclosure"
            className="text-[11px] text-slate-600 leading-relaxed"
          >
            {t.modalAffiliateDisclosure}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <a
              id="modalRetailerLink"
              href={book.buyUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition shadow-sm whitespace-nowrap"
            >
              <span>{t.btnBuyRetailer}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
            <button
              id="modalSaveBookBtn"
              type="button"
              onClick={() => onToggleSave(book.id)}
              className={`glass-pill text-sm font-medium px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                isSaved ? 'active' : 'text-slate-800'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 shrink-0 ${isSaved ? 'fill-current' : 'text-slate-600'}`}
              />
              <span>{isSaved ? t.btnSavedBook : t.btnSaveBook}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
