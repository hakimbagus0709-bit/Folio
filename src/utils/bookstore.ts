import { Book, Lang, SortOption } from '../data/books';

export function getFilteredBooks(
  books: Book[],
  options: {
    category: string;
    search: string;
    sort: SortOption;
    lang: Lang;
  }
): Book[] {
  const q = options.search.trim().toLowerCase();
  let list = books.filter((b) => {
    const matchCat =
      options.category === 'All' || b.category === options.category;
    const matchSearch =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.shortDesc[options.lang].toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (options.sort === 'title') {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title));
  } else if (options.sort === 'author') {
    list = [...list].sort((a, b) => a.author.localeCompare(b.author));
  }

  return list;
}

export function buildSavedListCopy(savedBooks: Book[]): string {
  return savedBooks
    .map((b, i) => `${i + 1}. ${b.title} (${b.author}) — ${b.buyUrl}`)
    .join('\n');
}

export function toggleBookId(savedIds: string[], bookId: string): string[] {
  return savedIds.includes(bookId)
    ? savedIds.filter((id) => id !== bookId)
    : [...savedIds, bookId];
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getEditorialWordCount(book: Book, lang: Lang = 'en'): number {
  const combined = [
    book.fullDesc[lang],
    ...book.takeaways[lang],
    book.whoShouldRead[lang],
  ].join(' ');
  return countWords(combined);
}
