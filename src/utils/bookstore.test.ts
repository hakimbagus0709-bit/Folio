import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKS, CATEGORIES } from '../data/books';
import {
  buildSavedListCopy,
  getEditorialWordCount,
  getFilteredBooks,
  toggleBookId,
} from './bookstore';

test('catalog contains 12 real books across all 6 categories with valid Barnes & Noble URLs', () => {
  assert.equal(BOOKS.length, 12);

  for (const cat of CATEGORIES.filter((c) => c !== 'All')) {
    const countInCat = BOOKS.filter((b) => b.category === cat).length;
    assert.equal(countInCat, 2, `Expected 2 books in category ${cat}`);
  }

  for (const book of BOOKS) {
    assert.ok(
      book.buyUrl.startsWith('https://www.barnesandnoble.com/'),
      `Expected valid Barnes & Noble URL for ${book.title}, got ${book.buyUrl}`
    );
    assert.ok(!book.buyUrl.includes('amazon.com'));
    assert.equal(book.takeaways.en.length, 3);
    assert.equal(book.takeaways.bm.length, 3);
  }
});

test('every book has an original English editorial review between 220 and 280 words', () => {
  for (const book of BOOKS) {
    const words = getEditorialWordCount(book, 'en');
    assert.ok(
      words >= 220 && words <= 280,
      `Expected 220-280 words for "${book.title}", got ${words}`
    );
  }
});

test('getFilteredBooks filters by category, search in active language, and sorts', () => {
  const financeOnly = getFilteredBooks(BOOKS, {
    category: 'Finance',
    search: '',
    sort: 'featured',
    lang: 'en',
  });
  assert.equal(financeOnly.length, 2);

  const bmSearch = getFilteredBooks(BOOKS, {
    category: 'All',
    search: 'Morgan Housel',
    sort: 'featured',
    lang: 'bm',
  });
  assert.equal(bmSearch.length, 1);
  assert.equal(bmSearch[0].id, 'psychology-of-money');

  const sortedByTitle = getFilteredBooks(BOOKS, {
    category: 'All',
    search: '',
    sort: 'title',
    lang: 'en',
  });
  assert.equal(sortedByTitle[0].id, 'atomic-habits');
  assert.equal(sortedByTitle[sortedByTitle.length - 1].id, 'zero-to-one');

  const sortedByAuthor = getFilteredBooks(BOOKS, {
    category: 'All',
    search: '',
    sort: 'author',
    lang: 'en',
  });
  assert.equal(sortedByAuthor[0].author, 'Cal Newport');
});

test('toggleBookId adds and removes book IDs immutably', () => {
  const added = toggleBookId([], 'atomic-habits');
  assert.deepEqual(added, ['atomic-habits']);
  const removed = toggleBookId(added, 'atomic-habits');
  assert.deepEqual(removed, []);
});

test('buildSavedListCopy formats numbered reading list with Barnes & Noble URLs', () => {
  const listCopy = buildSavedListCopy([BOOKS[0], BOOKS[4]]);
  assert.ok(listCopy.startsWith('1. Atomic Habits (James Clear) — '));
  assert.ok(listCopy.includes('barnesandnoble.com'));
  assert.ok(listCopy.includes('\n2. Deep Work (Cal Newport) — '));
});
