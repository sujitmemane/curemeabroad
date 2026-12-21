import { nextWeekdayAt } from '@/utils/date';

import type { MemberId, Message, TextMessage } from '../types';
import { bundledImage } from './bundledImages';

/** [daysAgo, 'HH:MM' (24h), sender, text, id of the message being replied to?] */
type HistoryEntry = readonly [number, string, MemberId, string, string?];

/**
 * The week of planning that leads up to today's conversation.
 * Each entry's id is `history-<index>`, which is what replies point at.
 */
const HISTORY: readonly HistoryEntry[] = [
  // 6 days ago: the idea
  [6, '19:02', 'mireille', 'Anyone up for a hike this Saturday? Weather looks decent so far 🌤️'],
  [6, '19:05', 'sol', "I'm in!"],
  [6, '19:06', 'bea', 'Yes please, I need to get out of the city'],
  [6, '19:10', 'me', 'Count me in. Somewhere under 10 miles?'],
  [6, '19:12', 'mireille', "Agreed, nothing crazy. Let's keep it under 8", 'history-3'],
  [6, '19:20', 'tavi', "I'm in too, but I can only do the morning"],
  [6, '19:21', 'jonah', 'Same here, I have a thing at 4'],

  // 5 days ago: picking a trail
  [5, '08:15', 'bea', 'Shortlist: Ridge Loop (7.2 mi), Cedar Falls (5.5 mi), Lakeshore Trail (9 mi)'],
  [5, '08:17', 'sol', "Cedar Falls is gorgeous but it's packed on weekends"],
  [5, '08:30', 'tavi', 'Lakeshore is a bit long for a morning'],
  [5, '08:42', 'me', 'Ridge Loop gets my vote, the views at the top are worth it', 'history-7'],
  [5, '09:05', 'mireille', 'Ridge Loop it is then?'],
  [5, '09:06', 'jonah', '👍'],
  [5, '12:30', 'bea', "I'll share the route map closer to the day"],

  // 4 days ago: difficulty and lunch
  [4, '18:40', 'tavi', "How steep is Ridge Loop? Haven't hiked in a while 😅"],
  [4, '18:44', 'bea', 'About 1,400 ft of climbing, mostly in the first half. Very doable', 'history-14'],
  [4, '18:45', 'tavi', "Okay, that's fine"],
  [4, '21:10', 'sol', 'Should we do lunch at the top?'],
  [4, '21:12', 'me', "Yes! I'll bring sandwiches for everyone"],
  [4, '21:13', 'mireille', "You're the best"],

  // 3 days ago: gear
  [3, '07:55', 'jonah', 'Gear check: anyone have spare trekking poles?'],
  [3, '08:02', 'mireille', "I have two pairs, I'll bring the extra"],
  [3, '08:03', 'jonah', 'Legend, thanks', 'history-21'],
  [3, '13:20', 'sol', "Don't forget sunscreen, the ridge has no shade"],
  [3, '13:25', 'bea', 'And layers, it gets windy up there'],

  // 2 days ago: weather and rides
  [2, '17:30', 'tavi', 'Forecast says 40% chance of rain in the afternoon 🌧️'],
  [2, '17:33', 'me', 'Another reason to start early', 'history-25'],
  [2, '17:35', 'mireille', "Let's aim to be off the ridge by 1"],
  [2, '17:36', 'sol', 'Works for me'],
  [2, '20:05', 'jonah', "Who needs a ride? I've got 3 seats"],

  // Yesterday: final details
  [1, '09:10', 'bea', 'I can drive too if we need a second car'],
  [1, '09:12', 'me', "I'll ride with Jonah if there's space"],
  [1, '09:13', 'jonah', 'Saved you a seat', 'history-31'],
  [1, '18:45', 'tavi', "I'll set up a poll for the start time"],
  [1, '18:50', 'sol', 'Thanks Tavi'],
  [1, '22:15', 'mireille', 'Packing my bag already, so excited'],
];

/** Local-time timestamp for `hh:mm` on the day `daysAgo` days before `now`. */
function dayAt(now: number, daysAgo: number, time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}

const SATURDAY = 6;

/** The shared contact and event in the history, so every message type appears in the demo. */
function createRichHistory(now: number): Message[] {
  return [
    {
      id: 'history-photo-falls',
      kind: 'image',
      senderId: 'sol',
      image: { source: bundledImage('cedar-falls'), caption: 'Cedar Falls last spring' },
      createdAt: dayAt(now, 5, '08:18'),
    },
    {
      id: 'history-photo-ridge',
      kind: 'image',
      senderId: 'bea',
      image: { source: bundledImage('ridge-view'), caption: 'The view from the top. Worth every step' },
      createdAt: dayAt(now, 4, '18:46'),
    },
    {
      id: 'history-photo-deer',
      kind: 'image',
      senderId: 'jonah',
      image: { source: bundledImage('trailhead-deer'), caption: 'Met this one at the trailhead last time' },
      createdAt: dayAt(now, 1, '09:15'),
    },
    {
      id: 'history-contact',
      kind: 'contact',
      senderId: 'bea',
      contact: { name: 'Ridge Loop Ranger Station', phone: '+1 555 014 7720' },
      createdAt: dayAt(now, 3, '13:27'),
    },
    {
      id: 'history-event',
      kind: 'event',
      senderId: 'mireille',
      event: {
        title: 'Post-hike dinner',
        startsAt: nextWeekdayAt(now, SATURDAY, 18, 30),
        location: "Juniper's, Main St",
        rsvps: { mireille: 'going', bea: 'going', sol: 'going', tavi: 'notGoing' },
      },
      createdAt: dayAt(now, 1, '22:18'),
    },
  ];
}

/** Text history plus the rich messages, in time order. */
export function createHistory(now: number): Message[] {
  const text: TextMessage[] = HISTORY.map(([daysAgo, time, senderId, body, replyToId], index) => ({
    id: `history-${index}`,
    kind: 'text',
    senderId,
    text: body,
    replyToId,
    createdAt: dayAt(now, daysAgo, time),
  }));
  return [...text, ...createRichHistory(now)].sort((a, b) => a.createdAt - b.createdAt);
}
