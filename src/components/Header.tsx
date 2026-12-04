import { BookOpen, Bookmark, Globe } from 'lucide-react';
import { I18N, Lang } from '../data/books';

interface HeaderProps {
  lang: Lang;
  savedCount: number;
  onToggleLang: () => void;
  onOpenAbout: () => void;
  onOpenSaved: () => void;
}

export function Header({
  lang,
  savedCount,
  onToggleLang,
  onOpenAbout,
  onOpenSaved,
}: HeaderProps) {
  const t = I18N[lang];

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-sm">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="font-semibold tracking-tight text-slate-900 text-base sm:text-lg">
            Folio
          </span>
          <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-widest text-slate-400 border-l border-slate-300 pl-2.5">
            Curated Press
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#catalog" className="hover:text-slate-900 transition-colors">
            {t.navCatalog}
          </a>
          <button
            type="button"
            onClick={onOpenAbout}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            {t.navAbout}
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            id="langToggleBtn"
            type="button"
            onClick={onToggleLang}
            className="glass-pill px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            title="Switch Language"
            aria-label={`Switch Language (current: ${lang.toUpperCase()})`}
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span id="langLabel">{lang.toUpperCase()}</span>
          </button>

          <button
            id="openSavedBtn"
            type="button"
            onClick={onOpenSaved}
            className="relative bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            aria-label={`${t.btnSaved} (${savedCount})`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.btnSaved}</span>
            <span
              id="savedCountBadge"
              className="bg-white/20 text-white text-[11px] font-semibold px-1.5 py-0 rounded-md"
            >
              {savedCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
