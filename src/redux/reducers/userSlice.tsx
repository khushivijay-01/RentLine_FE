import { createSlice } from '@reduxjs/toolkit';
import { ProfileView } from '../../types/auth.interfaces';

const initialState: { profile: ProfileView | null } = {
  profile: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    storeUserProfile: (state, action) => {
      state.profile = action.payload;
    },
    clearUserProfile: state => {
      state.profile = null;
    },
  },
});

export const { storeUserProfile, clearUserProfile } = userSlice.actions;

export default userSlice.reducer;
