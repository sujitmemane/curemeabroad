import type { AvatarColor } from '@/theme';

export type MemberId = string;
export type MessageId = string;
export type PollOptionId = string;

export interface Member {
  id: MemberId;
  name: string;
  avatarColor: AvatarColor;
}

interface TextFields {
  text: string;
}

/** Bundled images always work offline; remote ones need a network the first time they load. */
export type ImageSource = { type: 'bundled'; key: string } | { type: 'remote'; uri: string };

interface ImageFields {
  source: ImageSource;
  caption?: string;
}

export type PollStatus = 'open' | 'closed';

export interface PollOption {
  id: PollOptionId;
  label: string;
}

export interface PollFields {
  question: string;
  options: PollOption[];
  votes: Record<MemberId, PollOptionId>;
  closesAt: number;
  /** `closed` once ended manually; a poll past `closesAt` is also treated as closed. */
  status: PollStatus;
}

export type RsvpResponse = 'going' | 'notGoing';

export interface EventFields {
  title: string;
  startsAt: number;
  location?: string;
  rsvps: Record<MemberId, RsvpResponse>;
}

export interface ContactFields {
  name: string;
  phone: string;
}

export interface RouteFields {
  name: string;
  distanceMiles: number;
}

interface BaseMessage {
  id: MessageId;
  senderId: MemberId;
  createdAt: number;
  /** The message this one replies to. */
  replyToId?: MessageId;
}

/** Every message has the base fields and a `type`, plus the fields of that type. */
export type Message = BaseMessage &
  (
    | ({ type: 'text' } & TextFields)
    | ({ type: 'image' } & ImageFields)
    | ({ type: 'poll' } & PollFields)
    | ({ type: 'event' } & EventFields)
    | ({ type: 'contact' } & ContactFields)
    | ({ type: 'route' } & RouteFields)
  );

export type MessageType = Message['type'];

/** One specific type of message, e.g. `MessageOf<'poll'>`. */
export type MessageOf<T extends MessageType> = Extract<Message, { type: T }>;
