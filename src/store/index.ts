import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import investorsReducer from './slices/investorsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    investors: investorsReducer,
    // Note: dashboard and commissions data mainly handled by React Query server state,
    // but we can add slices here if complex client state is needed later.
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
