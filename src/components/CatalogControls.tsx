import { Search, X } from 'lucide-react';
import { BOOKS, CATEGORIES, I18N, Lang, SortOption } from '../data/books';

interface CatalogControlsProps {
  lang: Lang;
  search: string;
  sort: SortOption;
  category: string;
  resultCount: number;
  onSearchChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onCategoryChange: (cat: string) => void;
}

export function CatalogControls({
  lang,
  search,
  sort,
  category,
  resultCount,
  onSearchChange,
  onSortChange,
  onCategoryChange,
}: CatalogControlsProps) {
  const t = I18N[lang];

  return (
    <section id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-6">
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="searchInput"
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full bg-white/80 border border-slate-200/90 rounded-xl pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-400 transition"
            />
            {search ? (
              <button
                id="clearSearchBtn"
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span
              id="resultCount"
              className="text-xs font-medium text-slate-500 whitespace-nowrap"
            >
              {`${resultCount} ${resultCount === 1 ? t.bookLabel : t.booksLabel}`}
            </span>
            <select
              id="sortSelect"
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort books"
              className="bg-white/80 border border-slate-200/90 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="title">{t.sortTitle}</option>
              <option value="author">{t.sortAuthor}</option>
            </select>
          </div>
        </div>

        <div
          id="categoryFilters"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const label =
              cat === 'All'
                ? t.allCategory
                : lang === 'bm'
                  ? BOOKS.find((b) => b.category === cat)?.categoryBm || cat
                  : cat;

            return (
              <button
                key={cat}
                type="button"
                data-cat={cat}
                onClick={() => onCategoryChange(cat)}
                className={`glass-pill shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  active ? 'active' : 'text-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
