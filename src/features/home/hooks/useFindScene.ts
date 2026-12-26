'use client';
import { clamp } from '@/shared/motion/math';
import { poke } from '@/shared/motion/scenes';
import { useScene } from '@/shared/motion/useScene';

/** The words light up as they are said; the drop clicks the field, types, and clicks the row. */
export const useFindScene = () =>
  useScene<HTMLElement>((section) => {
    const words = section.querySelectorAll('[data-word]');
    const typed = section.querySelector('[data-typed]')!;
    let step = 0;
    return (p) => {
      words.forEach((word, i) => word.toggleAttribute('data-on', p > 0.02 + i * 0.075)); // still talking when step 1 starts
      const next = p < 0.24 ? 0 : p < 0.44 ? 1 : p < 0.64 ? 2 : 3;
      const value = next < 2 ? '' : 'Jev'.slice(0, clamp(Math.ceil(((p - 0.44) / 0.12) * 3), 1, 3));
      if (typed.textContent !== value) typed.textContent = value;
      if (next > step && next % 2) poke(); // the drop lands on exactly this scroll, so it clicks
      step = next;
      section.dataset.step = String(next);
    };
  });
