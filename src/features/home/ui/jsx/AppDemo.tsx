'use client';
import { Perch } from '@/shared/motion/Perch';
import { chats, typedChat } from '../../hooks/demoChats';
import { useAppDemo } from '../../hooks/useAppDemo';
import css from '../css/AppDemo.module.css';
import { AppSidebar } from './AppSidebar';
import { AskBox } from './AskBox';

/** The app itself, to click around in. Nothing here leaves the page. */
export function AppDemo() {
  const { chat, steps, working, asking, reply, open, choose } = useAppDemo();
  return (
    <section id="app" className={css.section}>
      <h2 data-rise="">One box. Just ask.</h2>
      <p data-rise="" className={css.lead}>This is the app. Click around, it’s a live demo.</p>
      <div className={css.window} data-rise="">
        <AppSidebar current={chat} onOpen={open} />
        <div className={css.main} data-home={!chat || undefined} data-busy={working || undefined}>
          <Perch className={css.perch} />
          {chat ? (
            <div className={css.chat} aria-live="polite">
              <p className={css.mine}>{chat.ask}</p>
              <ul className={css.steps}>{steps.map((step) => <li key={step}>{step}</li>)}</ul>
              {working && <p className={css.working}>Working</p>}
              {asking && (
                <div className={css.question}>
                  <p>{chat.question}</p>
                  <button type="button" className={css.black} onClick={() => choose('yes')}>Allow this time</button>
                  <button type="button" onClick={() => choose('no')}>No</button>
                </div>
              )}
              {reply && <p className={css.reply}>{reply}</p>}
            </div>
          ) : (
            <h3>What should I do for you?</h3>
          )}
          <AskBox onAsk={(text) => open(typedChat(text))} />
          {!chat && (
            <ul className={css.ideas}>
              {chats.map((idea) => <li key={idea.title}><button type="button" onClick={() => open(idea)}>{idea.title}</button></li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
