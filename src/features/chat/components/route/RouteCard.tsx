import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

import type { RouteFields } from '../../types';
import { RouteIllustration } from './RouteIllustration';

export function RouteCard({ route }: { route: RouteFields }) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Route preview: ${route.name}, ${route.distanceMiles} miles`}>
      <RouteIllustration />
      <Text style={styles.label} numberOfLines={1}>
        <Text style={styles.name}>{route.name}</Text> · {route.distanceMiles} mi
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.sm + 2,
    overflow: 'hidden',
    backgroundColor: colors.mapLand,
  },
  label: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    fontSize: 11,
    color: colors.mapPeak,
  },
  name: {
    fontWeight: '700',
  },
});
