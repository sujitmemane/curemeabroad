import { useEffect, useEffectEvent, useRef } from 'react';

import type { MemberId, Message } from '../types';

/** Ignores the initial load, resets and deletions: their last message is not newly sent. */
export function useOnOwnMessageAdded(
  messages: readonly Message[],
  userId: MemberId,
  callback: () => void,
) {
  const count = messages.length;
  const seenCount = useRef(count);
  const onAdded = useEffectEvent(() => {
    if (messages.at(-1)?.senderId === userId) callback();
  });

  useEffect(() => {
    const hasGrown = count > seenCount.current;
    seenCount.current = count;
    if (hasGrown) onAdded();
  }, [count]);
}
