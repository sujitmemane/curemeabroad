import { useEffect, type ReactNode } from 'react';

import { createSeedMessages } from '../data/seed';
import { saveMessages } from '../storage/chatStorage';
import { createRequiredContext } from './createRequiredContext';
import { useMessages } from './MessagesContext';

interface StorageContextValue {
  resetDemo: () => void;
}

const [StorageContext, useChatStorage] = createRequiredContext<StorageContextValue>('ChatStorage');
export { useChatStorage };

export function StorageProvider({ children }: { children: ReactNode }) {
  const { messages, replaceMessages } = useMessages();

  useEffect(() => {
    void saveMessages(messages);
  }, [messages]);

  const value: StorageContextValue = {
    resetDemo: () => replaceMessages(createSeedMessages()),
  };

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
}
