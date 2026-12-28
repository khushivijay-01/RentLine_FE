import { EMAIL_PATTERN, MAX_OCCUPANT_AGE, MIN_OCCUPANT_AGE, PHONE_PATTERN, STAY_DATE_NOT_DECIDED } from '../constants/occupancy';
import { OccupancyApplicationRequest } from '../types/occupancy.interfaces';
import { localToday } from './localDate';

export type OccupancyAddressFields = {
  address1: string;
  address2: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

export const emptyOccupancyAddress: OccupancyAddressFields = {
  address1: '',
  address2: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
};

export const formatOccupancyAddress = (address: OccupancyAddressFields): string => {
  return [
    address.address1,
    address.address2,
    address.city,
    address.state,
    address.zipCode,
    address.country,
  ].map(part => part.trim()).filter(Boolean).join(', ');
};

export const validateOccupancyApplication = (
  application: OccupancyApplicationRequest,
  address: OccupancyAddressFields,
  isManager: boolean,
  tenantEmail: string,
): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!application.flatId) errors.flatId = 'Select an available flat.';
  if (!application.dateOfBirth.trim()) errors.dateOfBirth = 'Enter the applicant’s date of birth.';
  else if (application.dateOfBirth > localToday()) errors.dateOfBirth = 'Date of birth cannot be in the future.';
  if (!address.address1.trim()) errors.address1 = 'Address line 1 is required.';
  if (!address.city.trim()) errors.city = 'City is required.';
  if (!address.state.trim()) errors.state = 'State is required.';
  if (!address.zipCode.trim()) errors.zipCode = 'Zip code is required.';
  if (!address.country.trim()) errors.country = 'Country is required.';
  if (!application.emergencyContactName.trim()) errors.emergencyContactName = 'Emergency contact name is required.';
  if (!application.emergencyContactPhone.trim()) errors.emergencyContactPhone = 'Emergency contact phone is required.';
  else if (!PHONE_PATTERN.test(application.emergencyContactPhone.trim())) {
    errors.emergencyContactPhone = 'Enter a 10-digit phone number.';
  }
  if (!application.occupation.trim()) errors.occupation = 'Occupation is required.';
  const moveInError = stayDateError(application.requestedMoveIn, 'Enter the requested move-in date, or choose not decided.');
  if (moveInError) errors.requestedMoveIn = moveInError;
  const neededUntilError = stayDateError(application.neededUntil, 'Enter the date the flat is needed until, or choose not decided.');
  if (neededUntilError) errors.neededUntil = neededUntilError;
  if (!moveInError && !neededUntilError
    && application.requestedMoveIn !== STAY_DATE_NOT_DECIDED
    && application.neededUntil !== STAY_DATE_NOT_DECIDED
    && application.neededUntil < application.requestedMoveIn) {
    errors.neededUntil = 'Needed until must be on or after the requested move-in date.';
  }
  if (isManager && !tenantEmail.trim()) errors.tenantEmail = 'Tenant account email is required.';
  else if (isManager && !EMAIL_PATTERN.test(tenantEmail.trim())) errors.tenantEmail = 'Enter a valid email address.';

  application.occupants.forEach((occupant, index) => {
    if (!occupant.name.trim()) errors[`occupant-${index}-name`] = 'Occupant name is required.';
    if (!occupant.relationship.trim()) errors[`occupant-${index}-relationship`] = 'Relationship is required.';
    if (occupant.age !== null && (occupant.age < MIN_OCCUPANT_AGE || occupant.age > MAX_OCCUPANT_AGE)) {
      errors[`occupant-${index}-age`] = 'Age must be between 0 and 120.';
    }
  });

  return errors;
};

const stayDateError = (value: string, emptyMessage: string): string => {
  if (!value.trim()) return emptyMessage;
  if (value === STAY_DATE_NOT_DECIDED) return '';
  if (value < localToday()) return 'Choose today or a later date.';
  return '';
};
