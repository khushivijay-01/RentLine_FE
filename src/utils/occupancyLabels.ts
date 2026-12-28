import {
  IDENTITY_STATUS_BYPASSED,
  IDENTITY_STATUS_REJECTED,
  IDENTITY_STATUS_VERIFIED,
  STAY_DATE_NOT_DECIDED,
} from '../constants/occupancy';
import { localDateFromIso } from './localDate';

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export const stayDateLabel = (value?: string): string => {
  if (!value) return 'Not provided';
  return value === STAY_DATE_NOT_DECIDED ? 'Not decided' : value;
};

export const displayLedgerDate = (value?: string): string => {
  if (!value) return '—';
  if (DATE_ONLY.test(value)) return stayDateLabel(value);
  const local = localDateFromIso(value);
  return local ? stayDateLabel(local) : value;
};

export const identityStatusLabel = (status: string): string => {
  switch (status) {
    case IDENTITY_STATUS_VERIFIED:
      return 'Identity checked';
    case IDENTITY_STATUS_REJECTED:
      return 'Check unsuccessful';
    case IDENTITY_STATUS_BYPASSED:
      return 'Owner exception';
    default:
      return 'Identity check pending';
  }
};
