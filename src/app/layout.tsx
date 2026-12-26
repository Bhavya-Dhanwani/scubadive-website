import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import type { ReactNode } from 'react';
import { site } from '@/shared/site';
import './globals.css';

// downloaded once at build time and served from the site itself, so no visitor contacts Google
const figtree = Figtree({ subsets: ['latin'], variable: '--font', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: { default: site.title, template: '%s' },
  description: site.description,
  applicationName: site.name,
  authors: [site.author],
  creator: site.author.name,
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: { icon: { url: `${site.base}/favicon.svg`, type: 'image/svg+xml' } },
};

export const viewport: Viewport = { themeColor: '#f3f9fc' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={figtree.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
