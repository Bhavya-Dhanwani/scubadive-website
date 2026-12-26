/** The scripted chats of the app demo. Each does what the real app does, in its own words. */
export interface Chat {
  title: string;
  ask: string;
  steps: string[];
  question: string;
  yes: string;
  no: string;
}

export const chats: Chat[] = [
  {
    title: 'Sort my mail',
    ask: 'Sort my mail, and answer Mira if she needs me.',
    steps: ['Read 24 new emails', 'Moved 9 receipts to Receipts', 'Wrote a reply to Mira'],
    question: 'Send the reply to Mira Sato?',
    yes: 'Sent. Three emails still need you, and they are at the top.',
    no: 'Not sent. The reply is in your drafts.',
  },
  {
    title: 'Photos from Goa',
    ask: 'Rename the Goa photos by place and day.',
    steps: ['Made a copy of the folder to work on', 'Looked at 48 photos', 'Renamed 48 files in the copy'],
    question: 'Save the new names to your real folder?',
    yes: 'Saved. The old names are kept, in case you want them back.',
    no: 'Your folder is just as it was.',
  },
  {
    title: 'Book a table',
    ask: 'Find a table for two on Friday, around eight.',
    steps: ['Opened the restaurant’s page', 'Picked Friday, 20:00, two people', 'Filled in your name'],
    question: 'Press Reserve?',
    yes: 'Reserved for Friday at 20:00.',
    no: 'Stopped there. The form is filled in and waiting.',
  },
];

/** What the demo says to anything typed: a web page cannot reach your apps, and it should not pretend to. */
export const typedChat = (text: string): Chat => ({
  title: text.slice(0, 28),
  ask: text,
  steps: [],
  question: '',
  yes: 'This is only a demo on a web page, so I can’t reach your apps from here. Install me and ask again.',
  no: '',
});
