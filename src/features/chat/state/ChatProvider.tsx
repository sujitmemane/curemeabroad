import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

import { createSeedMessages } from '../data/seed';
import { loadMessages } from '../storage/chatStorage';
import type { Message } from '../types';
import { EventsProvider } from './EventsContext';
import { MessagesProvider } from './MessagesContext';
import { PollsProvider } from './PollsContext';
import { StorageProvider } from './StorageContext';

/** Saving starts inside `StorageProvider`, so nothing is written before loading finishes. */
export function ChatProvider({ children }: { children: ReactNode }) {
  const [initialMessages, setInitialMessages] = useState<Message[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadMessages().then((saved) => {
      if (!cancelled) setInitialMessages(saved ?? createSeedMessages());
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!initialMessages) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <MessagesProvider initialMessages={initialMessages}>
      <PollsProvider>
        <EventsProvider>
          <StorageProvider>{children}</StorageProvider>
        </EventsProvider>
      </PollsProvider>
    </MessagesProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
