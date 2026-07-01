'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import MediaCard from '@/components/MediaCard';
import { Search, Mic, X, Filter, SlidersHorizontal, Sparkles, TrendingUp, History, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mediaItems = useSelector((state: RootState) => state.media.items);
  const activeProfile = useSelector((state: RootState) => state.auth.activeProfile);

  // Search States
  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);
  const [isRecording, setIsRecording] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    'Cosmic Dawn', 'Sports Live Match', 'Pathaan Movie'
  ]);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  
  // Filter States
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All'); // All, 8+, 7+
  const [selectedYear, setSelectedYear] = useState('All'); // All, 2026, 2025, 2024

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  // AI recommendations simulator based on search queries
  useEffect(() => {
    if (query.trim().length > 2) {
      const keywords = ['dawn', 'space', 'action', 'sci-fi', 'horror', 'india', 'live', 'comedy', 'series'];
      const matched = keywords.filter(kw => query.toLowerCase().includes(kw));
      if (matched.length > 0) {
        setAiSuggestions([
          `Since you searched for "${query}", you might enjoy "Cosmic Dawn"`,
          `AI Recommends: "Neo Cyber: Rebellion" for sci-fi enthusiasts`,
          `Top pick for you: "Rudra: The Fire Inside" based on action preferences`
        ]);
      } else {
        setAiSuggestions([
          `AI Suggests: Try searching for "Action" or "Sci-Fi"`,
          `Curated choice: "The Mafia Chronicles"`
        ]);
      }
    } else {
      setAiSuggestions([]);
    }
  }, [query]);

  // Filter out mature content for Kids profile
  const profileFilteredItems = mediaItems.filter(item => {
    if (activeProfile?.isKids) {
      return item.categories.includes('Kids') || item.genres.includes('Kids');
    }
    return true;
  });

  // Filter Items
  const filteredResults = profileFilteredItems.filter(item => {
    // 1. Text Query Search
    const matchesText = !query.trim() || 
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.genres.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
      item.categories.some(c => c.toLowerCase().includes(query.toLowerCase()));

    // 2. Genre Filter
    const matchesGenre = selectedGenre === 'All' || 
      item.genres.includes(selectedGenre) || 
      item.categories.includes(selectedGenre);

    // 3. Language Filter
    const matchesLanguage = selectedLanguage === 'All' || 
      item.languages.includes(selectedLanguage);

    // 4. Rating Filter
    let matchesRating = true;
    if (selectedRating === '8+') matchesRating = item.rating >= 8.0;
    if (selectedRating === '7+') matchesRating = item.rating >= 7.0;

    // 5. Year Filter
    const matchesYear = selectedYear === 'All' || 
      item.releaseYear.toString() === selectedYear;

    return matchesText && matchesGenre && matchesLanguage && matchesRating && matchesYear;
  });

  const handleSearchSubmit = (searchVal: string) => {
    setQuery(searchVal);
    router.replace(`/search?q=${encodeURIComponent(searchVal)}`);
    if (searchVal.trim() && !searchHistory.includes(searchVal)) {
      setSearchHistory(prev => [searchVal, ...prev].slice(0, 8));
    }
  };

  const handleVoiceSearch = () => {
    setIsRecording(true);
    // Simulate speech-to-text input after 2 seconds
    setTimeout(() => {
      setIsRecording(false);
      const voiceResults = ['Rudra: The Fire Inside', 'Cosmic Dawn', 'Cricket T20 Score'][Math.floor(Math.random() * 3)];
      handleSearchSubmit(voiceResults);
    }, 2200);
  };

  const clearSearch = () => {
    setQuery('');
    router.replace('/search');
  };

  const deleteHistory = (h: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchHistory(prev => prev.filter(item => item !== h));
  };

  const trendingSearches = [
    'Cosmic Dawn', 'Rudra: The Fire Inside', 'Pro Kabaddi Live Stream', 'India vs Australia T20', 'Space Cadets Lost'
  ];

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none relative">
      
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Search Header and Input */}
        <div className="flex gap-3 items-center">
          <div className="relative flex-grow flex items-center h-12 bg-white/5 border border-white/10 focus-within:border-brand-purple/50 focus-within:bg-white/10 rounded-2xl px-4 transition-all">
            <Search className="w-5 h-5 text-zinc-400" />
            <input
              type="text"
              placeholder="Titles, actors, genres, sports..."
              value={query}
              onChange={(e) => handleSearchSubmit(e.target.value)}
              className="w-full bg-transparent border-none text-sm text-white placeholder-zinc-500 focus:ring-0 ml-3 outline-none"
            />
            {query && (
              <button onClick={clearSearch} className="p-1 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white mr-1">
                <X className="w-4 h-4" />
              </button>
            )}
            
            <button
              onClick={handleVoiceSearch}
              className={`p-1.5 rounded-full transition-all relative ${
                isRecording ? 'bg-brand-red text-white animate-bounce' : 'hover:bg-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
              {isRecording && (
                <span className="absolute -inset-1 rounded-full border-2 border-brand-red animate-ping" />
              )}
            </button>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`h-12 w-12 rounded-2xl flex items-center justify-center border transition-all ${
              showFilters || selectedGenre !== 'All' || selectedLanguage !== 'All' || selectedRating !== 'All' || selectedYear !== 'All'
                ? 'border-brand-purple bg-brand-purple/10 text-brand-teal-light'
                : 'border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Voice recording alert overlay */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-4 rounded-xl border border-brand-red/30 flex items-center justify-between shadow-2xl bg-brand-red/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-brand-red animate-ping" />
                <p className="text-xs font-semibold text-zinc-300">Listening to voice inputs...</p>
              </div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Speak Now</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="glass-panel border border-white/5 p-5 rounded-2xl shadow-xl space-y-4 overflow-hidden"
            >
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Filter className="w-4 h-4" /> Filter Catalog
                </h4>
                <button
                  onClick={() => {
                    setSelectedGenre('All');
                    setSelectedLanguage('All');
                    setSelectedRating('All');
                    setSelectedYear('All');
                  }}
                  className="text-[10px] text-brand-purple hover:underline flex items-center gap-1 font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                {/* Genres */}
                <div className="space-y-1.5">
                  <p className="text-zinc-500 font-bold uppercase text-[9px]">Genre</p>
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Genres</option>
                    {['Action', 'Comedy', 'Thriller', 'Romance', 'Horror', 'Sci-Fi', 'Anime', 'Sports', 'Kids'].map(g => (
                      <option key={g} value={g} className="bg-obsidian-900">{g}</option>
                    ))}
                  </select>
                </div>

                {/* Languages */}
                <div className="space-y-1.5">
                  <p className="text-zinc-500 font-bold uppercase text-[9px]">Language</p>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Languages</option>
                    {['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Japanese', 'Spanish'].map(l => (
                      <option key={l} value={l} className="bg-obsidian-900">{l}</option>
                    ))}
                  </select>
                </div>

                {/* Ratings */}
                <div className="space-y-1.5">
                  <p className="text-zinc-500 font-bold uppercase text-[9px]">IMDb Rating</p>
                  <select
                    value={selectedRating}
                    onChange={(e) => setSelectedRating(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Ratings</option>
                    <option value="8+" className="bg-obsidian-900">8.0 & above</option>
                    <option value="7+" className="bg-obsidian-900">7.0 & above</option>
                  </select>
                </div>

                {/* Release Year */}
                <div className="space-y-1.5">
                  <p className="text-zinc-500 font-bold uppercase text-[9px]">Release Year</p>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Years</option>
                    {['2026', '2025', '2024'].map(y => (
                      <option key={y} value={y} className="bg-obsidian-900">{y}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Recommendations panel */}
        <AnimatePresence>
          {aiSuggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel p-4 rounded-xl border border-brand-teal/20 bg-brand-teal/5 text-xs text-zinc-300 space-y-1.5 shadow-md"
            >
              <div className="flex items-center gap-1.5 text-brand-teal-light font-bold">
                <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                <span>AI recommendation agent</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-zinc-400">
                {aiSuggestions.map((sug, i) => (
                  <li key={i}>{sug}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Helpers (Trending, History) */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Trending searches */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4.5 h-4.5 text-brand-purple" /> Trending Searches
              </h4>
              <div className="space-y-1">
                {trendingSearches.map((term, index) => (
                  <div
                    key={index}
                    onClick={() => handleSearchSubmit(term)}
                    className="p-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 rounded-xl flex items-center justify-between text-xs text-zinc-300 font-semibold cursor-pointer transition-colors"
                  >
                    <span>{term}</span>
                    <span className="text-[10px] text-zinc-600 font-bold">#{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Search history */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <History className="w-4.5 h-4.5 text-zinc-500" /> Recent Search History
              </h4>
              <div className="space-y-1">
                {searchHistory.length > 0 ? (
                  searchHistory.map((h, i) => (
                    <div
                      key={i}
                      onClick={() => handleSearchSubmit(h)}
                      className="p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl flex items-center justify-between text-xs text-zinc-400 cursor-pointer"
                    >
                      <span>{h}</span>
                      <button onClick={(e) => deleteHistory(h, e)} className="p-1 rounded hover:bg-white/10 text-zinc-600 hover:text-white">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-600 italic">No recent searches</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results grid */}
        {query && (
          <div className="space-y-4 pt-4 border-t border-white/5">
            <div className="flex justify-between items-center text-xs text-zinc-400 px-1">
              <span>Showing {filteredResults.length} matching result{filteredResults.length !== 1 ? 's' : ''}</span>
              {filteredResults.length > 0 && <span className="font-bold text-emerald-400">{Math.min(99, Math.floor(Math.random() * 20) + 80)}% precision rating</span>}
            </div>

            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {filteredResults.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center gap-2">
                <p className="text-sm font-bold text-zinc-500">No content found matching "{query}".</p>
                <p className="text-xs text-zinc-600 max-w-sm">Verify spelling or reset genre filters, language choices, or year limits in the sidebar panel.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
