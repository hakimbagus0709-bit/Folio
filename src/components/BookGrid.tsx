import { ArrowUpRight, Bookmark, BookX } from 'lucide-react';
import { Book, I18N, Lang } from '../data/books';

interface BookGridProps {
  books: Book[];
  totalBooks: number;
  lang: Lang;
  savedIds: string[];
  onOpenBook: (bookId: string) => void;
  onToggleSave: (bookId: string) => void;
  onResetFilters: () => void;
}

export function BookGrid({
  books,
  totalBooks,
  lang,
  savedIds,
  onOpenBook,
  onToggleSave,
  onResetFilters,
}: BookGridProps) {
  const t = I18N[lang];
  const isCatalogEmpty = totalBooks === 0;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
      {books.length > 0 ? (
        <div
          id="booksGrid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {books.map((book) => {
            const isSaved = savedIds.includes(book.id);
            const catLabel = lang === 'bm' ? book.categoryBm : book.category;

            return (
              <article
                key={book.id}
                className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="relative book-cover-frame mb-4">
                    <button
                      type="button"
                      onClick={() => onOpenBook(book.id)}
                      className="block w-full h-full cursor-pointer text-left"
                      aria-label={`View details for ${book.title}`}
                    >
                      <img src={book.cover} alt={book.title} loading="lazy" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(book.id)}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition cursor-pointer ${
                        isSaved
                          ? 'bg-slate-900 text-white'
                          : 'bg-white/80 text-slate-700 hover:bg-white'
                      }`}
                      aria-label={
                        isSaved
                          ? `Remove ${book.title} from reading list`
                          : `Save ${book.title} to reading list`
                      }
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                      {catLabel}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book.id)}
                        className="text-left cursor-pointer hover:text-blue-700 transition"
                      >
                        {book.title}
                      </button>
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {book.author}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 line-clamp-3">
                      {book.shortDesc[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                  <button
                    type="button"
                    onClick={() => onOpenBook(book.id)}
                    className="glass-pill shrink-0 py-2 px-3.5 rounded-xl text-xs font-medium text-slate-800 text-center cursor-pointer"
                  >
                    {t.viewDetails}
                  </button>
                  <a
                    href={book.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 transition shadow-sm whitespace-nowrap"
                  >
                    <span>{t.buyRetailerShort}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          id="emptyState"
          className="glass-panel rounded-2xl p-10 text-center space-y-3 mt-4"
        >
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <BookX className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            {isCatalogEmpty ? t.emptyCatalogTitle : t.emptyTitle}
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {isCatalogEmpty ? t.emptyCatalogDesc : t.emptyDesc}
          </p>
          {!isCatalogEmpty ? (
            <button
              id="resetFiltersBtn"
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-medium px-4 py-2 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <span>{t.btnReset}</span>
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
