import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Platform,
  StyleSheet,
  View,
  type FlatList,
  type TextInputInstance,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { colors } from '@/theme';

import { GROUP, MEMBERS, getMember } from '../data/seed';
import { getMessagePreview, type MessageRowModel } from '../logic/messages';
import { useChat } from '../state/ChatProvider';
import type { Message, MessageId } from '../types';
import { ChatHeader } from './ChatHeader';
import { Composer } from './Composer';
import { MessageList } from './MessageList';

export function ChatScreen() {
  const { isHydrated, messages, polls, sendMessage } = useChat();
  const [replyToId, setReplyToId] = useState<MessageId | null>(null);
  const inputRef = useRef<TextInputInstance>(null);
  const listRef = useRef<FlatList<MessageRowModel>>(null);

  // Derived, so a reply target that no longer exists simply drops reply mode.
  const replyTo = replyToId ? messages.find((message) => message.id === replyToId) : undefined;

  const startReply = (message: Message) => {
    setReplyToId(message.id);
    inputRef.current?.focus();
  };

  const handleSend = (text: string) => {
    const sent = sendMessage(text, replyTo?.id);
    if (sent) {
      setReplyToId(null);
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    }
    return sent;
  };

  const handleBack = () => {
    // Single-screen demo: "back" leaves the app on Android, as the system back button would.
    if (Platform.OS === 'android') BackHandler.exitApp();
    else Alert.alert(GROUP.name, 'This demo only has one conversation.');
  };

  const handleCall = () =>
    Alert.alert('Calls unavailable', 'Group calls are not part of this offline demo.');

  const handleAttach = () =>
    Alert.alert('Attachments unavailable', 'Sharing files is not part of this offline demo.');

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
        <KeyboardAvoidingView behavior="padding" style={styles.body}>
          <MessageList messages={messages} polls={polls} onReply={startReply} listRef={listRef} />
          <Composer
            inputRef={inputRef}
            onSend={handleSend}
            onAttach={handleAttach}
            replyTo={
              replyTo
                ? {
                    senderName: getMember(replyTo.senderId)?.name ?? 'Unknown',
                    preview: getMessagePreview(replyTo, polls),
                  }
                : null
            }
            onCancelReply={() => setReplyToId(null)}
          />
        </KeyboardAvoidingView>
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
  body: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
