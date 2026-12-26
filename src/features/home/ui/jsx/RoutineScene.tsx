'use client';
import { Perch } from '@/shared/motion/Perch';
import { Held } from '@/shared/ui/jsx/Held';
import { routines, useRoutineScene } from '../../hooks/useRoutineScene';
import css from '../css/RoutineScene.module.css';

export function RoutineScene() {
  const ref = useRoutineScene();
  return (
    <Held id="routines" hold={170} ref={ref}>
      <div className={css.clock} data-clock="" aria-hidden="true">07:00</div>
      <div className={css.line}><b /><Perch className={css.perch} /></div>
      <ol className={css.marks}>
        {routines.map(({ at, time, task }) => (
          <li key={time} style={{ left: `${at * 100}%` }}><b>{time}</b> {task}</li>
        ))}
      </ol>
      <h2 data-rise="">Say it once. It runs every day.</h2>
      <p data-rise="">Your routines start on time, and ask before they post or send.</p>
    </Held>
  );
}
