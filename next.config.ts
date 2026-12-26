import type { NextConfig } from 'next';

/** The site is plain files after the build (`out/`), so it runs on Vercel, GitHub Pages or any host. */
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
};

export default config;
