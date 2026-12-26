import { site } from '@/shared/site';
import type { Guide } from './content/types';

/** The article, its place in the site, and its questions, for search engines. */
export const guideSchema = ({ slug, name, title, description, published, modified, faq, ranking }: Guide) => {
  const url = `${site.url}/${slug}/`;
  const maker = { '@type': 'Person', name: site.author.name, url: site.author.url };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: title, description, url, mainEntityOfPage: url, datePublished: published, dateModified: modified, image: `${site.url}/og.png`, author: maker, publisher: maker, about: { '@id': `${site.url}/#app` } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}/` }, { '@type': 'ListItem', position: 2, name, item: url }] },
      ...(ranking ? [{ '@type': 'ItemList', name, itemListElement: ranking.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })) }] : []),
      ...(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
    ],
  };
};
