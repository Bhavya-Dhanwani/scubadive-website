'use client';
import { clamp, part, smooth } from '@/shared/motion/math';
import { useScene } from '@/shared/motion/useScene';

const POINTS = 140;

/**
 * A rope thrown from the mouse to the visitor's own download: it swings behind the mouse,
 * makes one loop on the way, and is reeled in over anything you can click. Mouse only.
 */
export const useLasso = () =>
  useScene<HTMLElement>((section) => {
    const [rope, head] = section.querySelectorAll<SVGPathElement>('[data-lasso] path');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0, y: 0, free: false };
    const swing = { x: 0, y: 0, vx: 0, vy: 0 };
    let thrown = 0;
    let last = performance.now();
    const move = (e: PointerEvent) => {
      const on = e.target instanceof Element ? e.target : null;
      mouse.free = e.pointerType === 'mouse' && !!on && section.contains(on) && !on.closest('a, button');
      if (mouse.free) Object.assign(mouse, { x: e.clientX, y: e.clientY });
    };
    const leave = () => {
      mouse.free = false;
    };
    // the section lives as long as the page, and takes its listeners with it
    section.addEventListener('pointermove', move, { passive: true });
    section.addEventListener('pointerover', move, { passive: true });
    section.addEventListener('pointerleave', leave);

    return () => {
      const now = performance.now();
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const goal = section.querySelector('[data-mine]') ?? section.querySelector('li a');
      if (!goal || (!mouse.free && !thrown)) return;
      const box = section.getBoundingClientRect();
      const to = goal.getBoundingClientRect();
      const [mx, my] = [mouse.x - box.left, mouse.y - box.top];
      const above = mouse.y < to.top + to.height / 2;
      const way = above ? -1 : 1;
      const tip = { x: to.left + to.width / 2 - box.left, y: (above ? to.top : to.bottom) - box.top + way * 12 };
      const far = Math.hypot(tip.x - mx, tip.y - my);

      if (!thrown || calm) Object.assign(swing, { x: mx, y: my, vx: 0, vy: 0 });
      swing.vx += ((mx - swing.x) * 90 - swing.vx * 9) * dt;
      swing.vy += ((my - swing.y) * 90 - swing.vy * 9) * dt;
      swing.x += swing.vx * dt;
      swing.y += swing.vy * dt;

      const out = mouse.free && far > 90;
      thrown = calm ? Number(out) : clamp(thrown + (out ? dt / 0.55 : -dt / 0.25), 0, 1);
      section.toggleAttribute('data-aimed', thrown > 0.9);

      // hanging from the mouse, and always coming straight into the button
      const a = { x: swing.x + (tip.x - mx) * 0.2, y: swing.y + far * 0.22 };
      const b = { x: tip.x, y: tip.y + way * far * 0.45 };
      const curve = (t: number) => {
        const u = 1 - t;
        const mix = (p: number, q: number, r: number, s: number) => u ** 3 * p + 3 * u * u * t * q + 3 * u * t * t * r + t ** 3 * s;
        return { x: mix(mx, a.x, b.x, tip.x), y: mix(my, a.y, b.y, tip.y) };
      };
      const loop = 30 * part(far, 170, 420);
      const half = (loop * 1.5) / far; // short enough for the rope to cross itself
      let d = '';
      for (let i = 4; i <= POINTS; i++) {
        const t = i / POINTS;
        const p = curve(t);
        const next = curve(t + 0.01);
        const long = Math.hypot(next.x - p.x, next.y - p.y) || 1;
        const [tx, ty] = [(next.x - p.x) / long, (next.y - p.y) / long];
        const turn = smooth(part(t, 0.36 - half, 0.36 + half + 1e-6)) * Math.PI * 2;
        const [along, side] = [Math.sin(turn) * loop, (1 - Math.cos(turn)) * loop * (mx < tip.x ? -1 : 1)];
        d += `${d ? 'L' : 'M'}${(p.x + tx * along - ty * side).toFixed(1)} ${(p.y + ty * along + tx * side).toFixed(1)}`;
      }
      rope.setAttribute('d', d);
      rope.style.strokeDashoffset = String(1 - smooth(thrown));
      rope.style.opacity = String(part(thrown, 0, 0.15));
      head.setAttribute('d', `M${tip.x - 8} ${tip.y + way * 9}L${tip.x} ${tip.y}L${tip.x + 8} ${tip.y + way * 9}`);
      head.style.opacity = String(part(thrown, 0.85, 1));
    };
  });
