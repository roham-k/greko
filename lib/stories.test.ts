import { existsSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { AFTER, BEFORE, MAIN } from './stories';

const stories = [...MAIN, ...BEFORE, ...AFTER];

it('every story has its own title and a logo that exists', () => {
  expect(new Set(stories.map((s) => s.title)).size).toBe(stories.length);
  expect(stories.filter((s) => !existsSync(`public${s.logo}`))).toEqual([]);
  expect(readdirSync('public/logos')).toHaveLength(stories.length);
});

it('rows of four are always full', () => {
  expect([MAIN, BEFORE, AFTER].map((group) => group.length % 4)).toEqual([0, 0, 0]);
});
