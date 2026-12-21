import { useEffect, useEffectEvent, useRef } from 'react';

import type { MemberId, Message } from '../types';

/**
 * Calls `callback` whenever a new message from `userId` lands at the end of the list,
 * whether it came from the composer or from a create-poll/event/contact screen.
 * Ignores the initial load and resets (their last message is not newly sent).
 */
export function useOnOwnMessageAdded(
  messages: readonly Message[],
  userId: MemberId,
  callback: () => void,
) {
  const lastMessage = messages.at(-1);
  const lastId = lastMessage?.id;
  const isOwn = lastMessage?.senderId === userId;
  const seenId = useRef<string | undefined>(undefined);
  const onAdded = useEffectEvent(callback);

  useEffect(() => {
    if (!lastId) return;
    const previousId = seenId.current;
    seenId.current = lastId;
    if (previousId !== undefined && previousId !== lastId && isOwn) onAdded();
  }, [lastId, isOwn]);
}
