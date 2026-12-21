import { Plus, SendHorizontal } from 'lucide-react-native';
import { useState, type Ref } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/ui';
import { colors, fontFamilyFor, radius, sizes, spacing } from '@/theme';

import { ReplyPreview } from './ReplyPreview';

const MAX_INPUT_HEIGHT = 120;

interface ComposerProps {
  /** Returns true when the message was accepted, so the input can be cleared. */
  onSend: (text: string) => boolean;
  onAttach: () => void;
  replyTo: { senderName: string; preview: string } | null;
  onCancelReply: () => void;
  inputRef?: Ref<TextInputInstance>;
}

export function Composer({ onSend, onAttach, replyTo, onCancelReply, inputRef }: ComposerProps) {
  const [text, setText] = useState('');
  const insets = useSafeAreaInsets();
  // The keyboard already covers the bottom safe area, so drop that padding while it is open.
  const isKeyboardVisible = useKeyboardState((state) => state.isVisible);
  const canSend = text.trim().length > 0;

  const handleSend = () => {
    if (onSend(text)) setText('');
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: (isKeyboardVisible ? 0 : insets.bottom) + spacing.sm },
      ]}>
      {replyTo && (
        <ReplyPreview
          senderName={replyTo.senderName}
          preview={replyTo.preview}
          onCancel={onCancelReply}
        />
      )}

      <View style={styles.row}>
        <IconButton icon={Plus} label="Add attachment" onPress={onAttach} style={styles.attach} />

        <View style={styles.inputWrapper}>
          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor={colors.textTertiary}
            style={styles.input}
            multiline
            maxLength={2000}
            accessibilityLabel="Message"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !canSend }}
            disabled={!canSend}
            onPress={handleSend}
            hitSlop={6}
            style={({ pressed }) => [
              styles.send,
              !canSend && styles.sendDisabled,
              pressed && styles.sendPressed,
            ]}>
            <SendHorizontal
              size={18}
              color={canSend ? colors.textOnAccent : colors.textTertiary}
              strokeWidth={2.2}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const SEND_SIZE = 32;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  attach: {
    width: sizes.composerHeight,
    height: sizes.composerHeight,
    backgroundColor: colors.surface,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    minHeight: sizes.composerHeight,
    borderRadius: radius.xl + 2,
    borderWidth: 1,
    borderColor: colors.border,
    paddingLeft: spacing.lg,
    paddingRight: (sizes.composerHeight - SEND_SIZE) / 2,
    paddingVertical: (sizes.composerHeight - SEND_SIZE) / 2 - 1,
  },
  input: {
    flex: 1,
    maxHeight: MAX_INPUT_HEIGHT,
    fontFamily: fontFamilyFor(),
    fontSize: 15,
    color: colors.textPrimary,
    paddingTop: 6,
    paddingBottom: 6,
    textAlignVertical: 'center',
  },
  send: {
    width: SEND_SIZE,
    height: SEND_SIZE,
    borderRadius: SEND_SIZE / 2,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  sendDisabled: {
    backgroundColor: colors.surfaceMuted,
  },
  sendPressed: {
    opacity: 0.7,
  },
});
