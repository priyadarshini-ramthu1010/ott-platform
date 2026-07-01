'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setActiveProfile, addProfile, deleteProfile } from '@/store/authSlice';
import { Plus, Edit2, Lock, ArrowRight, ShieldAlert, Sparkles, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  
  const [manageMode, setManageMode] = useState(false);
  
  // Pin Verification States
  const [pinTargetProfileId, setPinTargetProfileId] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Add Profile Modal States
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileIsKids, setNewProfileIsKids] = useState(false);
  const [newProfilePin, setNewProfilePin] = useState('');
  const [newProfileAvatar, setNewProfileAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  ];

  if (!user) {
    return null;
  }

  const handleProfileSelect = (profileId: string, profilePin?: string) => {
    if (manageMode) {
      // Just delete profile if in manage mode (for easy testing admin simulation)
      dispatch(deleteProfile(profileId));
      return;
    }

    if (profilePin) {
      setPinTargetProfileId(profileId);
      setPinInput('');
      setPinError('');
      return;
    }

    dispatch(setActiveProfile(profileId));
    router.push('/home');
  };

  const handlePinVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const target = user.profiles.find(p => p.id === pinTargetProfileId);
    if (target && target.pin === pinInput) {
      dispatch(setActiveProfile(pinTargetProfileId!));
      setPinTargetProfileId(null);
      router.push('/home');
    } else {
      setPinError('Invalid Profile PIN. Please try again.');
    }
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;

    dispatch(addProfile({
      name: newProfileName,
      avatar: newProfileAvatar,
      isKids: newProfileIsKids,
      pin: newProfilePin.trim() || undefined
    }));

    // Reset states
    setNewProfileName('');
    setNewProfileIsKids(false);
    setNewProfilePin('');
    setAddModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#07070a] flex flex-col items-center justify-center py-12 px-4 relative font-sans select-none">
      
      {/* Background radial overlay */}
      <div className="absolute inset-0 bg-radial-glow opacity-30 z-0 pointer-events-none" />

      <div className="max-w-4xl w-full text-center relative z-10 space-y-12">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {manageMode ? 'Manage Profiles' : "Who's watching AetherStream?"}
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-2">
            Select a profile to customize recommendation feeds and watchlist.
          </p>
        </div>

        {/* Profile Card Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {user.profiles.map((profile) => (
            <motion.div
              key={profile.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleProfileSelect(profile.id, profile.pin)}
              className="flex flex-col items-center gap-3 cursor-pointer group relative"
            >
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-24 h-24 sm:w-28 sm:w-28 rounded-xl object-cover border-2 border-transparent group-hover:border-brand-purple transition-all duration-300 shadow-lg"
                />
                
                {/* Manage mode delete tag */}
                {manageMode && (
                  <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-xl">
                    <X className="w-8 h-8 text-brand-red" />
                  </div>
                )}

                {/* PIN Locked indicators */}
                {profile.pin && !manageMode && (
                  <div className="absolute bottom-1 right-1 w-6 h-6 rounded-md bg-obsidian-950/80 backdrop-blur-md flex items-center justify-center border border-white/10 text-zinc-400">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
              
              <span className="text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors">
                {profile.name}
              </span>
              
              {profile.isKids && (
                <span className="px-2 py-0.5 bg-brand-teal/20 text-brand-teal-light rounded text-[9px] font-bold uppercase tracking-wider">
                  Kids
                </span>
              )}
            </motion.div>
          ))}

          {/* Add Profile Trigger */}
          {user.profiles.length < 5 && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => setAddModalOpen(true)}
              className="flex flex-col items-center gap-3 cursor-pointer group"
            >
              <div className="w-24 h-24 sm:w-28 sm:w-28 rounded-xl bg-white/5 border-2 border-dashed border-white/20 group-hover:border-white/40 flex items-center justify-center transition-colors">
                <Plus className="w-8 h-8 text-zinc-400 group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-semibold text-zinc-500 group-hover:text-zinc-300 transition-colors">
                Add Profile
              </span>
            </motion.div>
          )}
        </div>

        {/* Buttons */}
        <div className="pt-6">
          <button
            onClick={() => setManageMode(!manageMode)}
            className="px-6 py-2 rounded-full border border-white/20 hover:border-white text-zinc-400 hover:text-white text-xs font-bold tracking-wider uppercase transition-colors"
          >
            {manageMode ? 'Done Editing' : 'Manage Profiles'}
          </button>
        </div>
      </div>

      {/* PIN Verification Popup */}
      <AnimatePresence>
        {pinTargetProfileId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm glass-panel border border-white/10 p-6 rounded-2xl shadow-2xl relative"
            >
              <button 
                onClick={() => setPinTargetProfileId(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-brand-purple/10 border border-brand-purple/35 flex items-center justify-center mx-auto mb-3 text-brand-purple">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Profile PIN Lock</h3>
                <p className="text-xs text-zinc-500 mt-1">Please enter the 4-digit PIN to access this profile.</p>
              </div>

              <form onSubmit={handlePinVerify} className="space-y-4">
                <input
                  type="password"
                  maxLength={4}
                  placeholder="••••"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                  className="w-full h-12 bg-white/5 border border-white/10 focus:border-brand-purple/50 focus:bg-white/10 rounded-lg text-center text-xl font-bold tracking-widest text-white outline-none"
                />
                
                {pinError && (
                  <p className="text-[10px] text-brand-red font-semibold text-center">{pinError}</p>
                )}

                <button
                  type="submit"
                  className="w-full h-11 bg-brand-purple hover:brightness-110 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  Verify PIN & Access
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Profile Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md glass-panel border border-white/10 p-6 rounded-2xl shadow-2xl relative"
            >
              <button
                onClick={() => setAddModalOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" /> Create New Profile
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Configure profile settings and parental options.</p>
              </div>

              <form onSubmit={handleCreateProfile} className="space-y-4">
                
                {/* Profile Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Profile Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Guest"
                    value={newProfileName}
                    onChange={(e) => setNewProfileName(e.target.value)}
                    className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 focus:bg-white/10 outline-none"
                  />
                </div>

                {/* Avatar Picker */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Select Avatar</label>
                  <div className="flex gap-2.5 overflow-x-auto py-1">
                    {avatars.map((av, index) => (
                      <img
                        key={index}
                        src={av}
                        onClick={() => setNewProfileAvatar(av)}
                        className={`w-12 h-12 rounded-lg object-cover cursor-pointer border-2 transition-all ${
                          newProfileAvatar === av ? 'border-brand-purple scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* PIN Configuration */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Profile PIN (Optional)</label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="e.g. 1234"
                    value={newProfilePin}
                    onChange={(e) => setNewProfilePin(e.target.value.replace(/\D/g, ''))}
                    className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 outline-none tracking-widest"
                  />
                  <p className="text-[9px] text-zinc-500 mt-1">If set, users must enter this PIN to open the profile.</p>
                </div>

                {/* Kids profile toggle */}
                <div className="flex items-center gap-2 py-1 bg-white/5 rounded-lg px-3.5 border border-white/5">
                  <input
                    type="checkbox"
                    id="isKids"
                    checked={newProfileIsKids}
                    onChange={(e) => setNewProfileIsKids(e.target.checked)}
                    className="rounded bg-white/5 border-white/10 text-brand-teal focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="isKids" className="text-xs text-zinc-300 font-medium cursor-pointer select-none">
                    This is a Child/Kids profile (Filters mature content)
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-11 bg-gradient-to-r from-brand-purple to-brand-teal text-white font-bold rounded-lg text-xs hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
                >
                  Create Profile
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
