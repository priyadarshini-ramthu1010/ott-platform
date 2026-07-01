import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WatchlistState {
  items: string[]; // List of mediaIds
}

const initialState: WatchlistState = {
  items: ['cosmic-dawn', 'shadow-assassin', 'the-mafia-chronicles'] // Initial watchlist items
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    toggleWatchlist: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.items.includes(id)) {
        state.items = state.items.filter(item => item !== id);
      } else {
        state.items.push(id);
      }
    },
    removeFromWatchlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item !== action.payload);
    },
    addToWatchlist: (state, action: PayloadAction<string>) => {
      if (!state.items.includes(action.payload)) {
        state.items.push(action.payload);
      }
    }
  }
});

export const { toggleWatchlist, removeFromWatchlist, addToWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
