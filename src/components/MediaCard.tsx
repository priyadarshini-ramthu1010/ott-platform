'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toggleWatchlist } from '@/store/watchlistSlice';
import { addToHistory } from '@/store/authSlice';
import { MediaItem } from '@/data/mockData';
import { Play, Plus, Check, Info, Star, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MediaCardProps {
  item: MediaItem;
}

export default function MediaCard({ item }: MediaCardProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const watchlist = useSelector((state: RootState) => state.watchlist.items);
  const isWatchlist = watchlist.includes(item.id);

  const [hovered, setHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToHistory({ mediaId: item.id }));
    router.push(`/watch/${item.id}`);
  };

  const handleDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/movie/${item.id}`);
  };

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWatchlist(item.id));
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative aspect-video rounded-lg overflow-hidden bg-obsidian-800 cursor-pointer border border-white/5 transition-all duration-300 group"
      onClick={() => router.push(`/movie/${item.id}`)}
    >
      {/* Poster Image */}
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Live Badge for Sports/LiveTV */}
      {(item.type === 'livetv' || (item.type === 'sport' && item.matchStatus === 'live')) && (
        <span className="absolute top-2 left-2 px-2 py-0.5 bg-brand-red text-[10px] font-bold rounded uppercase tracking-wider flex items-center gap-1 shadow-md animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          Live
        </span>
      )}

      {/* Top 10 Today Overlay (Large numeric indicator on cards) */}
      {item.isTop10 && !hovered && (
        <div className="absolute bottom-2 left-2 font-black text-4xl leading-none text-white/40 select-none font-sans drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          #{item.isTop10}
        </div>
      )}

      {/* Cinematic overlay on static state */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-300" />
      <div className="absolute bottom-3 left-3 right-3 text-white truncate group-hover:opacity-0 transition-opacity duration-300">
        <p className="text-sm font-bold truncate leading-snug">{item.title}</p>
        <p className="text-[10px] text-zinc-400 mt-0.5">{item.genres.join(' • ')}</p>
      </div>

      {/* Hover Info Panel */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-obsidian-900 flex flex-col justify-between p-3 border border-brand-purple/35 rounded-lg z-10 shadow-2xl"
          >
            {/* Animated Loop Video Simulation / Visual Banner */}
            <div className="absolute inset-0 overflow-hidden rounded-t-lg opacity-40">
              <img
                src={item.banner}
                alt={item.title}
                className="w-full h-full object-cover filter blur-sm scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 to-transparent" />
            </div>

            {/* Quick Actions Panel */}
            <div className="flex justify-between items-start z-20">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  className="w-8 h-8 rounded-full bg-white text-black hover:bg-zinc-200 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </button>
                <button
                  onClick={handleWatchlistToggle}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center shadow-lg transition-colors ${
                    isWatchlist 
                      ? 'border-brand-teal bg-brand-teal/20 text-brand-teal-light' 
                      : 'border-white/30 hover:border-white text-zinc-300 hover:text-white'
                  }`}
                >
                  {isWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={handleDetails}
                className="w-8 h-8 rounded-full border border-white/30 hover:border-white text-zinc-300 hover:text-white flex items-center justify-center shadow-lg"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>

            {/* Title & Info Section */}
            <div className="z-20 mt-auto pt-2">
              <h4 className="text-xs font-bold text-white leading-tight truncate">{item.title}</h4>
              
              <div className="flex items-center gap-2 mt-1 text-[9px] text-zinc-400 font-medium">
                <span className="text-emerald-400 font-semibold">{Math.floor(item.rating * 10)}% Match</span>
                <span>{item.releaseYear}</span>
                <span className="px-1 rounded bg-zinc-800 text-zinc-300 font-semibold scale-90">{item.runtime}</span>
              </div>

              {/* Genre listings */}
              <div className="flex flex-wrap gap-1 mt-1.5">
                {item.genres.slice(0, 3).map((genre, idx) => (
                  <span
                    key={idx}
                    className="px-1.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[8px] text-zinc-300 font-medium whitespace-nowrap"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
