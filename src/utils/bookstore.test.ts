import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKS } from '../data/books';
import {
  ASSOCIATE_TAG,
  buildAmazonUrl,
  buildSavedListCopy,
  getFilteredBooks,
  toggleBookId,
} from './bookstore';

test('buildAmazonUrl encodes title, author, and silent associate tag', () => {
  assert.equal(ASSOCIATE_TAG, 'foliocollecti-20');
  const defaultUrl = buildAmazonUrl(BOOKS[0]);
  assert.equal(
    defaultUrl,
    'https://www.amazon.com/s?k=Atomic%20Habits%20James%20Clear%20book&tag=foliocollecti-20'
  );
  const fallbackUrl = buildAmazonUrl(BOOKS[0], '');
  assert.ok(fallbackUrl.includes('tag=foliocollecti-20'));
});

test('getFilteredBooks filters by category, search in active language, and sorts', () => {
  const financeOnly = getFilteredBooks(BOOKS, {
    category: 'Finance',
    search: '',
    sort: 'featured',
    lang: 'en',
  });
  assert.equal(financeOnly.length, 1);
  assert.equal(financeOnly[0].id, 'psychology-of-money');

  const bmSearch = getFilteredBooks(BOOKS, {
    category: 'All',
    search: 'kewangan',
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

test('buildSavedListCopy formats numbered reading list with Amazon associate URLs', () => {
  const listCopy = buildSavedListCopy([BOOKS[0], BOOKS[2]]);
  assert.ok(listCopy.startsWith('1. Atomic Habits (James Clear) — '));
  assert.ok(listCopy.includes('\n2. Deep Work (Cal Newport) — '));
  assert.ok(listCopy.includes(`&tag=${ASSOCIATE_TAG}`));
});
