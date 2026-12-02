import { describe, expect, it } from 'vitest';
import { hiringPostsUrl, rolePhrases } from '../src/lib/linkedin';

const params = (url: string | null) => new URL(url!).searchParams;
const stripe = { name: 'Stripe', ids: ['2135371'] };

describe('hiringPostsUrl', () => {
  it('searches LinkedIn posts, not people', () => {
    expect(hiringPostsUrl(stripe)).toMatch(/^https:\/\/www\.linkedin\.com\/search\/results\/content\/\?/);
  });

  it('any role: authors who work at the company now, newest first', () => {
    const p = params(hiringPostsUrl(stripe));
    expect(p.get('authorCompany')).toBe('["2135371"]');
    expect(p.get('sortBy')).toBe('"date_posted"');
    expect(p.get('keywords')).toBe('hiring');
  });

  it('this role: same author filter, every part of the title as its own phrase', () => {
    const p = params(hiringPostsUrl(stripe, 'Product Manager, Payments'));
    expect(p.get('authorCompany')).toBe('["2135371"]');
    expect(p.get('keywords')).toBe('hiring "Product Manager" "Payments"');
  });

  it('never cuts a title down to its first word ("Director, Operations")', () => {
    expect(params(hiringPostsUrl(stripe, 'Director, Operations')).get('keywords')).toBe('hiring "Director" "Operations"');
  });

  it('keeps the company name out of the keywords (it pulls in outsiders)', () => {
    expect(hiringPostsUrl(stripe, 'Product Manager')).not.toContain('Stripe');
  });

  it('gives no link without company IDs, rather than a keyword search', () => {
    expect(hiringPostsUrl({ name: 'Stripe' }, 'Product Manager')).toBeNull();
    expect(hiringPostsUrl({ name: 'Stripe', slug: 'stripe' })).toBeNull();
    expect(hiringPostsUrl({ name: 'Stripe', ids: [] })).toBeNull();
  });

  it('treats a blank role like no role', () => {
    expect(hiringPostsUrl(stripe, '   ')).toBe(hiringPostsUrl(stripe));
  });
});

describe('rolePhrases', () => {
  it('keeps every part of the title and drops bracketed extras', () => {
    expect(rolePhrases('Senior Product Manager, Growth')).toEqual(['Senior Product Manager', 'Growth']);
    expect(rolePhrases('Staff Engineer (Remote, US)')).toEqual(['Staff Engineer']);
    expect(rolePhrases('Designer - Payments')).toEqual(['Designer', 'Payments']);
    expect(rolePhrases('Front-end Engineer')).toEqual(['Front-end Engineer']);
    expect(rolePhrases('  ')).toEqual([]);
    expect(rolePhrases(undefined)).toEqual([]);
  });
});
