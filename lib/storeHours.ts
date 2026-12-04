import { CLOSE_HOUR, OPEN_DAYS, OPEN_HOUR, TIME_ZONE } from '../data/siteConfig';

// O horário (dias, abre/fecha) é definido em data/siteConfig.ts.

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function isStoreOpen(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const weekday = WEEKDAYS[parts.find((p) => p.type === 'weekday')?.value ?? ''];
  const hour = Number(parts.find((p) => p.type === 'hour')?.value);
  return OPEN_DAYS.includes(weekday) && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
}

export const HOURS_TEXT = `segunda a sábado, das ${OPEN_HOUR}h às ${CLOSE_HOUR}h`;
