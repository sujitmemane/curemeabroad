import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { type CSSAnimationKeyframes } from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';

const BOOT_COUNT = 26;
const FALL_MS = 1900;
const MAX_DELAY_MS = 1100;

/** Repeatable 0..1 scatter, so rendering stays pure (no Math.random during render). */
function scatter(index: number, salt: number): number {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/** Drawn rather than an emoji, so it looks the same on every device. */
function Boot({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path d="M9 3h10v11c0 2 1.5 3 4 3.8 4 1.2 6 3 6 7.2H9z" fill="#A5673F" />
      <Rect x={8} y={2} width={12} height={4} rx={1.5} fill="#7A4526" />
      <Path d="M14 10h5M14 13.5h5.5M16 17l4.5-1.5" stroke="#F3D9A4" strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M8 25h21.5v2.5a1.5 1.5 0 0 1-1.5 1.5H9.5A1.5 1.5 0 0 1 8 27.5z" fill="#3B2A20" />
    </Svg>
  );
}

/** A short shower of hiking boots over the whole screen. Never blocks touches. */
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
            <Boot size={size} />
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
