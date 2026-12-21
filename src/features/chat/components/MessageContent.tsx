import { StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { colors, typography } from '@/theme';

import { getMember } from '../data/seed';
import { getMessagePreview } from '../logic/messages';
import type { Message, Poll, PollId } from '../types';
import { ContactCard } from './contact/ContactCard';
import { EventMessage } from './event/EventMessage';
import { ImageMessageContent } from './image/ImageMessageContent';
import { MessageBubble } from './MessageBubble';
import { PollMessage } from './poll/PollMessage';
import { RouteCard } from './route/RouteCard';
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

    case 'route':
      return (
        <MessageBubble variant={isOwn ? 'outgoing' : 'incoming'} senderName={senderName}>
          <RouteCard route={message.route} />
        </MessageBubble>
      );

    case 'event':
      return <EventMessage message={message} />;

    case 'contact':
      return (
        <MessageBubble variant="card" senderName={senderName}>
          <ContactCard contact={message.contact} />
        </MessageBubble>
      );

    case 'image':
      return <ImageMessageContent message={message} isOwn={isOwn} senderName={senderName} />;
  }
}

const styles = StyleSheet.create({
  ownText: {
    color: colors.textOnAccent,
  },
});
