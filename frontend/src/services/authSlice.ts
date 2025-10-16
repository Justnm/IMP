import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  csrfToken?: string;
}

const initialState: AuthState = {};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCsrfToken: (state, action: PayloadAction<string | undefined>) => {
      state.csrfToken = action.payload;
    },
  },
});

export const { setCsrfToken } = authSlice.actions;
