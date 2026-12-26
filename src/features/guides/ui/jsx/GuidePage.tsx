import { Footer } from '@/shared/ui/jsx/Footer';
import { Header } from '@/shared/ui/jsx/Header';
import { JsonLd } from '@/shared/ui/jsx/JsonLd';
import type { Guide } from '../../content/types';
import { guideSchema } from '../../schema';
import css from '../css/GuidePage.module.css';

const links = [
  { href: '/#app', label: 'See it work' },
  { href: '/what-leaves-your-computer/', label: 'Privacy' },
  { href: '/#download', label: 'Install' },
];

export function GuidePage({ guide }: { guide: Guide }) {
  return (
    <>
      <JsonLd data={guideSchema(guide)} />
      <Header links={links} />
      <main className={css.page}>
        <article>{guide.body}</article>
      </main>
      <Footer />
    </>
  );
}
