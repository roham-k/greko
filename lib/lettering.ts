// The alphabet of the greko logo. The logo only has g, r, e, k and o, so the rest are new letters on its grid.
// Also draws the marks that sit beside links.

/** Side of one square, corner radius and space between letters, as in the logo. */
const CELL = 35, RADIUS = 6, SPACE = 8.75;
/** Rows of a letter: 2 above the small letters, 5 for the small letters, 2 below. */
export const ROWS = { above: 2, body: 5, below: 2 };

// Rows run from top to bottom. Letters that start lower or end higher leave rows out.
const LETTERS: Record<string, [top: number, rows: string]> = {
  a: [2, '###. ...# .### #..# .###'],
  b: [0, '#... #... ###. #..# #..# #..# ###.'],
  c: [2, '.### #... #... #... .###'],
  d: [0, '...# ...# .### #..# #..# #..# .###'],
  e: [2, '.##. #..# #### #... .###'],
  f: [0, '.## #.. ### #.. #.. #.. #..'],
  g: [2, '.### #..# #..# #..# .### ...# ###.'],
  h: [0, '#... #... ###. #..# #..# #..# #..#'],
  i: [0, '# . # # # # #'],
  j: [0, '.# .. .# .# .# .# .# .# #.'],
  k: [0, '#... #... #..# #..# ###. #..# #..#'],
  l: [0, '#. #. #. #. #. #. .#'],
  m: [2, '####. #.#.# #.#.# #.#.# #.#.#'],
  n: [2, '###. #..# #..# #..# #..#'],
  o: [2, '.##. #..# #..# #..# .##.'],
  p: [2, '###. #..# #..# #..# ###. #... #...'],
  q: [2, '.### #..# #..# #..# .### ...# ...#'],
  r: [2, '.## #.. #.. #.. #..'],
  s: [2, '.### #... .##. ...# ###.'],
  t: [1, '#.. ### #.. #.. #.. .##'],
  u: [2, '#..# #..# #..# #..# .###'],
  v: [2, '#..# #..# #..# #..# .##.'],
  w: [2, '#.#.# #.#.# #.#.# #.#.# .#.#.'],
  x: [2, '#..# #..# .##. #..# #..#'],
  y: [2, '#..# #..# #..# #..# .### ...# ###.'],
  z: [2, '#### ...# .##. #... ####'],
};

type Point = [x: number, y: number];

/** Outlines the filled squares, rounds every corner, and joins squares that only touch at a corner. */
export function outline(rows: string[], left = 0, top = 0) {
  const on = (x: number, y: number) => rows[y]?.[x] === '#';
  const edges = new Map<string, Point[]>(); // Start of an edge to the directions that leave it.
  const add = (x: number, y: number, direction: Point) =>
    edges.set(`${x},${y}`, [...(edges.get(`${x},${y}`) ?? []), direction]);
  rows.forEach((row, y) => [...row].forEach((_, x) => {
    if (!on(x, y)) return;
    if (!on(x, y - 1)) add(x, y, [1, 0]);
    if (!on(x + 1, y)) add(x + 1, y, [0, 1]);
    if (!on(x, y + 1)) add(x + 1, y + 1, [-1, 0]);
    if (!on(x - 1, y)) add(x, y + 1, [0, -1]);
  }));

  const loops: { at: Point; from: Point; to: Point }[][] = [];
  for (let y = 0; y <= rows.length; y++) {
    for (let x = 0; x <= rows[0].length; x++) {
      while (edges.get(`${x},${y}`)?.length) {
        const start: Point = [x, y];
        let at = start;
        let from = edges.get(`${x},${y}`)!.shift()!;
        const first = from;
        const corners: { at: Point; from: Point; to: Point }[] = [];
        for (;;) {
          at = [at[0] + from[0], at[1] + from[1]];
          const closed = at[0] === x && at[1] === y;
          const choices = closed ? [first] : edges.get(`${at[0]},${at[1]}`)!;
          // Where two squares touch at a corner, turning left keeps them in one shape.
          const left = choices.findIndex((c) => c[0] === from[1] && c[1] === -from[0]);
          const to = closed ? first : choices.splice(Math.max(left, 0), 1)[0];
          if (to[0] !== from[0] || to[1] !== from[1]) corners.push({ at, from, to });
          if (closed) break;
          from = to;
        }
        loops.push([corners[corners.length - 1], ...corners.slice(0, -1)]);
      }
    }
  }

  return loops.map((corners) => corners.map(({ at, from, to }, i) => {
    const x = left + at[0] * CELL, y = top + at[1] * CELL;
    const turn = from[0] * to[1] - from[1] * to[0] > 0 ? 1 : 0;
    return `${i ? 'L' : 'M'}${x - from[0] * RADIUS} ${y - from[1] * RADIUS}`
      + `A${RADIUS} ${RADIUS} 0 0 ${turn} ${x + to[0] * RADIUS} ${y + to[1] * RADIUS}`;
  }).join('') + 'Z').join('');
}

/** A word in the letters of the logo, or null when it has characters other than a to z. */
export function letter(word: string) {
  let x = 0;
  let d = '';
  for (const character of word.toLowerCase()) {
    const entry = LETTERS[character];
    if (!entry) return null;
    const rows = entry[1].split(' ');
    d += outline(rows, x, entry[0] * CELL);
    x += rows[0].length * CELL + SPACE;
  }
  return d ? { d, width: x - SPACE, height: (ROWS.above + ROWS.body + ROWS.below) * CELL } : null;
}
