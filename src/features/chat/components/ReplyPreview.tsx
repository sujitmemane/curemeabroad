import { X } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { IconButton, Text } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

interface ReplyPreviewProps {
  senderName: string;
  preview: string;
  onCancel: () => void;
}

/** Bar above the composer showing which message is being replied to. */
export function ReplyPreview({ senderName, preview, onCancel }: ReplyPreviewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.accentBar} />
      <View style={styles.text} accessible accessibilityLabel={`Replying to ${senderName}: ${preview}`}>
        <Text style={typography.captionStrong} numberOfLines={1}>
          Replying to {senderName}
        </Text>
        <Text style={typography.caption} numberOfLines={1}>
          {preview}
        </Text>
      </View>
      <IconButton icon={X} label="Cancel reply" onPress={onCancel} color={colors.textSecondary} size={18} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  accentBar: {
    alignSelf: 'stretch',
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
});
