// Run with: npm test  (Node 22+ strips the TypeScript types on import.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { hiringPostsUrl, roleKeywords } from '../src/lib/linkedin.ts';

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

test('this role: same author filter, with the role as a quoted phrase', () => {
  const p = params(hiringPostsUrl(stripe, 'Product Manager, Payments'));
  assert.equal(p.get('authorCompany'), '["2135371"]');
  assert.equal(p.get('keywords'), 'hiring "Product Manager"');
});

test('the company name never goes in the keywords (it pulls in outsiders)', () => {
  assert.ok(!hiringPostsUrl(stripe, 'Product Manager').includes('Stripe'));
});

test('no company IDs: no link at all, rather than a keyword search', () => {
  assert.equal(hiringPostsUrl({ name: 'Stripe' }, 'Product Manager'), null);
  assert.equal(hiringPostsUrl({ name: 'Stripe', slug: 'stripe' }), null);
  assert.equal(hiringPostsUrl({ name: 'Stripe', ids: [] }), null);
});

test('role keywords drop the qualifiers a hiring post would not repeat', () => {
  assert.equal(roleKeywords('Senior Product Manager, Growth'), 'Senior Product Manager');
  assert.equal(roleKeywords('Staff Engineer (Remote, US)'), 'Staff Engineer');
  assert.equal(roleKeywords('Designer - Payments'), 'Designer');
  assert.equal(roleKeywords('Front-end Engineer'), 'Front-end Engineer');
  assert.equal(roleKeywords('  '), '');
  assert.equal(roleKeywords(undefined), '');
});

test('a blank role gives the same link as no role', () => {
  const co = { name: 'Stripe', ids: ['1'] };
  assert.equal(hiringPostsUrl(co, '   '), hiringPostsUrl(co));
});
