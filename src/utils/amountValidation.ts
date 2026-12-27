export const parsePositiveAmount = (value: string): number | null => {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const amount = Number(trimmed);
  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  return amount;
};

export const parseBoundedInteger = (value: string, minimum: number, maximum: number): number | null => {
  const trimmed = value.trim();
  if (!/^-?\d+$/.test(trimmed)) {
    return null;
  }

  const parsed = Number(trimmed);
  if (parsed < minimum || parsed > maximum) {
    return null;
  }

  return parsed;
};
