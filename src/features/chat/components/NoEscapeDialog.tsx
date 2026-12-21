import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { BackHandler, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

/** Each attempt to leave moves one step down this list. */
const STEPS = [
  { title: 'No no no.', body: "You can't back out of the chat.", leave: 'Let me out' },
  { title: 'No no no no no.', body: 'You planned this hike. We have screenshots.', leave: 'I have plans' },
  { title: 'Cute.', body: 'Your plans are the hike. Your plans were always the hike.', leave: 'Please' },
  {
    title: 'We love you so much.',
    body: "Jonah saved you a seat. He's in the car. He's been in the car since Tuesday.",
    leave: 'Leave anyway',
  },
] as const;

const FINAL_STEP = {
  title: 'There is no back.',
  body: 'There is only Saturday.',
} as const;

const canExitApp = Platform.OS === 'android';

/** Joke dialog behind the header's back arrow. The Android system back gesture is unaffected. */
export function NoEscapeDialog({ onClose }: { onClose: () => void }) {
  const [attempt, setAttempt] = useState(0);
  const step = attempt < STEPS.length ? STEPS[attempt] : undefined;
  const { title, body } = step ?? FINAL_STEP;

  // While open, the Android back button closes the dialog.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  const tryToLeave = () => {
    // Persistence pays off on Android; iOS apps are not allowed to close themselves.
    if (canExitApp && attempt === STEPS.length - 1) {
      onClose();
      BackHandler.exitApp();
      return;
    }
    setAttempt((current) => current + 1);
  };

  return (
    <Animated.View
      entering={FadeIn.duration(150)}
      exiting={FadeOut.duration(150)}
      style={styles.backdrop}
      accessibilityViewIsModal>
      <Animated.View entering={ZoomIn.duration(200)} style={styles.card}>
        <Image
          source={require('@/assets/images/chat/no-escape.jpg')}
          style={styles.image}
          contentFit="cover"
          accessibilityLabel="Illustration of someone laughing a little too hard"
        />
        <View style={styles.text} accessibilityLiveRegion="polite">
          <Text style={styles.title}>{title}</Text>
          <Text style={[typography.body, styles.body]}>{body}</Text>
        </View>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          style={({ pressed }) => [styles.stay, pressed && styles.pressed]}>
          <Text style={styles.stayText}>{"Fine, I'll stay"}</Text>
        </Pressable>
        {step ? (
          <Pressable
            onPress={tryToLeave}
            accessibilityRole="button"
            hitSlop={8}
            style={({ pressed }) => pressed && styles.pressed}>
            <Text style={styles.leaveText}>{step.leave}</Text>
          </Pressable>
        ) : null}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  card: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.lg,
  },
  text: {
    // Room for the longest line, so the buttons stay put between attempts.
    minHeight: 96,
    gap: spacing.xs,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.textPrimary,
  },
  body: {
    textAlign: 'center',
  },
  stay: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  stayText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textOnAccent,
  },
  leaveText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.7,
  },
});
