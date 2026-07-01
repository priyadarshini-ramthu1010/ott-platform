'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { addToHistory } from '@/store/authSlice';
import MediaCard from '@/components/MediaCard';
import { Play, Info, Plus, Check, ChevronLeft, ChevronRight, Volume2, VolumeX, Sparkles, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HomePage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const mediaItems = useSelector((state: RootState) => state.media.items);
  const watchlist = useSelector((state: RootState) => state.watchlist.items);
  const progressRecord = useSelector((state: RootState) => state.player.progressRecord);
  const activeProfile = useSelector((state: RootState) => state.auth.activeProfile);

  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  
  // Simulate skeleton loaders
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Filter media based on child profile constraints
  const profileFilteredItems = mediaItems.filter(item => {
    if (activeProfile?.isKids) {
      return item.categories.includes('Kids') || item.genres.includes('Kids');
    }
    return true;
  });

  // Hero Item
  const heroItem = profileFilteredItems.find(item => item.id === 'cosmic-dawn') || profileFilteredItems[0];
  const isHeroInWatchlist = heroItem ? watchlist.includes(heroItem.id) : false;

  // Filter Rows
  const continueWatching = Object.values(progressRecord)
    .map(record => {
      const match = mediaItems.find(item => item.id === record.mediaId);
      return match ? { ...match, record } : null;
    })
    .filter(Boolean) as any[];

  const trendingItems = profileFilteredItems.filter(item => item.isTrending);
  const top10Items = profileFilteredItems.filter(item => item.isTop10 !== undefined)
    .sort((a, b) => (a.isTop10 || 0) - (b.isTop10 || 0));
  const latestItems = profileFilteredItems.filter(item => item.isLatest);
  const popularItems = profileFilteredItems.filter(item => item.isPopular);

  // Genre Filters
  const sciFiItems = profileFilteredItems.filter(item => item.genres.includes('Sci-Fi') || item.categories.includes('Sci-Fi'));
  const actionItems = profileFilteredItems.filter(item => item.genres.includes('Action') || item.categories.includes('Action'));
  const thrillerItems = profileFilteredItems.filter(item => item.genres.includes('Thriller') || item.categories.includes('Thriller'));
  const kidsItems = profileFilteredItems.filter(item => item.genres.includes('Kids') || item.categories.includes('Kids'));
  const animeItems = profileFilteredItems.filter(item => item.genres.includes('Anime') || item.categories.includes('Anime'));
  const southIndianItems = profileFilteredItems.filter(item => item.categories.includes('South Indian'));

  const handleHeroPlay = () => {
    if (heroItem) {
      dispatch(addToHistory({ mediaId: heroItem.id }));
      router.push(`/watch/${heroItem.id}`);
    }
  };

  const handleHeroWatchlist = () => {
    if (heroItem) {
      dispatch({ type: 'watchlist/toggleWatchlist', payload: heroItem.id });
    }
  };

  // Row horizontal scroll helper
  const RowCarousel = ({ title, items, badge }: { title: string; items: any[]; badge?: string }) => {
    const rowRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
      if (rowRef.current) {
        const { scrollLeft, clientWidth } = rowRef.current;
        const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
        rowRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
      }
    };

    if (items.length === 0) return null;

    return (
      <div className="space-y-3 relative group/row px-4 sm:px-12 py-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">{title}</h3>
          {badge && (
            <span className="px-1.5 py-0.5 rounded bg-brand-purple/20 text-brand-teal-light text-[9px] font-bold uppercase border border-brand-teal/20 tracking-wider">
              {badge}
            </span>
          )}
        </div>

        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 sm:left-4 top-[50%] -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian-950/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-opacity opacity-0 group-hover/row:opacity-100 z-20 cursor-pointer shadow-lg backdrop-blur-xs"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 sm:right-4 top-[50%] -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian-950/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-opacity opacity-0 group-hover/row:opacity-100 z-20 cursor-pointer shadow-lg backdrop-blur-xs"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Horizontal Card Rack */}
        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pr-10"
        >
          {items.map((item, index) => (
            <div key={item.id} className="min-w-[200px] sm:min-w-[260px] flex-shrink-0">
              <MediaCard item={item} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Top 10 Row (Numeric Overlay)
  const Top10Row = () => {
    const rowRef = useRef<HTMLDivElement>(null);
    if (top10Items.length === 0) return null;

    const scroll = (direction: 'left' | 'right') => {
      if (rowRef.current) {
        const { scrollLeft, clientWidth } = rowRef.current;
        const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
        rowRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
      }
    };

    return (
      <div className="space-y-3 relative group/row px-4 sm:px-12 py-2">
        <h3 className="text-sm sm:text-base font-bold text-white tracking-wide flex items-center gap-1.5">
          <Award className="w-4.5 h-4.5 text-brand-gold" /> Top 10 Today
        </h3>

        <button
          onClick={() => scroll('left')}
          className="absolute left-0 sm:left-4 top-[55%] -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian-950/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white opacity-0 group-hover/row:opacity-100 z-20 shadow-lg"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 sm:right-4 top-[55%] -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian-950/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white opacity-0 group-hover/row:opacity-100 z-20 shadow-lg"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pr-10"
        >
          {top10Items.map((item, index) => (
            <div key={item.id} className="flex flex-shrink-0 min-w-[220px] sm:min-w-[280px] h-28 sm:h-36 relative items-end">
              {/* Big Number Backdrop */}
              <span className="font-sans font-black text-7xl sm:text-9xl leading-none text-zinc-800/80 absolute left-0 bottom-0 select-none pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] z-0">
                {index + 1}
              </span>
              <div className="w-[70%] ml-auto z-10">
                <MediaCard item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Continue Watching Row
  const ContinueWatchingRow = () => {
    if (continueWatching.length === 0) return null;

    return (
      <div className="space-y-3 px-4 sm:px-12 py-2">
        <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">Continue Watching</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {continueWatching.map((item) => (
            <div key={item.id} className="min-w-[200px] sm:min-w-[260px] flex-shrink-0 group relative cursor-pointer" onClick={() => router.push(`/watch/${item.id}?t=${item.record.progress}`)}>
              <div className="aspect-video rounded-lg overflow-hidden border border-white/5 relative">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-8 h-8 text-white fill-current" />
                </div>
                {/* Horizontal Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800">
                  <div className="h-full bg-brand-purple" style={{ width: `${item.record.percentage}%` }} />
                </div>
              </div>
              <div className="mt-1 flex justify-between items-center px-1">
                <div>
                  <p className="text-xs font-bold text-white truncate max-w-[150px]">{item.title}</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{item.record.percentage}% completed</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // SKELETON SCREEN
  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian-950 pt-20 px-4 sm:px-12 space-y-12">
        {/* Banner Skeleton */}
        <div className="w-full h-[65vh] rounded-2xl shimmer-bg animate-shimmer" />
        
        {/* Row Skeletons */}
        {[1, 2, 3].map((row) => (
          <div key={row} className="space-y-4">
            <div className="w-48 h-5 rounded shimmer-bg animate-shimmer" />
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
              {[1, 2, 3, 4, 5].map((card) => (
                <div key={card} className="w-64 h-36 rounded-lg shimmer-bg animate-shimmer flex-shrink-0" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 relative select-none">
      
      {/* 1. Cinematic Hero Banner */}
      {heroItem && (
        <div className="relative w-full h-[82vh] overflow-hidden flex items-end">
          {/* Backdrop Banner image */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroItem.banner}
              alt={heroItem.title}
              className="w-full h-full object-cover object-top"
            />
            {/* Dark banner gradients */}
            <div className="absolute inset-0 banner-overlay" />
          </div>

          {/* Banner Meta details */}
          <div className="relative z-10 max-w-4xl px-4 sm:px-12 pb-12 sm:pb-20 space-y-4">
            {/* Exclusive Tag */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-purple/20 text-brand-teal-light border border-brand-teal/30 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-brand-gold animate-bounce" /> Aether Original
            </span>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight max-w-2xl drop-shadow-md leading-none">
              {heroItem.title}
            </h1>

            {/* Description */}
            <p className="text-zinc-300 text-xs sm:text-sm max-w-xl sm:max-w-2xl leading-relaxed drop-shadow-xs line-clamp-3">
              {heroItem.description}
            </p>

            {/* Run info */}
            <div className="flex items-center gap-3 text-xs text-zinc-400 font-semibold pt-1">
              <span className="text-emerald-400 font-bold">{Math.floor(heroItem.rating * 10)}% Match</span>
              <span>{heroItem.releaseYear}</span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-300 scale-90">{heroItem.runtime}</span>
              <span>{heroItem.genres.join(' • ')}</span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleHeroPlay}
                className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-full text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-xl flex items-center gap-1.5"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
                Play Now
              </button>
              
              <button
                onClick={handleHeroWatchlist}
                className={`px-5 py-2.5 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  isHeroInWatchlist 
                    ? 'border-brand-teal bg-brand-teal/20 text-brand-teal-light' 
                    : 'border-white/20 bg-white/5 hover:bg-white/10 text-white'
                }`}
              >
                {isHeroInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                My List
              </button>

              <button
                onClick={() => router.push(`/movie/${heroItem.id}`)}
                className="px-5 py-2.5 rounded-full text-xs font-bold border border-white/25 bg-black/30 hover:bg-black/50 text-white transition-all flex items-center gap-1.5"
              >
                <Info className="w-4 h-4" />
                More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Media Horizontal Row Categories */}
      <div className="space-y-8 mt-4 relative z-20">
        
        {/* Continue Watching */}
        <ContinueWatchingRow />

        {/* Trending Now */}
        <RowCarousel title="Trending Now" items={trendingItems} badge="Hot" />

        {/* Numeric Top 10 row */}
        <Top10Row />

        {/* Latest Releases */}
        <RowCarousel title="Latest Releases" items={latestItems} />

        {/* Sci-Fi Category */}
        <RowCarousel title="Sci-Fi Thrills" items={sciFiItems} />

        {/* Popular list */}
        <RowCarousel title="Popular Movies" items={popularItems} />

        {/* Action list */}
        <RowCarousel title="Adrenaline Action" items={actionItems} />

        {/* South Indian */}
        <RowCarousel title="South Indian Blockbusters" items={southIndianItems} />

        {/* Thriller category */}
        <RowCarousel title="Tense Thrillers" items={thrillerItems} />

        {/* Anime row */}
        <RowCarousel title="Anime Adventures" items={animeItems} />

        {/* Kids row */}
        {!activeProfile?.isKids && (
          <RowCarousel title="Kids & Family Favorites" items={kidsItems} />
        )}
      </div>
    </div>
  );
}
