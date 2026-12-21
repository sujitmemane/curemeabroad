import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { X } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, Text } from '@/components/ui';
import { spacing } from '@/theme';

import { getMember } from '../data/seed';
import { resolveImageSource } from '../data/bundledImages';
import { useChat } from '../state/ChatProvider';

/** Full-screen photo on black, opened by tapping an image message. */
export function ImageViewerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { messages } = useChat();
  const insets = useSafeAreaInsets();

  const message = messages.find((item) => item.id === id);
  const image = message?.kind === 'image' ? message.image : undefined;
  const resolved = image ? resolveImageSource(image.source) : null;
  const sender = message ? getMember(message.senderId)?.name : undefined;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {resolved ? (
        <Image
          source={resolved}
          style={StyleSheet.absoluteFill}
          contentFit="contain"
          cachePolicy="memory-disk"
          accessibilityLabel={image?.caption ?? 'Photo'}
        />
      ) : (
        <Text style={styles.missing}>This photo is not available.</Text>
      )}

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <IconButton icon={X} label="Close photo" onPress={() => router.back()} color="#FFFFFF" size={26} />
      </View>

      {(image?.caption || sender) && (
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.lg }]}>
          {sender ? <Text style={styles.sender}>{sender}</Text> : null}
          {image?.caption ? <Text style={styles.caption}>{image.caption}</Text> : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    right: 0,
    paddingHorizontal: spacing.md,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    gap: spacing.xs,
  },
  sender: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.75)',
  },
  caption: {
    fontSize: 15,
    lineHeight: 21,
    color: '#FFFFFF',
  },
  missing: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.75)',
  },
});
