import { expect, it } from 'vitest';
import { letter } from './lettering';
import { WORDMARK } from './marks';

const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);

it('draws "greko" exactly like the logo', () => {
  const word = letter('Greko');
  expect(word?.d).toBe(WORDMARK.d);
  expect(`0 0 ${word?.width} ${word?.height}`).toBe(WORDMARK.viewBox);
});

it('has every letter from a to z, inside its box', () => {
  for (const character of 'abcdefghijklmnopqrstuvwxyz') {
    const word = letter(character);
    expect(word, character).not.toBeNull();
    expect(Math.max(...numbers(word!.d))).toBeLessThanOrEqual(315);
    expect(Math.min(...numbers(word!.d))).toBeGreaterThanOrEqual(0);
  }
});

it('leaves names with other characters to the font', () => {
  for (const name of ['José', 'Anne Marie', "O'Neil", '']) expect(letter(name)).toBeNull();
});
