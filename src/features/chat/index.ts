/** Public API of the chat feature. Screens import from here, not from internal files. */
export { ChatScreen } from './components/ChatScreen';
export { CURRENT_USER_ID, GROUP, MEMBERS, TYPING_MEMBER_ID, getMember } from './data/seed';
export { getPollResults, isPollClosed } from './logic/poll';
export type { PollOptionResult, PollResults } from './logic/poll';
export { ChatProvider, useChat } from './state/ChatProvider';
export type * from './types';
