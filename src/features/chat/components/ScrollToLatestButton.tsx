import { ChevronDown } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

import { colors, spacing } from '@/theme';

const SIZE = 40;

interface ScrollToLatestButtonProps {
  visible: boolean;
  onPress: () => void;
}

/** Floating "jump to latest" button, shown while the user is reading older messages. */
export function ScrollToLatestButton({ visible, onPress }: ScrollToLatestButtonProps) {
  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.container,
        {
          opacity: visible ? 1 : 0,
          transform: [{ translateY: visible ? 0 : 12 }],
          transitionProperty: ['opacity', 'transform'],
          transitionDuration: 180,
        },
      ]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Scroll to latest message"
        accessibilityElementsHidden={!visible}
        importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
        hitSlop={8}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <ChevronDown size={22} color={colors.accent} strokeWidth={2.2} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.md,
  },
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    // Soft shadow so it floats above the messages on both platforms.
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  pressed: {
    opacity: 0.7,
  },
});
