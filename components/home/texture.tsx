'use client';

import { useEffect, useRef } from 'react';
import * as textures from '@/lib/textures';

type Props = { name: keyof typeof textures; className: string };

/** Draws one texture behind a section. It only runs while the section is on screen. */
export function Texture({ name, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let step: textures.Step | null = null;
    let visible = false;
    let frame = 0;
    let last = 0;
    let width = 0, height = 0;

    const tick = (now: number) => {
      frame = 0;
      if (!step || !visible) return;
      // Hold fast screens to about 60 steps a second, so the pace is the same everywhere.
      if (!still && now - last < 14) return play();
      last = now;
      let done = step();
      if (still) {
        // With reduced motion, work ahead out of sight and show only the finished drawing.
        for (let i = 0; i < 7 && !done && name !== 'field'; i++) done = step();
        done ||= name === 'field';
      }
      if (done) step = null;
      if (done || !still) canvas.style.opacity = '1';
      if (!done) frame = requestAnimationFrame(tick);
    };
    const play = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const density = Math.min(devicePixelRatio, 2);
      canvas.width = width * density; // Also clears the canvas and resets the context.
      canvas.height = height * density;
      ctx.scale(density, density);
      if (still) canvas.style.opacity = '0';
      step = textures[name](ctx, width, height);
      play();
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
    });
    resize.observe(canvas);
    watch.observe(canvas);
    return () => {
      resize.disconnect();
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [name]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
