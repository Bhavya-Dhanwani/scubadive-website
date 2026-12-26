'use client';
import { part } from '@/shared/motion/math';
import { poke } from '@/shared/motion/scenes';
import { useScene } from '@/shared/motion/useScene';

/** `at` is the place on the line, which is also the hour: the line runs from 05:36 to 20:42. */
export const routines = [
  { at: 0.18, time: '9:00', task: 'Post a coding tip' },
  { at: 0.5, time: '13:00', task: 'Sort my mail' },
  { at: 0.82, time: '18:00', task: 'Plan tomorrow' },
];

/** The drop rides the day, the clock follows it, and each routine it passes wakes up. */
export const useRoutineScene = () =>
  useScene<HTMLElement>((section) => {
    const clock = section.querySelector('[data-clock]')!;
    const marks = section.querySelectorAll('li');
    let done = 0;
    return (p) => {
      const t = part(p, 0.05, 0.92) * 0.95;
      const minutes = Math.round((5.6 + t * 15.1) * 12) * 5;
      clock.textContent = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      section.style.setProperty('--p', String(t));
      const passed = routines.filter(({ at }) => t >= at).length;
      marks.forEach((mark, i) => mark.toggleAttribute('data-on', i < passed));
      if (passed > done) poke();
      done = passed;
    };
  });
