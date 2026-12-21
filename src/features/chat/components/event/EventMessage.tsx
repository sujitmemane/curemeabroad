import { CURRENT_USER_ID, getMember } from '../../data/seed';
import { getEventSummary } from '../../logic/event';
import { useChat } from '../../state/ChatProvider';
import type { EventMessage as EventMessageType } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { EventCard } from './EventCard';

/** Connects an event message to the chat store. */
export function EventMessage({ message }: { message: EventMessageType }) {
  const { rsvpEvent } = useChat();

  return (
    <MessageBubble variant="card">
      <EventCard
        event={message.event}
        summary={getEventSummary(message.event, CURRENT_USER_ID)}
        organiserName={getMember(message.senderId)?.name ?? 'Unknown'}
        onRsvp={(response) => rsvpEvent(message.id, response)}
      />
    </MessageBubble>
  );
}
