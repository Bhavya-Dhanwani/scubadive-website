import type { ReactNode, Ref } from 'react';
import css from '../css/Held.module.css';

interface Props {
  id: string;
  /** How long the screen stays still, in hundredths of a screen of scrolling. */
  hold: number;
  ref?: Ref<HTMLElement>;
  className?: string;
  pin?: string;
  /** The light inside the drop swims faster here. */
  busy?: boolean;
  children: ReactNode;
}

/** A screen that stays still while the scroll plays it, then lets go. */
export function Held({ id, hold, ref, className = '', pin = '', busy, children }: Props) {
  return (
    <section id={id} ref={ref} className={`${css.held} ${className}`} style={{ '--hold': hold } as React.CSSProperties} data-busy={busy || undefined}>
      <div className={`${css.pin} ${pin}`} data-pin="">{children}</div>
    </section>
  );
}
