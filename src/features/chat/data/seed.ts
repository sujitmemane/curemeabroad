import { nextWeekdayAt } from '@/utils/date';

import type { Member, MemberId, Message } from '../types';
import { createHistory } from './history';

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

export const TYPING_MEMBER_ID: MemberId = 'jonah';

const MINUTE = 60_000;
const FRIDAY = 5;

export function createSeedMessages(now: number = Date.now()): Message[] {
  const at = (minutesAgo: number) => now - minutesAgo * MINUTE;

  return [
    ...createHistory(now),
    {
      id: 'seed-1',
      type: 'text',
      senderId: 'mireille',
      text: 'Trailhead parking fills by 8.',
      createdAt: at(42),
    },
    {
      id: 'seed-2',
      type: 'text',
      senderId: 'jonah',
      text: 'Then early, I can drive 3 people',
      replyToId: 'seed-1',
      createdAt: at(40),
    },
    {
      id: 'seed-3',
      type: 'poll',
      senderId: 'tavi',
      createdAt: at(35),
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
      closesAt: nextWeekdayAt(now, FRIDAY, 21),
      status: 'open',
    },
    {
      id: 'seed-4',
      type: 'route',
      senderId: 'bea',
      name: 'Ridge Loop',
      distanceMiles: 7.2,
      createdAt: at(20),
    },
    {
      id: 'seed-5',
      type: 'text',
      senderId: 'sol',
      text: 'Bringing extra water',
      createdAt: at(5),
    },
  ];
}
