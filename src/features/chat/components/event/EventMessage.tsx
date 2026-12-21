import type { ReactNode } from 'react';

import { CURRENT_USER_ID, getMember } from '../../data/seed';
import { getEventSummary } from '../../logic/event';
import { useEvents } from '../../state/EventsContext';
import type { MessageOf } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { EventCard } from './EventCard';

interface EventMessageProps {
  message: MessageOf<'event'>;
  quote?: ReactNode;
}

export function EventMessage({ message, quote }: EventMessageProps) {
  const { rsvpEvent } = useEvents();

  return (
    <MessageBubble variant="card" quote={quote}>
      <EventCard
        event={message}
        summary={getEventSummary(message, CURRENT_USER_ID)}
        organiserName={getMember(message.senderId)?.name ?? 'Unknown'}
        onRsvp={(response) => rsvpEvent(message.id, response)}
      />
    </MessageBubble>
  );
}
