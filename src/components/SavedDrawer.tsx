import { Bookmark, Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { Book, I18N, Lang } from '../data/books';
import { buildAmazonUrl } from '../utils/bookstore';

interface SavedDrawerProps {
  isOpen: boolean;
  lang: Lang;
  savedBooks: Book[];
  onClose: () => void;
  onRemoveBook: (bookId: string) => void;
  onCopyList: () => void;
  onClearAll: () => void;
}

export function SavedDrawer({
  isOpen,
  lang,
  savedBooks,
  onClose,
  onRemoveBook,
  onCopyList,
  onClearAll,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  const t = I18N[lang];

  return (
    <div
      id="savedDrawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="savedDrawerTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm"
    >
      <div className="glass-panel w-full max-w-md h-full flex flex-col rounded-l-3xl border-l border-white/80">
        <div className="px-6 py-4 border-b border-slate-200/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-slate-900" />
            <h3
              id="savedDrawerTitle"
              className="text-base font-semibold text-slate-900"
            >
              {t.drawerTitle}
            </h3>
          </div>
          <button
            id="closeSavedDrawerBtn"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          id="savedListContainer"
          className="flex-1 overflow-y-auto p-6 space-y-3"
        >
          {savedBooks.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Bookmark className="w-5 h-5" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.savedEmpty}
              </p>
            </div>
          ) : (
            savedBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white/75 border border-slate-200/80 rounded-2xl p-3 flex items-center gap-3.5"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-14 h-[74px] object-cover rounded-lg shadow-sm shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-900 truncate">
                    {book.title}
                  </h4>
                  <p className="text-xs text-slate-500 truncate">
                    {book.author}
                  </p>
                  <a
                    href={buildAmazonUrl(book)}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline mt-1"
                  >
                    <span>{t.buyAmazonShort}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveBook(book.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                  aria-label={`Remove ${book.title}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-slate-200/70 flex items-center justify-between gap-3">
          <button
            id="copySavedListBtn"
            type="button"
            onClick={onCopyList}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-4 rounded-xl transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{t.btnCopySaved}</span>
          </button>
          <button
            id="clearSavedBtn"
            type="button"
            onClick={onClearAll}
            className="glass-pill text-xs font-medium text-slate-600 hover:text-rose-600 py-2.5 px-3.5 rounded-xl transition cursor-pointer"
          >
            {t.btnClear}
          </button>
        </div>
      </div>
    </div>
  );
}
