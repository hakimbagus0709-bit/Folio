import { Book, Lang, SortOption } from '../data/books';

export const ASSOCIATE_TAG = 'folioaffiliate-20';

export function buildAmazonUrl(
  book: Book,
  associateTag: string = ASSOCIATE_TAG
): string {
  const q = encodeURIComponent(`${book.title} ${book.author} book`);
  const tag = encodeURIComponent(associateTag || ASSOCIATE_TAG);
  return `https://www.amazon.com/s?k=${q}&tag=${tag}`;
}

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

export function buildSavedListCopy(
  savedBooks: Book[],
  associateTag: string = ASSOCIATE_TAG
): string {
  return savedBooks
    .map(
      (b, i) =>
        `${i + 1}. ${b.title} (${b.author}) — ${buildAmazonUrl(b, associateTag)}`
    )
    .join('\n');
}

export function toggleBookId(savedIds: string[], bookId: string): string[] {
  return savedIds.includes(bookId)
    ? savedIds.filter((id) => id !== bookId)
    : [...savedIds, bookId];
}
