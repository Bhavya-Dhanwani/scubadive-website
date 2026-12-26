'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { mood } from '@/shared/motion/scenes';

/** Esc twice within a second puts the drop to sleep for four seconds, as it stops the app. */
export function useDoubleEsc() {
  const first = useRef(-1e9);
  const timers = useRef<{ up?: ReturnType<typeof setTimeout>; wake?: ReturnType<typeof setTimeout> }>({});
  const [down, setDown] = useState<number | null>(null);
  const [stopped, setStopped] = useState(false);

  const press = useCallback(() => {
    const now = performance.now();
    const twice = now - first.current < 1000;
    first.current = twice ? -1e9 : now;
    setDown(twice ? 1 : 0);
    clearTimeout(timers.current.up);
    timers.current.up = setTimeout(() => setDown(null), 180);
    if (!twice) return;
    mood.asleep = true;
    setStopped(true);
    clearTimeout(timers.current.wake);
    timers.current.wake = setTimeout(() => {
      mood.asleep = false;
      setStopped(false);
    }, 4000);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.repeat) press();
    };
    const pending = timers.current;
    addEventListener('keydown', key);
    return () => {
      removeEventListener('keydown', key);
      clearTimeout(pending.up);
      clearTimeout(pending.wake);
      mood.asleep = false;
    };
  }, [press]);

  return { press, down, stopped };
}
