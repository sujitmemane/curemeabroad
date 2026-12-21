import { formatDayLabel, isSameDay } from '@/utils/date';

import type { Message } from '../types';

export interface MessageRowModel {
  type: 'message';
  key: string;
  message: Message;
  showSender: boolean;
  showAvatar: boolean;
}

export interface DaySeparatorModel {
  type: 'day';
  key: string;
  label: string;
}

export type ChatListItem = MessageRowModel | DaySeparatorModel;

function isSameGroup(a: Message | undefined, b: Message | undefined): boolean {
  return !!a && !!b && a.senderId === b.senderId && isSameDay(a.createdAt, b.createdAt);
}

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

export function getMessagePreview(message: Message): string {
  switch (message.type) {
    case 'text':
      return message.text;
    case 'poll':
      return `Poll: ${message.question}`;
    case 'route':
      return `Route: ${message.name} · ${message.distanceMiles} mi`;
    case 'event':
      return `Event: ${message.title}`;
    case 'contact':
      return `Contact: ${message.name}`;
    case 'image':
      return message.caption ? `Photo: ${message.caption}` : 'Photo';
  }
}
