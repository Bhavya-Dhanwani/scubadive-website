'use client';
import { useEffect, useRef } from 'react';
import { startStage } from './startStage';
import css from './Stage.module.css';

/** Holds the wheel until Lenis is ready, for 3 seconds at most in case a script fails. */
const holdWheel = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){addEventListener('wheel',window.early=function(e){if(!e.ctrlKey)e.preventDefault()},{passive:false});setTimeout(function(){removeEventListener('wheel',window.early)},3000)}`;

/** The water behind the page and the drop that swims through it. */
export function Stage() {
  const water = useRef<HTMLCanvasElement>(null);
  const drop = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (water.current && drop.current) return startStage(water.current, drop.current);
  }, []);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: holdWheel }} />
      <canvas ref={water} className={css.water} aria-hidden="true" />
      <canvas ref={drop} className={css.drop} aria-hidden="true" />
    </>
  );
}
