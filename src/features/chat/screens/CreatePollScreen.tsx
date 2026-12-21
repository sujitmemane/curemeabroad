import { router, useLocalSearchParams } from 'expo-router';
import { Plus, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ChipGroup, FormScreen, TextField } from '@/components/form';
import { IconButton, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

import { POLL_LIMITS, validatePollDraft } from '../logic/drafts';
import { usePolls } from '../state/PollsContext';

const HOUR = 3_600_000;
const DURATIONS = [
  { value: HOUR, label: '1 hour' },
  { value: 24 * HOUR, label: '1 day' },
  { value: 3 * 24 * HOUR, label: '3 days' },
  { value: 7 * 24 * HOUR, label: '1 week' },
] as const;

export function CreatePollScreen() {
  const { replyToId } = useLocalSearchParams<{ replyToId?: string }>();
  const { sendPoll } = usePolls();
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [durationMs, setDurationMs] = useState<number>(24 * HOUR);

  const draft = { question, options, durationMs };
  const validation = validatePollDraft(draft);

  const updateOption = (index: number, text: string) =>
    setOptions((current) => current.map((option, i) => (i === index ? text : option)));
  const removeOption = (index: number) =>
    setOptions((current) => current.filter((_, i) => i !== index));
  const addOption = () => setOptions((current) => [...current, '']);

  const handleSubmit = () => {
    if (sendPoll(draft, replyToId)) router.back();
  };

  return (
    <FormScreen
      title="New poll"
      canSubmit={validation.ok}
      hint={validation.ok ? undefined : validation.error}
      onSubmit={handleSubmit}
      onCancel={() => router.back()}>
      <TextField
        label="Question"
        placeholder="e.g. Where should we eat after?"
        value={question}
        onChangeText={setQuestion}
        maxLength={POLL_LIMITS.maxLength}
        autoFocus
      />

      <View style={styles.options}>
        <Text style={styles.label}>Options</Text>
        {options.map((option, index) => (
          <TextField
            key={index}
            placeholder={`Option ${index + 1}`}
            value={option}
            onChangeText={(text) => updateOption(index, text)}
            maxLength={POLL_LIMITS.maxLength}
            accessibilityLabel={`Option ${index + 1}`}
            accessory={
              options.length > POLL_LIMITS.minOptions ? (
                <IconButton
                  icon={X}
                  label={`Remove option ${index + 1}`}
                  onPress={() => removeOption(index)}
                  color={colors.textSecondary}
                  size={18}
                />
              ) : null
            }
          />
        ))}
        {options.length < POLL_LIMITS.maxOptions && (
          <Pressable
            onPress={addOption}
            accessibilityRole="button"
            style={({ pressed }) => [styles.addOption, pressed && styles.pressed]}>
            <Plus size={18} color={colors.accent} strokeWidth={2.2} />
            <Text style={styles.addOptionText}>Add option</Text>
          </Pressable>
        )}
      </View>

      <ChipGroup label="Poll closes in" options={DURATIONS} value={durationMs} onChange={setDurationMs} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  options: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  addOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  addOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
  },
  pressed: {
    opacity: 0.6,
  },
});
