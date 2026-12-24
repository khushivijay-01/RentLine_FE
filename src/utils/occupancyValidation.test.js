import { validateOccupancyApplication } from './occupancyValidation';

const validApplication = {
  flatId: 1,
  dateOfBirth: '1992-05-04',
  address: '',
  emergencyContactName: 'Ravi Menon',
  emergencyContactPhone: '9123456789',
  occupants: [],
  occupation: 'Designer',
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
});
