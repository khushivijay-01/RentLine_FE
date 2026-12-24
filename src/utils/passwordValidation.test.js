import { signInErrorField, validateSignup } from './passwordValidation';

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

describe('signInErrorField', () => {
  test('maps a password message to the password field', () => {
    expect(signInErrorField('Password is incorrect.')).toBe('password');
  });

  test('maps an email message to the email field', () => {
    expect(signInErrorField('Enter a valid email address.')).toBe('email');
  });
});
