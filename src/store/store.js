import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import signupReducer from './signupSlice';
import leadReducer from './leadSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    signup: signupReducer,
    leads: leadReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// Type definitions for TypeScript (if needed in the future)
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
