'use client';
import { downloads, site } from '@/shared/site';
import { Icon } from '@/shared/ui/jsx/Icon';
import { useSystem } from '../../hooks/useSystem';
import css from '../css/DownloadBar.module.css';

export function DownloadBar() {
  const mine = useSystem();
  return (
    <ul className={css.bar} aria-label="Get Scuba Dive">
      {downloads.map(({ system, name, note, href }) => (
        <li key={system}>
          <a href={href} data-mine={system === mine || undefined}><Icon name={system} /><b>{name}</b><span>{note}</span></a>
        </li>
      ))}
      <li><div><Icon name="phone" /><b>Phone</b><span>At launch</span></div></li>
      <li>
        {site.githubLive ? (
          <a href={site.repo}><Icon name="github" /><b>GitHub</b><span>Star it</span></a>
        ) : (
          <div><Icon name="github" /><b>GitHub</b><span>At launch</span></div>
        )}
      </li>
    </ul>
  );
}
