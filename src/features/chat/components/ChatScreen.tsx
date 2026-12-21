import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Keyboard,
  StyleSheet,
  View,
  type FlatList,
  type TextInputInstance,
} from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { colors } from '@/theme';

import { CURRENT_USER_ID, GROUP, MEMBERS, TYPING_MEMBER_ID, getMember } from '../data/seed';
import { showCallUnavailable, showGroupInfo } from '../dialogs';
import { useOnOwnMessageAdded } from '../hooks/useOnOwnMessageAdded';
import { useSecretTaps } from '../hooks/useSecretTaps';
import { useTypingSimulation } from '../hooks/useTypingSimulation';
import { pickFunReply } from '../logic/funReplies';
import { getMessagePreview, type ChatListItem } from '../logic/messages';
import { useChat } from '../state/ChatProvider';
import type { Message, MessageId } from '../types';
import { AttachmentMenu, type AttachmentType } from './AttachmentMenu';
import { BootRain } from './BootRain';
import { ChatHeader } from './ChatHeader';
import { Composer } from './Composer';
import { MessageList } from './MessageList';
import { NoEscapeDialog } from './NoEscapeDialog';
import { TypingIndicator } from './TypingIndicator';

const CREATE_ROUTES = {
  image: '/create/image',
  poll: '/create/poll',
  event: '/create/event',
  contact: '/create/contact',
} as const satisfies Record<AttachmentType, string>;

export function ChatScreen() {
  const { isHydrated, messages, polls, sendMessage, receiveMessage, resetDemo } = useChat();
  const [replyToId, setReplyToId] = useState<MessageId | null>(null);
  const [isAttachmentMenuOpen, setIsAttachmentMenuOpen] = useState(false);
  const [isRainingBoots, setIsRainingBoots] = useState(false);
  const [isTryingToLeave, setIsTryingToLeave] = useState(false);
  const inputRef = useRef<TextInputInstance>(null);
  const listRef = useRef<FlatList<ChatListItem>>(null);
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

  const handleAvatarTap = useSecretTaps(5, () => setIsRainingBoots(true));

  // Any message you send (text, photo, poll, event, contact): show it, then someone types and replies.
  useOnOwnMessageAdded(messages, CURRENT_USER_ID, (message) => {
    scrollToLatest();
    const turn = messages.filter((item) => item.senderId === CURRENT_USER_ID).length;
    typing.simulate(() => receiveMessage(TYPING_MEMBER_ID, pickFunReply(message, turn)));
  });

  const startReply = (message: Message) => {
    setReplyToId(message.id);
    inputRef.current?.focus();
  };

  const handleSend = (text: string) => {
    const sent = sendMessage(text, replyTo?.id);
    if (sent) setReplyToId(null);
    return sent;
  };

  const openAttachmentMenu = () => {
    Keyboard.dismiss();
    setIsAttachmentMenuOpen(true);
  };

  const handleAttachmentSelect = (type: AttachmentType) => {
    setIsAttachmentMenuOpen(false);
    router.push(CREATE_ROUTES[type]);
  };

  const handleReset = () => {
    setReplyToId(null);
    typing.cancel(); // A pending reply must not land in the fresh conversation.
    resetDemo();
    scrollToLatest();
  };

  const handleBack = () => {
    Keyboard.dismiss();
    setIsTryingToLeave(true);
  };

  return (
    <View style={styles.container}>
      <ChatHeader
        title={GROUP.name}
        emoji={GROUP.emoji}
        memberCount={MEMBERS.length}
        onBack={handleBack}
        onCall={showCallUnavailable}
        onInfo={() => showGroupInfo(handleReset)}
        onAvatarPress={handleAvatarTap}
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
            onAttach={openAttachmentMenu}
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
      {isRainingBoots && <BootRain onDone={() => setIsRainingBoots(false)} />}
      {isTryingToLeave && <NoEscapeDialog onClose={() => setIsTryingToLeave(false)} />}
      {isAttachmentMenuOpen && (
        <AttachmentMenu
          onSelect={handleAttachmentSelect}
          onClose={() => setIsAttachmentMenuOpen(false)}
        />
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
