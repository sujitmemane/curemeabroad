import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui';
import { sizes, spacing } from '@/theme';

import type { Member } from '../types';

interface MessageRowProps {
  sender: Member | undefined;
  isOwn: boolean;
  showAvatar: boolean;
  /** Extra space above the row when a new sender starts. */
  startsGroup: boolean;
  children: ReactNode;
}

/** Positions a message: incoming on the left with an avatar, own messages on the right. */
export function MessageRow({ sender, isOwn, showAvatar, startsGroup, children }: MessageRowProps) {
  return (
    <View style={[styles.row, isOwn && styles.rowOwn, startsGroup && styles.groupStart]}>
      {!isOwn && (
        <View style={styles.avatarSlot}>
          {showAvatar && sender ? <Avatar name={sender.name} color={sender.avatarColor} /> : null}
        </View>
      )}
      <View style={styles.content}>{children}</View>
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
});
