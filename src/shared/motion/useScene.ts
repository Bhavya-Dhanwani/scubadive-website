'use client';
import { useEffect, useRef } from 'react';
import { scenes, type Play } from './scenes';

/**
 * Plays a held screen from the scroll. `setup` runs once with the section and returns
 * the function called with the progress, 0 to 1, on every frame the screen is near.
 */
export function useScene<T extends HTMLElement>(setup: (section: T) => Play) {
  const ref = useRef<T>(null);
  const start = useRef(setup);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    scenes.set(section, start.current(section));
    return () => void scenes.delete(section);
  }, []);
  return ref;
}
