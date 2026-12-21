import type { MemberId, PollFields, PollOption, PollOptionId } from '../types';

export interface PollOptionResult extends PollOption {
  votes: number;
  share: number;
  voterIds: MemberId[];
  isLeading: boolean;
  isSelected: boolean;
}

export interface PollResults {
  options: PollOptionResult[];
  totalVotes: number;
  myVote: PollOptionId | undefined;
  isClosed: boolean;
}

export function isPollClosed(poll: PollFields, now: number = Date.now()): boolean {
  return poll.status === 'closed' || now >= poll.closesAt;
}

/** Returns the same poll when the vote isn't allowed. */
export function castVote<T extends PollFields>(
  poll: T,
  memberId: MemberId,
  optionId: PollOptionId,
  now: number = Date.now(),
): T {
  const isValidOption = poll.options.some((option) => option.id === optionId);
  if (!isValidOption || isPollClosed(poll, now) || poll.votes[memberId] === optionId) return poll;
  return { ...poll, votes: { ...poll.votes, [memberId]: optionId } };
}

export function endPoll<T extends PollFields>(poll: T): T {
  return poll.status === 'closed' ? poll : { ...poll, status: 'closed' };
}

export function getPollResults(
  poll: PollFields,
  currentUserId: MemberId,
  now: number = Date.now(),
): PollResults {
  const voters = Object.entries(poll.votes);
  const totalVotes = voters.length;
  const myVote = poll.votes[currentUserId];

  const counted = poll.options.map((option) => {
    const voterIds = voters
      .filter(([, optionId]) => optionId === option.id)
      .map(([memberId]) => memberId);
    return { option, voterIds };
  });
  const topVotes = Math.max(0, ...counted.map(({ voterIds }) => voterIds.length));

  return {
    options: counted.map(({ option, voterIds }) => ({
      ...option,
      votes: voterIds.length,
      share: totalVotes === 0 ? 0 : voterIds.length / totalVotes,
      voterIds,
      isLeading: topVotes > 0 && voterIds.length === topVotes,
      isSelected: option.id === myVote,
    })),
    totalVotes,
    myVote,
    isClosed: isPollClosed(poll, now),
  };
}
