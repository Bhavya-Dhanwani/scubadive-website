'use client';
import { part, smooth } from '@/shared/motion/math';
import { pinTo } from '@/shared/motion/pinTo';
import { poke } from '@/shared/motion/scenes';
import { useScene } from '@/shared/motion/useScene';

export const orders = ['On my phone, open the clock.', 'On my laptop, open the deck.', 'On all devices, lock the screen.'];

/** The drop carries each order along the wire: laptop to phone, phone to laptop, then to all. */
export const useNetworkScene = () =>
  useScene<HTMLElement>((section) => {
    const svg = section.querySelector('svg')!;
    const wire = section.querySelector<SVGPathElement>('[data-wire]')!;
    const perch = section.querySelector<HTMLElement>('[data-perch]')!;
    const said = section.querySelectorAll('[data-order]');
    const [laptop, desktop, phone] = section.querySelectorAll<SVGGElement>('[data-device]');
    const long = wire.getTotalLength();
    let step = 0;
    return (p) => {
      const go = smooth(part(p, 0.12, 0.32)) - smooth(part(p, 0.46, 0.64)) + smooth(part(p, 0.74, 0.84)) * 0.5;
      pinTo(perch, svg, wire.getPointAtLength(go * long));
      const now = p < 0.42 ? 0 : p < 0.72 ? 1 : 2;
      said.forEach((order, i) => order.toggleAttribute('data-on', i === now));
      const next = p < 0.32 ? 0 : p < 0.64 ? 1 : p < 0.84 ? 2 : 3;
      const all = next === 3 ? 'lock' : '';
      laptop.dataset.shows = all || (next > 1 ? 'deck' : '');
      desktop.dataset.shows = all;
      phone.dataset.shows = all || (next > 0 ? 'clock' : '');
      if (next > step) poke();
      step = next;
    };
  });
