import { emailError, phoneError, signInErrorField, validatePassword, validateSignup } from './passwordValidation';

describe('validateSignup', () => {
  test('returns no errors for a complete signup', () => {
    expect(validateSignup({
      firstName: 'Asha',
      lastName: 'Menon',
      email: 'asha@example.com',
      phone: '9123456780',
      password: 'Pass1!abcdef',
      confirmPassword: 'Pass1!abcdef',
    })).toEqual({});
  });

  test('rejects a password without the required symbol', () => {
    const errors = validateSignup({
      firstName: 'Asha',
      lastName: 'Menon',
      email: 'asha@example.com',
      phone: '9123456780',
      password: 'Pass1abcdefg',
      confirmPassword: 'Pass1abcdefg',
    });
    expect(errors.password).toBe('Password must include at least one of @$!#%*?&.');
  });
});

describe('validatePassword', () => {
  test('accepts a strong matching password', () => {
    expect(validatePassword('Pass1!abcdef', 'Pass1!abcdef')).toEqual({});
  });

  test('rejects a short password', () => {
    expect(validatePassword('Short1!', 'Short1!').password).toBe('Password must be at least 12 characters.');
  });
});

describe('emailError', () => {
  test('rejects an invalid email', () => {
    expect(emailError('not-an-email')).toBe('Enter a valid email address.');
  });
});

describe('phoneError', () => {
  test('rejects a phone that is not 10 digits', () => {
    expect(phoneError('12345')).toBe('Phone number must contain exactly 10 digits.');
  });
});

describe('signInErrorField', () => {
  test('maps a password message to the password field', () => {
    expect(signInErrorField('Password is incorrect.')).toBe('password');
  });

  test('maps an email message to the email field', () => {
    expect(signInErrorField('Enter a valid email address.')).toBe('email');
  });
});
