import { useState, type ReactElement, type RefObject } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { spacing } from '@/theme';

import { CURRENT_USER_ID, getMember } from '../data/seed';
import { buildChatListItems, type ChatListItem } from '../logic/messages';
import type { Message, Poll, PollId } from '../types';
import { DateSeparator } from './DateSeparator';
import { MessageContent } from './MessageContent';
import { MessageRow } from './MessageRow';
import { ScrollToLatestButton } from './ScrollToLatestButton';

/** Show "jump to latest" once the user is this share of a screen away from the newest message. */
const SCROLL_TO_LATEST_THRESHOLD = 0.6;

interface MessageListProps {
  messages: Message[];
  polls: Record<PollId, Poll>;
  onReply: (message: Message) => void;
  listRef: RefObject<FlatList<ChatListItem> | null>;
  /** Rendered below the newest message, e.g. the typing indicator. */
  footer?: ReactElement;
}

/**
 * Inverted list: the newest message sits at the bottom and the view
 * stays pinned there as messages arrive or the keyboard opens.
 */
export function MessageList({ messages, polls, onReply, listRef, footer }: MessageListProps) {
  const { height: screenHeight } = useWindowDimensions();
  const [isAwayFromLatest, setIsAwayFromLatest] = useState(false);

  const items = buildChatListItems(messages).reverse();
  const messagesById = new Map(messages.map((message) => [message.id, message]));
  const findMessage = (id: string) => messagesById.get(id);

  // Inverted list: offset 0 is the newest message, so a larger offset means further back in history.
  // React skips the re-render when the boolean does not change, so this is cheap while scrolling.
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) =>
    setIsAwayFromLatest(
      event.nativeEvent.contentOffset.y > screenHeight * SCROLL_TO_LATEST_THRESHOLD,
    );

  const scrollToLatest = () => listRef.current?.scrollToOffset({ offset: 0, animated: true });

  const renderItem = ({ item }: { item: ChatListItem }) => {
    if (item.type === 'day') return <DateSeparator label={item.label} />;

    const { message, showSender, showAvatar } = item;
    const isOwn = message.senderId === CURRENT_USER_ID;
    return (
      <MessageRow
        sender={getMember(message.senderId)}
        isOwn={isOwn}
        showAvatar={showAvatar}
        startsGroup={showSender}
        fill={message.kind === 'poll' || message.kind === 'event'}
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
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        inverted
        data={items}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        // Inverted, so the "header" appears below the newest message.
        ListHeaderComponent={footer}
        contentContainerStyle={styles.content}
        onScroll={handleScroll}
        scrollEventThrottle={100}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
      />
      <ScrollToLatestButton visible={isAwayFromLatest} onPress={scrollToLatest} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Inverted: paddingTop is the visual bottom, paddingBottom the visual top.
  content: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
});
