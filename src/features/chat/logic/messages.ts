import type { Message, Poll, PollId } from '../types';

export interface MessageRowModel {
  message: Message;
  /** First message in a run from the same sender: show their name. */
  showSender: boolean;
  /** Last message in a run from the same sender: show their avatar. */
  showAvatar: boolean;
}

/** Groups consecutive messages from the same sender, as chat apps do. */
export function buildMessageRows(messages: readonly Message[]): MessageRowModel[] {
  return messages.map((message, index) => ({
    message,
    showSender: messages[index - 1]?.senderId !== message.senderId,
    showAvatar: messages[index + 1]?.senderId !== message.senderId,
  }));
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
  }
}
