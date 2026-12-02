// Run with: npm test  (Node 22+ strips the TypeScript types on import.)
import test from 'node:test';
import assert from 'node:assert/strict';
import { hiringPostsUrl, roleKeywords } from '../src/lib/linkedin.ts';

const params = (url) => new URL(url).searchParams;

test('hiring posts search LinkedIn posts, not people', () => {
  const url = hiringPostsUrl({ name: 'Stripe' });
  assert.ok(url.startsWith('https://www.linkedin.com/search/results/content/?'));
});

test('with company IDs: filtered to authors who work there, newest first', () => {
  const p = params(hiringPostsUrl({ name: 'Stripe', ids: ['2135371'] }));
  assert.equal(p.get('authorCompany'), '["2135371"]');
  assert.equal(p.get('sortBy'), '"date_posted"');
  // The filter already pins the company, so the name stays out of the keywords.
  assert.equal(p.get('keywords'), 'hiring');
});

test('with company IDs and a role: the role is a quoted phrase', () => {
  const p = params(hiringPostsUrl({ name: 'Stripe', ids: ['2135371'] }, 'Product Manager'));
  assert.equal(p.get('keywords'), 'hiring "Product Manager"');
});

test('without IDs (name or slug only): falls back to the company name as a keyword', () => {
  for (const co of [{ name: 'Skyroot Aerospace' }, { name: 'Skyroot Aerospace', slug: 'skyroot' }]) {
    const p = params(hiringPostsUrl(co, 'Avionics Engineer'));
    assert.equal(p.get('authorCompany'), null);
    assert.equal(p.get('keywords'), 'hiring "Skyroot Aerospace" "Avionics Engineer"');
    assert.equal(p.get('sortBy'), '"date_posted"');
  }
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
