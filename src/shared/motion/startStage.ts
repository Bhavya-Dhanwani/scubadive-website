import Lenis from 'lenis';
import { clamp } from './math';
import { program, type Draw } from './program';
import { chart, place, type Stop } from './route';
import { mood, poke, scenes } from './scenes';
import { DROP, SEA } from './shaders';

declare global {
  interface Window {
    /** Set by an inline script: holds the wheel until Lenis is ready. */
    early?: (e: WheelEvent) => void;
  }
}

/**
 * Smooth wheel scrolling with a pace: slower on a held screen, quicker between them, and
 * one hard flick can only get so far ahead. Touch keeps the phone's own scrolling.
 */
function pacedScroll(stops: () => Stop[]) {
  const lenis: Lenis = new Lenis({
    lerp: 0.085,
    anchors: true,
    virtualScroll(e) {
      if (!e.event.type.includes('wheel') || !e.deltaY || e.event.ctrlKey) return true;
      const held = stops().some((s) => s.held && scrollY > s.held[0] - 20 && scrollY < s.held[1]);
      const way = Math.sign(e.deltaY);
      const ahead = (lenis.targetScroll - lenis.scroll) * way;
      const room = innerHeight * (held ? 0.2 : 0.6) - ahead;
      // never 0: that would hand the wheel back to the browser
      e.deltaY = way * Math.max(0.01, Math.min(Math.abs(e.deltaY) * (held ? 0.5 : 1.2), room));
      return true;
    },
  });
  return lenis;
}

/** Runs the water, the drop, the smooth scroll and every scene in one loop. Returns the clean-up. */
export function startStage(water: HTMLCanvasElement, canvas: HTMLCanvasElement) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const off = new AbortController();
  const { signal } = off;

  let stops = chart(calm);
  const measure = () => {
    stops = chart(calm);
  };
  const size = new ResizeObserver(measure);
  size.observe(document.body);
  addEventListener('resize', measure, { signal });

  const lenis = calm ? null : pacedScroll(() => stops);
  if (window.early) removeEventListener('wheel', window.early);

  const surface = new IntersectionObserver(
    (seen) =>
      seen.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute('data-seen', '');
        surface.unobserve(e.target);
      }),
    { threshold: 0.2 },
  );
  document.querySelectorAll('[data-rise]').forEach((el) => surface.observe(el));

  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const me = { x: 0, y: innerHeight, size: 200, vx: 0, vy: 0, lx: 0, ly: 0, sleep: 0, busy: 0, swirl: 0 };
  addEventListener('pointermove', (e) => Object.assign(mouse, { x: e.clientX, y: e.clientY }), { passive: true, signal });
  addEventListener(
    'click',
    (e) => {
      const inside = Math.hypot(e.clientX - me.x - me.size * 0.55, e.clientY - me.y - me.size * 0.55) < me.size * 0.36;
      if (inside && !(e.target as Element).closest('a, button')) poke();
    },
    { signal },
  );

  let sea: Draw | null = null;
  let drop: Draw | null = null;
  // after the first frame: compiling takes a moment, and the scroll must be ready before it
  const painting = setTimeout(() => {
    sea = program(water, SEA);
    drop = program(canvas, DROP, { alpha: true, premultipliedAlpha: true });
    if (!drop) root.dataset.flat = '';
  }, 30);

  let born: number | undefined;
  function swim(now: number, dt: number, draw: Draw) {
    born ??= now;
    const at = place(stops, calm);
    const rise = calm ? 0 : (1 - clamp((now - born) / 1300, 0, 1)) ** 3 * innerHeight * 0.5; // it surfaces once, at the start
    const y = at.y + rise;
    const soft = 1 - Math.exp(-dt * 9);
    if (dt) {
      me.vx += (clamp((at.x - me.x) / dt, -2500, 2500) - me.vx) * soft;
      me.vy += (clamp((y - me.y) / dt, -2500, 2500) - me.vy) * soft;
    }
    Object.assign(me, { x: at.x, y, size: at.size });
    const ease = calm ? 1 : 1 - Math.exp(-dt * 6);
    const { asleep } = mood;
    const lx = asleep || calm ? 0 : clamp((mouse.x - me.x - me.size / 2) / 300 + me.vx / 900, -1, 1);
    const ly = asleep ? 0.6 : calm ? 0 : clamp((mouse.y - me.y - me.size / 2) / 300 + me.vy / 900, -1, 1);
    me.lx += (lx - me.lx) * ease;
    me.ly += (ly - me.ly) * ease;
    // like the app: the light inside swims, and swims faster while it works
    const working = at.el.closest('[data-busy]') || now - mood.poked < 1500 ? 1 : 0;
    me.busy += ((asleep ? 0 : working) - me.busy) * ease;
    me.sleep += ((asleep ? 1 : 0) - me.sleep) * ease;
    if (!calm) me.swirl += dt * (0.55 + me.busy * 2.2) * (1 - me.sleep * 0.8);
    // the buffer only changes size in steps, so it is not rebuilt on every frame of a move
    const want = me.size * Math.min(2, devicePixelRatio);
    const px = [160, 256, 400, 640, 900].find((n) => n >= want * 0.95) ?? 900;
    draw(px, px, { size: [px], swirl: [me.swirl], sleep: [me.sleep], look: [me.lx, me.ly] });
    const t = (now - mood.poked) / 1000;
    const wobble = calm ? 0 : Math.exp(-t * 4.5) * Math.sin(t * 19) * 0.13 + Math.sin(now / 1000) * 0.008;
    const speed = calm ? 0 : clamp(Math.hypot(me.vx, me.vy) / 9000, 0, 0.12);
    const bob = calm || asleep ? 0 : Math.sin(now / 950) * me.size * 0.02;
    const k = me.size / px;
    // sitting on the page it belongs to the page, so touch scrolling cannot shake it loose
    canvas.style.position = at.still ? 'absolute' : 'fixed';
    canvas.style.transform = `translate(${me.x + me.size / 2}px, ${me.y + me.size / 2 + bob + (at.still ? scrollY : 0)}px) rotate(${clamp(me.vx * 0.014, -22, 22)}deg) scale(${k * (1 + wobble - speed)}, ${k * (1 - wobble + speed)}) translate(-50%, -50%)`;
    canvas.style.width = canvas.style.height = `${px}px`;
  }

  let last = performance.now();
  let loop = requestAnimationFrame(function frame(now) {
    const dt = clamp((now - last) / 1000, 0, 0.032);
    last = now;
    lenis?.raf(now);
    for (const [el, play] of scenes) {
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight * 1.5 || r.bottom < -innerHeight * 0.5) continue; // only the screens near you
      play(calm ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1));
    }
    const [w, h] = [Math.round(innerWidth / 5), Math.round(innerHeight / 5)];
    sea?.(w, h, { size: [w, h], time: [calm ? 4 : now / 1000], scroll: [(scrollY / innerHeight) * 0.45] });
    if (drop && stops.length) swim(now, dt, drop);
    loop = requestAnimationFrame(frame);
  });
  root.dataset.awake = '';

  return () => {
    off.abort();
    cancelAnimationFrame(loop);
    clearTimeout(painting);
    size.disconnect();
    surface.disconnect();
    lenis?.destroy();
    delete root.dataset.awake;
  };
}
