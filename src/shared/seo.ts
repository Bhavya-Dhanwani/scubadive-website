import type { Metadata } from 'next';
import { site } from './site';

/** The tags every page needs, from its path, title and descriptions. */
export function pageMeta(path: string, title: string, description: string, social = { title, description }, type: 'website' | 'article' = 'website'): Metadata {
  const url = site.url + path;
  const image = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: 'Scuba Dive: talk, it clicks.' };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, siteName: site.name, locale: 'en_US', url, images: [image], ...social },
    twitter: { card: 'summary_large_image', images: [image.url], ...social },
  };
}
