import { useRef } from 'react';

const MAX_GAP_MS = 600;

/** Returns a tap handler that fires `onUnlock` after `count` quick taps in a row. */
export function useSecretTaps(count: number, onUnlock: () => void) {
  const taps = useRef({ total: 0, lastAt: 0 });

  return () => {
    const now = Date.now();
    const isQuick = now - taps.current.lastAt < MAX_GAP_MS;
    const total = isQuick ? taps.current.total + 1 : 1;
    taps.current = { total: total === count ? 0 : total, lastAt: now };
    if (total === count) onUnlock();
  };
}
