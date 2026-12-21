import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/ui';
import { colors, spacing, typography } from '@/theme';

import type { MessageOf } from '../../types';
import { MessageBubble } from '../MessageBubble';
import { ChatImage } from './ChatImage';

interface ImageMessageContentProps {
  message: MessageOf<'image'>;
  isOwn: boolean;
  senderName?: string;
  quote?: ReactNode;
}

export function ImageMessageContent({
  message,
  isOwn,
  senderName,
  quote,
}: ImageMessageContentProps) {
  const { source, caption } = message;

  return (
    <MessageBubble variant={isOwn ? 'outgoing' : 'incoming'} senderName={senderName} quote={quote}>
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
