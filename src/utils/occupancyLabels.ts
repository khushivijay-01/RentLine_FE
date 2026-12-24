import {
  IDENTITY_STATUS_BYPASSED,
  IDENTITY_STATUS_REJECTED,
  IDENTITY_STATUS_VERIFIED,
} from '../constants/occupancy';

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
