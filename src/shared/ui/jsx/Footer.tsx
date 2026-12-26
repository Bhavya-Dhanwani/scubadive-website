import Link from '@/shared/ui/jsx/SiteLink';
import { guides } from '@/features/guides/content';
import { site } from '@/shared/site';
import css from '../css/Footer.module.css';

export function Footer() {
  return (
    <footer className={css.footer}>
      <nav className={css.nav} aria-label="Guides">
        {guides.map(({ slug, short }) => (
          <Link key={slug} href={`/${slug}/`}>{short}</Link>
        ))}
      </nav>
      <p>
        Made by <a href={site.author.url}>{site.author.name}</a>. MIT licence. Not affiliated with OpenAI or Marvel.
      </p>
    </footer>
  );
}
