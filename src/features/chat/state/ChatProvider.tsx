import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';

import { CURRENT_USER_ID, createSeedData } from '../data/seed';
import { loadChatData, saveChatData } from '../storage/chatStorage';
import type { MessageId, PollId, PollOptionId } from '../types';
import { chatReducer, createMessageId, initialChatState, type ChatState } from './chatReducer';

interface ChatContextValue extends ChatState {
  /** Sends a text message. Returns false (and sends nothing) when the text is blank. */
  sendMessage: (text: string, replyToId?: MessageId) => boolean;
  votePoll: (pollId: PollId, optionId: PollOptionId) => void;
  closePoll: (pollId: PollId) => void;
  /** Restores the original demo conversation and saves it. */
  resetDemo: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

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
        message: {
          id: createMessageId(),
          kind: 'text',
          senderId: CURRENT_USER_ID,
          text: trimmed,
          replyToId,
          createdAt: Date.now(),
        },
      });
      return true;
    },
    votePoll: (pollId, optionId) =>
      dispatch({ type: 'pollVoted', pollId, optionId, memberId: CURRENT_USER_ID, at: Date.now() }),
    closePoll: (pollId) => dispatch({ type: 'pollClosed', pollId }),
    resetDemo: () => dispatch({ type: 'reset', data: createSeedData() }),
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used inside <ChatProvider>.');
  return context;
}
