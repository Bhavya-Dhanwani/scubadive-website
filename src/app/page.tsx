import { homeSchema } from '@/features/home/schema';
import { AppDemo } from '@/features/home/ui/jsx/AppDemo';
import { Faq } from '@/features/home/ui/jsx/Faq';
import { Features } from '@/features/home/ui/jsx/Features';
import { FindScene } from '@/features/home/ui/jsx/FindScene';
import { Free } from '@/features/home/ui/jsx/Free';
import { GetIt } from '@/features/home/ui/jsx/GetIt';
import { Hero } from '@/features/home/ui/jsx/Hero';
import { JarvisScene } from '@/features/home/ui/jsx/JarvisScene';
import { LessonScene } from '@/features/home/ui/jsx/LessonScene';
import { NetworkScene } from '@/features/home/ui/jsx/NetworkScene';
import { PhoneScene } from '@/features/home/ui/jsx/PhoneScene';
import { RoutineScene } from '@/features/home/ui/jsx/RoutineScene';
import { StopScene } from '@/features/home/ui/jsx/StopScene';
import { Stage } from '@/shared/motion/Stage';
import { pageMeta } from '@/shared/seo';
import { site } from '@/shared/site';
import { Footer } from '@/shared/ui/jsx/Footer';
import { Header } from '@/shared/ui/jsx/Header';
import { JsonLd } from '@/shared/ui/jsx/JsonLd';

export const metadata = pageMeta('/', site.title, site.description);

const links = [
  { href: '#app', label: 'See it work' },
  { href: '#features', label: 'Features' },
  { href: '#faq', label: 'Questions' },
  { href: '#download', label: 'Install' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Stage />
      <Header links={links} />
      <main>
        <Hero />
        <AppDemo />
        <FindScene />
        <JarvisScene />
        <LessonScene />
        <RoutineScene />
        <PhoneScene />
        <NetworkScene />
        <Features />
        <StopScene />
        <Free />
        <Faq />
        <GetIt />
      </main>
      <Footer />
    </>
  );
}
