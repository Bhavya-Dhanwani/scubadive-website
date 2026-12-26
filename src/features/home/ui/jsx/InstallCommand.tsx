'use client';
import { useState } from 'react';
import { site } from '@/shared/site';
import css from '../css/InstallCommand.module.css';

export function InstallCommand() {
  const [label, setLabel] = useState('Copy');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.install);
      setLabel('Copied');
    } catch {
      setLabel('Select it'); // the browser said no: the text can still be selected by hand
    }
    setTimeout(() => setLabel('Copy'), 1800);
  };
  return (
    <div className={css.command}>
      <code>{site.install}</code>
      <button type="button" onClick={copy} aria-live="polite">{label}</button>
    </div>
  );
}
