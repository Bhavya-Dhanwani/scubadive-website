import css from '../css/FilesArt.module.css';

const files = [['IMG_2041', 'goa-beach-01'], ['IMG_2042', 'goa-beach-02'], ['IMG_2057', 'goa-market-01']];

export function FilesArt() {
  return <ul className={css.files}>{files.map(([before, after]) => <li key={before}><s>{before}</s><b>{after}</b></li>)}</ul>;
}
