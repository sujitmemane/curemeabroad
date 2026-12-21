import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { type CSSAnimationKeyframes } from 'react-native-reanimated';

import { BootIcon } from './BootIcon';

const BOOT_COUNT = 26;
const FALL_MS = 1900;
const MAX_DELAY_MS = 1100;

/** Repeatable 0..1 scatter, so rendering stays pure (no Math.random during render). */
function scatter(index: number, salt: number): number {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function BootRain({ onDone }: { onDone: () => void }) {
  const { width, height } = useWindowDimensions();

  useEffect(() => {
    const timer = setTimeout(onDone, FALL_MS + MAX_DELAY_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <View
      pointerEvents="none"
      style={styles.overlay}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      {Array.from({ length: BOOT_COUNT }, (_, index) => {
        const size = 26 + scatter(index, 1) * 22;
        const spin = (scatter(index, 2) - 0.5) * 540;
        const fall: CSSAnimationKeyframes = {
          from: { transform: [{ translateY: -size * 2 }, { rotate: '0deg' }] },
          to: { transform: [{ translateY: height + size }, { rotate: `${spin}deg` }] },
        };
        return (
          <Animated.View
            key={index}
            style={[
              styles.boot,
              {
                left: scatter(index, 3) * (width - size),
                animationName: fall,
                animationDuration: FALL_MS,
                animationDelay: scatter(index, 4) * MAX_DELAY_MS,
                animationTimingFunction: 'ease-in',
                animationFillMode: 'both',
              },
            ]}>
            <BootIcon size={size} />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  boot: {
    position: 'absolute',
    top: 0,
  },
});
