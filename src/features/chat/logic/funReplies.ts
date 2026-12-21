import type { MemberId, Message, MessageType } from '../types';

type ReplySet = Record<MemberId, readonly string[]>;

export interface FunReply {
  senderId: MemberId;
  text: string;
}

const NO_ESCAPE_REPLIES: ReplySet = {
  jonah: ['No no no.', 'I already told the mountain you were coming.'],
  mireille: ["You said Saturday. I heard Saturday. It's Saturday.", 'I packed a snack with your name on it.'],
  tavi: ['If I have to climb this, so do you.', 'Nice try. I used that one last year.'],
  bea: ["That's not on the route map.", 'The trail only goes up. So do we.'],
  sol: ['Drink some water and try that sentence again.', "I bought sunscreen for six. You're six."],
};

const TEXT_REPLIES: ReplySet = {
  jonah: [
    "I'm already in the car.",
    "I've been wearing my boots since Tuesday.",
    'Unrelated, how do you feel about 4 AM?',
  ],
  mireille: [
    'Adding that to the spreadsheet.',
    'My bag is packed. My other bag is also packed.',
    'Love it. I made a checklist for that.',
  ],
  tavi: [
    'Is there an escalator at any point?',
    'I took the stairs today. That was my training.',
    "Okay but we're stopping for photos. And breathing.",
  ],
  bea: [
    'Noted. The ridge approves.',
    "I've drawn this on the map.",
    "It's only steep if you look at it.",
  ],
  sol: [
    'Great. Has everyone had water today?',
    "I'm bringing more water.",
    'Sunscreen. I just wanted to say sunscreen.',
  ],
};

const REPLIES_BY_TYPE: Record<MessageType, ReplySet> = {
  text: TEXT_REPLIES,
  route: TEXT_REPLIES,
  poll: {
    jonah: ['I voted in my heart. Twice.'],
    mireille: ['Finally, democracy.'],
    tavi: ['Can I vote for a nap?'],
    bea: ['I need to see the elevation of each option.'],
    sol: ['Is water an option? It should be an option.'],
  },
  event: {
    jonah: ['I was going before you made it.'],
    mireille: ["It's in my calendar. All three of them."],
    tavi: ['Will there be chairs?'],
    bea: ["I'll work out the fastest way there."],
    sol: ["I'll bring drinks. It's water."],
  },
  contact: {
    jonah: ["Saved. We've been talking for an hour."],
    mireille: ['Saved, labelled and colour coded.'],
    tavi: ['Is this who carries me down?'],
    bea: ['Do they know the ridge?'],
    sol: ['Do they drink enough water?'],
  },
  image: {
    jonah: ['New wallpaper.'],
    mireille: ['Printing this for the group album.'],
    tavi: ['Looks far. Is it far?'],
    bea: ['I know exactly where that is.'],
    sol: ['Beautiful. Looks dry though.'],
  },
};

const TRYING_TO_ESCAPE =
  /\b(?:can(?:'?t|not| not) (?:come|go|make it|do saturday)|not (?:coming|going)|won'?t (?:come|go|make it)|busy|sick|cancel|bail(?:ing)?|skip(?:ping)?|have plans)\b/i;

/** Phone keyboards type curly apostrophes; compare against straight ones. */
function isTryingToEscape(message: Message): boolean {
  return message.type === 'text' && TRYING_TO_ESCAPE.test(message.text.replace(/[‘’]/g, "'"));
}

function pickRandom<T>(items: readonly T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function pickFreshLine(
  lines: readonly string[],
  messages: readonly Message[],
  random: () => number,
): string {
  const lastSaidAt = (line: string) =>
    messages.findLastIndex((item) => item.type === 'text' && item.text === line);
  const unsaid = lines.filter((line) => lastSaidAt(line) === -1);
  if (unsaid.length > 0) return pickRandom(unsaid, random);
  return lines.reduce((oldest, line) => (lastSaidAt(line) < lastSaidAt(oldest) ? line : oldest));
}

/** Whoever spoke last sits this one out, so the same person never answers twice in a row. */
export function pickFunReply(
  messages: readonly Message[],
  currentUserId: MemberId,
  random: () => number = Math.random,
): FunReply | null {
  const message = messages.at(-1);
  if (!message) return null;

  const replies = isTryingToEscape(message) ? NO_ESCAPE_REPLIES : REPLIES_BY_TYPE[message.type];
  const previousSpeaker = messages.findLast((item) => item.senderId !== currentUserId)?.senderId;
  const senderId = pickRandom(
    Object.keys(replies).filter((id) => id !== previousSpeaker),
    random,
  );

  return { senderId, text: pickFreshLine(replies[senderId], messages, random) };
}
