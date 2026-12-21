import { MessageSquare, Phone } from 'lucide-react-native';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing, typography } from '@/theme';

import type { SharedContact } from '../../types';

const AVATAR_SIZE = 40;

/** Opens the phone's dialer or SMS app. Works offline; no network involved. */
async function openPhoneApp(scheme: 'tel' | 'sms', phone: string) {
  const url = `${scheme}:${phone.replace(/[^\d+]/g, '')}`;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Not available', `This device can't open the ${scheme === 'tel' ? 'phone' : 'messages'} app.`);
  }
}

/** A shared contact with quick Call / Message actions. */
export function ContactCard({ contact }: { contact: SharedContact }) {
  return (
    <View style={styles.container}>
      <View style={styles.header} accessible accessibilityLabel={`Contact: ${contact.name}, ${contact.phone}`}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>{contact.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.text}>
          <Text style={typography.bodyStrong} numberOfLines={1}>
            {contact.name}
          </Text>
          <Text style={typography.caption}>{contact.phone}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <ContactAction icon={Phone} label="Call" onPress={() => openPhoneApp('tel', contact.phone)} />
        <ContactAction
          icon={MessageSquare}
          label="Message"
          onPress={() => openPhoneApp('sms', contact.phone)}
        />
      </View>
    </View>
  );
}

function ContactAction({
  icon: Icon,
  label,
  onPress,
}: {
  icon: typeof Phone;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
      <Icon size={15} color={colors.accent} strokeWidth={2.2} />
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    minWidth: 220,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.accent,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  action: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
});
