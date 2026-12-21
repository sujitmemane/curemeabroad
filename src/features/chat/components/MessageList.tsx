import type { ReactElement, Ref } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { spacing } from '@/theme';

import { CURRENT_USER_ID, getMember } from '../data/seed';
import { buildMessageRows, type MessageRowModel } from '../logic/messages';
import type { Message, Poll, PollId } from '../types';
import { MessageContent } from './MessageContent';
import { MessageRow } from './MessageRow';

interface MessageListProps {
  messages: Message[];
  polls: Record<PollId, Poll>;
  onReply: (message: Message) => void;
  listRef?: Ref<FlatList<MessageRowModel>>;
  /** Rendered below the newest message, e.g. the typing indicator. */
  footer?: ReactElement;
}

/**
 * Inverted list: the newest message sits at the bottom and the view
 * stays pinned there as messages arrive or the keyboard opens.
 */
export function MessageList({ messages, polls, onReply, listRef, footer }: MessageListProps) {
  const rows = buildMessageRows(messages).reverse();
  const messagesById = new Map(messages.map((message) => [message.id, message]));
  const findMessage = (id: string) => messagesById.get(id);

  const renderItem = ({ item }: { item: MessageRowModel }) => {
    const { message, showSender, showAvatar } = item;
    const isOwn = message.senderId === CURRENT_USER_ID;
    return (
      <MessageRow
        sender={getMember(message.senderId)}
        isOwn={isOwn}
        showAvatar={showAvatar}
        startsGroup={showSender}
        fill={message.kind === 'poll'}
        onReply={() => onReply(message)}>
        <MessageContent
          message={message}
          findMessage={findMessage}
          polls={polls}
          isOwn={isOwn}
          showSender={showSender}
        />
      </MessageRow>
    );
  };

  return (
    <FlatList
      ref={listRef}
      inverted
      data={rows}
      keyExtractor={(row) => row.message.id}
      renderItem={renderItem}
      // Inverted, so the "header" appears below the newest message.
      ListHeaderComponent={footer}
      contentContainerStyle={styles.content}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  // Inverted: paddingTop is the visual bottom, paddingBottom the visual top.
  content: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
});
