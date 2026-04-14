import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile } from '@types_/dashboard.types';
import type { CurrencyMode } from '@types_/commission.types';

interface AuthState {
  user: UserProfile | null;
  currencyMode: CurrencyMode;
  isLoading: boolean;
}

const initialState: AuthState = {
  user: {
    id: '1',
    name: 'Rahul Kapoor',
    username: '@rahul_kapoor',
    email: 'rahul.kapoor@example.com',
    phone: '+91 98765 43210',
  },
  currencyMode: 'INR',
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserProfile>) {
      state.user = action.payload;
    },
    toggleCurrencyMode(state) {
      state.currencyMode = state.currencyMode === 'INR' ? 'USD' : 'INR';
    },
    setCurrencyMode(state, action: PayloadAction<CurrencyMode>) {
      state.currencyMode = action.payload;
    },
  },
});

export const { setUser, toggleCurrencyMode, setCurrencyMode } = authSlice.actions;
export default authSlice.reducer;
