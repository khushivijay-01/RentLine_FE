import { validateOccupancyApplication } from './occupancyValidation';

const validApplication = {
  flatId: 1,
  dateOfBirth: '1992-05-04',
  address: '',
  emergencyContactName: 'Ravi Menon',
  emergencyContactPhone: '9123456789',
  occupants: [],
  occupation: 'Designer',
  neededUntil: '2099-12-31',
  requestedMoveIn: '2099-01-01',
};

const validAddress = {
  address1: '12 Lake Road',
  address2: '',
  city: 'Pune',
  state: 'Maharashtra',
  zipCode: '411001',
  country: 'India',
};

describe('validateOccupancyApplication', () => {
  test('returns no errors for a complete tenant application', () => {
    expect(validateOccupancyApplication(validApplication, validAddress, false, '')).toEqual({});
  });

  test('requires a tenant email when a manager submits the application', () => {
    const errors = validateOccupancyApplication(validApplication, validAddress, true, '');
    expect(errors.tenantEmail).toBe('Tenant account email is required.');
  });

  test('requires the date the flat is needed until', () => {
    const errors = validateOccupancyApplication({ ...validApplication, neededUntil: '' }, validAddress, false, '');
    expect(errors.neededUntil).toBe('Enter the date the flat is needed until, or choose not decided.');
  });

  test('accepts not decided stay dates', () => {
    expect(validateOccupancyApplication({
      ...validApplication,
      requestedMoveIn: 'NOT_DECIDED',
      neededUntil: 'NOT_DECIDED',
    }, validAddress, false, '')).toEqual({});
  });
});
