import { EllipsisVertical } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar, IconButton } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

import type { Member } from '../types';

interface MessageRowProps {
  sender: Member | undefined;
  isOwn: boolean;
  showAvatar: boolean;
  startsGroup: boolean;
  onOpenMenu: () => void;
  fill?: boolean;
  children: ReactNode;
}

export function MessageRow({
  sender,
  isOwn,
  showAvatar,
  startsGroup,
  onOpenMenu,
  fill = false,
  children,
}: MessageRowProps) {
  const menuButton = (
    <IconButton
      icon={EllipsisVertical}
      label="Message options"
      onPress={onOpenMenu}
      color={colors.textTertiary}
      size={sizes.iconSm}
      style={styles.menuButton}
    />
  );

  return (
    <View style={[styles.row, isOwn && styles.rowOwn, startsGroup && styles.groupStart]}>
      {!isOwn && (
        <View style={styles.avatarSlot}>
          {showAvatar && sender ? <Avatar name={sender.name} color={sender.avatarColor} /> : null}
        </View>
      )}
      {isOwn && menuButton}
      <Pressable
        onLongPress={onOpenMenu}
        delayLongPress={300}
        style={({ pressed }) => [styles.content, fill && styles.fill, pressed && styles.pressed]}>
        {children}
      </Pressable>
      {!isOwn && menuButton}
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
  menuButton: {
    alignSelf: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
