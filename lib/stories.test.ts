import { existsSync } from 'node:fs';
import { expect, it } from 'vitest';
import { MORE, REST, TOP } from './stories';

it('every story has its own title and an image that exists', () => {
  const stories = [...TOP, ...MORE, ...REST];
  expect(new Set(stories.map((s) => s.title)).size).toBe(stories.length);
  expect(stories.filter((s) => !existsSync(`public${s.image}`))).toEqual([]);
});
