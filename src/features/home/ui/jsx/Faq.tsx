import { faq } from '../../faq';
import css from '../css/Faq.module.css';

export function Faq() {
  return (
    <section id="faq" className={css.section}>
      <h2 data-rise="">Good questions.</h2>
      <div className={css.list}>
        {faq.map(({ q, a }) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
