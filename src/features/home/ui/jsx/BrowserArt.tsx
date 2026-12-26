import css from '../css/BrowserArt.module.css';

export function BrowserArt() {
  return (
    <div className={css.page}>
      <p className={css.address}>table for two</p>
      <dl>
        <div><dt>Day</dt><dd>Friday</dd></div>
        <div><dt>Time</dt><dd>20:00</dd></div>
        <div><dt>People</dt><dd>2</dd></div>
      </dl>
      <p className={css.button}>Reserve <i>waits for you</i></p>
    </div>
  );
}
