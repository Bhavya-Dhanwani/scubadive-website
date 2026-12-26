import { downloads, site } from '@/shared/site';
import { faq } from './faq';

/** What the home page tells search engines: the app, the site, its maker and the questions. */
export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${site.url}/#app`,
      name: site.name,
      description: site.description,
      url: `${site.url}/`,
      image: `${site.url}/og.png`,
      sameAs: [site.repo],
      downloadUrl: downloads.map(({ href }) => href),
      softwareVersion: site.version,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS 14 or later (Apple silicon), Windows x64 (preview), Linux x86_64 (preview)',
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': `${site.url}/#maker` },
      featureList: [
        'Voice and text control of your computer',
        'Sees the screen and clicks, types and scrolls in your apps',
        'Any model: OpenAI, Anthropic, Google Gemini, OpenRouter, ChatGPT plan, Ollama, LM Studio',
        'Routines that run every day at a set time (Windows)',
        'Draws and teaches on the screen (Windows)',
        'Mail, browser, files and connected apps (Windows)',
        'Asks before sending, deleting, buying or paying',
        'Press Esc twice to stop everything',
        'No telemetry',
      ],
    },
    { '@type': 'WebSite', '@id': `${site.url}/#site`, name: site.name, url: `${site.url}/`, inLanguage: 'en', publisher: { '@id': `${site.url}/#maker` } },
    { '@type': 'Person', '@id': `${site.url}/#maker`, name: site.author.name, url: site.author.url },
    { '@type': 'FAQPage', '@id': `${site.url}/#faq`, mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};
