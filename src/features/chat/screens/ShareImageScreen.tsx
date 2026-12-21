import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { FormScreen, TextField } from '@/components/form';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

import { ChatImage } from '../components/image/ChatImage';
import { validateImageDraft } from '../logic/drafts';
import { useMessages } from '../state/MessagesContext';

const DEMO_IMAGE_URL = 'https://picsum.photos/id/1043/800/600';
const PREVIEW = { width: 280, height: 210 } as const;

export function ShareImageScreen() {
  const { replyToId } = useLocalSearchParams<{ replyToId?: string }>();
  const { sendImage } = useMessages();
  const [url, setUrl] = useState('');
  const [caption, setCaption] = useState('');

  const draft = { url, caption };
  const validation = validateImageDraft(draft);

  const handleSubmit = () => {
    if (sendImage(draft, replyToId)) router.back();
  };

  return (
    <FormScreen
      title="Share photo"
      canSubmit={validation.ok}
      hint={validation.ok ? undefined : validation.error}
      onSubmit={handleSubmit}
      onCancel={() => router.back()}>
      <TextField
        label="Image link"
        placeholder="https://example.com/photo.jpg"
        value={url}
        onChangeText={setUrl}
        keyboardType="url"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="URL"
        autoFocus
      />

      {url === '' && (
        <Pressable
          onPress={() => setUrl(DEMO_IMAGE_URL)}
          accessibilityRole="button"
          hitSlop={8}
          style={({ pressed }) => [styles.demoButton, pressed && styles.pressed]}>
          <Text style={styles.demoText}>Use a demo photo</Text>
        </Pressable>
      )}

      {validation.ok && (
        <View style={styles.preview}>
          <Text style={styles.label}>Preview</Text>
          {/* key: remount when the link changes so a failed link can be retried. */}
          <ChatImage
            key={validation.value.url}
            source={{ type: 'remote', uri: validation.value.url }}
            label="Preview of the shared photo"
            {...PREVIEW}
          />
        </View>
      )}

      <TextField
        label="Caption (optional)"
        placeholder="Say something about it"
        value={caption}
        onChangeText={setCaption}
        maxLength={200}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  demoButton: {
    alignSelf: 'flex-start',
  },
  demoText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
  pressed: {
    opacity: 0.5,
  },
  preview: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
