import type { ReactNode } from 'react';

export interface Guide {
  slug: string;
  /** The name in the footer. */
  short: string;
  /** The page's heading, for breadcrumbs. */
  name: string;
  title: string;
  description: string;
  social: { title: string; description: string };
  published: string;
  modified: string;
  /** The questions the page answers, as search engines get them. */
  faq: { q: string; a: string }[];
  /** A ranked list the page is built on, best first. */
  ranking?: { name: string; url?: string; description?: string }[];
  body: ReactNode;
}
