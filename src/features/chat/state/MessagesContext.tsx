import { useState, type ReactNode } from 'react';

import { CURRENT_USER_ID } from '../data/seed';
import {
  validateContactDraft,
  validateImageDraft,
  type ContactDraft,
  type ImageDraft,
} from '../logic/drafts';
import type { MemberId, Message, MessageId } from '../types';
import { createRequiredContext } from './createRequiredContext';
import { createId, ownMessageBase } from './newMessage';

/** Every `send*` action returns false (and sends nothing) when its input is invalid. */
interface MessagesContextValue {
  messages: Message[];
  sendMessage: (text: string, replyToId?: MessageId) => boolean;
  sendContact: (draft: ContactDraft, replyToId?: MessageId) => boolean;
  sendImage: (draft: ImageDraft, replyToId?: MessageId) => boolean;
  receiveMessage: (senderId: MemberId, text: string) => void;
  addMessage: (message: Message) => void;
  updateMessage: (id: MessageId, update: (message: Message) => Message) => void;
  /** Only the current user's own messages can be deleted. */
  deleteMessage: (id: MessageId) => void;
  replaceMessages: (messages: Message[]) => void;
}

const [MessagesContext, useMessages] = createRequiredContext<MessagesContextValue>('Messages');
export { useMessages };

interface MessagesProviderProps {
  initialMessages: Message[];
  children: ReactNode;
}

export function MessagesProvider({ initialMessages, children }: MessagesProviderProps) {
  const [messages, setMessages] = useState(initialMessages);

  const addMessage = (message: Message) => setMessages((current) => [...current, message]);

  const value: MessagesContextValue = {
    messages,
    addMessage,
    updateMessage: (id, update) =>
      setMessages((current) =>
        current.map((message) => (message.id === id ? update(message) : message)),
      ),
    deleteMessage: (id) =>
      setMessages((current) =>
        current.filter((message) => message.id !== id || message.senderId !== CURRENT_USER_ID),
      ),
    replaceMessages: setMessages,

    sendMessage: (text, replyToId) => {
      const trimmed = text.trim();
      if (!trimmed) return false;
      addMessage({ ...ownMessageBase(replyToId), type: 'text', text: trimmed });
      return true;
    },

    sendContact: (draft, replyToId) => {
      const result = validateContactDraft(draft);
      if (!result.ok) return false;
      addMessage({ ...ownMessageBase(replyToId), type: 'contact', ...result.value });
      return true;
    },

    sendImage: (draft, replyToId) => {
      const result = validateImageDraft(draft);
      if (!result.ok) return false;
      const { url, caption } = result.value;
      addMessage({
        ...ownMessageBase(replyToId),
        type: 'image',
        source: { type: 'remote', uri: url },
        caption: caption || undefined,
      });
      return true;
    },

    receiveMessage: (senderId, text) =>
      addMessage({ id: createId('msg'), type: 'text', senderId, text, createdAt: Date.now() }),
  };

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}
