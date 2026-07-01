'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateLiveTVProgress } from '@/store/mediaSlice';
import { addToHistory } from '@/store/authSlice';
import { Play, Radio, Calendar, Flame, AlertCircle } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';

export default function LiveTVPage() {
  const dispatch = useDispatch();
  const mediaItems = useSelector((state: RootState) => state.media.items);
  
  const liveChannels = mediaItems.filter(item => item.type === 'livetv');
  const [activeChannelId, setActiveChannelId] = useState(liveChannels[0]?.id || null);

  // Auto increment live progress simulating real broadcast timelines
  useEffect(() => {
    const timer = setInterval(() => {
      dispatch(updateLiveTVProgress());
    }, 4000);
    return () => clearInterval(timer);
  }, [dispatch]);

  const activeChannel = liveChannels.find(c => c.id === activeChannelId);

  const handleTuneIn = (channelId: string) => {
    setActiveChannelId(channelId);
    dispatch(addToHistory({ mediaId: channelId }));
  };

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Page Header */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red border border-brand-red/30">
          <Radio className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-wider">Live TV Guide</h1>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Real-time broadcast networks</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle Column: Active Broadcast Player */}
        <div className="lg:col-span-2 space-y-4">
          {activeChannel ? (
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative bg-black">
              <VideoPlayer
                videoUrl={activeChannel.videoUrl}
                title={activeChannel.title}
                subtitle={`Streaming Live: ${activeChannel.currentProgram}`}
              />
            </div>
          ) : (
            <div className="aspect-video w-full rounded-2xl bg-zinc-900 border border-white/5 flex flex-col items-center justify-center text-zinc-500 gap-2">
              <AlertCircle className="w-10 h-10 text-zinc-600" />
              <p className="text-sm font-semibold">Select a channel to tune in</p>
            </div>
          )}

          {activeChannel && (
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] px-1.5 py-0.5 bg-brand-red rounded font-bold uppercase text-white scale-90 inline-block">Ch {activeChannel.channelNumber}</span>
                  <h2 className="text-lg font-bold text-white mt-1">{activeChannel.title}</h2>
                </div>
                <span className="text-xs text-brand-teal-light font-semibold">{activeChannel.rating} Rating</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">{activeChannel.description}</p>
              
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/5 text-xs">
                <div>
                  <p className="text-zinc-500 text-[10px] uppercase font-bold">Now Playing</p>
                  <p className="text-white font-semibold truncate mt-0.5">{activeChannel.currentProgram}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-[10px] uppercase font-bold">Coming Up Next</p>
                  <p className="text-zinc-400 font-medium truncate mt-0.5">{activeChannel.nextProgram}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Channels Guide Rack */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-zinc-300 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-brand-gold" /> Channels Directory
          </h3>

          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
            {liveChannels.map((chan) => {
              const isActive = chan.id === activeChannelId;
              return (
                <div
                  key={chan.id}
                  onClick={() => handleTuneIn(chan.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex gap-4 ${
                    isActive 
                      ? 'border-brand-purple bg-brand-purple/10 shadow-lg' 
                      : 'border-white/5 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="w-16 h-12 rounded bg-zinc-800 overflow-hidden relative flex-shrink-0 flex items-center justify-center border border-white/10">
                    <img src={chan.thumbnail} alt={chan.title} className="w-full h-full object-cover opacity-60" />
                    <span className="absolute bottom-1 right-1 text-[8px] font-bold text-white bg-black/60 px-1 rounded">Ch {chan.channelNumber}</span>
                  </div>

                  <div className="flex-grow min-w-0 space-y-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-white truncate">{chan.title}</h4>
                      {isActive && <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />}
                    </div>
                    <p className="text-[10px] text-zinc-400 truncate">{chan.currentProgram}</p>
                    
                    {/* Live Progress timeline bar */}
                    <div className="space-y-0.5 pt-1">
                      <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-brand-teal transition-all duration-1000" 
                          style={{ width: `${chan.programProgress || 0}%` }} 
                        />
                      </div>
                      <div className="flex justify-between text-[8px] text-zinc-500 font-semibold">
                        <span>{chan.programProgress}% Done</span>
                        <span>{chan.nextProgram ? 'Next: ' + chan.nextProgram.substring(0, 15) + '...' : ''}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
