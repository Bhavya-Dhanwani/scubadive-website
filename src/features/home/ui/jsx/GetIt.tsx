import { Perch } from '@/shared/motion/Perch';
import { downloads } from '@/shared/site';
import { Icon } from '@/shared/ui/jsx/Icon';
import css from '../css/GetIt.module.css';
import { InstallCommand } from './InstallCommand';

export function GetIt() {
  return (
    <section id="download" className={css.section}>
      <Perch className={css.perch} />
      <h2 data-rise="">Dive in.</h2>
      <ul className={css.tiles}>
        {downloads.map(({ system, name, note, href }) => (
          <li key={system} data-rise=""><a href={href}><Icon name={system} /><b>{name}</b><span>{note}</span></a></li>
        ))}
        <li data-rise=""><div><Icon name="phone" /><b>Phone</b><span>At launch</span></div></li>
      </ul>
      <InstallCommand />
      <p className={css.first}>First open on a Mac: System Settings, Privacy &amp; Security, Open Anyway.</p>
    </section>
  );
}
