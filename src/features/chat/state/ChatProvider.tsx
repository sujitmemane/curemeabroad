import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';

import { CURRENT_USER_ID, createSeedData } from '../data/seed';
import {
  validateContactDraft,
  validateEventDraft,
  validateImageDraft,
  validatePollDraft,
  type ContactDraft,
  type EventDraft,
  type ImageDraft,
  type PollDraft,
} from '../logic/drafts';
import { loadChatData, saveChatData } from '../storage/chatStorage';
import type { MemberId, MessageId, PollId, PollOptionId, RsvpResponse } from '../types';
import { chatReducer, createId, initialChatState, type ChatState } from './chatReducer';

/** Every `send*` action returns false (and sends nothing) when its input is invalid. */
interface ChatContextValue extends ChatState {
  sendMessage: (text: string, replyToId?: MessageId) => boolean;
  /** Adds a text message from another member (simulated on-device). */
  receiveMessage: (senderId: MemberId, text: string) => void;
  sendPoll: (draft: PollDraft) => boolean;
  sendEvent: (draft: EventDraft) => boolean;
  sendContact: (draft: ContactDraft) => boolean;
  sendImage: (draft: ImageDraft) => boolean;
  votePoll: (pollId: PollId, optionId: PollOptionId) => void;
  closePoll: (pollId: PollId) => void;
  rsvpEvent: (messageId: MessageId, response: RsvpResponse) => void;
  /** Restores the original demo conversation and saves it. */
  resetDemo: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

/** Fields shared by every message the current user sends. */
function ownMessageBase(prefix = 'msg') {
  return { id: createId(prefix), senderId: CURRENT_USER_ID, createdAt: Date.now() };
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialChatState);

  // Load saved data once; fall back to the demo conversation on first launch.
  useEffect(() => {
    let cancelled = false;
    loadChatData().then((saved) => {
      if (!cancelled) dispatch({ type: 'hydrated', data: saved ?? createSeedData() });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist every change once hydrated, so nothing is written over saved data at startup.
  const { isHydrated, messages, polls } = state;
  useEffect(() => {
    if (isHydrated) void saveChatData({ messages, polls });
  }, [isHydrated, messages, polls]);

  const value: ChatContextValue = {
    ...state,

    sendMessage: (text, replyToId) => {
      const trimmed = text.trim();
      if (!trimmed) return false;
      dispatch({
        type: 'messageSent',
        message: { ...ownMessageBase(), kind: 'text', text: trimmed, replyToId },
      });
      return true;
    },

    receiveMessage: (senderId, text) =>
      dispatch({
        type: 'messageSent',
        message: { id: createId('msg'), kind: 'text', senderId, text, createdAt: Date.now() },
      }),

    sendPoll: (draft) => {
      const result = validatePollDraft(draft);
      if (!result.ok) return false;
      const { question, options, durationMs } = result.value;
      const pollId = createId('poll');
      const now = Date.now();
      dispatch({
        type: 'pollCreated',
        poll: {
          id: pollId,
          question,
          options: options.map((label, index) => ({ id: `${pollId}-opt-${index}`, label })),
          votes: {},
          closesAt: now + durationMs,
          status: 'open',
        },
        message: { ...ownMessageBase(), kind: 'poll', pollId },
      });
      return true;
    },

    sendEvent: (draft) => {
      const result = validateEventDraft(draft);
      if (!result.ok) return false;
      const { title, startsAt, location } = result.value;
      dispatch({
        type: 'messageSent',
        message: {
          ...ownMessageBase(),
          kind: 'event',
          // The organiser is going by default.
          event: { title, startsAt, location: location || undefined, rsvps: { [CURRENT_USER_ID]: 'going' } },
        },
      });
      return true;
    },

    sendContact: (draft) => {
      const result = validateContactDraft(draft);
      if (!result.ok) return false;
      dispatch({
        type: 'messageSent',
        message: { ...ownMessageBase(), kind: 'contact', contact: result.value },
      });
      return true;
    },

    sendImage: (draft) => {
      const result = validateImageDraft(draft);
      if (!result.ok) return false;
      const { url, caption } = result.value;
      dispatch({
        type: 'messageSent',
        message: {
          ...ownMessageBase(),
          kind: 'image',
          image: { source: { type: 'remote', uri: url }, caption: caption || undefined },
        },
      });
      return true;
    },

    votePoll: (pollId, optionId) =>
      dispatch({ type: 'pollVoted', pollId, optionId, memberId: CURRENT_USER_ID, at: Date.now() }),

    closePoll: (pollId) => dispatch({ type: 'pollClosed', pollId }),

    rsvpEvent: (messageId, response) =>
      dispatch({ type: 'eventRsvp', messageId, response, memberId: CURRENT_USER_ID }),

    resetDemo: () => dispatch({ type: 'reset', data: createSeedData() }),
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used inside <ChatProvider>.');
  return context;
}
