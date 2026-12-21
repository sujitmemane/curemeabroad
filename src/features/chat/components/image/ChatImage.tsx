import { Image } from 'expo-image';
import { ImageOff } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

import { resolveImageSource } from '../../data/bundledImages';
import type { ImageSource } from '../../types';

export const CHAT_IMAGE_SIZE = { width: 240, height: 180 } as const;

interface ChatImageProps {
  source: ImageSource;
  /** Describes the image for screen readers. */
  label: string;
  width?: number;
  height?: number;
}

/**
 * A photo in a fixed 4:3 frame. Remote images are cached on disk, so one that loaded once
 * keeps working offline; if it cannot load, a calm placeholder replaces it.
 */
export function ChatImage({
  source,
  label,
  width = CHAT_IMAGE_SIZE.width,
  height = CHAT_IMAGE_SIZE.height,
}: ChatImageProps) {
  // Remember which source failed, so a new source gets a fresh attempt.
  const [failedSource, setFailedSource] = useState<ImageSource | null>(null);
  const resolved = resolveImageSource(source);
  const frame = { width, height };

  if (!resolved || failedSource === source) {
    return (
      <View style={[styles.frame, styles.fallback, frame]} accessible accessibilityLabel={`${label}, unavailable`}>
        <ImageOff size={22} color={colors.textTertiary} strokeWidth={2} />
        <Text style={styles.fallbackText}>Image unavailable offline</Text>
      </View>
    );
  }

  return (
    <Image
      source={resolved}
      style={[styles.frame, frame]}
      contentFit="cover"
      transition={150}
      cachePolicy="memory-disk"
      accessible
      accessibilityLabel={label}
      onError={() => setFailedSource(source)}
    />
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: radius.sm + 2,
    backgroundColor: colors.surfaceMuted,
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  fallbackText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
