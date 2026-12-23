// The three homepage textures. Each one takes a canvas context sized in CSS pixels and
// returns a step function. Call it once per frame. It returns true when the drawing is finished.
export type Step = () => boolean;
export type Painter = (ctx: CanvasRenderingContext2D, width: number, height: number) => Step;

/** Side of one grid square. Must match --cell in home.module.css. */
const CELL = 28;

const SLATE = '136, 162, 188';
const BLUE = '80, 122, 158';
const MIST = '183, 203, 210';

/** Seeded, so every visit draws the same picture. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 3D value noise from -1 to 1. */
function makeNoise(seed: number) {
  const next = random(seed);
  const table = Float32Array.from({ length: 4096 }, () => next() * 2 - 1);
  const at = (x: number, y: number, z: number) =>
    table[(Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & 4095];
  const ease = (t: number) => t * t * (3 - 2 * t);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  return (x: number, y: number, z = 0) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
    const u = ease(x - i), v = ease(y - j), w = ease(z - k);
    const plane = (l: number) => mix(
      mix(at(i, j, l), at(i + 1, j, l), u),
      mix(at(i, j + 1, l), at(i + 1, j + 1, l), u),
      v,
    );
    return mix(plane(k), plane(k + 1), w);
  };
}

/** Hero. Ruled lines are redrawn while their points wander, until the right side turns to ink. */
export const ink: Painter = (ctx, width, height) => {
  const PASSES = 260;
  const next = random(8);
  const rows = Math.ceil(height / CELL);
  const knots = Math.ceil(width / 26) + 4;
  const xs: Float32Array[] = [];
  const ys: Float32Array[] = [];
  for (let r = 0; r < rows; r++) {
    xs.push(Float32Array.from({ length: knots }, (_, k) => (k - 1.5) * 26));
    ys.push(new Float32Array(knots).fill((r + 0.5) * CELL));
  }
  ctx.globalCompositeOperation = 'lighter'; // Overlapping slate adds up to white.
  ctx.strokeStyle = `rgba(${SLATE}, 0.05)`;
  ctx.lineWidth = 0.8;

  let pass = 0;
  return () => {
    for (let r = 0; r < rows; r++) {
      const x = xs[r], y = ys[r];
      const loose = 0.6 + 0.4 * (r / rows);
      ctx.beginPath();
      ctx.moveTo(x[0], y[0]);
      for (let k = 1; k < knots - 1; k++) {
        ctx.quadraticCurveTo(x[k], y[k], (x[k] + x[k + 1]) / 2, (y[k] + y[k + 1]) / 2);
      }
      ctx.stroke();
      for (let k = 0; k < knots; k++) {
        const wander = 9 * loose * (k / knots) ** 1.8;
        x[k] += (next() - 0.5) * wander;
        y[k] += (next() - 0.5) * wander;
      }
    }
    return ++pass >= PASSES;
  };
};

/** Second section. Every square holds one of two arcs. Squares agree with their neighbours. */
export const field: Painter = (ctx, width, height) => {
  const noise = makeNoise(21);
  const columns = Math.ceil(width / CELL), rows = Math.ceil(height / CELL);
  const state = new Int8Array(columns * rows).fill(-1);
  const fill = ctx.createLinearGradient(0, 0, width, height);
  fill.addColorStop(0, `rgba(${MIST}, 0.25)`);
  fill.addColorStop(0.55, `rgba(${MIST}, 0.75)`);
  fill.addColorStop(1, `rgba(${BLUE}, 0.6)`);
  ctx.lineWidth = 1.5;

  let time = 0;
  return () => {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const on = noise(i * 0.085, j * 0.12, time) + 0.25 * noise(i * 0.3, j * 0.3, time * 2) > 0.16 ? 1 : 0;
        const cell = j * columns + i;
        if (state[cell] === on) continue;
        state[cell] = on;
        const x = i * CELL, y = j * CELL;
        ctx.clearRect(x, y, CELL, CELL);
        if (!on) continue;
        ctx.fillStyle = fill;
        ctx.fillRect(x, y, CELL, CELL);
        const flip = noise(i * 0.4, j * 0.4, 9) > 0;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        if (flip) {
          ctx.arc(x, y, CELL / 2, 0, Math.PI / 2);
          ctx.moveTo(x + CELL / 2, y + CELL);
          ctx.arc(x + CELL, y + CELL, CELL / 2, Math.PI, Math.PI * 1.5);
        } else {
          ctx.arc(x + CELL, y, CELL / 2, Math.PI / 2, Math.PI);
          ctx.moveTo(x + CELL / 2, y + CELL);
          ctx.arc(x, y + CELL, CELL / 2, 0, -Math.PI / 2, true);
        }
        ctx.stroke();
      }
    }
    time += 0.0016;
    return false;
  };
};

/** Third section. Many small paths follow the same current. */
export const current: Painter = (ctx, width, height) => {
  const STEPS = 260;
  const next = random(5);
  const noise = makeNoise(34);
  const count = Math.round((width * height) / 1100);
  const x = Float32Array.from({ length: count }, () => next() * width);
  const y = Float32Array.from({ length: count }, () => next() * height);
  const flow = (a: number, b: number) => noise(a / 330, b / 330) + 0.3 * noise(a / 120, b / 120, 4);
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineWidth = 0.7;

  let step = 0;
  return () => {
    ctx.strokeStyle = `rgba(${BLUE}, ${0.34 * Math.sin((Math.PI * (step + 1)) / (STEPS + 1))})`;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      // Moving at a right angle to the slope keeps every path on its own contour.
      const here = flow(x[i], y[i]);
      const dx = flow(x[i], y[i] + 1) - here, dy = here - flow(x[i] + 1, y[i]);
      const length = Math.hypot(dx, dy) || 1;
      ctx.moveTo(x[i], y[i]);
      x[i] += (dx / length) * 1.5;
      y[i] += (dy / length) * 1.5;
      ctx.lineTo(x[i], y[i]);
    }
    ctx.stroke();
    return ++step >= STEPS;
  };
};
