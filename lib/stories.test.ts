import { existsSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { AFTER, BEFORE, MAIN } from './stories';
import { SECTORS } from './sectors';

const stories = [...MAIN, ...BEFORE, ...AFTER];

it('every story has its own title, a print and a logo, and no file is left over', () => {
  expect(new Set(stories.map((s) => s.title)).size).toBe(stories.length);
  expect(stories.filter((s) => !existsSync(`public/logos/${s.slug}.svg`) || !existsSync(`public/prints/${s.slug}.webp`))).toEqual([]);
  expect(readdirSync('public/logos')).toHaveLength(stories.length);
  expect(readdirSync('public/prints')).toHaveLength(stories.length + 1); // One more for the calendar.
});

it('stories use real sectors and come in pairs, newest first', () => {
  const names = SECTORS.map((s) => s.name);
  expect(stories.filter((s) => !names.includes(s.sector))).toEqual([]);
  expect([MAIN, BEFORE, AFTER].map((group) => group.length % 2)).toEqual([0, 0, 0]);
  const dates = stories.map((s) => s.date);
  expect(dates).toEqual([...dates].sort().reverse());
});
