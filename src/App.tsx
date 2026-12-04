import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BOOKS, Lang, SortOption } from './data/books';
import {
  buildSavedListCopy,
  getFilteredBooks,
  toggleBookId,
} from './utils/bookstore';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogControls } from './components/CatalogControls';
import { BookGrid } from './components/BookGrid';
import { Footer } from './components/Footer';
import { BookDetailModal } from './components/BookDetailModal';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { SavedDrawer } from './components/SavedDrawer';
import { Toast } from './components/Toast';

function readPersistedLang(): Lang {
  try {
    const saved = localStorage.getItem('folio_lang');
    if (saved === 'en' || saved === 'bm') return saved;
  } catch {
    // Fallback silently in restricted storage contexts
  }
  return 'en';
}

function readPersistedSavedIds(): string[] {
  try {
    const saved = localStorage.getItem('folio_saved_ids');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter((id): id is string => typeof id === 'string');
      }
    }
  } catch {
    // Fallback silently
  }
  return [];
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readPersistedLang);
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [savedIds, setSavedIds] = useState<string[]>(readPersistedSavedIds);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem('folio_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('folio_saved_ids', JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeBookId) setActiveBookId(null);
        else if (infoModal) setInfoModal(null);
        else if (isSavedDrawerOpen) setIsSavedDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBookId, infoModal, isSavedDrawerOpen]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== undefined) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const copyText = useCallback(
    (text: string, successMsg: string) => {
      const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(successMsg);
        } catch {
          showToast('Could not copy text.');
        }
        document.body.removeChild(ta);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(successMsg))
          .catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    },
    [showToast]
  );

  const filteredBooks = useMemo(
    () => getFilteredBooks(BOOKS, { category, search, sort, lang }),
    [category, search, sort, lang]
  );

  const savedBooks = useMemo(
    () => BOOKS.filter((b) => savedIds.includes(b.id)),
    [savedIds]
  );

  const activeBook = useMemo(
    () => BOOKS.find((b) => b.id === activeBookId) ?? null,
    [activeBookId]
  );

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'bm' : 'en'));
  };

  const handleToggleSave = (bookId: string) => {
    setSavedIds((prev) => toggleBookId(prev, bookId));
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
  };

  const handleCopySavedList = () => {
    if (!savedBooks.length) {
      showToast(
        lang === 'bm' ? 'Senarai masih kosong.' : 'Reading list is empty.'
      );
      return;
    }
    const summary = buildSavedListCopy(savedBooks);
    copyText(
      summary,
      lang === 'bm' ? 'Senarai bacaan disalin!' : 'Reading list copied!'
    );
  };

  return (
    <>
      <div className="ambient-bg" aria-hidden="true" />

      <Header
        lang={lang}
        savedCount={savedBooks.length}
        onToggleLang={handleToggleLang}
        onOpenAbout={() => setInfoModal('about')}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
      />

      <main id="top" className="flex-1">
        <HeroSection lang={lang} bookCount={BOOKS.length} />

        <CatalogControls
          lang={lang}
          search={search}
          sort={sort}
          category={category}
          resultCount={filteredBooks.length}
          onSearchChange={setSearch}
          onSortChange={setSort}
          onCategoryChange={setCategory}
        />

        <BookGrid
          books={filteredBooks}
          totalBooks={BOOKS.length}
          lang={lang}
          savedIds={savedIds}
          onOpenBook={(bookId) => setActiveBookId(bookId)}
          onToggleSave={handleToggleSave}
          onResetFilters={handleResetFilters}
        />
      </main>

      <Footer
        lang={lang}
        onOpenAbout={() => setInfoModal('about')}
        onOpenPrivacy={() => setInfoModal('privacy')}
      />

      <BookDetailModal
        book={activeBook}
        lang={lang}
        isSaved={activeBook ? savedIds.includes(activeBook.id) : false}
        onClose={() => setActiveBookId(null)}
        onToggleSave={handleToggleSave}
      />

      <InfoModal
        type={infoModal}
        lang={lang}
        onClose={() => setInfoModal(null)}
      />

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        lang={lang}
        savedBooks={savedBooks}
        onClose={() => setIsSavedDrawerOpen(false)}
        onRemoveBook={handleToggleSave}
        onCopyList={handleCopySavedList}
        onClearAll={() => setSavedIds([])}
      />

      <Toast message={toastMessage} />
    </>
  );
}
