import { StyleSheet, View } from 'react-native';

import { avatarColors, sizes, type AvatarColor } from '@/theme';

import { Text } from './Text';

interface AvatarProps {
  name: string;
  color: AvatarColor;
  size?: number;
}

/** Circular avatar showing the first letter of a name. */
export function Avatar({ name, color, size = sizes.avatar }: AvatarProps) {
  return (
    <View
      accessible
      accessibilityLabel={name}
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: avatarColors[color] },
      ]}>
      <Text style={[styles.initial, { fontSize: size * 0.42 }]}>
        {name.charAt(0).toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
