import css from '../css/DeviceScreen.module.css';

/** The three things a device can show; its `data-shows` picks one. */
export function DeviceScreen({ at }: { at: string }) {
  return (
    <g className={css.screen} transform={at}>
      <g className={css.clock}><circle r="26" /><path d="M0-14V0L10 7" /></g>
      <g className={css.deck}><rect x="-34" y="-22" width="68" height="44" rx="6" /><path d="M-20 10V0M-6 10V-10M8 10V-4M22 10V-14" /></g>
      <g className={css.lock}><rect x="-20" y="-6" width="40" height="30" rx="8" /><path d="M-12-6V-14a12 12 0 0 1 24 0V-6" /></g>
    </g>
  );
}
