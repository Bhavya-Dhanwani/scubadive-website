'use client';
import { Perch } from '@/shared/motion/Perch';
import { Held } from '@/shared/ui/jsx/Held';
import { useFindScene } from '../../hooks/useFindScene';
import css from '../css/FindScene.module.css';

const people = [
  { name: 'Amara Okafor', mark: 'AO', color: '#7db7e8' },
  { name: 'Chloe Martin', mark: 'CM', color: '#a99be0' },
  { name: 'Jev Lindqvist', mark: 'JL', color: '#3fb6c6' },
  { name: 'Mira Sato', mark: 'MS', color: '#e0b36a' },
  { name: 'Priya Shah', mark: 'PS', color: '#e39bb2' },
];

export function FindScene() {
  const ref = useFindScene();
  return (
    <Held id="demo" hold={220} ref={ref} className={css.scene} pin={css.pin} busy>
      <h2 className={css.say} aria-label="Find Jev in Directory">
        {['Find', 'Jev', 'in', 'Directory'].map((word) => <span key={word} data-word="">{word} </span>)}
      </h2>
      <p className={css.note}>It starts while you are still talking.</p>
      <Perch className={css.wait} during="0 .12" />
      <div className={css.window} role="img" aria-label="Scuba Dive clicks the search field in a contacts app, types Jev, and finds Jev Lindqvist.">
        <div className={css.field}>
          <svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.500" /><path d="m13.200 13.200 3.600 3.600" /></svg>
          <span data-typed="" className={css.typed} />
          <Perch className={css.onField} during=".24 .52" />
        </div>
        <ul>
          {people.map(({ name, mark, color }) => (
            <li key={mark} className={mark === 'JL' ? css.found : undefined}>
              <i style={{ background: color }}>{mark}</i>{name}
              {mark === 'JL' && <Perch className={css.onRow} during=".64 1" />}
            </li>
          ))}
        </ul>
      </div>
    </Held>
  );
}
