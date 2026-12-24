import { dateRangeError, inclusiveDayCount, optionalDateRangeError } from './localDate';

describe('visitor register date range', () => {
  test('counts both the from date and the to date', () => {
    expect(inclusiveDayCount('2026-12-23', '2026-12-24')).toBe(2);
  });

  test('allows a range of 10 days', () => {
    expect(dateRangeError('2026-12-15', '2026-12-24', 10)).toBe('');
  });

  test('refuses a range longer than 10 days', () => {
    expect(dateRangeError('2026-12-14', '2026-12-24', 10)).toBe('Choose a date range of 10 days or fewer.');
  });
});

describe('optional date range', () => {
  test('allows empty from and to dates', () => {
    expect(optionalDateRangeError('', '')).toBe('');
  });

  test('allows a from date on or before the to date', () => {
    expect(optionalDateRangeError('2026-12-23', '2026-12-24')).toBe('');
  });

  test('refuses a from date after the to date', () => {
    expect(optionalDateRangeError('2026-12-24', '2026-12-23')).toBe('From date must be on or before to date.');
  });
});
