import { createContext, useContext } from 'react';

export function createRequiredContext<T>(name: string) {
  const Context = createContext<T | null>(null);

  function useRequiredContext(): T {
    const value = useContext(Context);
    if (value === null) throw new Error(`use${name} must be used inside <ChatProvider>.`);
    return value;
  }

  return [Context, useRequiredContext] as const;
}
