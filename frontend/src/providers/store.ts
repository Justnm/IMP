import { configureStore } from '@reduxjs/toolkit';
import { importsApi } from '../services/imports';
import { authSlice } from '../services/authSlice';

export const store = configureStore({
  reducer: {
    [importsApi.reducerPath]: importsApi.reducer,
    auth: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(importsApi.middleware),
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
