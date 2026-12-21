import { CircleCheck } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

import type { PollOptionResult } from '../../logic/poll';
import { VoterDots } from './VoterDots';

interface PollOptionRowProps {
  option: PollOptionResult;
  /** Highlight the bar: the user's own choice, or the winner once the poll is closed. */
  isHighlighted: boolean;
  disabled: boolean;
  onPress: () => void;
}

export function PollOptionRow({ option, isHighlighted, disabled, onPress }: PollOptionRowProps) {
  const voteLabel = `${option.votes} ${option.votes === 1 ? 'vote' : 'votes'}`;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ checked: option.isSelected, disabled }}
      accessibilityLabel={`${option.label}, ${voteLabel}`}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      {/* The track ignores the row's padding, so a 100% bar really fills the row. */}
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.bar,
            isHighlighted ? styles.barHighlighted : styles.barDefault,
            {
              width: `${Math.round(option.share * 100)}%`,
              transitionProperty: 'width',
              transitionDuration: 300,
            },
          ]}
        />
      </View>

      <View style={styles.label}>
        <Text style={[typography.bodyStrong, styles.labelText]}>{option.label}</Text>
        {option.isSelected && <CircleCheck size={16} color={colors.accent} strokeWidth={2.2} />}
      </View>

      <View style={styles.result}>
        <VoterDots voterIds={option.voterIds} />
        <Text style={styles.count}>{voteLabel}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 46,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
  },
  track: {
    ...StyleSheet.absoluteFill,
  },
  bar: {
    height: '100%',
  },
  barDefault: {
    backgroundColor: colors.surfaceMuted,
  },
  barHighlighted: {
    backgroundColor: colors.accentSoft,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    flexShrink: 1,
  },
  labelText: {
    flexShrink: 1,
    fontWeight: '500',
  },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginLeft: spacing.sm,
  },
  count: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
  },
});
