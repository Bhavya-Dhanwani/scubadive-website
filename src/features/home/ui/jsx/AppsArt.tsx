import { siBuffer, siGmail, siGooglecalendar, siGoogledrive, siLinear, siNotion, siTodoist } from 'simple-icons';
import css from '../css/AppsArt.module.css';

const apps = [siGmail, siGooglecalendar, siGoogledrive, siNotion, siTodoist, siLinear, siBuffer];

export function AppsArt() {
  return (
    <ul className={css.apps}>
      {apps.map(({ slug, path, hex }) => <li key={slug}><svg viewBox="0 0 24 24" fill={`#${hex}`}><path d={path} /></svg></li>)}
      <li>and more</li>
    </ul>
  );
}
