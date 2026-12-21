import { StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { colors, typography } from '@/theme';

import { getMember } from '../data/seed';
import { getMessagePreview } from '../logic/messages';
import type { Message } from '../types';
import { ContactCard } from './contact/ContactCard';
import { EventMessage } from './event/EventMessage';
import { ImageMessageContent } from './image/ImageMessageContent';
import { MessageBubble } from './MessageBubble';
import { PollMessage } from './poll/PollMessage';
import { RouteCard } from './route/RouteCard';
import { MissingQuote, QuotedMessage } from './QuotedMessage';

interface MessageContentProps {
  message: Message;
  findMessage: (id: string) => Message | undefined;
  isOwn: boolean;
  showSender: boolean;
}

export function MessageContent({ message, findMessage, isOwn, showSender }: MessageContentProps) {
  const senderName = showSender && !isOwn ? getMember(message.senderId)?.name : undefined;

  const isCard = message.type === 'poll' || message.type === 'event' || message.type === 'contact';
  const variant = isCard ? 'card' : isOwn ? 'outgoing' : 'incoming';
  const quote = message.replyToId ? (
    <MessageQuote message={findMessage(message.replyToId)} onAccent={variant === 'outgoing'} />
  ) : undefined;

  switch (message.type) {
    case 'text':
      return (
        <MessageBubble variant={variant} senderName={senderName} quote={quote}>
          <Text style={[typography.body, isOwn && styles.ownText]}>{message.text}</Text>
        </MessageBubble>
      );

    case 'poll':
      return <PollMessage message={message} quote={quote} />;

    case 'route':
      return (
        <MessageBubble variant={variant} senderName={senderName} quote={quote}>
          <RouteCard route={message} />
        </MessageBubble>
      );

    case 'event':
      return <EventMessage message={message} quote={quote} />;

    case 'contact':
      return (
        <MessageBubble variant={variant} senderName={senderName} quote={quote}>
          <ContactCard contact={message} />
        </MessageBubble>
      );

    case 'image':
      return (
        <ImageMessageContent
          message={message}
          isOwn={isOwn}
          senderName={senderName}
          quote={quote}
        />
      );
  }
}

interface MessageQuoteProps {
  /** Undefined when the original was deleted. */
  message: Message | undefined;
  onAccent: boolean;
}

function MessageQuote({ message, onAccent }: MessageQuoteProps) {
  if (!message) return <MissingQuote onAccent={onAccent} />;
  return (
    <QuotedMessage
      senderName={getMember(message.senderId)?.name ?? 'Unknown'}
      preview={getMessagePreview(message)}
      onAccent={onAccent}
    />
  );
}

const styles = StyleSheet.create({
  ownText: {
    color: colors.textOnAccent,
  },
});
