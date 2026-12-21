import { formatDayLabel, isSameDay } from '@/utils/date';

import type { Message, Poll, PollId } from '../types';

export interface MessageRowModel {
  type: 'message';
  key: string;
  message: Message;
  /** First message in a run from the same sender (on the same day): show their name. */
  showSender: boolean;
  /** Last message in a run from the same sender (on the same day): show their avatar. */
  showAvatar: boolean;
}

export interface DaySeparatorModel {
  type: 'day';
  key: string;
  label: string;
}

export type ChatListItem = MessageRowModel | DaySeparatorModel;

/** Two messages belong to one visual group: same sender, same day. */
function isSameGroup(a: Message | undefined, b: Message | undefined): boolean {
  return !!a && !!b && a.senderId === b.senderId && isSameDay(a.createdAt, b.createdAt);
}

/**
 * Turns messages (oldest first) into list items: a day separator before each
 * new day, and consecutive messages from one sender grouped, as chat apps do.
 */
export function buildChatListItems(
  messages: readonly Message[],
  now: number = Date.now(),
): ChatListItem[] {
  const items: ChatListItem[] = [];

  messages.forEach((message, index) => {
    const previous = messages[index - 1];
    const next = messages[index + 1];

    if (!previous || !isSameDay(previous.createdAt, message.createdAt)) {
      items.push({
        type: 'day',
        key: `day-${message.id}`,
        label: formatDayLabel(message.createdAt, now),
      });
    }

    items.push({
      type: 'message',
      key: message.id,
      message,
      showSender: !isSameGroup(previous, message),
      showAvatar: !isSameGroup(message, next),
    });
  });

  return items;
}

/** One-line description of any message, used for quoted replies. */
export function getMessagePreview(message: Message, polls: Record<PollId, Poll>): string {
  switch (message.kind) {
    case 'text':
      return message.text;
    case 'poll':
      return `Poll: ${polls[message.pollId]?.question ?? 'Poll'}`;
    case 'route':
      return `Route: ${message.route.name} · ${message.route.distanceMiles} mi`;
    case 'event':
      return `Event: ${message.event.title}`;
    case 'contact':
      return `Contact: ${message.contact.name}`;
    case 'image':
      return message.image.caption ? `Photo: ${message.image.caption}` : 'Photo';
  }
}
