/**
 * Validation for user-created polls, events and contacts.
 * Pure functions: the forms use them to enable "Send", the store uses them before saving.
 */

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

export const POLL_LIMITS = { minOptions: 2, maxOptions: 4, maxLength: 80 } as const;

export interface PollDraft {
  question: string;
  options: string[];
  durationMs: number;
}

export function validatePollDraft(draft: PollDraft): ValidationResult<PollDraft> {
  const question = draft.question.trim();
  const options = draft.options.map((option) => option.trim()).filter(Boolean);
  const unique = new Set(options.map((option) => option.toLowerCase()));

  if (!question) return { ok: false, error: 'Add a question.' };
  if (options.length < POLL_LIMITS.minOptions) {
    return { ok: false, error: `Add at least ${POLL_LIMITS.minOptions} options.` };
  }
  if (unique.size !== options.length) return { ok: false, error: 'Options must be different.' };
  if (draft.durationMs <= 0) return { ok: false, error: 'Choose how long the poll stays open.' };

  return { ok: true, value: { question, options, durationMs: draft.durationMs } };
}

export interface EventDraft {
  title: string;
  startsAt: number;
  location: string;
}

export function validateEventDraft(
  draft: EventDraft,
  now: number = Date.now(),
): ValidationResult<EventDraft> {
  const title = draft.title.trim();
  if (!title) return { ok: false, error: 'Add a title.' };
  if (draft.startsAt <= now) return { ok: false, error: 'Pick a time in the future.' };
  return { ok: true, value: { title, startsAt: draft.startsAt, location: draft.location.trim() } };
}

export interface ContactDraft {
  name: string;
  phone: string;
}

const PHONE_CHARACTERS = /^\+?[\d\s()-]+$/;

export function validateContactDraft(draft: ContactDraft): ValidationResult<ContactDraft> {
  const name = draft.name.trim();
  const phone = draft.phone.trim();
  const digits = phone.replace(/\D/g, '').length;

  if (!name) return { ok: false, error: 'Add a name.' };
  if (!phone) return { ok: false, error: 'Add a phone number.' };
  if (!PHONE_CHARACTERS.test(phone) || digits < 7 || digits > 15) {
    return { ok: false, error: 'Enter a valid phone number.' };
  }
  return { ok: true, value: { name, phone } };
}

export interface ImageDraft {
  url: string;
  caption: string;
}

/** http(s) URL with a host and no spaces. */
const IMAGE_URL = /^https?:\/\/[^\s/?#]+\.[^\s/?#]+(?:[/?#]\S*)?$/i;

export function validateImageDraft(draft: ImageDraft): ValidationResult<ImageDraft> {
  const url = draft.url.trim();
  if (!url) return { ok: false, error: 'Paste an image link.' };
  if (!IMAGE_URL.test(url)) return { ok: false, error: 'Enter a link starting with https://' };
  return { ok: true, value: { url, caption: draft.caption.trim() } };
}
