import type { ReactNode } from 'react';

import { CURRENT_USER_ID, MEMBERS, getMember } from '../../data/seed';
import { confirmEndPoll } from '../../dialogs';
import { getPollResults } from '../../logic/poll';
import { usePolls } from '../../state/PollsContext';
import type { MessageOf } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { PollCard } from './PollCard';

interface PollMessageProps {
  message: MessageOf<'poll'>;
  quote?: ReactNode;
}

export function PollMessage({ message, quote }: PollMessageProps) {
  const { votePoll, closePoll } = usePolls();

  return (
    <MessageBubble variant="card" quote={quote}>
      <PollCard
        poll={message}
        results={getPollResults(message, CURRENT_USER_ID)}
        creatorName={getMember(message.senderId)?.name ?? 'Unknown'}
        memberCount={MEMBERS.length}
        onVote={(optionId) => votePoll(message.id, optionId)}
        onEnd={() => confirmEndPoll(() => closePoll(message.id))}
      />
    </MessageBubble>
  );
}
