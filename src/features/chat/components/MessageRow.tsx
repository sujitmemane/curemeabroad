import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui';
import { sizes, spacing } from '@/theme';

import type { Member } from '../types';

interface MessageRowProps {
  sender: Member | undefined;
  isOwn: boolean;
  showAvatar: boolean;
  /** Extra space above the row when a new sender starts. */
  startsGroup: boolean;
  /** Long-press (or the screen-reader "Reply" action) starts a reply to this message. */
  onReply: () => void;
  /** Take the full bubble width instead of shrinking to the content (rich cards). */
  fill?: boolean;
  children: ReactNode;
}

/** Positions a message: incoming on the left with an avatar, own messages on the right. */
export function MessageRow({
  sender,
  isOwn,
  showAvatar,
  startsGroup,
  onReply,
  fill = false,
  children,
}: MessageRowProps) {
  return (
    <View style={[styles.row, isOwn && styles.rowOwn, startsGroup && styles.groupStart]}>
      {!isOwn && (
        <View style={styles.avatarSlot}>
          {showAvatar && sender ? <Avatar name={sender.name} color={sender.avatarColor} /> : null}
        </View>
      )}
      <Pressable
        onLongPress={onReply}
        delayLongPress={300}
        accessibilityHint="Long press to reply"
        accessibilityActions={[{ name: 'reply', label: 'Reply' }]}
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === 'reply') onReply();
        }}
        style={({ pressed }) => [styles.content, fill && styles.fill, pressed && styles.pressed]}>
        {children}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xs,
  },
  rowOwn: {
    justifyContent: 'flex-end',
  },
  groupStart: {
    marginTop: spacing.md,
  },
  avatarSlot: {
    width: sizes.avatar,
    marginRight: spacing.sm,
  },
  content: {
    maxWidth: `${sizes.bubbleMaxWidthRatio * 100}%`,
  },
  fill: {
    width: `${sizes.bubbleMaxWidthRatio * 100}%`,
  },
  pressed: {
    opacity: 0.7,
  },
});
