'use client';
import type { FormEvent } from 'react';
import css from '../css/AskBox.module.css';

export function AskBox({ onAsk }: { onAsk: (text: string) => void }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get('text') ?? '').trim();
    if (!text) return;
    onAsk(text);
    e.currentTarget.reset();
  };
  return (
    <form className={css.box} onSubmit={submit}>
      <input name="text" aria-label="What should Scuba Dive do?" placeholder="Ask Scuba Dive" maxLength={200} autoComplete="off" />
      <button type="submit" aria-label="Start">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
      </button>
    </form>
  );
}
