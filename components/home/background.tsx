'use client';

import { useEffect, useRef } from 'react';
import { makeField } from '@/lib/field';
import styles from './home.module.css';

const STEP_MS = 50;

/** One moving background that stays in place while the page scrolls over it. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let draw: ReturnType<typeof makeField> | undefined;
    let time = 0;
    let last = 0;
    let frame = 0;

    const resize = new ResizeObserver(() => {
      const density = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * density; // Also clears the canvas and resets the context.
      canvas.height = canvas.clientHeight * density;
      ctx.scale(density, density);
      draw = makeField(ctx, canvas.clientWidth, canvas.clientHeight);
      draw(time);
    });
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < STEP_MS) return;
      last = now;
      draw?.((time += 0.0025));
    };
    resize.observe(canvas);
    if (!still) frame = requestAnimationFrame(tick);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className={styles.background} aria-hidden="true" />;
}
