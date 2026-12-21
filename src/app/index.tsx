import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

/** Placeholder until the chat screen is built. */
export default function ChatRoute() {
  return (
    <View style={styles.container}>
      <Text style={typography.title}>Saturday hike</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
