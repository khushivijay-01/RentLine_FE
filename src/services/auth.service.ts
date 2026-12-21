import { store } from '../redux/store';
import { clearAuth, storeAppAuth } from '../redux/reducers/authSlice';
import { clearUserProfile } from '../redux/reducers/userSlice';
import {
  clearLocalData,
  getLocalAccessToken,
  getLocalRefreshTokenExpiry,
  setLocalAccessToken,
  setLocalRefreshToken,
  setLocalRefreshTokenExpiry,
  setLocalUser,
} from '../utils/localStorageHandler';
import { LoginResponse, SignInFormData } from '../types/auth.interfaces';
import { logout, refreshToken, signIn } from '../api/authApi';
import { ROUTE_PATHS } from '../constants/routePaths';
import { localStorageConstants } from '../constants/localStorage.constants';
import { decodeJwtToken } from '../utils/decodeJwtToken';

export const persistLogin = (data: LoginResponse, email: string, rememberMe: boolean) => {
  clearLocalData();
  setLocalAccessToken(data.token, rememberMe);
  setLocalUser(data.userId, email, rememberMe);
  setLocalRefreshToken(data.refreshToken, rememberMe);
  setLocalRefreshTokenExpiry(data.refreshTokenExpiry, rememberMe);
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

export const handleUnauthorizedUser = async () => {
  if (!isAccessTokenExpired()) {
    return;
  }

  if (isRefreshTokenExpired()) {
    await signOutUser();
    return;
  }

  await refreshAccessToken();
};

const refreshAccessToken = async () => {
  try {
    const { data } = await refreshToken();
    if (data?.token && data?.refreshToken && data?.refreshTokenExpiry) {
      const staySignedIn = !!localStorage.getItem(localStorageConstants.USER);
      persistLogin(data, data.email, staySignedIn);
    } else {
      await signOutUser();
    }
  } catch {
    await signOutUser();
  }
};

const isAccessTokenExpired = () => {
  const accessToken = getLocalAccessToken();
  if (!accessToken) {
    return true;
  }

  const { exp } = decodeJwtToken(accessToken);
  return new Date(exp * 1000) <= new Date();
};

const isRefreshTokenExpired = () => {
  const refreshTokenExpiry = getLocalRefreshTokenExpiry();
  if (!refreshTokenExpiry) {
    return true;
  }

  return new Date(refreshTokenExpiry) <= new Date();
};
