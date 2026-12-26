import { clamp } from './math';

/** A place where the drop sits, and the stretch of scroll where it sits there. */
export interface Stop {
  el: HTMLElement;
  from: number;
  to: number;
  held?: [number, number];
  straight?: boolean;
}

export interface Spot {
  el: HTMLElement;
  x: number;
  y: number;
  size: number;
  still: boolean;
}

/**
 * Reads the page and lists the drop's stops in order. A section marks its place with
 * `data-perch`; a held screen may have several, as "from to" parts of its own scroll.
 */
export function chart(calm: boolean): Stop[] {
  const height = innerHeight;
  const end = document.documentElement.scrollHeight - height;
  const top = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY;
  return [...document.querySelectorAll<HTMLElement>('main > section')].flatMap((section, i): Stop[] => {
    const perches = [...section.querySelectorAll<HTMLElement>('[data-perch]')];
    const el = perches[0];
    if (!el) return [];
    if (!i) return [{ el, from: -1e9, to: height * 0.04 }];
    const start = top(section);
    const pin = section.querySelector<HTMLElement>('[data-pin]');
    const run = pin ? section.offsetHeight - pin.offsetHeight : 0;
    if (perches.length > 1) {
      if (calm) return [{ el: perches[perches.length - 1], from: start - height * 0.4, to: start }];
      return perches.map((perch, n) => {
        const [from, to] = (perch.dataset.perch ?? '').split(' ').map(Number);
        return { el: perch, from: start + run * from, to: start + run * to, held: [start, start + run], straight: n > 0 };
      });
    }
    if (run > 10) return [{ el, from: start - height * 0.2, to: start + run, held: [start, start + run] }];
    // where this screen settles: centred, or higher if it is too tall for that to show the drop
    const rest = Math.min(start + (section.offsetHeight - height) / 2, top(el) - height * 0.12, end);
    return [{ el, from: rest - height * 0.22, to: rest + height * 0.06 }];
  });
}

/**
 * Where the drop is for this scroll position. It depends on the scroll alone, so it can
 * never fall behind; between two stops it swims out to one side, clear of the words.
 */
export function place(stops: Stop[], calm: boolean): Spot {
  const i = Math.max(0, stops.findLastIndex((s) => s.from <= scrollY));
  const a = stops[i];
  const b = stops[i + 1];
  const from = a.el.getBoundingClientRect();
  const t = b ? clamp((scrollY - a.to) / Math.max(1, b.from - a.to), 0, 1) : 0;
  if (!t || calm) {
    const r = calm && t > 0.5 ? b.el.getBoundingClientRect() : from;
    const held = a.held && scrollY >= a.held[0] && scrollY <= a.held[1];
    return { el: a.el, x: r.left, y: r.top, size: r.width, still: !held };
  }
  const to = b.el.getBoundingClientRect();
  const e = t * t * (3 - 2 * t);
  const out = b.straight ? 0 : Math.sin(Math.PI * t);
  const size = (from.width + (to.width - from.width) * e) * (1 - out * 0.3);
  const [ax, ay, bx, by] = [from.left + from.width / 2, from.top + from.height / 2, to.left + to.width / 2, to.top + to.height / 2];
  const line = ax + (bx - ax) * e;
  const side = innerWidth / 2 + (ax + bx < innerWidth - 20 ? -1 : 1) * clamp(innerWidth / 2 - size * 0.42, 0, 500);
  const y = clamp(ay + (by - ay) * e, size / 2, innerHeight - size / 2);
  return { el: t > 0.5 ? b.el : a.el, x: line + (side - line) * out - size / 2, y: y - size / 2, size, still: false };
}
