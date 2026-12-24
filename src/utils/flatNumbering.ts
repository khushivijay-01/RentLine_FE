import { FlatView } from '../types/building.interfaces';

type FlatNumberEntry = Pick<FlatView, 'id' | 'number'>;

const floorIndex = (floor: string): number | null => {
  const normalized = floor.trim().toLowerCase();
  if (normalized === 'ground' || normalized === 'ground floor' || normalized === 'gf') return 0;
  const match = normalized.match(/\d+/);
  if (!match) return null;
  const level = Number(match[0]);
  return level >= 1 && level <= 26 ? level : null;
};

export const nextFlatNumber = (floor: string, flats: readonly Pick<FlatView, 'number'>[]): string => {
  const level = floorIndex(floor);
  if (level === null) return '';
  const prefix = level === 0 ? 'G' : String.fromCharCode(64 + level);
  const usedNumbers = new Set(flats.map(flat => flat.number.trim().toUpperCase()));
  for (let sequence = 1; sequence <= 99; sequence += 1) {
    const suffix = level === 0
      ? String(sequence).padStart(3, '0')
      : `${level}${String(sequence).padStart(2, '0')}`;
    const suggestion = `${prefix}-${suffix}`;
    if (!usedNumbers.has(suggestion)) return suggestion;
  }
  return '';
};

export const isFlatNumberTaken = (
  number: string,
  flats: readonly FlatNumberEntry[],
  exceptId: number | null = null,
): boolean => {
  const normalized = number.trim().toUpperCase();
  return normalized !== '' && flats.some(flat =>
    flat.id !== exceptId && flat.number.trim().toUpperCase() === normalized,
  );
};
