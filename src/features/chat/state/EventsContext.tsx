import type { ReactNode } from 'react';

import { CURRENT_USER_ID } from '../data/seed';
import { validateEventDraft, type EventDraft } from '../logic/drafts';
import { setRsvp } from '../logic/event';
import type { MessageId, RsvpResponse } from '../types';
import { createRequiredContext } from './createRequiredContext';
import { useMessages } from './MessagesContext';
import { ownMessageBase } from './newMessage';

/** Event actions. The events themselves live in the messages. */
interface EventsContextValue {
  sendEvent: (draft: EventDraft, replyToId?: MessageId) => boolean;
  rsvpEvent: (messageId: MessageId, response: RsvpResponse) => void;
}

const [EventsContext, useEvents] = createRequiredContext<EventsContextValue>('Events');
export { useEvents };

export function EventsProvider({ children }: { children: ReactNode }) {
  const { addMessage, updateMessage } = useMessages();

  const value: EventsContextValue = {
    sendEvent: (draft, replyToId) => {
      const result = validateEventDraft(draft);
      if (!result.ok) return false;
      const { title, startsAt, location } = result.value;
      addMessage({
        ...ownMessageBase(replyToId),
        type: 'event',
        title,
        startsAt,
        location: location || undefined,
        rsvps: { [CURRENT_USER_ID]: 'going' },
      });
      return true;
    },

    rsvpEvent: (messageId, response) =>
      updateMessage(messageId, (message) =>
        message.type === 'event' ? setRsvp(message, CURRENT_USER_ID, response) : message,
      ),
  };

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}
