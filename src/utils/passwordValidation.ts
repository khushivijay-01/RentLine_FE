import { PHONE_DIGIT_COUNT } from '../constants/common';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = new RegExp(`^\\d{${PHONE_DIGIT_COUNT}}$`);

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
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'Enter a valid email address.';
  if (!PHONE_PATTERN.test(fields.phone.trim())) errors.phone = 'Phone number must contain exactly 10 digits.';
  if (fields.password.length < 12) errors.password = 'Password must be at least 12 characters.';
  else if (fields.password.length > 64) errors.password = 'Password must be no more than 64 characters.';
  else if (!/[A-Z]/.test(fields.password)) errors.password = 'Password must include at least one uppercase letter.';
  else if (!/[a-z]/.test(fields.password)) errors.password = 'Password must include at least one lowercase letter.';
  else if (!/[0-9]/.test(fields.password)) errors.password = 'Password must include at least one number.';
  else if (!/[@$!#%*?&]/.test(fields.password)) errors.password = 'Password must include at least one of @$!#%*?&.';
  if (fields.password !== fields.confirmPassword) {
    errors.confirmPassword = 'Password and confirm password must match.';
  }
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
