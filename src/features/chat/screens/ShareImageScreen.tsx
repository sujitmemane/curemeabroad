import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormScreen, TextField } from '@/components/form';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

import { ChatImage } from '../components/image/ChatImage';
import { validateImageDraft } from '../logic/drafts';
import { useChat } from '../state/ChatProvider';

const PREVIEW = { width: 280, height: 210 } as const;

export function ShareImageScreen() {
  const { sendImage } = useChat();
  const [url, setUrl] = useState('');
  const [caption, setCaption] = useState('');

  const draft = { url, caption };
  const validation = validateImageDraft(draft);

  const handleSubmit = () => {
    if (sendImage(draft)) router.back();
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
        placeholder="https://picsum.photos/800/600"
        value={url}
        onChangeText={setUrl}
        keyboardType="url"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="URL"
        autoFocus
      />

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
  preview: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
