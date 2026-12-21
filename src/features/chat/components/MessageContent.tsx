import { StyleSheet, Text } from 'react-native';

import { colors, typography } from '@/theme';

import { getMember } from '../data/seed';
import { getMessagePreview } from '../logic/messages';
import type { Message, Poll, PollId } from '../types';
import { MessageBubble } from './MessageBubble';
import { PollMessage } from './poll/PollMessage';
import { MissingQuote, QuotedMessage } from './QuotedMessage';

interface MessageContentProps {
  message: Message;
  /** Looks up the message being replied to. */
  findMessage: (id: string) => Message | undefined;
  polls: Record<PollId, Poll>;
  isOwn: boolean;
  showSender: boolean;
}

/** Picks the right bubble and body for each message kind. */
export function MessageContent({ message, findMessage, polls, isOwn, showSender }: MessageContentProps) {
  const senderName = showSender && !isOwn ? getMember(message.senderId)?.name : undefined;

  switch (message.kind) {
    case 'text': {
      const quoted = message.replyToId ? findMessage(message.replyToId) : undefined;
      return (
        <MessageBubble variant={isOwn ? 'outgoing' : 'incoming'} senderName={senderName}>
          {message.replyToId &&
            (quoted ? (
              <QuotedMessage
                senderName={getMember(quoted.senderId)?.name ?? 'Unknown'}
                preview={getMessagePreview(quoted, polls)}
                onAccent={isOwn}
              />
            ) : (
              <MissingQuote onAccent={isOwn} />
            ))}
          <Text style={[typography.body, isOwn && styles.ownText]}>{message.text}</Text>
        </MessageBubble>
      );
    }

    case 'poll':
      return <PollMessage message={message} />;

    // Temporary stand-in: the route card is built in a later step.
    case 'route':
      return (
        <MessageBubble variant="card" senderName={senderName}>
          <Text style={typography.body}>{getMessagePreview(message, polls)}</Text>
        </MessageBubble>
      );
  }
}

const styles = StyleSheet.create({
  ownText: {
    color: colors.textOnAccent,
  },
});
