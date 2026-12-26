import type { ComponentProps } from 'react';
import { site } from '@/shared/site';

/**
 * A link inside the site. A plain one: the pages are static files, and a real page load
 * starts the home page's scroll and drop cleanly.
 */
export default function SiteLink({ href, ...rest }: ComponentProps<'a'> & { href: string }) {
  return <a href={href.startsWith('#') ? href : site.base + href} {...rest} />;
}
