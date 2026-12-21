import { ChartNoAxesColumn, Lock } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';
import { formatWeekdayTime } from '@/utils/date';

import type { PollResults } from '../../logic/poll';
import type { Poll, PollOptionId } from '../../types';
import { PollOptionRow } from './PollOptionRow';

interface PollCardProps {
  poll: Poll;
  results: PollResults;
  creatorName: string;
  memberCount: number;
  onVote: (optionId: PollOptionId) => void;
  onEnd: () => void;
}

/** A poll embedded in the conversation. Results are always visible, not hidden behind a tap. */
export function PollCard({ poll, results, creatorName, memberCount, onVote, onEnd }: PollCardProps) {
  const { options, totalVotes, myVote, isClosed } = results;
  const myOption = options.find((option) => option.id === myVote);

  const status = isClosed
    ? myOption
      ? `You voted for ${myOption.label}`
      : 'You did not vote'
    : myOption
      ? `You voted for ${myOption.label}`
      : 'Tap an option to vote';

  const deadline = isClosed
    ? poll.status === 'closed'
      ? 'poll ended'
      : `closed ${formatWeekdayTime(poll.closesAt)}`
    : `closes ${formatWeekdayTime(poll.closesAt)}`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ChartNoAxesColumn size={14} color={colors.textSecondary} strokeWidth={2.2} />
        <Text style={typography.sender}>Poll · {creatorName}</Text>
        {isClosed && (
          <View style={styles.closedBadge}>
            <Lock size={11} color={colors.textSecondary} strokeWidth={2.4} />
            <Text style={styles.closedText}>Closed</Text>
          </View>
        )}
      </View>

      <Text style={[typography.bodyStrong, styles.question]} accessibilityRole="header">
        {poll.question}
      </Text>

      <View style={styles.options} accessibilityRole="radiogroup">
        {options.map((option) => (
          <PollOptionRow
            key={option.id}
            option={option}
            isHighlighted={isClosed ? option.isLeading : option.isSelected}
            disabled={isClosed}
            onPress={() => onVote(option.id)}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.statusRow}>
          <Text style={[myOption ? typography.captionStrong : typography.caption, styles.status]}>
            {status}
          </Text>
          {!isClosed && (
            <Pressable accessibilityRole="button" onPress={onEnd} hitSlop={8}>
              {({ pressed }) => (
                <Text style={[styles.endText, pressed && styles.endPressed]}>End poll</Text>
              )}
            </Pressable>
          )}
        </View>
        <Text style={typography.caption}>
          {totalVotes} of {memberCount} voted · {deadline}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  closedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 'auto',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: colors.surface,
  },
  closedText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  question: {
    fontSize: 16,
    marginBottom: spacing.xxs,
  },
  options: {
    gap: spacing.sm,
  },
  footer: {
    gap: spacing.xxs,
    marginTop: spacing.xxs,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  status: {
    flex: 1,
  },
  endText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.danger,
  },
  endPressed: {
    opacity: 0.5,
  },
});
