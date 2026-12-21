import { useEffect, useRef, useState } from 'react';

import type { MemberId } from '../types';

const TYPING_MS = 3500;

export function useTypingSimulation(initialMemberId: MemberId) {
  const [typingMemberId, setTypingMemberId] = useState<MemberId | null>(initialMemberId);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const simulate = (memberId: MemberId, onDone: () => void) => {
    clearTimer();
    setTypingMemberId(memberId);
    timer.current = setTimeout(() => {
      setTypingMemberId(null);
      onDone();
    }, TYPING_MS);
  };

  const cancel = () => {
    clearTimer();
    setTypingMemberId(null);
  };

  useEffect(() => {
    timer.current = setTimeout(() => setTypingMemberId(null), TYPING_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return { typingMemberId, simulate, cancel };
}
