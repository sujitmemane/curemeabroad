import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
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
import { confirmDeleteMessage, showCallUnavailable, showGroupInfo } from '../dialogs';
import { useOnOwnMessageAdded } from '../hooks/useOnOwnMessageAdded';
import { useSecretTaps } from '../hooks/useSecretTaps';
import { useTypingSimulation } from '../hooks/useTypingSimulation';
import { pickFunReply } from '../logic/funReplies';
import { getMessagePreview, type ChatListItem } from '../logic/messages';
import { useMessages } from '../state/MessagesContext';
import { useChatStorage } from '../state/StorageContext';
import type { Message, MessageId } from '../types';
import { AttachmentMenu, type AttachmentType } from './AttachmentMenu';
import { BootRain } from './BootRain';
import { ChatHeader } from './ChatHeader';
import { Composer } from './Composer';
import { MessageList } from './MessageList';
import { MessageMenu } from './MessageMenu';
import { NoEscapeDialog } from './NoEscapeDialog';
import { TypingIndicator } from './TypingIndicator';

const CREATE_ROUTES = {
  image: '/create/image',
  poll: '/create/poll',
  event: '/create/event',
  contact: '/create/contact',
} as const satisfies Record<AttachmentType, string>;

export function ChatScreen() {
  const { messages, sendMessage, receiveMessage, deleteMessage } = useMessages();
  const { resetDemo } = useChatStorage();
  const [replyToId, setReplyToId] = useState<MessageId | null>(null);
  const [menuMessage, setMenuMessage] = useState<Message | null>(null);
  const [isAttachmentMenuOpen, setIsAttachmentMenuOpen] = useState(false);
  const [isRainingBoots, setIsRainingBoots] = useState(false);
  const [isTryingToLeave, setIsTryingToLeave] = useState(false);
  const inputRef = useRef<TextInputInstance>(null);
  const listRef = useRef<FlatList<ChatListItem>>(null);
  const typing = useTypingSimulation(TYPING_MEMBER_ID);
  const typingName = typing.typingMemberId ? getMember(typing.typingMemberId)?.name : undefined;

  // Derived, so a reply target that no longer exists simply drops reply mode.
  const replyTo = replyToId ? messages.find((message) => message.id === replyToId) : undefined;
  const isReplying = replyTo !== undefined;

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

  useOnOwnMessageAdded(messages, CURRENT_USER_ID, () => {
    setReplyToId(null);
    scrollToLatest();
    const reply = pickFunReply(messages, CURRENT_USER_ID);
    if (reply) typing.simulate(reply.senderId, () => receiveMessage(reply.senderId, reply.text));
  });

  const openMessageMenu = (message: Message) => {
    Keyboard.dismiss();
    setMenuMessage(message);
  };

  const startReply = (message: Message) => {
    setMenuMessage(null);
    setReplyToId(message.id);
    inputRef.current?.focus();
  };

  const handleDelete = (message: Message) => {
    setMenuMessage(null);
    confirmDeleteMessage(() => deleteMessage(message.id));
  };

  const openAttachmentMenu = () => {
    Keyboard.dismiss();
    setIsAttachmentMenuOpen(true);
  };

  const handleAttachmentSelect = (type: AttachmentType) => {
    setIsAttachmentMenuOpen(false);
    router.push({
      pathname: CREATE_ROUTES[type],
      params: replyTo ? { replyToId: replyTo.id } : {},
    });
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
      <KeyboardAvoidingView behavior="padding" style={styles.body}>
        <MessageList
          messages={messages}
          onOpenMenu={openMessageMenu}
          listRef={listRef}
          footer={typingName ? <TypingIndicator name={typingName} /> : undefined}
        />
        <Composer
          inputRef={inputRef}
          onSend={(text) => sendMessage(text, replyTo?.id)}
          onAttach={openAttachmentMenu}
          replyTo={
            replyTo
              ? {
                  senderName: getMember(replyTo.senderId)?.name ?? 'Unknown',
                  preview: getMessagePreview(replyTo),
                }
              : null
          }
          onCancelReply={() => setReplyToId(null)}
        />
      </KeyboardAvoidingView>
      {isRainingBoots && <BootRain onDone={() => setIsRainingBoots(false)} />}
      {isTryingToLeave && <NoEscapeDialog onClose={() => setIsTryingToLeave(false)} />}
      {menuMessage && (
        <MessageMenu
          message={menuMessage}
          onReply={() => startReply(menuMessage)}
          onDelete={() => handleDelete(menuMessage)}
          onClose={() => setMenuMessage(null)}
        />
      )}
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
});
