'use client';
import { useSyncExternalStore } from 'react';
import type { System } from '@/shared/site';

const read = (): System | null => {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad/.test(ua)) return null;
  return /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) ? 'mac' : /Linux/.test(ua) ? 'linux' : null;
};

/** The visitor's own system, so its download stands out. Unknown while the page is built. */
export const useSystem = () => useSyncExternalStore(() => () => {}, read, () => null);
