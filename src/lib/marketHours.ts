const newYorkTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const newYorkParts = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  hourCycle: 'h23',
});

/** 16:00 in New York, when the regular session ends, on the New York date of `unixSeconds`. */
export function regularClose(unixSeconds: number) {
  const part = (date: number, type: string) =>
    Number(newYorkParts.formatToParts(date).find((p) => p.type === type)!.value);
  const date = unixSeconds * 1000;
  // 16:00 as if New York were UTC, then moved by New York's offset that afternoon.
  const guess = Date.UTC(part(date, 'year'), part(date, 'month') - 1, part(date, 'day'), 16);
  const offsetHours = part(guess, 'hour') - 16;
  return (guess - offsetHours * 3600000) / 1000;
}

/**
 * True before 09:30 and from 16:00 in New York: pre-market and after-hours. Follows US daylight saving.
 * shortcut: half days (close at 13:00, about 3 a year) count as regular until 16:00; fix when the API sends the day's close.
 */
export function isOutsideRegularHours(unixSeconds: number) {
  const time = newYorkTime.format(unixSeconds * 1000); // "09:30"
  return time < '09:30' || time >= '16:00';
}
