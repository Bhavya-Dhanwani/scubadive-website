import { Perch } from '@/shared/motion/Perch';
import css from '../css/Features.module.css';
import { AppsArt } from './AppsArt';
import { BrowserArt } from './BrowserArt';
import { FeatureCard } from './FeatureCard';
import { FilesArt } from './FilesArt';
import { KeyArt } from './KeyArt';
import { MailArt } from './MailArt';
import { TasksArt } from './TasksArt';

export function Features() {
  return (
    <section id="features" className={css.section}>
      <Perch className={css.perch} />
      <h2 data-rise="">And the boring parts.</h2>
      <p data-rise="" className={css.lead}>New features come to Windows first.</p>
      <ul className={css.grid}>
        <FeatureCard wide title="Your mail, sorted" text="It reads what came in and leaves the ones that need you on top."><MailArt /></FeatureCard>
        <FeatureCard wide title="Your browser, handled" text="It fills the form. You press the button that counts."><BrowserArt /></FeatureCard>
        <FeatureCard title="Files, on a copy" text="Nothing touches the real folder until you say yes."><FilesArt /></FeatureCard>
        <FeatureCard title="Works with your apps" text="Notion, Calendar, Drive and more, signed in by you."><AppsArt /></FeatureCard>
        <FeatureCard title="Write by voice" text="Hold Caps Lock, talk, let go. In any text box."><KeyArt /></FeatureCard>
        <FeatureCard wide title="Several tasks at once" text="Ask for the next thing while the last one runs."><TasksArt /></FeatureCard>
        <FeatureCard wide title="Faster than your hand" text="From “scroll down” to scrolling, in our own offline test on an M1 Pro."><strong className={css.fast}>0.02<small>seconds</small></strong></FeatureCard>
      </ul>
    </section>
  );
}
