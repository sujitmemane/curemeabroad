import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Message } from '../types';

/** Bump the version whenever the Message type or the seed changes; older saved data is then ignored. */
const STORAGE_KEY = '@curemeabroad/chat/v9';

export async function loadMessages(): Promise<Message[] | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Message[]) : null;
  } catch (error) {
    console.warn('[chatStorage] Failed to load saved chat, using demo data.', error);
    return null;
  }
}

export async function saveMessages(messages: Message[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.warn('[chatStorage] Failed to save chat.', error);
  }
}
