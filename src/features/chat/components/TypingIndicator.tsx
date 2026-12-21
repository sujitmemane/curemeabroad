import { StyleSheet, View } from 'react-native';
import Animated, { type CSSAnimationKeyframes } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { colors, sizes, spacing, typography } from '@/theme';

const DOT_SIZE = 5;
const DOTS = [0, 1, 2] as const;

const pulse: CSSAnimationKeyframes = {
  '0%': { opacity: 0.25, transform: [{ translateY: 0 }] },
  '50%': { opacity: 1, transform: [{ translateY: -2 }] },
  '100%': { opacity: 0.25, transform: [{ translateY: 0 }] },
};

/** "• • • Jonah is typing…" line shown under the last message. */
export function TypingIndicator({ name }: { name: string }) {
  return (
    <View style={styles.container} accessibilityLiveRegion="polite" accessible>
      <View style={styles.dots}>
        {DOTS.map((index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                animationName: pulse,
                animationDuration: 1000,
                animationDelay: index * 160,
                animationIterationCount: 'infinite',
              },
            ]}
          />
        ))}
      </View>
      <Text style={typography.caption}>{name} is typing…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.md,
    // Line up with message bubbles: list padding + avatar + gap.
    paddingLeft: spacing.lg + sizes.avatar + spacing.sm + spacing.xs,
  },
  dots: {
    flexDirection: 'row',
    gap: 3,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: colors.textTertiary,
  },
});
