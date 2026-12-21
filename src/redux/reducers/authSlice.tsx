import { createSlice } from '@reduxjs/toolkit';
import { getLocalAccessToken, getLocalRefreshToken, getLocalRefreshTokenExpiry } from '../../utils/localStorageHandler';

const token = getLocalAccessToken() ?? '';

const initialState = {
  token,
  refreshToken: getLocalRefreshToken() ?? '',
  refreshTokenExpiry: getLocalRefreshTokenExpiry() ?? '',
  role: '',
  email: '',
  userId: 0,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    storeAppAuth: (state, action) => {
      state.token = action.payload.token ?? '';
      state.refreshToken = action.payload.refreshToken ?? '';
      state.refreshTokenExpiry = action.payload.refreshTokenExpiry ?? '';
      state.role = action.payload.role ?? state.role;
      state.email = action.payload.email ?? state.email;
      state.userId = action.payload.userId ?? state.userId;
    },
    clearAuth: state => {
      state.token = '';
      state.refreshToken = '';
      state.refreshTokenExpiry = '';
      state.role = '';
      state.email = '';
      state.userId = 0;
    },
  },
});

export const { storeAppAuth, clearAuth } = authSlice.actions;

export default authSlice.reducer;
