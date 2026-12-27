import axios from 'axios';
import { store } from '../../redux/store';
import { AUTH_API_ENDPOINTS, REACT_APP_API_URL } from '../../constants/apiEndpoints';

export const API_TIMEOUT_MS = 10000;

export const appAxios = axios.create({
  baseURL: REACT_APP_API_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-type': 'application/json' },
});

export const commonAxios = axios.create({
  baseURL: REACT_APP_API_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-type': 'application/json' },
});

appAxios.interceptors.request.use(config => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});

let refreshInFlight: Promise<string | null> | null = null;

appAxios.interceptors.response.use(
  response => response,
  async error => {
    const original = error.config as (typeof error.config & { retriedAfterRefresh?: boolean }) | undefined;
    const requestUrl = original?.url ?? '';
    if (
      error.response?.status !== 401
      || !original
      || original.retriedAfterRefresh
      || requestUrl.includes(AUTH_API_ENDPOINTS.LOGOUT)
    ) {
      return Promise.reject(error);
    }

    original.retriedAfterRefresh = true;
    if (!refreshInFlight) {
      refreshInFlight = import('../../services/auth.service')
        .then(module => module.refreshSession())
        .finally(() => {
          refreshInFlight = null;
        });
    }

    const nextToken = await refreshInFlight;
    if (!nextToken) {
      const { signOutUser } = await import('../../services/auth.service');
      await signOutUser();
      return Promise.reject(error);
    }

    original.headers = original.headers ?? {};
    original.headers.Authorization = `Bearer ${nextToken}`;
    return appAxios(original);
  },
);
