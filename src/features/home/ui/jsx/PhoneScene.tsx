'use client';
import { useState } from 'react';
import { Perch } from '@/shared/motion/Perch';
import { poke } from '@/shared/motion/scenes';
import { Held } from '@/shared/ui/jsx/Held';
import css from '../css/PhoneScene.module.css';

const words = { open: 'Send it to Priya?', yes: 'Sent.', no: 'Okay, not sent.' };

export function PhoneScene() {
  const [answer, setAnswer] = useState<keyof typeof words>('open');
  const send = () => {
    setAnswer('yes');
    poke();
  };
  return (
    <Held id="phone" hold={60} className={css.scene} pin={css.pin}>
      <div className={css.phone}>
        <div className={css.screen}>
          <p className={css.you}>Send Priya the deck</p>
          <div className={css.ask} aria-live="polite">
            <p>{words[answer]}</p>
            {answer === 'open' ? (
              <div><button type="button" onClick={() => setAnswer('no')}>No</button><button type="button" onClick={send}>Yes</button></div>
            ) : (
              <button type="button" className={css.again} autoFocus onClick={() => setAnswer('open')}>Again</button>
            )}
          </div>
        </div>
        <Perch className={css.perch} />
      </div>
      <div>
        <h2 data-rise="">Also in your&nbsp;pocket.</h2>
        <p data-rise="">Ask from your phone. Your computer does it, and checks with you first.</p>
        <p data-rise="" className={css.soon}>Coming with the launch</p>
      </div>
    </Held>
  );
}
