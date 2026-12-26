/** Every address and fact the pages share lives here, so a change is made once. */
const repo = 'https://github.com/Bhavya-Dhanwani/scubadive';
const latest = `${repo}/releases/latest/download`;
/** Vercel names the live address at build time; a domain of your own goes in NEXT_PUBLIC_SITE_URL. */
const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const url = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'https://scubadive.vercel.app');

export const site = {
  name: 'Scuba Dive',
  url,
  base: process.env.NEXT_PUBLIC_BASE_PATH || '',
  title: 'Scuba Dive: the open-source alternative to OpenAI Skydive',
  description:
    'Talk to your computer and it does the work. Scuba Dive is a free, open-source voice agent for Mac, Windows and Linux that clicks, types and scrolls in your apps, with any AI model.',
  version: '0.3.0',
  repo,
  /** The repository is private until launch: the GitHub button is a label until this is set. */
  githubLive: Boolean(process.env.NEXT_PUBLIC_GITHUB_LIVE),
  install: `curl -fsSL ${url}/install.sh | sh`,
  author: { name: 'Bhavya Dhanwani', url: 'https://www.bhavyadhanwani.dev' },
};

export type System = 'mac' | 'windows' | 'linux';

export const downloads: { system: System; name: string; note: string; href: string }[] = [
  { system: 'mac', name: 'Mac', note: 'Apple silicon', href: `${latest}/ScubaDive-macOS.dmg` },
  { system: 'windows', name: 'Windows', note: 'Preview', href: `${latest}/ScubaDive-windows-x64.msi` },
  { system: 'linux', name: 'Linux', note: 'Preview', href: `${latest}/ScubaDive-linux-x86_64.AppImage` },
];
