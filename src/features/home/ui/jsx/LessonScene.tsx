'use client';
import { Perch } from '@/shared/motion/Perch';
import { Held } from '@/shared/ui/jsx/Held';
import { useLessonScene } from '../../hooks/useLessonScene';
import css from '../css/LessonScene.module.css';

export function LessonScene() {
  const ref = useLessonScene();
  return (
    <Held id="teach" hold={190} ref={ref} busy>
      <p className={css.you}>Teach me Pythagoras</p>
      <div className={css.board} role="img" aria-label="Scuba Dive draws a right triangle with a square on each side: a squared plus b squared equals c squared.">
        <svg viewBox="160 -14 330 340">
          <path className={css.ink} d="M270 200V116L382 200Z" />
          <path style={{ color: '#2f9bff' }} d="M270 116H186V200H270" />
          <path style={{ color: '#16b3c4' }} d="M270 200V312H382V200" />
          <path style={{ color: '#7a6cf0' }} d="M270 116L354 4L466 88L382 200" />
          <text x="228" y="158">a²</text><text x="326" y="256">b²</text><text x="368" y="102">c²</text>
        </svg>
        <Perch className={css.perch} />
      </div>
      <h2 data-rise="">Ask, and it teaches.</h2>
      <p data-rise="">It draws right on your screen, step by step.</p>
    </Held>
  );
}
