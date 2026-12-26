export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** How far p is through the stretch from a to b, 0 to 1. */
export const part = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** Marks each element as lit one after the other between two moments of a scene. */
export const light = (list: Iterable<Element>, p: number, from: number, to: number) => {
  const all = [...list];
  all.forEach((el, i) => el.toggleAttribute('data-on', p >= from + ((to - from) * i) / all.length));
};
