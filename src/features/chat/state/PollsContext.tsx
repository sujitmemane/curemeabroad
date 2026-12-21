import type { ReactNode } from 'react';

import { CURRENT_USER_ID } from '../data/seed';
import { validatePollDraft, type PollDraft } from '../logic/drafts';
import { castVote, endPoll } from '../logic/poll';
import type { MessageId, PollOptionId } from '../types';
import { createRequiredContext } from './createRequiredContext';
import { useMessages } from './MessagesContext';
import { ownMessageBase } from './newMessage';

/** Poll actions. The polls themselves live in the messages. */
interface PollsContextValue {
  sendPoll: (draft: PollDraft, replyToId?: MessageId) => boolean;
  votePoll: (messageId: MessageId, optionId: PollOptionId) => void;
  closePoll: (messageId: MessageId) => void;
}

const [PollsContext, usePolls] = createRequiredContext<PollsContextValue>('Polls');
export { usePolls };

export function PollsProvider({ children }: { children: ReactNode }) {
  const { addMessage, updateMessage } = useMessages();

  const value: PollsContextValue = {
    sendPoll: (draft, replyToId) => {
      const result = validatePollDraft(draft);
      if (!result.ok) return false;
      const { question, options, durationMs } = result.value;
      addMessage({
        ...ownMessageBase(replyToId),
        type: 'poll',
        question,
        options: options.map((label, index) => ({ id: `opt-${index}`, label })),
        votes: {},
        closesAt: Date.now() + durationMs,
        status: 'open',
      });
      return true;
    },

    votePoll: (messageId, optionId) => {
      const now = Date.now();
      updateMessage(messageId, (message) =>
        message.type === 'poll' ? castVote(message, CURRENT_USER_ID, optionId, now) : message,
      );
    },

    closePoll: (messageId) =>
      updateMessage(messageId, (message) =>
        message.type === 'poll' ? endPoll(message) : message,
      ),
  };

  return <PollsContext.Provider value={value}>{children}</PollsContext.Provider>;
}
