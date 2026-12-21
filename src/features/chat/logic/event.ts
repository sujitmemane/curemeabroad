import type { ChatEvent, MemberId, RsvpResponse } from '../types';

export interface EventSummary {
  goingIds: MemberId[];
  notGoingIds: MemberId[];
  myResponse: RsvpResponse | undefined;
  hasStarted: boolean;
}

/** Derives RSVP counts and the current user's answer for the event card. */
export function getEventSummary(
  event: ChatEvent,
  currentUserId: MemberId,
  now: number = Date.now(),
): EventSummary {
  const responses = Object.entries(event.rsvps);
  return {
    goingIds: responses.filter(([, response]) => response === 'going').map(([id]) => id),
    notGoingIds: responses.filter(([, response]) => response === 'notGoing').map(([id]) => id),
    myResponse: event.rsvps[currentUserId],
    hasStarted: now >= event.startsAt,
  };
}
