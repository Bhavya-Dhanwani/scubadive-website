import css from '../css/MailArt.module.css';

const mails = [
  { from: 'Mira Sato', about: 'Can we move Friday?', tag: 'Needs you' },
  { from: 'Priya Shah', about: 'Deck, last changes', tag: 'Needs you' },
  { from: 'Train tickets', about: 'Your receipt', tag: 'Receipts' },
  { from: 'Weekly digest', about: 'What you missed', tag: 'Later' },
];

export function MailArt() {
  return (
    <ul className={css.list}>
      {mails.map(({ from, about, tag }) => (
        <li key={from} data-top={tag === 'Needs you' || undefined}><b>{from}</b><span>{about}</span><i>{tag}</i></li>
      ))}
    </ul>
  );
}
