import { ROLE_NAMES } from './roles';

export const APP_NAME = 'RentLine';
export const APP_TAGLINE = 'Building rentals, simplified';
export const STAY_SIGNED_IN = 'Stay signed in';
export const RETURN_TO_SIGN_IN = 'Return to sign in';
export const PHONE_DIGIT_COUNT = 10;

export const PASSWORD_RULE =
  'At least 12 characters, with an uppercase letter, a lowercase letter, a number, and one of @$!#%*?&.';

export const ROLE_FEATURES: Record<string, string[]> = {
  [ROLE_NAMES.OWNER]: [
    'See every floor, flat, tenant, amount, late fee, and payment',
    'See manager and guard information',
    'Get, edit, and update own profile',
    'Change any user role',
    'Approve move-in and move-out',
  ],
  [ROLE_NAMES.MANAGER]: [
    'See own profile and who lives in each flat',
    'Submit move-in and move-out requests for owner approval',
    'Assign the repair worker, run rent, and record payments',
    'Change roles only for Guard and Tenant',
  ],
  [ROLE_NAMES.TENANT]: [
    'See own profile, flat, statement, amount, late fee, and payments',
    'Submit a complaint for the occupied flat',
    'Approve a guest for that flat',
  ],
  [ROLE_NAMES.GUARD]: [
    'See own profile, flat number, tenant name, and tenant phone',
    'See approved guests and assigned workers, then check them in or out',
    'Record visitor name, phone, check-in time, and check-out time',
    'See who entered or left the building',
    'Read every complaint and change none of them',
    'Never see rent, charge, payment, deposit, or balance',
  ],
};
