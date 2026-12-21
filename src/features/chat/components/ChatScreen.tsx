import { ActivityIndicator, Alert, BackHandler, Platform, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

import { GROUP, MEMBERS } from '../data/seed';
import { useChat } from '../state/ChatProvider';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';

export function ChatScreen() {
  const { isHydrated, messages, polls } = useChat();

  const handleBack = () => {
    // Single-screen demo: "back" leaves the app on Android, as the system back button would.
    if (Platform.OS === 'android') BackHandler.exitApp();
    else Alert.alert(GROUP.name, 'This demo only has one conversation.');
  };

  const handleCall = () =>
    Alert.alert('Calls unavailable', 'Group calls are not part of this offline demo.');

  const handleInfo = () =>
    Alert.alert(`${GROUP.name} ${GROUP.emoji}`, MEMBERS.map((member) => member.name).join('\n'));

  return (
    <View style={styles.container}>
      <ChatHeader
        title={GROUP.name}
        emoji={GROUP.emoji}
        memberCount={MEMBERS.length}
        onBack={handleBack}
        onCall={handleCall}
        onInfo={handleInfo}
      />
      {isHydrated ? (
        <MessageList messages={messages} polls={polls} />
      ) : (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.accent} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
