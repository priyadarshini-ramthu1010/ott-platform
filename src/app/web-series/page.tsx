'use client';

import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import MediaCard from '@/components/MediaCard';
import { Sparkles, Tv2, Filter } from 'lucide-react';

export default function WebSeriesPage() {
  const mediaItems = useSelector((state: RootState) => state.media.items);
  const activeProfile = useSelector((state: RootState) => state.auth.activeProfile);
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Filter series and check kids-safety rules
  const series = mediaItems.filter(item => {
    if (item.type !== 'series') return false;
    if (activeProfile?.isKids) {
      return item.categories.includes('Kids') || item.genres.includes('Kids');
    }
    return true;
  });

  const genres = ['All', 'Sci-Fi', 'Crime', 'Drama', 'Action', 'Anime', 'Thriller', 'Kids'];

  const filteredSeries = selectedGenre === 'All' 
    ? series 
    : series.filter(s => s.genres.includes(selectedGenre) || s.categories.includes(selectedGenre));

  // Banner hero
  const heroSeries = series.find(s => s.id === 'the-mafia-chronicles') || series[0];

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Series Header Banner */}
      {heroSeries && (
        <div className="relative w-full h-[40vh] rounded-2xl overflow-hidden mb-8 flex items-end">
          <img
            src={heroSeries.banner}
            alt={heroSeries.title}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-brand-purple/20 text-brand-teal-light border border-brand-teal/20 text-[9px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" /> Trending Season
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">{heroSeries.title}</h1>
            <p className="text-zinc-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">{heroSeries.description}</p>
          </div>
        </div>
      )}

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Tv2 className="w-5 h-5 text-brand-purple" />
          <h2 className="text-lg font-black text-white uppercase tracking-wider">Web Series</h2>
        </div>
        
        {/* Genre Chips */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
          <Filter className="w-4 h-4 text-zinc-500 hidden sm:block flex-shrink-0" />
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold border transition-all whitespace-nowrap ${
                selectedGenre === genre 
                  ? 'border-brand-purple bg-brand-purple text-white shadow-lg' 
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Series Grid */}
      {filteredSeries.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredSeries.map((s) => (
            <div key={s.id} className="transition-transform duration-300 hover:scale-103">
              <MediaCard item={s} />
            </div>
          ))}
        </div>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center text-center gap-2">
          <p className="text-sm font-bold text-zinc-500">No series found matching {selectedGenre}.</p>
          <button 
            onClick={() => setSelectedGenre('All')} 
            className="text-xs text-brand-purple hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
