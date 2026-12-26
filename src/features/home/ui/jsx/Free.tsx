import { Perch } from '@/shared/motion/Perch';
import css from '../css/Free.module.css';

const steps = [
  { title: 'Download it', text: 'A normal app. No account with us, no card.' },
  { title: 'Pick your AI', text: 'Your ChatGPT plan, your own key, or a model on your computer.' },
  { title: 'Click the drop, and talk', text: 'Start with “scroll down”. Then ask for more.' },
];

export function Free() {
  return (
    <section id="free" className={css.section}>
      <Perch className={css.perch} />
      <h2 data-rise="">Free. All of it.</h2>
      <p data-rise="" className={css.lead}>No plans, no trial, and the code is open for anyone to read.</p>
      <ol className={css.steps}>
        {steps.map(({ title, text }) => <li key={title} data-rise=""><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
      <p data-rise="" className={css.note}>If you use a paid AI model, you pay that company directly. We never take a cut.</p>
    </section>
  );
}
