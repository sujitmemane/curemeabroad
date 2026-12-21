import { ChevronLeft, Info, Phone } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, Text } from '@/components/ui';
import { colors, radius, sizes, spacing, typography } from '@/theme';

import { BootIcon } from './BootIcon';

interface ChatHeaderProps {
  title: string;
  memberCount: number;
  onBack: () => void;
  onCall: () => void;
  onInfo: () => void;
  onAvatarPress: () => void;
}

export function ChatHeader({
  title,
  memberCount,
  onBack,
  onCall,
  onInfo,
  onAvatarPress,
}: ChatHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <IconButton icon={ChevronLeft} label="Back" onPress={onBack} size={26} />

      <Pressable style={styles.groupAvatar} accessible={false} onPress={onAvatarPress}>
        <BootIcon size={24} />
      </Pressable>

      <View style={styles.titleBlock} accessible accessibilityRole="header">
        <View style={styles.titleRow}>
          <Text style={[typography.title, styles.title]} numberOfLines={1}>
            {title}
          </Text>
          <BootIcon size={18} />
        </View>
        <Text style={typography.subtitle}>{memberCount} members</Text>
      </View>

      <IconButton icon={Phone} label="Start group call" onPress={onCall} />
      <IconButton icon={Info} label="Group info" onPress={onInfo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  groupAvatar: {
    width: sizes.headerAvatar,
    height: sizes.headerAvatar,
    borderRadius: radius.pill,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  titleBlock: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    flexShrink: 1,
  },
});
