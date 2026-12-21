import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ChatData } from '../types';

/**
 * Bump the version whenever the shape of ChatData or the seed conversation changes.
 * Data saved under an older key is ignored and the new demo data loads instead.
 *
 * v2: seed now includes a week of message history.
 * v3: event and contact message types (and seeded examples).
 * v4: image messages (bundled seed photos + shared links).
 * v5: the current user organises the week (own polls, events and contacts).
 */
const STORAGE_KEY = '@curemeabroad/chat/v5';

function isChatData(value: unknown): value is ChatData {
  if (typeof value !== 'object' || value === null) return false;
  const data = value as Partial<ChatData>;
  return Array.isArray(data.messages) && typeof data.polls === 'object' && data.polls !== null;
}

/** Returns saved chat data, or `null` when nothing (valid) has been saved yet. */
export async function loadChatData(): Promise<ChatData | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isChatData(parsed) ? parsed : null;
  } catch (error) {
    console.warn('[chatStorage] Failed to load saved chat, using demo data.', error);
    return null;
  }
}

export async function saveChatData(data: ChatData): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('[chatStorage] Failed to save chat.', error);
  }
}
