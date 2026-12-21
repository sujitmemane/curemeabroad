import { StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { typography } from '@/theme';

import { CURRENT_USER_ID, MEMBERS, getMember } from '../../data/seed';
import { confirmEndPoll } from '../../dialogs';
import { getPollResults } from '../../logic/poll';
import { useChat } from '../../state/ChatProvider';
import type { PollMessage as PollMessageType } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { PollCard } from './PollCard';

/** Connects a poll message to the chat store. */
export function PollMessage({ message }: { message: PollMessageType }) {
  const { polls, votePoll, closePoll } = useChat();
  const poll = polls[message.pollId];

  if (!poll) {
    return (
      <MessageBubble variant="card">
        <Text style={[typography.body, styles.missing]}>This poll is no longer available.</Text>
      </MessageBubble>
    );
  }

  return (
    <MessageBubble variant="card">
      <PollCard
        poll={poll}
        results={getPollResults(poll, CURRENT_USER_ID)}
        creatorName={getMember(message.senderId)?.name ?? 'Unknown'}
        memberCount={MEMBERS.length}
        onVote={(optionId) => votePoll(poll.id, optionId)}
        onEnd={() => confirmEndPoll(() => closePoll(poll.id))}
      />
    </MessageBubble>
  );
}

const styles = StyleSheet.create({
  missing: {
    fontStyle: 'italic',
  },
});
