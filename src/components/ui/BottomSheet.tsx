import type { LucideIcon } from 'lucide-react-native';
import { useEffect, type ReactNode } from 'react';
import { BackHandler, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing, typography } from '@/theme';

import { Text } from './Text';

interface BottomSheetProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Rendered in-screen (not a native Modal) so it never conflicts with screens or dialogs it opens. */
export function BottomSheet({ title, onClose, children }: BottomSheetProps) {
  const insets = useSafeAreaInsets();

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
        <Text style={[typography.title, styles.heading]}>{title}</Text>
        {children}
      </Animated.View>
    </View>
  );
}

interface BottomSheetItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onPress: () => void;
  destructive?: boolean;
}

export function BottomSheetItem({
  icon: Icon,
  title,
  description,
  onPress,
  destructive = false,
}: BottomSheetItemProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${description}`}
      style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
      <View style={[styles.iconTile, destructive && styles.iconTileDestructive]}>
        <Icon size={20} color={destructive ? colors.danger : colors.accent} strokeWidth={2.2} />
      </View>
      <View style={styles.itemText}>
        <Text style={[typography.bodyStrong, destructive && styles.titleDestructive]}>{title}</Text>
        <Text style={typography.caption} numberOfLines={1}>
          {description}
        </Text>
      </View>
    </Pressable>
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
  itemText: {
    flex: 1,
  },
  iconTile: {
    width: ICON_TILE,
    height: ICON_TILE,
    borderRadius: radius.md,
    backgroundColor: colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTileDestructive: {
    backgroundColor: colors.dangerMuted,
  },
  titleDestructive: {
    color: colors.danger,
  },
});
