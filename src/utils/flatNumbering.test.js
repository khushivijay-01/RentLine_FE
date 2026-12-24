import { isFlatNumberTaken, nextFlatNumber } from './flatNumbering';

describe('nextFlatNumber', () => {
  it.each([
    ['Ground floor', 'G-001'],
    ['1st floor', 'A-101'],
    ['2', 'B-201'],
  ])('suggests the configured number for %s', (floor, expected) => {
    expect(nextFlatNumber(floor, [])).toBe(expected);
  });

  it('skips an existing number without regard to letter case', () => {
    expect(nextFlatNumber('1st floor', [{ number: 'a-101' }])).toBe('A-102');
  });

  it('does not suggest a format for an unrecognized floor label', () => {
    expect(nextFlatNumber('Mezzanine', [])).toBe('');
  });
});

describe('isFlatNumberTaken', () => {
  const flats = [{ id: 1, number: 'A-101' }];

  it('detects existing numbers without regard to case', () => {
    expect(isFlatNumberTaken('a-101', flats)).toBe(true);
  });

  it('allows the current flat to keep its own number while editing', () => {
    expect(isFlatNumberTaken('A-101', flats, 1)).toBe(false);
  });
});
