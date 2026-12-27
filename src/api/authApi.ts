import { AxiosResponse } from 'axios';
import { AUTH_API_ENDPOINTS } from '../constants/apiEndpoints';
import { LoginResponse, SignInFormData, SignupFormData } from '../types/auth.interfaces';
import { commonAxios, appAxios } from './httpCommon/axiosInstances';
import { getLocalRefreshToken, getLocalUser } from '../utils/localStorageHandler';

export const signIn = (formData: SignInFormData): Promise<AxiosResponse<LoginResponse>> => {
  return commonAxios.post<LoginResponse>(AUTH_API_ENDPOINTS.SIGN_IN, formData);
};

export const signUp = (formData: SignupFormData) => {
  return commonAxios.post(AUTH_API_ENDPOINTS.SIGN_UP, formData);
};

export const verifyEmail = (email: string, token: string) => {
  return commonAxios.post(AUTH_API_ENDPOINTS.VERIFY, { email, token });
};

export const resendVerification = (email: string) => {
  return commonAxios.post(AUTH_API_ENDPOINTS.RESEND, { email });
};

export const passwordReset = (email: string) => {
  return commonAxios.post(AUTH_API_ENDPOINTS.RESET, { email });
};

export const transientAuth = (email: string, code: string): Promise<AxiosResponse<LoginResponse>> => {
  return commonAxios.post<LoginResponse>(AUTH_API_ENDPOINTS.TRANSIENT, { email, code });
};

export const acceptInvite = (email: string, code: string): Promise<AxiosResponse<LoginResponse>> => {
  return commonAxios.post<LoginResponse>(AUTH_API_ENDPOINTS.INVITE_ACCEPT, { email, code });
};

export const setNewPassword = (password: string, currentPassword?: string) => {
  return appAxios.put(
    AUTH_API_ENDPOINTS.PASSWORD,
    currentPassword ? { password, currentPassword } : { password },
  );
};

export const refreshToken = (): Promise<AxiosResponse<LoginResponse>> => {
  return commonAxios.post<LoginResponse>(AUTH_API_ENDPOINTS.REFRESH, {
    email: getLocalUser()?.username,
    refreshToken: getLocalRefreshToken(),
  });
};

export const logout = () => {
  return appAxios.post(AUTH_API_ENDPOINTS.LOGOUT);
};
