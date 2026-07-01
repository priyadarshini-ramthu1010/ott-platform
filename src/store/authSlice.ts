import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
  pin?: string;
  history: { mediaId: string; timestamp: number }[];
}

export interface User {
  email: string;
  plan: 'Free' | 'Basic' | 'Standard' | 'Premium';
  profiles: UserProfile[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface AuthState {
  user: User | null;
  activeProfile: UserProfile | null;
  isAuthenticated: boolean;
  notifications: Notification[];
}

const defaultProfiles: UserProfile[] = [
  { id: '1', name: 'Papa Bear', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', isKids: false, history: [] },
  { id: '2', name: 'Mama Bear', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', isKids: false, history: [] },
  { id: '3', name: 'Baby Bear (Kids)', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', isKids: true, history: [] }
];

const initialNotifications: Notification[] = [
  { id: 'n1', title: 'New Release!', message: 'Pathaan: The Rebel Code is now streaming.', time: '2 hours ago', read: false },
  { id: 'n2', title: 'Live Cricket!', message: 'India vs Australia T20 has started. Tune in live!', time: '4 hours ago', read: false },
  { id: 'n3', title: 'Subscription Active', message: 'Welcome to AetherStream Premium.', time: '1 day ago', read: true }
];

const initialState: AuthState = {
  user: {
    email: 'user@aetherstream.com',
    plan: 'Premium',
    profiles: defaultProfiles
  },
  activeProfile: defaultProfiles[0],
  isAuthenticated: true,
  notifications: initialNotifications
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string }>) => {
      state.isAuthenticated = true;
      state.user = {
        email: action.payload.email,
        plan: 'Premium',
        profiles: defaultProfiles
      };
      state.activeProfile = defaultProfiles[0];
    },
    signup: (state, action: PayloadAction<{ email: string }>) => {
      state.isAuthenticated = true;
      state.user = {
        email: action.payload.email,
        plan: 'Free',
        profiles: defaultProfiles
      };
      state.activeProfile = defaultProfiles[0];
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.activeProfile = null;
    },
    setActiveProfile: (state, action: PayloadAction<string>) => {
      if (state.user) {
        const found = state.user.profiles.find(p => p.id === action.payload);
        if (found) {
          state.activeProfile = found;
        }
      }
    },
    updateProfile: (state, action: PayloadAction<{ id: string; name: string; avatar: string; isKids: boolean; pin?: string }>) => {
      if (state.user) {
        state.user.profiles = state.user.profiles.map(p => 
          p.id === action.payload.id ? { ...p, ...action.payload } : p
        );
        if (state.activeProfile?.id === action.payload.id) {
          state.activeProfile = { ...state.activeProfile, ...action.payload };
        }
      }
    },
    addProfile: (state, action: PayloadAction<{ name: string; avatar: string; isKids: boolean; pin?: string }>) => {
      if (state.user) {
        const newProfile: UserProfile = {
          id: Date.now().toString(),
          name: action.payload.name,
          avatar: action.payload.avatar,
          isKids: action.payload.isKids,
          pin: action.payload.pin,
          history: []
        };
        state.user.profiles.push(newProfile);
      }
    },
    deleteProfile: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.profiles = state.user.profiles.filter(p => p.id !== action.payload);
        if (state.activeProfile?.id === action.payload) {
          state.activeProfile = state.user.profiles[0] || null;
        }
      }
    },
    upgradePlan: (state, action: PayloadAction<'Free' | 'Basic' | 'Standard' | 'Premium'>) => {
      if (state.user) {
        state.user.plan = action.payload;
      }
    },
    addToHistory: (state, action: PayloadAction<{ mediaId: string }>) => {
      if (state.user && state.activeProfile) {
        const timestamp = Date.now();
        // Update both user.profiles and activeProfile
        const historyItem = { mediaId: action.payload.mediaId, timestamp };
        
        state.activeProfile.history = [
          historyItem,
          ...state.activeProfile.history.filter(h => h.mediaId !== action.payload.mediaId)
        ].slice(0, 20); // Keep last 20

        state.user.profiles = state.user.profiles.map(p => 
          p.id === state.activeProfile!.id 
            ? { ...p, history: state.activeProfile!.history } 
            : p
        );
      }
    },
    clearHistory: (state) => {
      if (state.user && state.activeProfile) {
        state.activeProfile.history = [];
        state.user.profiles = state.user.profiles.map(p => 
          p.id === state.activeProfile!.id ? { ...p, history: [] } : p
        );
      }
    },
    markNotificationsRead: (state) => {
      state.notifications = state.notifications.map(n => ({ ...n, read: true }));
    },
    addNotification: (state, action: PayloadAction<{ title: string; message: string }>) => {
      const newNotif: Notification = {
        id: Date.now().toString(),
        title: action.payload.title,
        message: action.payload.message,
        time: 'Just now',
        read: false
      };
      state.notifications = [newNotif, ...state.notifications];
    }
  }
});

export const {
  login,
  signup,
  logout,
  setActiveProfile,
  updateProfile,
  addProfile,
  deleteProfile,
  upgradePlan,
  addToHistory,
  clearHistory,
  markNotificationsRead,
  addNotification
} = authSlice.actions;

export default authSlice.reducer;
