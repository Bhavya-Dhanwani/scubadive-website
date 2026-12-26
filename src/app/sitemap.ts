import type { MetadataRoute } from 'next';
import { guides } from '@/features/guides/content';
import { site } from '@/shared/site';

export const dynamic = 'force-static';

/** Update `home` when the home page changes; each guide carries its own date. */
const home = '2026-12-26';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, lastModified: home }, ...guides.map(({ slug, modified }) => ({ url: `${site.url}/${slug}/`, lastModified: modified }))];
}
