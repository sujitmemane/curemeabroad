import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

interface QuotedMessageProps {
  senderName: string;
  preview: string;
  /** Inside an outgoing (accent-coloured) bubble. */
  onAccent?: boolean;
}

/** The quoted original shown at the top of a reply. */
export function QuotedMessage({ senderName, preview, onAccent = false }: QuotedMessageProps) {
  return (
    <View
      style={[styles.container, onAccent && styles.containerOnAccent]}
      accessible
      accessibilityLabel={`Replying to ${senderName}: ${preview}`}>
      <Text style={[typography.captionStrong, onAccent && styles.textOnAccent]} numberOfLines={1}>
        {senderName}
      </Text>
      <Text style={[styles.preview, onAccent && styles.textOnAccent]} numberOfLines={2}>
        {preview}
      </Text>
    </View>
  );
}

/** Shown when the quoted message no longer exists. */
export function MissingQuote({ onAccent = false }: { onAccent?: boolean }) {
  return (
    <View style={[styles.container, onAccent && styles.containerOnAccent]}>
      <Text style={[styles.preview, styles.missing, onAccent && styles.textOnAccent]}>
        Original message unavailable
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceMuted,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
    borderRadius: radius.sm / 2,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.xxs,
  },
  containerOnAccent: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderLeftColor: colors.textOnAccent,
  },
  preview: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  textOnAccent: {
    color: colors.textOnAccent,
  },
  missing: {
    fontStyle: 'italic',
  },
});
