import type { ChatData, Member, MemberId } from '../types';
import { createHistory } from './history';

/** The person using the app. */
export const CURRENT_USER_ID: MemberId = 'me';

export const GROUP = {
  name: 'Saturday hike',
  emoji: '🥾',
} as const;

export const MEMBERS: readonly Member[] = [
  { id: 'mireille', name: 'Mireille', avatarColor: 'orange' },
  { id: 'jonah', name: 'Jonah', avatarColor: 'indigo' },
  { id: 'tavi', name: 'Tavi', avatarColor: 'purple' },
  { id: 'bea', name: 'Bea', avatarColor: 'pink' },
  { id: 'sol', name: 'Sol', avatarColor: 'green' },
  { id: CURRENT_USER_ID, name: 'You', avatarColor: 'teal' },
];

const membersById = new Map(MEMBERS.map((member) => [member.id, member]));

export function getMember(id: MemberId): Member | undefined {
  return membersById.get(id);
}

/** The member who is shown typing in the demo. */
export const TYPING_MEMBER_ID: MemberId = 'jonah';

export const START_TIME_POLL_ID = 'poll-start-time';

const MINUTE = 60_000;

/** Next Friday at 21:00 local time, strictly after `now`. */
function nextFridayEvening(now: number): number {
  const date = new Date(now);
  const FRIDAY = 5;
  date.setDate(date.getDate() + ((FRIDAY - date.getDay() + 7) % 7));
  date.setHours(21, 0, 0, 0);
  if (date.getTime() <= now) date.setDate(date.getDate() + 7);
  return date.getTime();
}

/**
 * Builds the demo conversation from the reference design.
 * Timestamps are relative to `now`, so the poll always starts open.
 */
export function createSeedData(now: number = Date.now()): ChatData {
  const at = (minutesAgo: number) => now - minutesAgo * MINUTE;

  return {
    messages: [
      ...createHistory(now),
      // Today: the conversation from the reference design.
      {
        id: 'seed-1',
        kind: 'text',
        senderId: 'mireille',
        text: 'Trailhead parking fills by 8.',
        createdAt: at(42),
      },
      {
        id: 'seed-2',
        kind: 'text',
        senderId: 'jonah',
        text: 'Then early, I can drive 3 people',
        replyToId: 'seed-1',
        createdAt: at(40),
      },
      {
        id: 'seed-3',
        kind: 'poll',
        senderId: 'tavi',
        pollId: START_TIME_POLL_ID,
        createdAt: at(35),
      },
      {
        id: 'seed-4',
        kind: 'route',
        senderId: 'bea',
        route: { name: 'Ridge Loop', distanceMiles: 7.2 },
        createdAt: at(20),
      },
      {
        id: 'seed-5',
        kind: 'text',
        senderId: 'sol',
        text: 'Bringing extra water',
        createdAt: at(5),
      },
    ],
    polls: {
      [START_TIME_POLL_ID]: {
        id: START_TIME_POLL_ID,
        question: 'Start time Saturday?',
        options: [
          { id: 'opt-0730', label: '7:30 AM' },
          { id: 'opt-0900', label: '9:00 AM' },
        ],
        // Everyone except the current user has voted, so the demo starts "before voting".
        votes: {
          mireille: 'opt-0730',
          jonah: 'opt-0730',
          bea: 'opt-0730',
          tavi: 'opt-0900',
          sol: 'opt-0900',
        },
        closesAt: nextFridayEvening(now),
        status: 'open',
      },
    },
  };
}
