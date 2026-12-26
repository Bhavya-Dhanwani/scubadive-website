import type { Metadata } from 'next';
import Link from '@/shared/ui/jsx/SiteLink';
import { site } from '@/shared/site';
import css from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found · Scuba Dive', robots: { index: false } };

export default function NotFound() {
  return (
    <main className={css.lost}>
      <img src={`${site.base}/favicon.svg`} alt="" width={180} height={180} />
      <h1>Too deep.</h1>
      <p>There is no page here.</p>
      <Link href="/">Back to the surface</Link>
    </main>
  );
}
