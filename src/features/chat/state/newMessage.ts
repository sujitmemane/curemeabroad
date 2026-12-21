import { CURRENT_USER_ID } from '../data/seed';
import type { MessageId } from '../types';

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ownMessageBase(replyToId?: MessageId) {
  return { id: createId('msg'), senderId: CURRENT_USER_ID, createdAt: Date.now(), replyToId };
}
