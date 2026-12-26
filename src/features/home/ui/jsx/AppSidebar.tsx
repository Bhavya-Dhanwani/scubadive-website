import type { Chat } from '../../hooks/demoChats';
import { chats } from '../../hooks/demoChats';
import css from '../css/AppSidebar.module.css';

interface Props {
  current: Chat | null;
  onOpen: (chat: Chat | null) => void;
}

export function AppSidebar({ current, onOpen }: Props) {
  return (
    <div className={css.side}>
      <b>Scuba Dive</b>
      <button type="button" className={css.fresh} onClick={() => onOpen(null)}>New chat</button>
      <ul>
        {chats.map((chat) => (
          <li key={chat.title}>
            <button type="button" aria-current={chat === current || undefined} onClick={() => onOpen(chat)}>{chat.title}</button>
          </li>
        ))}
      </ul>
      <p className={css.feet} aria-hidden="true">
        {['Learning', 'Mail', 'Routines', 'History', 'Settings'].map((name) => <span key={name}>{name}</span>)}
      </p>
    </div>
  );
}
