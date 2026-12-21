import { useEffect, useRef, useState } from 'react';

import type { MemberId } from '../types';

interface Options {
  /** How long the indicator stays visible per trigger. */
  durationMs?: number;
  /** Show the indicator once when the screen opens. */
  startOnMount?: boolean;
}

type Timer = ReturnType<typeof setTimeout>;

/**
 * Fakes another member typing, entirely on-device.
 * `simulate(onDone)` shows the indicator for `durationMs`, then calls `onDone` (e.g. to post a reply).
 * Calling it again restarts the timer and replaces the pending `onDone`; `cancel()` drops it.
 */
export function useTypingSimulation(
  memberId: MemberId,
  { durationMs = 3500, startOnMount = false }: Options = {},
) {
  const [typingMemberId, setTypingMemberId] = useState<MemberId | null>(
    startOnMount ? memberId : null,
  );
  const timer = useRef<Timer | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const simulate = (onDone?: () => void) => {
    clearTimer();
    setTypingMemberId(memberId);
    timer.current = setTimeout(() => {
      setTypingMemberId(null);
      onDone?.();
    }, durationMs);
  };

  const cancel = () => {
    clearTimer();
    setTypingMemberId(null);
  };

  useEffect(() => {
    if (startOnMount) {
      timer.current = setTimeout(() => setTypingMemberId(null), durationMs);
    }
    // Never leave a timer running after the screen unmounts.
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [durationMs, startOnMount]);

  return { typingMemberId, simulate, cancel };
}
