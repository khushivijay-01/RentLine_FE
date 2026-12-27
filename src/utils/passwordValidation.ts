import { PHONE_DIGIT_COUNT } from '../constants/common';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = new RegExp(`^\\d{${PHONE_DIGIT_COUNT}}$`);

export const emailError = (email: string): string | undefined => {
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Enter a valid email address.';
  }

  return undefined;
};

export const phoneError = (phone: string): string | undefined => {
  if (!PHONE_PATTERN.test(phone.trim())) {
    return 'Phone number must contain exactly 10 digits.';
  }

  return undefined;
};

export const passwordError = (password: string): string | undefined => {
  if (password.length < 12) return 'Password must be at least 12 characters.';
  if (password.length > 64) return 'Password must be no more than 64 characters.';
  if (!/[A-Z]/.test(password)) return 'Password must include at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must include at least one lowercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must include at least one number.';
  if (!/[@$!#%*?&]/.test(password)) return 'Password must include at least one of @$!#%*?&.';
  return undefined;
};

export const validatePassword = (password: string, confirmPassword: string): Record<string, string> => {
  const errors: Record<string, string> = {};
  const nextPasswordError = passwordError(password);
  if (nextPasswordError) {
    errors.password = nextPasswordError;
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Password and confirm password must match.';
  }
  return errors;
};

export const validateSignup = (fields: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!fields.firstName.trim()) errors.firstName = 'First name is required.';
  if (!fields.lastName.trim()) errors.lastName = 'Last name is required.';
  const nextEmailError = emailError(fields.email);
  if (nextEmailError) errors.email = nextEmailError;
  const nextPhoneError = phoneError(fields.phone);
  if (nextPhoneError) errors.phone = nextPhoneError;
  Object.assign(errors, validatePassword(fields.password, fields.confirmPassword));
  return errors;
};

export const signInErrorField = (message: string): 'email' | 'password' | undefined => {
  const normalized = message.toLowerCase();
  if (normalized.includes('email')) return 'email';
  if (normalized.includes('password')) return 'password';
  return undefined;
};

export const signupErrorField = (message: string): string | undefined => {
  const normalized = message.toLowerCase();
  if (normalized.includes('email')) return 'email';
  if (normalized.includes('phone')) return 'phone';
  if (normalized.includes('password')) return 'password';
  if (normalized.includes('first name')) return 'firstName';
  if (normalized.includes('last name')) return 'lastName';
  return undefined;
};
