'use client';
import { Perch } from '@/shared/motion/Perch';
import { Held } from '@/shared/ui/jsx/Held';
import { useDoubleEsc } from '../../hooks/useDoubleEsc';
import css from '../css/StopScene.module.css';

export function StopScene() {
  const { press, down, stopped } = useDoubleEsc();
  return (
    <Held id="safety" hold={60}>
      <Perch className={css.perch} />
      <div className={css.keys}>
        {[0, 1].map((key) => <button key={key} type="button" onClick={press} data-down={down === key || undefined}>esc</button>)}
      </div>
      <h2 data-rise="">Twice, and it stops.</h2>
      <p data-rise="">It also asks before it sends, deletes or pays.</p>
      <p aria-live="polite">{stopped ? 'Stopped.' : 'Try it.'}</p>
    </Held>
  );
}
