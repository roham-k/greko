import { expect, it } from 'vitest';
import type { Article } from './feeds';
import { getHeadlines, getPulse, MAX_DOTS } from './pulse';
import type { Sector } from './sectors';

const now = new Date('2026-12-22T12:00:00Z');
const article = (sector: string, publishedAt: string, source = 'A', url = Math.random().toString()): Article =>
  ({ title: 't', summary: '', url, source, sector, publishedAt });
const sectors = ['a', 'b'].map((slug): Sector => ({ slug, name: slug, description: '', feeds: [] }));

it('counts only the last 24 hours, busiest sector first', () => {
  const { rows, total, perDot } = getPulse([
    article('a', '2026-12-22T11:00:00Z'),
    article('b', '2026-12-22T11:00:00Z'), article('b', '2026-12-21T12:00:01Z'),
    article('a', '2026-12-21T12:00:00Z'), article('a', '2026-12-22T12:00:01Z'),
  ], sectors, now);
  expect(rows.map((r) => [r.slug, r.count, r.dots])).toEqual([['b', 2, 2], ['a', 1, 1]]);
  expect([total, perDot]).toEqual([3, 1]);
});

it('groups stories into dots when there are too many', () => {
  const { rows, perDot } = getPulse(Array.from({ length: 50 }, () => article('a', '2026-12-22T11:00:00Z')), sectors, now);
  expect(perDot).toBe(3);
  expect(rows[0].dots).toBeLessThanOrEqual(MAX_DOTS);
  expect(rows[1]).toMatchObject({ count: 0, dots: 0 });
});

it('works with no stories', () => expect(getPulse([], sectors, now)).toMatchObject({ total: 0, perDot: 1 }));

it('takes one headline per source before repeating a source', () => {
  const list = [article('a', '', 'A', '1'), article('a', '', 'A', '2'), article('a', '', 'B', '3')];
  expect(getHeadlines(list, 3).map((a) => a.url)).toEqual(['1', '3', '2']);
});
