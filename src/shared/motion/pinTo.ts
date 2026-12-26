/** Puts a perch on a point of the drawing it lives in. */
export function pinTo(perch: HTMLElement, svg: SVGSVGElement, point: { x: number; y: number }) {
  const v = svg.viewBox.baseVal;
  perch.style.left = `${((point.x - v.x) / v.width) * 100}%`;
  perch.style.top = `${((point.y - v.y) / v.height) * 100}%`;
}
