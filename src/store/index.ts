import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import mediaReducer from './mediaSlice';
import watchlistReducer from './watchlistSlice';
import playerReducer from './playerSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    media: mediaReducer,
    watchlist: watchlistReducer,
    player: playerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
