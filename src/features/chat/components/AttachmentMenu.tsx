import {
  CalendarDays,
  ChartNoAxesColumn,
  Image as ImageIcon,
  UserRound,
  type LucideIcon,
} from 'lucide-react-native';
import { useEffect } from 'react';
import { BackHandler, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

export type AttachmentType = 'image' | 'poll' | 'event' | 'contact';

const ITEMS: { type: AttachmentType; icon: LucideIcon; title: string; description: string }[] = [
  { type: 'image', icon: ImageIcon, title: 'Photo', description: 'Share an image link' },
  { type: 'poll', icon: ChartNoAxesColumn, title: 'Poll', description: 'Let the group vote' },
  { type: 'event', icon: CalendarDays, title: 'Event', description: 'Plan a time and place' },
  { type: 'contact', icon: UserRound, title: 'Contact', description: 'Share a phone number' },
];

interface AttachmentMenuProps {
  onSelect: (type: AttachmentType) => void;
  onClose: () => void;
}

/**
 * Bottom sheet opened by the composer's "+" button.
 * Rendered in-screen (not a native Modal) so it never conflicts with the form modals it opens.
 */
export function AttachmentMenu({ onSelect, onClose }: AttachmentMenuProps) {
  const insets = useSafeAreaInsets();

  // Android back button closes the menu instead of leaving the app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(150)} style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close menu" />
      </Animated.View>

      <Animated.View
        entering={SlideInDown.duration(220)}
        exiting={SlideOutDown.duration(180)}
        style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}
        accessibilityViewIsModal>
        <View style={styles.handle} />
        <Text style={[typography.title, styles.heading]}>Share</Text>
        {ITEMS.map(({ type, icon: Icon, title, description }) => (
          <Pressable
            key={type}
            onPress={() => onSelect(type)}
            accessibilityRole="button"
            accessibilityLabel={`${title}: ${description}`}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
            <View style={styles.iconTile}>
              <Icon size={20} color={colors.accent} strokeWidth={2.2} />
            </View>
            <View>
              <Text style={typography.bodyStrong}>{title}</Text>
              <Text style={typography.caption}>{description}</Text>
            </View>
          </Pressable>
        ))}
      </Animated.View>
    </View>
  );
}

const ICON_TILE = 42;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.background,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.surfaceMuted,
    marginBottom: spacing.md,
  },
  heading: {
    marginBottom: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
  itemPressed: {
    backgroundColor: colors.surface,
  },
  iconTile: {
    width: ICON_TILE,
    height: ICON_TILE,
    borderRadius: radius.md,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
