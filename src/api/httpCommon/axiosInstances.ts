import axios from 'axios';
import { store } from '../../redux/store';
import { REACT_APP_API_URL } from '../../constants/apiEndpoints';

export const appAxios = axios.create({
  baseURL: REACT_APP_API_URL,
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

export const commonAxios = axios.create({
  baseURL: REACT_APP_API_URL,
  headers: { 'Content-type': 'application/json' },
});
