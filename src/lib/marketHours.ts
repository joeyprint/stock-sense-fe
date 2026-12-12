const newYorkTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/**
 * True before 09:30 and from 16:00 in New York: pre-market and after-hours. Follows US daylight saving.
 * shortcut: half days (close at 13:00, about 3 a year) count as regular until 16:00; fix when the API sends the day's close.
 */
export function isOutsideRegularHours(unixSeconds: number) {
  const time = newYorkTime.format(unixSeconds * 1000); // "09:30"
  return time < '09:30' || time >= '16:00';
}
