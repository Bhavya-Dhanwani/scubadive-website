'use client';
import { Perch } from '@/shared/motion/Perch';
import { Held } from '@/shared/ui/jsx/Held';
import { orders, useNetworkScene } from '../../hooks/useNetworkScene';
import css from '../css/NetworkScene.module.css';
import { DeviceScreen } from './DeviceScreen';

export function NetworkScene() {
  const ref = useNetworkScene();
  return (
    <Held id="devices" hold={210} ref={ref} busy>
      <div className={css.map} role="img" aria-label="Scuba Dive moves between a laptop, a desktop computer and a phone.">
        <svg viewBox="0 0 900 400">
          <path data-wire="" className={css.wire} d="M190 128C260 20 660 20 760 118" />
          <g data-device="" className={css.device}>
            <rect className={css.glass} x="60" y="160" width="260" height="170" rx="16" /><path className={css.foot} d="M30 344H350" /><DeviceScreen at="translate(190 245) scale(1.3)" />
          </g>
          <g data-device="" className={css.device}>
            <rect className={css.glass} x="370" y="130" width="280" height="180" rx="16" /><path className={css.foot} d="M510 310V344M450 344H570" /><DeviceScreen at="translate(510 220) scale(1.3)" />
          </g>
          <g data-device="" className={css.device}>
            <rect className={css.glass} x="706" y="150" width="108" height="200" rx="24" /><DeviceScreen at="translate(760 250) scale(1.05)" />
          </g>
        </svg>
        <Perch className={css.perch} />
      </div>
      <p className={css.orders} aria-hidden="true">{orders.map((order) => <span key={order} data-order="">“{order}”</span>)}</p>
      <h2 data-rise="">One voice. All your devices.</h2>
      <p data-rise="">Say it on one, it happens on another. Private and encrypted.</p>
    </Held>
  );
}
