export const VISITOR_REGISTER_MAX_DAYS = 10;

const pad = (part: number): string => String(part).padStart(2, '0');

export const localToday = (): string => localDateFrom(new Date());

export const localDateFrom = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const localDateFromIso = (value: string): string => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : localDateFrom(date);
};

export const inclusiveDayCount = (from: string, to: string): number => {
  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);
  return Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
};

export const dateRangeError = (from: string, to: string, maxDays: number): string => {
  if (!from || !to) return 'Choose a from date and a to date.';
  if (from > to) return 'From date must be on or before to date.';
  if (inclusiveDayCount(from, to) > maxDays) return `Choose a date range of ${maxDays} days or fewer.`;
  return '';
};

export const optionalDateRangeError = (from: string, to: string): string => {
  if (from && to && from > to) return 'From date must be on or before to date.';
  return '';
};
