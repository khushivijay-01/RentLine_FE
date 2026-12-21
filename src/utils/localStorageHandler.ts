import { localStorageConstants } from '../constants/localStorage.constants';

const { REFRESH_TOKEN, REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN, USER } = localStorageConstants;

export const getLocalUser = () => {
  return JSON.parse(localStorage.getItem(USER) || sessionStorage.getItem(USER) || '{}');
};

export const setLocalUser = (userId: number, username: string, staySignedIn: boolean) => {
  const value = JSON.stringify({ userId, username });
  if (staySignedIn) {
    localStorage.setItem(USER, value);
  } else {
    sessionStorage.setItem(USER, value);
  }
};

export const getLocalRefreshToken = () => {
  return localStorage.getItem(REFRESH_TOKEN);
};

export const setLocalRefreshToken = (refreshToken: string, staySignedIn: boolean) => {
  if (staySignedIn) {
    localStorage.setItem(REFRESH_TOKEN, refreshToken);
  }
};

export const getLocalAccessToken = () => {
  return localStorage.getItem(ACCESS_TOKEN) || sessionStorage.getItem(ACCESS_TOKEN);
};

export const setLocalAccessToken = (token: string, staySignedIn: boolean) => {
  if (staySignedIn) {
    localStorage.setItem(ACCESS_TOKEN, token);
  } else {
    sessionStorage.setItem(ACCESS_TOKEN, token);
  }
};

export const getLocalRefreshTokenExpiry = () => {
  return localStorage.getItem(REFRESH_TOKEN_EXPIRY);
};

export const setLocalRefreshTokenExpiry = (refreshTokenExpiry: Date | string, staySignedIn: boolean) => {
  if (staySignedIn) {
    localStorage.setItem(REFRESH_TOKEN_EXPIRY, refreshTokenExpiry.toString());
  }
};

export const clearLocalData = () => {
  localStorage.removeItem(REFRESH_TOKEN);
  localStorage.removeItem(REFRESH_TOKEN_EXPIRY);
  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(USER);
  sessionStorage.removeItem(ACCESS_TOKEN);
  sessionStorage.removeItem(USER);
};
