import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

interface FormScreenProps {
  title: string;
  submitLabel?: string;
  canSubmit: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  /** Shown under the form while it cannot be submitted, e.g. "Add a question." */
  hint?: string;
  children: ReactNode;
}

/**
 * Layout for modal forms: Cancel · Title · Submit header and a keyboard-aware body.
 * The submit action lives in the header so the keyboard can never cover it.
 */
export function FormScreen({
  title,
  submitLabel = 'Send',
  canSubmit,
  onSubmit,
  onCancel,
  hint,
  children,
}: FormScreenProps) {
  const insets = useSafeAreaInsets();
  // iOS presents modals as sheets below the status bar; Android draws them full-screen.
  const topPadding = Platform.OS === 'ios' ? spacing.md : insets.top + spacing.sm;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: topPadding }]}>
        <HeaderButton label="Cancel" onPress={onCancel} />
        <Text style={[typography.title, styles.title]} accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
        <HeaderButton label={submitLabel} onPress={onSubmit} disabled={!canSubmit} strong />
      </View>

      <KeyboardAwareScrollView
        contentContainerStyle={[styles.body, { paddingBottom: insets.bottom + spacing.xxl }]}
        keyboardShouldPersistTaps="handled"
        bottomOffset={spacing.xxl}>
        {children}
        {!canSubmit && hint ? <Text style={[typography.caption, styles.hint]}>{hint}</Text> : null}
      </KeyboardAwareScrollView>
    </View>
  );
}

function HeaderButton({
  label,
  onPress,
  disabled = false,
  strong = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  strong?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={styles.headerButton}>
      {({ pressed }) => (
        <Text
          style={[
            styles.headerButtonText,
            strong && styles.headerButtonStrong,
            disabled && styles.headerButtonDisabled,
            pressed && styles.pressed,
          ]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  headerButton: {
    minWidth: 60,
  },
  headerButtonText: {
    fontSize: 16,
    color: colors.accent,
  },
  headerButtonStrong: {
    fontWeight: '700',
    textAlign: 'right',
  },
  headerButtonDisabled: {
    color: colors.textTertiary,
  },
  pressed: {
    opacity: 0.5,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  hint: {
    textAlign: 'center',
  },
});
