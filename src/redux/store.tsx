import { configureStore } from '@reduxjs/toolkit';
import auth from './reducers/authSlice';
import user from './reducers/userSlice';

export const store = configureStore({
  reducer: {
    auth,
    user,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
