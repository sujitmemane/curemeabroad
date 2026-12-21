import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { GROUP, useChat } from '@/features/chat';
import { colors, typography } from '@/theme';

/** Temporary screen that proves the data layer loads; replaced by the chat UI in the next step. */
export default function ChatRoute() {
  const { isHydrated, messages, polls } = useChat();

  return (
    <View style={styles.container}>
      {isHydrated ? (
        <>
          <Text style={typography.title}>{GROUP.name}</Text>
          <Text style={typography.subtitle}>
            {messages.length} messages · {Object.keys(polls).length} poll
          </Text>
        </>
      ) : (
        <ActivityIndicator color={colors.accent} />
      )}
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
