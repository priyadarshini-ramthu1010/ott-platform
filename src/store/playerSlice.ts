import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PlaybackProgress {
  mediaId: string;
  progress: number; // in seconds
  duration: number; // in seconds
  percentage: number; // 0 - 100
  timestamp: number;
}

interface PlayerPreferences {
  volume: number;
  muted: boolean;
  playbackSpeed: number;
  quality: string;
  audioLanguage: string;
  subtitleLanguage: string;
  subtitlesEnabled: boolean;
}

interface PlayerState {
  progressRecord: Record<string, PlaybackProgress>;
  preferences: PlayerPreferences;
}

const initialState: PlayerState = {
  progressRecord: {
    'cosmic-dawn': { mediaId: 'cosmic-dawn', progress: 300, duration: 8040, percentage: 4, timestamp: Date.now() - 3600000 },
    'the-mafia-chronicles': { mediaId: 'the-mafia-chronicles', progress: 1200, duration: 3120, percentage: 38, timestamp: Date.now() - 7200000 }
  },
  preferences: {
    volume: 0.8,
    muted: false,
    playbackSpeed: 1,
    quality: 'Auto',
    audioLanguage: 'English',
    subtitleLanguage: 'English',
    subtitlesEnabled: false
  }
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    updatePlaybackProgress: (state, action: PayloadAction<{ mediaId: string; progress: number; duration: number }>) => {
      const { mediaId, progress, duration } = action.payload;
      const percentage = Math.min(100, Math.floor((progress / duration) * 100));
      state.progressRecord[mediaId] = {
        mediaId,
        progress,
        duration,
        percentage,
        timestamp: Date.now()
      };
    },
    removePlaybackProgress: (state, action: PayloadAction<string>) => {
      delete state.progressRecord[action.payload];
    },
    updatePreferences: (state, action: PayloadAction<Partial<PlayerPreferences>>) => {
      state.preferences = {
        ...state.preferences,
        ...action.payload
      };
    }
  }
});

export const { updatePlaybackProgress, removePlaybackProgress, updatePreferences } = playerSlice.actions;
export default playerSlice.reducer;
