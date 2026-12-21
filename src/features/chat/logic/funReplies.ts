import type { Message } from '../types';

/** Replies when someone tries to get out of the hike. */
const NO_ESCAPE_REPLIES = [
  'No no no.',
  "You said Saturday. I heard Saturday. It's Saturday.",
  "That's funny. Anyway, I'm outside.",
  'I already told the mountain you were coming.',
] as const;

const TEXT_REPLIES = [
  "I'm already in the car.",
  'Reading this from the trailhead. Yes, already.',
  'Love that. Unrelated, how do you feel about 4 AM?',
  "I've been wearing my boots since Tuesday.",
  'Screenshotted. For the scrapbook.',
] as const;

const REPLIES_BY_KIND = {
  text: TEXT_REPLIES,
  poll: ['I voted in my heart. Twice.', 'Is "hike" an option? It should be every option.'],
  event: ["I'm going. I was going before you made it.", 'Adding this to my wall calendar. And my wall.'],
  contact: ["Saved. We've been talking for an hour.", 'Do they hike? Never mind, they do now.'],
  image: ['New wallpaper.', 'Beautiful. I can see my car from here.'],
  route: TEXT_REPLIES,
} as const satisfies Record<Message['kind'], readonly string[]>;

const TRYING_TO_ESCAPE =
  /\b(?:can(?:'?t|not| not) (?:come|go|make it|do saturday)|not (?:coming|going)|won'?t (?:come|go|make it)|busy|sick|cancel|bail(?:ing)?|skip(?:ping)?|have plans)\b/i;

/** Phone keyboards type curly apostrophes; compare against straight ones. */
function isTryingToEscape(message: Message): boolean {
  return message.kind === 'text' && TRYING_TO_ESCAPE.test(message.text.replace(/[‘’]/g, "'"));
}

/** Picks Jonah's reply. `turn` walks through the list, so lines don't repeat back to back. */
export function pickFunReply(message: Message, turn: number): string {
  const replies = isTryingToEscape(message) ? NO_ESCAPE_REPLIES : REPLIES_BY_KIND[message.kind];
  return replies[turn % replies.length];
}
