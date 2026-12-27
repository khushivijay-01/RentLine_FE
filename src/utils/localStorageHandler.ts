import { localStorageConstants } from '../constants/localStorage.constants';

const { REFRESH_TOKEN, REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN, USER, PASSWORD_SETUP } = localStorageConstants;

const readStoredValue = (key: string) => {
  return localStorage.getItem(key) || sessionStorage.getItem(key);
};

const writeStoredValue = (key: string, value: string, staySignedIn: boolean) => {
  if (staySignedIn) {
    localStorage.setItem(key, value);
    sessionStorage.removeItem(key);
    return;
  }

  sessionStorage.setItem(key, value);
  localStorage.removeItem(key);
};

export const getLocalUser = () => {
  return JSON.parse(readStoredValue(USER) || '{}');
};

export const setLocalUser = (userId: number, username: string, staySignedIn: boolean) => {
  writeStoredValue(USER, JSON.stringify({ userId, username }), staySignedIn);
};

export const getLocalRefreshToken = () => {
  return readStoredValue(REFRESH_TOKEN);
};

export const setLocalRefreshToken = (refreshToken: string, staySignedIn: boolean) => {
  writeStoredValue(REFRESH_TOKEN, refreshToken, staySignedIn);
};

export const getLocalAccessToken = () => {
  return readStoredValue(ACCESS_TOKEN);
};

export const setLocalAccessToken = (token: string, staySignedIn: boolean) => {
  writeStoredValue(ACCESS_TOKEN, token, staySignedIn);
};

export const getLocalRefreshTokenExpiry = () => {
  return readStoredValue(REFRESH_TOKEN_EXPIRY);
};

export const setLocalRefreshTokenExpiry = (refreshTokenExpiry: Date | string, staySignedIn: boolean) => {
  writeStoredValue(REFRESH_TOKEN_EXPIRY, refreshTokenExpiry.toString(), staySignedIn);
};

export const getPasswordSetup = () => {
  return sessionStorage.getItem(PASSWORD_SETUP);
};

export const setPasswordSetup = (step: 'reset' | 'invite') => {
  sessionStorage.setItem(PASSWORD_SETUP, step);
};

export const clearPasswordSetup = () => {
  sessionStorage.removeItem(PASSWORD_SETUP);
};

export const clearLocalData = () => {
  localStorage.removeItem(REFRESH_TOKEN);
  localStorage.removeItem(REFRESH_TOKEN_EXPIRY);
  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(USER);
  sessionStorage.removeItem(REFRESH_TOKEN);
  sessionStorage.removeItem(REFRESH_TOKEN_EXPIRY);
  sessionStorage.removeItem(ACCESS_TOKEN);
  sessionStorage.removeItem(USER);
  clearPasswordSetup();
};
