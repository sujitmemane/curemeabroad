import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

import type { ImageMessage } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { ChatImage } from './ChatImage';

interface ImageMessageContentProps {
  message: ImageMessage;
  isOwn: boolean;
  senderName?: string;
}

/** Photo bubble: tap to open full screen, long-press (on the row) to reply. */
export function ImageMessageContent({ message, isOwn, senderName }: ImageMessageContentProps) {
  const { source, caption } = message.image;

  return (
    <MessageBubble variant={isOwn ? 'outgoing' : 'incoming'} senderName={senderName}>
      <Pressable
        onPress={() => router.push({ pathname: '/image/[id]', params: { id: message.id } })}
        accessibilityRole="imagebutton"
        accessibilityHint="Opens the photo full screen">
        <ChatImage source={source} label={caption ? `Photo: ${caption}` : 'Photo'} />
      </Pressable>
      {caption ? (
        <Text style={[typography.body, styles.caption, isOwn && styles.ownText]}>{caption}</Text>
      ) : null}
    </MessageBubble>
  );
}

const styles = StyleSheet.create({
  caption: {
    marginTop: spacing.sm,
    maxWidth: 240,
  },
  ownText: {
    color: colors.textOnAccent,
  },
});
