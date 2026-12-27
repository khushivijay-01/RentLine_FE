import { store } from '../redux/store';
import { clearAuth, storeAppAuth } from '../redux/reducers/authSlice';
import { clearUserProfile } from '../redux/reducers/userSlice';
import {
  clearLocalData,
  getLocalAccessToken,
  getLocalRefreshTokenExpiry,
  getPasswordSetup,
  setLocalAccessToken,
  setLocalRefreshToken,
  setLocalRefreshTokenExpiry,
  setLocalUser,
  setPasswordSetup,
} from '../utils/localStorageHandler';
import { LoginResponse, SignInFormData } from '../types/auth.interfaces';
import { logout, refreshToken, signIn } from '../api/authApi';
import { ROUTE_PATHS } from '../constants/routePaths';
import { localStorageConstants } from '../constants/localStorage.constants';
import { decodeJwtToken } from '../utils/decodeJwtToken';

export const persistLogin = (data: LoginResponse, email: string, rememberMe: boolean) => {
  const setup = getPasswordSetup();
  clearLocalData();
  setLocalAccessToken(data.token, rememberMe);
  setLocalUser(data.userId, email, rememberMe);
  setLocalRefreshToken(data.refreshToken, rememberMe);
  setLocalRefreshTokenExpiry(data.refreshTokenExpiry, rememberMe);
  if (setup === 'reset' || setup === 'invite') {
    setPasswordSetup(setup);
  }
  store.dispatch(storeAppAuth(data));
};

export const signInUser = async (formData: SignInFormData, rememberMe: boolean) => {
  const { data } = await signIn(formData);
  persistLogin(data, formData.email, rememberMe);
};

export const signOutUser = async () => {
  try {
    await logout();
  } catch {
    // The local session still clears when the API logout call fails.
  }

  store.dispatch(clearAuth());
  store.dispatch(clearUserProfile());
  clearLocalData();
  window.location.href = ROUTE_PATHS.SIGN_IN;
};

export const passwordSetupPath = () => {
  const setup = getPasswordSetup();
  if (setup === 'invite') {
    return ROUTE_PATHS.CREATE_PASSWORD;
  }
  if (setup === 'reset') {
    return ROUTE_PATHS.RESET_PASSWORD;
  }
  return null;
};

export const handleUnauthorizedUser = async () => {
  if (!isAccessTokenExpired()) {
    return;
  }

  const nextToken = await refreshSession();
  if (!nextToken) {
    await signOutUser();
  }
};

export const refreshSession = async (): Promise<string | null> => {
  if (isRefreshTokenExpired()) {
    return null;
  }

  try {
    const { data } = await refreshToken();
    if (data?.token && data?.refreshToken && data?.refreshTokenExpiry) {
      const staySignedIn = !!localStorage.getItem(localStorageConstants.USER);
      persistLogin(data, data.email, staySignedIn);
      return data.token;
    }
  } catch {
    return null;
  }

  return null;
};

const isAccessTokenExpired = () => {
  const accessToken = getLocalAccessToken();
  if (!accessToken) {
    return true;
  }

  const payload = decodeJwtToken(accessToken);
  if (!payload || typeof payload.exp !== 'number') {
    return true;
  }

  return new Date(payload.exp * 1000) <= new Date();
};

const isRefreshTokenExpired = () => {
  const refreshTokenExpiry = getLocalRefreshTokenExpiry();
  if (!refreshTokenExpiry) {
    return true;
  }

  return new Date(refreshTokenExpiry) <= new Date();
};
