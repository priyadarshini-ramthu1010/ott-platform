'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { clearHistory, updateProfile, addNotification } from '@/store/authSlice';
import { Settings, Shield, User, Tv, History, Lock, RefreshCw, Trash2, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const dispatch = useDispatch();
  
  const { user, activeProfile } = useSelector((state: RootState) => state.auth);
  const mediaItems = useSelector((state: RootState) => state.media.items);

  // States
  const [pinState, setPinState] = useState(activeProfile?.pin || '');
  const [parentalToggle, setParentalToggle] = useState(activeProfile?.isKids || false);
  const [devices, setDevices] = useState([
    { id: 'dev1', name: 'Smart TV 4K (Living Room)', location: 'Mumbai, India', date: 'Active Now', icon: Tv },
    { id: 'dev2', name: 'iPhone 15 Pro Max', location: 'Delhi, India', date: '2 days ago', icon: Smartphone },
    { id: 'dev3', name: 'Chrome Browser (Macbook)', location: 'Mumbai, India', date: '5 days ago', icon: Smartphone }
  ]);

  if (!user || !activeProfile) {
    return null;
  }

  // Map history to media details
  const historyList = activeProfile.history.map(hist => {
    const match = mediaItems.find(m => m.id === hist.mediaId);
    return match ? { ...match, timestamp: hist.timestamp } : null;
  }).filter(Boolean) as any[];

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateProfile({
      id: activeProfile.id,
      name: activeProfile.name,
      avatar: activeProfile.avatar,
      isKids: parentalToggle,
      pin: pinState.trim() || undefined
    }));
    
    dispatch(addNotification({
      title: 'Profile Settings Saved',
      message: 'Parental controls and PIN lock configuration updated successfully.'
    }));
  };

  const handleClearHistory = () => {
    dispatch(clearHistory());
    dispatch(addNotification({
      title: 'Viewing History Cleared',
      message: 'Viewing history logs removed from this active profile.'
    }));
  };

  const handleDeauthorizeDevice = (id: string) => {
    setDevices(prev => prev.filter(d => d.id !== id));
    dispatch(addNotification({
      title: 'Device Removed',
      message: 'Simulated device de-authorized from your account session.'
    }));
  };

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Title Header */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/20">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-wider">Account Settings</h1>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Profiles, Security, Devices & History</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle Column: Security, Parental Control & Devices */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Form: Parental Lock */}
          <form onSubmit={handleSaveSecurity} className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-purple" /> Profile Security & Controls
            </h3>
            
            <div className="space-y-3">
              {/* Parental Toggle */}
              <div className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 rounded-xl">
                <div>
                  <p className="text-xs font-bold text-white">Parental Filter (Kids Mode)</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Restrict mature titles and TV shows for this profile.</p>
                </div>
                <input
                  type="checkbox"
                  checked={parentalToggle}
                  onChange={(e) => setParentalToggle(e.target.checked)}
                  className="rounded bg-white/5 border-white/10 text-brand-teal focus:ring-0 cursor-pointer"
                />
              </div>

              {/* PIN configuration input */}
              <div className="space-y-1.5 p-3.5 bg-white/5 border border-white/5 rounded-xl">
                <p className="text-xs font-bold text-white flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-brand-gold" /> profile Pin protection
                </p>
                <p className="text-[10px] text-zinc-400 leading-normal">Require a 4-digit PIN to access this user profile.</p>
                <input
                  type="password"
                  maxLength={4}
                  placeholder={pinState ? '••••' : 'Enter 4-digit PIN (optional)'}
                  value={pinState}
                  onChange={(e) => setPinState(e.target.value.replace(/\D/g, ''))}
                  className="w-full sm:w-48 h-10 mt-2 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white focus:border-brand-purple/50 outline-none tracking-widest font-bold text-center"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-brand-purple hover:brightness-110 text-white text-xs font-bold rounded-lg shadow-md transition-all"
            >
              Save Configuration
            </button>
          </form>

          {/* Registered Devices list */}
          <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <Tv className="w-4.5 h-4.5 text-brand-teal-light" /> Registered Streaming Devices
            </h3>
            
            <div className="space-y-3">
              {devices.map((dev) => {
                const Icon = dev.icon;
                return (
                  <div key={dev.id} className="p-3.5 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-zinc-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{dev.name}</h4>
                        <p className="text-[10px] text-zinc-500 mt-0.5">{dev.location} • {dev.date}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeauthorizeDevice(dev.id)}
                      className="px-3 py-1.5 rounded bg-brand-red/10 hover:bg-brand-red/20 text-brand-red text-[10px] font-bold border border-brand-red/20 transition-all"
                    >
                      De-authorize
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Profile Viewing History */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <History className="w-4 h-4 text-zinc-500" /> Viewing Log
            </h3>
            {historyList.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="text-[10px] text-brand-red hover:underline flex items-center gap-1 font-bold"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear All
              </button>
            )}
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-white/5 space-y-3 max-h-[70vh] overflow-y-auto pr-1">
            {historyList.length > 0 ? (
              historyList.map((hist, i) => (
                <div key={i} className="flex gap-3.5 items-center p-2 rounded-lg bg-white/5 border border-white/5">
                  <img src={hist.thumbnail} alt={hist.title} className="w-16 h-10 object-cover rounded" />
                  <div className="min-w-0 flex-grow">
                    <h4 className="text-[11px] font-bold text-white truncate">{hist.title}</h4>
                    <p className="text-[9px] text-zinc-500 mt-0.5">Watched: {new Date(hist.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-zinc-500 italic text-center py-6">No viewing history logged yet.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
