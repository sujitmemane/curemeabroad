import type { EventFields, MemberId, RsvpResponse } from '../types';

export interface EventSummary {
  goingIds: MemberId[];
  notGoingIds: MemberId[];
  myResponse: RsvpResponse | undefined;
  hasStarted: boolean;
}

export function setRsvp<T extends EventFields>(
  event: T,
  memberId: MemberId,
  response: RsvpResponse,
): T {
  return { ...event, rsvps: { ...event.rsvps, [memberId]: response } };
}

export function getEventSummary(
  event: EventFields,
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
