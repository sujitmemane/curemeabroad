import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  StyleSheet,
  View,
  type FlatList,
  type TextInputInstance,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { colors } from '@/theme';

import { GROUP, MEMBERS, TYPING_MEMBER_ID, getMember } from '../data/seed';
import { showGroupInfo, showUnavailable } from '../dialogs';
import { useTypingSimulation } from '../hooks/useTypingSimulation';
import { getMessagePreview, type MessageRowModel } from '../logic/messages';
import { useChat } from '../state/ChatProvider';
import type { Message, MessageId } from '../types';
import { ChatHeader } from './ChatHeader';
import { Composer } from './Composer';
import { MessageList } from './MessageList';
import { TypingIndicator } from './TypingIndicator';

export function ChatScreen() {
  const { isHydrated, messages, polls, sendMessage, resetDemo } = useChat();
  const [replyToId, setReplyToId] = useState<MessageId | null>(null);
  const inputRef = useRef<TextInputInstance>(null);
  const listRef = useRef<FlatList<MessageRowModel>>(null);
  const typing = useTypingSimulation(TYPING_MEMBER_ID, { startOnMount: true });
  const typingName = typing.typingMemberId ? getMember(typing.typingMemberId)?.name : undefined;

  // Derived, so a reply target that no longer exists simply drops reply mode.
  const replyTo = replyToId ? messages.find((message) => message.id === replyToId) : undefined;
  const isReplying = replyTo !== undefined;

  // Android back button: leave reply mode before leaving the app.
  useEffect(() => {
    if (!isReplying) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setReplyToId(null);
      return true;
    });
    return () => subscription.remove();
  }, [isReplying]);

  const scrollToLatest = () => listRef.current?.scrollToOffset({ offset: 0, animated: true });

  const startReply = (message: Message) => {
    setReplyToId(message.id);
    inputRef.current?.focus();
  };

  const handleSend = (text: string) => {
    const sent = sendMessage(text, replyTo?.id);
    if (sent) {
      setReplyToId(null);
      scrollToLatest();
      typing.simulate(); // Someone "responds" to the new message.
    }
    return sent;
  };

  const handleReset = () => {
    setReplyToId(null);
    resetDemo();
    scrollToLatest();
  };

  const handleBack = () => {
    // Single-screen demo: "back" leaves the app on Android, as the system back button would.
    if (Platform.OS === 'android') BackHandler.exitApp();
    else showUnavailable('navigation');
  };

  return (
    <View style={styles.container}>
      <ChatHeader
        title={GROUP.name}
        emoji={GROUP.emoji}
        memberCount={MEMBERS.length}
        onBack={handleBack}
        onCall={() => showUnavailable('call')}
        onInfo={() => showGroupInfo(handleReset)}
      />
      {isHydrated ? (
        <KeyboardAvoidingView behavior="padding" style={styles.body}>
          <MessageList
            messages={messages}
            polls={polls}
            onReply={startReply}
            listRef={listRef}
            footer={typingName ? <TypingIndicator name={typingName} /> : undefined}
          />
          <Composer
            inputRef={inputRef}
            onSend={handleSend}
            onAttach={() => showUnavailable('attachment')}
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
