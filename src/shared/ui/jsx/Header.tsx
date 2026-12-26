import Link from '@/shared/ui/jsx/SiteLink';
import { site } from '@/shared/site';
import css from '../css/Header.module.css';

export function Header({ links }: { links: { href: string; label: string }[] }) {
  return (
    <header className={css.header}>
      <Link href="/" aria-label="Scuba Dive home">
        <img src={`${site.base}/logo.png`} alt="Scuba Dive" width={115} height={28} />
      </Link>
      <nav className={css.nav} aria-label="Main">
        {links.map(({ href, label }) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
