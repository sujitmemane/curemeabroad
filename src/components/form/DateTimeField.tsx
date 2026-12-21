import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { CalendarDays, Clock } from 'lucide-react-native';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import { formatShortDate, formatTime } from '@/utils/date';

interface DateTimeFieldProps {
  label: string;
  value: number;
  onChange: (timestamp: number) => void;
  minimumDate?: Date;
}

/**
 * Date + time input using the platform's native picker:
 * an inline compact picker on iOS, separate date and time dialogs on Android.
 */
export function DateTimeField({ label, value, onChange, minimumDate }: DateTimeFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {Platform.OS === 'ios' ? (
        <View style={styles.iosRow}>
          <DateTimePicker
            value={new Date(value)}
            mode="datetime"
            display="compact"
            minimumDate={minimumDate}
            accentColor={colors.accent}
            onChange={(_, date) => date && onChange(date.getTime())}
          />
        </View>
      ) : (
        <View style={styles.androidRow}>
          <PickerButton
            icon={CalendarDays}
            text={formatShortDate(value)}
            accessibilityLabel={`Date, ${formatShortDate(value)}`}
            onPress={() => openAndroidPicker('date', value, onChange, minimumDate)}
          />
          <PickerButton
            icon={Clock}
            text={formatTime(value)}
            accessibilityLabel={`Time, ${formatTime(value)}`}
            onPress={() => openAndroidPicker('time', value, onChange)}
          />
        </View>
      )}
    </View>
  );
}

/** Android picks date and time in separate dialogs; keep the other half of the value. */
function openAndroidPicker(
  mode: 'date' | 'time',
  value: number,
  onChange: (timestamp: number) => void,
  minimumDate?: Date,
) {
  DateTimePickerAndroid.open({
    value: new Date(value),
    mode,
    minimumDate,
    onChange: (event, picked) => {
      if (event.type !== 'set' || !picked) return;
      const next = new Date(value);
      if (mode === 'date') next.setFullYear(picked.getFullYear(), picked.getMonth(), picked.getDate());
      else next.setHours(picked.getHours(), picked.getMinutes(), 0, 0);
      onChange(next.getTime());
    },
  });
}

function PickerButton({
  icon: Icon,
  text,
  accessibilityLabel,
  onPress,
}: {
  icon: typeof Clock;
  text: string;
  accessibilityLabel: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.pickerButton, pressed && styles.pressed]}>
      <Icon size={16} color={colors.accent} strokeWidth={2.2} />
      <Text style={styles.pickerText}>{text}</Text>
    </Pressable>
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
  iosRow: {
    alignItems: 'flex-start',
  },
  androidRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pickerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  pickerText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
});
