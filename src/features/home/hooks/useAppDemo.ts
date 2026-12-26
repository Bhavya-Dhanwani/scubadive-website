'use client';
import { useEffect, useState } from 'react';
import { poke } from '@/shared/motion/scenes';
import type { Chat } from './demoChats';

type Answer = 'yes' | 'no' | null;

/** Runs one scripted chat at a time: the steps arrive one by one, then it asks before the risky one. */
export function useAppDemo() {
  const [chat, setChat] = useState<Chat | null>(null);
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState<Answer>(null);

  useEffect(() => {
    if (!chat || shown >= chat.steps.length) return;
    const next = setTimeout(() => {
      setShown(shown + 1);
      poke();
    }, 900);
    return () => clearTimeout(next);
  }, [chat, shown]);

  const open = (next: Chat | null) => {
    setChat(next);
    setShown(0);
    setAnswer(null);
  };

  const done = Boolean(chat && shown >= chat.steps.length);
  return {
    chat,
    steps: chat?.steps.slice(0, shown) ?? [],
    working: Boolean(chat && !done),
    asking: Boolean(done && chat?.question && !answer),
    reply: done && chat ? (chat.question ? answer && chat[answer] : chat.yes) : null,
    open,
    choose: setAnswer,
  };
}
