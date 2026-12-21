import { isPollClosed } from '../logic/poll';
import type {
  ChatData,
  MemberId,
  Message,
  MessageId,
  Poll,
  PollId,
  PollMessage,
  PollOptionId,
  RsvpResponse,
} from '../types';

export type ChatAction =
  | { type: 'hydrated'; data: ChatData }
  | { type: 'messageSent'; message: Message }
  | { type: 'pollCreated'; poll: Poll; message: PollMessage }
  | { type: 'pollVoted'; pollId: PollId; memberId: MemberId; optionId: PollOptionId; at: number }
  | { type: 'pollClosed'; pollId: PollId }
  | { type: 'eventRsvp'; messageId: MessageId; memberId: MemberId; response: RsvpResponse }
  | { type: 'reset'; data: ChatData };

export interface ChatState extends ChatData {
  /** False until saved data has been loaded from storage. */
  isHydrated: boolean;
}

export const initialChatState: ChatState = {
  messages: [],
  polls: {},
  isHydrated: false,
};

/** Pure state transitions. IDs and timestamps are created by the caller, never in here. */
export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'hydrated':
    case 'reset':
      return { ...action.data, isHydrated: true };

    case 'messageSent':
      return { ...state, messages: [...state.messages, action.message] };

    case 'pollCreated':
      return {
        ...state,
        polls: { ...state.polls, [action.poll.id]: action.poll },
        messages: [...state.messages, action.message],
      };

    case 'pollVoted': {
      const poll = state.polls[action.pollId];
      const isValidOption = poll?.options.some((option) => option.id === action.optionId);
      if (!poll || !isValidOption || isPollClosed(poll, action.at)) return state;
      if (poll.votes[action.memberId] === action.optionId) return state;

      return {
        ...state,
        polls: {
          ...state.polls,
          [poll.id]: { ...poll, votes: { ...poll.votes, [action.memberId]: action.optionId } },
        },
      };
    }

    case 'pollClosed': {
      const poll = state.polls[action.pollId];
      if (!poll || poll.status === 'closed') return state;
      return { ...state, polls: { ...state.polls, [poll.id]: { ...poll, status: 'closed' } } };
    }

    case 'eventRsvp':
      return {
        ...state,
        messages: state.messages.map((message) =>
          message.id === action.messageId && message.kind === 'event'
            ? {
                ...message,
                event: {
                  ...message.event,
                  rsvps: { ...message.event.rsvps, [action.memberId]: action.response },
                },
              }
            : message,
        ),
      };
  }
}

/** Unique enough for a single-device demo, e.g. `msg-lq2x9k-4f8a1c`. */
export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
