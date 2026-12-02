// Run with: npm test  (Node 22+ strips the TypeScript types on import.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { hiringPostsUrl, rolePhrases } from '../src/lib/linkedin.ts';

const params = (url) => new URL(url).searchParams;

const stripe = { name: 'Stripe', ids: ['2135371'] };

test('hiring posts search LinkedIn posts, not people', () => {
  assert.ok(hiringPostsUrl(stripe).startsWith('https://www.linkedin.com/search/results/content/?'));
});

test('any role: authors who work at the company now, newest first', () => {
  const p = params(hiringPostsUrl(stripe));
  assert.equal(p.get('authorCompany'), '["2135371"]');
  assert.equal(p.get('sortBy'), '"date_posted"');
  assert.equal(p.get('keywords'), 'hiring');
});

test('this role: same author filter, every part of the title as its own phrase', () => {
  const p = params(hiringPostsUrl(stripe, 'Product Manager, Payments'));
  assert.equal(p.get('authorCompany'), '["2135371"]');
  assert.equal(p.get('keywords'), 'hiring "Product Manager" "Payments"');
});

test('a title is never cut down to its first word ("Director, Operations")', () => {
  assert.equal(params(hiringPostsUrl(stripe, 'Director, Operations')).get('keywords'), 'hiring "Director" "Operations"');
});

test('the company name never goes in the keywords (it pulls in outsiders)', () => {
  assert.ok(!hiringPostsUrl(stripe, 'Product Manager').includes('Stripe'));
});

test('no company IDs: no link at all, rather than a keyword search', () => {
  assert.equal(hiringPostsUrl({ name: 'Stripe' }, 'Product Manager'), null);
  assert.equal(hiringPostsUrl({ name: 'Stripe', slug: 'stripe' }), null);
  assert.equal(hiringPostsUrl({ name: 'Stripe', ids: [] }), null);
});

test('role phrases keep every part of the title and drop bracketed extras', () => {
  assert.deepEqual(rolePhrases('Senior Product Manager, Growth'), ['Senior Product Manager', 'Growth']);
  assert.deepEqual(rolePhrases('Staff Engineer (Remote, US)'), ['Staff Engineer']);
  assert.deepEqual(rolePhrases('Designer - Payments'), ['Designer', 'Payments']);
  assert.deepEqual(rolePhrases('Front-end Engineer'), ['Front-end Engineer']);
  assert.deepEqual(rolePhrases('  '), []);
  assert.deepEqual(rolePhrases(undefined), []);
});

test('a blank role gives the same link as no role', () => {
  const co = { name: 'Stripe', ids: ['1'] };
  assert.equal(hiringPostsUrl(co, '   '), hiringPostsUrl(co));
});
