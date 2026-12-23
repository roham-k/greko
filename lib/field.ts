// The background of the site. Every square of a grid holds one of two arcs, and is either lit or faint.
// Squares agree with their neighbours, so the shapes look grown although each one is made of pixels.

/** Side of one square in CSS pixels. Must match --cell in globals.css. */
const CELL = 28;
const LIT = 'rgb(255 255 255 / 0.12)', FAINT = 'rgb(255 255 255 / 0.075)';

function makeNoise() {
  let seed = 21; // Fixed, so every visit starts from the same picture.
  const table = Float32Array.from({ length: 4096 }, () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2147483648 - 1;
  });
  const at = (x: number, y: number, z: number) =>
    table[(Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & 4095];
  const ease = (t: number) => t * t * (3 - 2 * t);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  /** Smooth value noise from -1 to 1. */
  return (x: number, y: number, z: number) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
    const u = ease(x - i), v = ease(y - j);
    const plane = (l: number) => mix(
      mix(at(i, j, l), at(i + 1, j, l), u),
      mix(at(i, j + 1, l), at(i + 1, j + 1, l), u),
      v,
    );
    return mix(plane(k), plane(k + 1), ease(z - k));
  };
}

/** Returns a function that draws the field at a moment in time. Only squares that changed are redrawn. */
export function makeField(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const noise = makeNoise();
  const columns = Math.ceil(width / CELL), rows = Math.ceil(height / CELL);
  const state = new Int8Array(columns * rows).fill(-1);
  const half = CELL / 2, quarter = Math.PI / 2;
  ctx.fillStyle = 'rgb(255 255 255 / 0.055)';
  ctx.lineWidth = 1.5;

  return (time: number) => {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const on = noise(i * 0.085, j * 0.12, time) + 0.25 * noise(i * 0.3, j * 0.3, time * 2) > 0.06 ? 1 : 0;
        const cell = j * columns + i;
        if (state[cell] === on) continue;
        state[cell] = on;
        const x = i * CELL, y = j * CELL;
        ctx.clearRect(x, y, CELL, CELL);
        if (on) ctx.fillRect(x, y, CELL, CELL);
        ctx.strokeStyle = on ? LIT : FAINT;
        ctx.beginPath();
        if (noise(i * 0.4, j * 0.4, 9) > 0) {
          ctx.arc(x, y, half, 0, quarter);
          ctx.moveTo(x + half, y + CELL);
          ctx.arc(x + CELL, y + CELL, half, 2 * quarter, 3 * quarter);
        } else {
          ctx.arc(x + CELL, y, half, quarter, 2 * quarter);
          ctx.moveTo(x + half, y + CELL);
          ctx.arc(x, y + CELL, half, 0, -quarter, true);
        }
        ctx.stroke();
      }
    }
  };
}
