'use client';
import { light, part } from '@/shared/motion/math';
import { Perch } from '@/shared/motion/Perch';
import { useScene } from '@/shared/motion/useScene';
import { Held } from '@/shared/ui/jsx/Held';
import css from '../css/JarvisScene.module.css';

const models = ['OpenAI,', 'Anthropic,', 'Gemini,', 'OpenRouter,', 'or one on your own computer.'];

export function JarvisScene() {
  const ref = useScene<HTMLElement>((section) => {
    const names = section.querySelectorAll('[data-name]');
    return (p) => {
      section.style.setProperty('--p', String(part(p, 0.05, 0.85)));
      light(names, p, 0.1, 0.85);
    };
  });
  return (
    <Held id="jarvis" hold={140} ref={ref} busy>
      <div className={css.rings}>
        <svg viewBox="0 0 600 600" aria-hidden="true">
          <circle className={css.dots} cx="300" cy="300" r="292" />
          <circle className={css.arcs} cx="300" cy="300" r="262" />
          <circle className={css.track} cx="300" cy="300" r="232" />
          <circle className={css.hand} cx="300" cy="300" r="232" />
          <circle className={css.done} cx="300" cy="300" r="232" pathLength={1} />
        </svg>
        <Perch className={css.perch} />
      </div>
      <h2 data-rise="">Like Jarvis. But yours.</h2>
      <p data-rise="">Free, open source, and happy with any model.</p>
      <p className={css.models}>{models.map((name) => <span key={name} data-name="">{name} </span>)}</p>
    </Held>
  );
}
