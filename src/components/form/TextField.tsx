import type { ReactNode } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { Text } from '@/components/ui';
import { colors, fontFamilyFor, radius, spacing } from '@/theme';

interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  /** Rendered inside the field on the right, e.g. a remove button. */
  accessory?: ReactNode;
}

export function TextField({ label, accessory, ...inputProps }: TextFieldProps) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.field}>
        <TextInput
          placeholderTextColor={colors.textTertiary}
          accessibilityLabel={label ?? inputProps.placeholder}
          {...inputProps}
          style={styles.input}
        />
        {accessory}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    fontFamily: fontFamilyFor(),
    fontSize: 16,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
});
