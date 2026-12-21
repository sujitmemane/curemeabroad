import type { MemberId, Poll, PollOption, PollOptionId } from '../types';

export interface PollOptionResult extends PollOption {
  votes: number;
  /** 0..1 share of all votes cast, for the result bar. */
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

export function isPollClosed(poll: Poll, now: number = Date.now()): boolean {
  return poll.status === 'closed' || now >= poll.closesAt;
}

/** Derives everything the poll card needs to render. */
export function getPollResults(
  poll: Poll,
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
