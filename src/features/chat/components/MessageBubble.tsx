import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

export type BubbleVariant = 'incoming' | 'outgoing' | 'card';

interface MessageBubbleProps {
  variant: BubbleVariant;
  senderName?: string;
  quote?: ReactNode;
  children: ReactNode;
}

export function MessageBubble({ variant, senderName, quote, children }: MessageBubbleProps) {
  return (
    <View style={[styles.base, styles[variant]]}>
      {senderName ? <Text style={[typography.sender, styles.sender]}>{senderName}</Text> : null}
      {quote}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  incoming: {
    backgroundColor: colors.surface,
  },
  outgoing: {
    backgroundColor: colors.accent,
  },
  card: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sender: {
    marginBottom: spacing.xs,
  },
});
