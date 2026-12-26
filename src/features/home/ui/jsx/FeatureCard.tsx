import type { ReactNode } from 'react';
import css from '../css/FeatureCard.module.css';

interface Props {
  title: string;
  text: string;
  wide?: boolean;
  /** A small picture of the feature at work. */
  children: ReactNode;
}

export function FeatureCard({ title, text, wide, children }: Props) {
  return (
    <li className={css.card} data-wide={wide || undefined} data-rise="">
      <h3>{title}</h3>
      <p>{text}</p>
      <div className={css.art} aria-hidden="true">{children}</div>
    </li>
  );
}
