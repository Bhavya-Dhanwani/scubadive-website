'use client';
import { clamp, light, part, smooth } from '@/shared/motion/math';
import { pinTo } from '@/shared/motion/pinTo';
import { useScene } from '@/shared/motion/useScene';

/** Draws the lesson line by line, with the drop's tip as the pen, then steps back from it. */
export const useLessonScene = () =>
  useScene<HTMLElement>((section) => {
    const svg = section.querySelector('svg')!;
    const perch = section.querySelector<HTMLElement>('[data-perch]')!;
    const labels = section.querySelectorAll('text');
    const lines = [...section.querySelectorAll('path')].map((el) => ({ el, long: el.getTotalLength() }));
    const ink = lines.reduce((sum, { long }) => sum + long, 0);
    lines.forEach(({ el, long }) => { el.style.strokeDasharray = `${long} ${long + 9}`; });
    return (p) => {
      let left = part(p, 0.06, 0.8) * ink;
      let tip = lines[0].el.getPointAtLength(0);
      for (const { el, long } of lines) {
        const now = clamp(left, 0, long);
        el.style.strokeDashoffset = String(long - now + (now ? 0 : 4));
        el.toggleAttribute('data-on', now >= long);
        if (left > 0) tip = el.getPointAtLength(now);
        left -= long;
      }
      const aside = smooth(part(p, 0.81, 0.92));
      pinTo(perch, svg, { x: tip.x + aside * 62, y: tip.y + aside * 8 });
      light(labels, p, 0.78, 0.95);
    };
  });
