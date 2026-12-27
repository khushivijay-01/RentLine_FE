import { parseBoundedInteger, parsePositiveAmount } from './amountValidation';

describe('parsePositiveAmount', () => {
  test('returns the amount for a positive number', () => {
    expect(parsePositiveAmount('18000.50')).toBe(18000.5);
  });

  test('rejects empty, zero, and invalid text', () => {
    expect(parsePositiveAmount('')).toBeNull();
    expect(parsePositiveAmount('0')).toBeNull();
    expect(parsePositiveAmount('abc')).toBeNull();
  });
});

describe('parseBoundedInteger', () => {
  test('returns a whole number inside the bounds', () => {
    expect(parseBoundedInteger('5', 1, 28)).toBe(5);
  });

  test('rejects a value outside the bounds', () => {
    expect(parseBoundedInteger('31', 1, 28)).toBeNull();
  });
});
