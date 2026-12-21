import type { AvatarColor } from '@/theme';

export type MemberId = string;
export type MessageId = string;
export type PollId = string;
export type PollOptionId = string;

export interface Member {
  id: MemberId;
  name: string;
  avatarColor: AvatarColor;
}

interface BaseMessage {
  id: MessageId;
  senderId: MemberId;
  /** Unix epoch, milliseconds. */
  createdAt: number;
  /** Set when this message quotes another one. */
  replyToId?: MessageId;
}

export interface TextMessage extends BaseMessage {
  kind: 'text';
  text: string;
}

export interface PollMessage extends BaseMessage {
  kind: 'poll';
  pollId: PollId;
}

export interface Route {
  name: string;
  distanceMiles: number;
}

export interface RouteMessage extends BaseMessage {
  kind: 'route';
  route: Route;
}

export type RsvpResponse = 'going' | 'notGoing';

export interface ChatEvent {
  title: string;
  /** Unix epoch, milliseconds. */
  startsAt: number;
  location?: string;
  /** One response per member. */
  rsvps: Record<MemberId, RsvpResponse>;
}

export interface EventMessage extends BaseMessage {
  kind: 'event';
  event: ChatEvent;
}

export interface SharedContact {
  name: string;
  phone: string;
}

export interface ContactMessage extends BaseMessage {
  kind: 'contact';
  contact: SharedContact;
}

/**
 * Where an image comes from. Bundled images ship inside the app (always offline-safe);
 * remote images are shared by URL and need a network the first time they load.
 */
export type ImageSource = { type: 'bundled'; key: string } | { type: 'remote'; uri: string };

export interface ImageMessage extends BaseMessage {
  kind: 'image';
  image: { source: ImageSource; caption?: string };
}

export type Message =
  | TextMessage
  | PollMessage
  | RouteMessage
  | EventMessage
  | ContactMessage
  | ImageMessage;

export interface PollOption {
  id: PollOptionId;
  label: string;
}

export type PollStatus = 'open' | 'closed';

export interface Poll {
  id: PollId;
  question: string;
  options: PollOption[];
  /** One vote per member: who voted for which option. */
  votes: Record<MemberId, PollOptionId>;
  /** Scheduled close time (epoch ms). */
  closesAt: number;
  /** `closed` once ended manually; a poll past `closesAt` is also treated as closed. */
  status: PollStatus;
}

/** Everything that is persisted on the device. */
export interface ChatData {
  messages: Message[];
  polls: Record<PollId, Poll>;
}
