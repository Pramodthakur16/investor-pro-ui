import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Investor, InvestorStatus } from '@types_/investor.types';

interface InvestorsState {
  list: Investor[];
  searchQuery: string;
  activeFilter: 'All' | InvestorStatus;
}

const initialState: InvestorsState = {
  list: [],
  searchQuery: '',
  activeFilter: 'All',
};

const investorsSlice = createSlice({
  name: 'investors',
  initialState,
  reducers: {
    setInvestors(state, action: PayloadAction<Investor[]>) {
      state.list = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setActiveFilter(state, action: PayloadAction<'All' | InvestorStatus>) {
      state.activeFilter = action.payload;
    },
  },
});

export const { setInvestors, setSearchQuery, setActiveFilter } = investorsSlice.actions;
export default investorsSlice.reducer;
