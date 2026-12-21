const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

// Formatted by hand so output never depends on the device's locale data.

/** 12-hour clock time, e.g. "9:00 PM". */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
}

/** Short weekday plus time, e.g. "Fri 9:00 PM". */
export function formatWeekdayTime(timestamp: number): string {
  return `${WEEKDAYS_SHORT[new Date(timestamp).getDay()]} ${formatTime(timestamp)}`;
}

/** "Sat, Dec 26". */
export function formatShortDate(timestamp: number): string {
  const date = new Date(timestamp);
  return `${WEEKDAYS_SHORT[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

/** "DEC", for calendar tiles. */
export function formatMonthAbbrev(timestamp: number): string {
  return MONTHS[new Date(timestamp).getMonth()].toUpperCase();
}

/** Next given weekday (0 = Sunday) at hh:mm local time, strictly after `now`. */
export function nextWeekdayAt(now: number, weekday: number, hours: number, minutes = 0): number {
  const date = new Date(now);
  date.setDate(date.getDate() + ((weekday - date.getDay() + 7) % 7));
  date.setHours(hours, minutes, 0, 0);
  if (date.getTime() <= now) date.setDate(date.getDate() + 7);
  return date.getTime();
}

function startOfDay(timestamp: number): number {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

export function isSameDay(a: number, b: number): boolean {
  return startOfDay(a) === startOfDay(b);
}

/** Whole calendar days between two timestamps (DST-safe). */
function calendarDaysBetween(earlier: number, later: number): number {
  return Math.round((startOfDay(later) - startOfDay(earlier)) / 86_400_000);
}

/** Chat day-separator label: "Today", "Yesterday", "Wednesday", or "Mon, Dec 14". */
export function formatDayLabel(timestamp: number, now: number = Date.now()): string {
  const days = calendarDaysBetween(timestamp, now);
  const date = new Date(timestamp);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days > 1 && days < 7) return WEEKDAYS[date.getDay()];
  const label = formatShortDate(timestamp);
  return date.getFullYear() === new Date(now).getFullYear() ? label : `${label}, ${date.getFullYear()}`;
}
