import { Perch } from '@/shared/motion/Perch';
import css from '../css/Hero.module.css';
import { DownloadBar } from './DownloadBar';

export function Hero() {
  return (
    <section className={css.hero}>
      <Perch className={css.perch} />
      <h1>Talk, it clicks.</h1>
      <p>Your computer, by voice. Free and open source.</p>
      <DownloadBar />
    </section>
  );
}
