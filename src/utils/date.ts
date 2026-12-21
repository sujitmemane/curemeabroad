const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** 12-hour clock time, e.g. "9:00 PM". */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
}

/** Short weekday plus time, e.g. "Fri 9:00 PM". Formatted by hand so it never depends on device locale data. */
export function formatWeekdayTime(timestamp: number): string {
  return `${WEEKDAYS[new Date(timestamp).getDay()]} ${formatTime(timestamp)}`;
}
