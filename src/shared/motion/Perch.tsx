import css from './Perch.module.css';

interface Props {
  className?: string;
  /** For a screen with several perches: the part of its scroll spent here, as "from to". */
  during?: string;
}

/** An empty square that marks where the drop sits. Without WebGL it shows the logo itself. */
export function Perch({ className = '', during = '' }: Props) {
  return <i data-perch={during} className={`${css.perch} ${className}`} aria-hidden="true" />;
}
