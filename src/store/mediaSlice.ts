import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { mockMediaItems, MediaItem, Review } from '@/data/mockData';

interface MediaState {
  items: MediaItem[];
}

const initialState: MediaState = {
  items: mockMediaItems
};

const mediaSlice = createSlice({
  name: 'media',
  initialState,
  reducers: {
    addMedia: (state, action: PayloadAction<Omit<MediaItem, 'id' | 'reviews'>>) => {
      const newMedia: MediaItem = {
        ...action.payload,
        id: action.payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        reviews: []
      };
      state.items.unshift(newMedia);
    },
    editMedia: (state, action: PayloadAction<MediaItem>) => {
      state.items = state.items.map(item => 
        item.id === action.payload.id ? action.payload : item
      );
    },
    deleteMedia: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    addReview: (state, action: PayloadAction<{ mediaId: string; user: string; rating: number; comment: string }>) => {
      const { mediaId, user, rating, comment } = action.payload;
      const mediaItem = state.items.find(item => item.id === mediaId);
      if (mediaItem) {
        const newReview: Review = {
          user,
          rating,
          comment,
          date: new Date().toISOString().split('T')[0]
        };
        mediaItem.reviews = [newReview, ...(mediaItem.reviews || [])];
        
        // Recalculate average rating
        const allRatings = mediaItem.reviews.map(r => r.rating);
        const sum = allRatings.reduce((a, b) => a + b, 0);
        mediaItem.rating = Number((sum / allRatings.length).toFixed(1));
      }
    },
    updateLiveTVProgress: (state) => {
      // Simulate program schedule updates for Live TV channel progress bars
      state.items = state.items.map(item => {
        if (item.type === 'livetv' && item.programProgress !== undefined) {
          let nextProgress = item.programProgress + Math.floor(Math.random() * 3) + 1;
          let currentProg = item.currentProgram;
          let nextProg = item.nextProgram;
          
          if (nextProgress >= 100) {
            nextProgress = 0;
            // Swap programs
            currentProg = item.nextProgram || "Upcoming Program";
            nextProg = "Scheduled Show " + Math.floor(Math.random() * 100);
          }
          return {
            ...item,
            programProgress: nextProgress,
            currentProgram: currentProg,
            nextProgram: nextProg
          };
        }
        return item;
      });
    }
  }
});

export const { addMedia, editMedia, deleteMedia, addReview, updateLiveTVProgress } = mediaSlice.actions;
export default mediaSlice.reducer;
