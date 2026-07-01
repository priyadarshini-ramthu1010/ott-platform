'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toggleWatchlist } from '@/store/watchlistSlice';
import { addToHistory } from '@/store/authSlice';
import { addReview as submitMediaReview } from '@/store/mediaSlice';
import { Play, Plus, Check, Star, Heart, Share2, Download, AlertCircle, Send, Sparkles } from 'lucide-react';
import MediaCard from '@/components/MediaCard';

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const id = params.id as string;
  const mediaItems = useSelector((state: RootState) => state.media.items);
  const watchlist = useSelector((state: RootState) => state.watchlist.items);
  const activeProfile = useSelector((state: RootState) => state.auth.activeProfile);

  const item = mediaItems.find(m => m.id === id);
  const isWatchlist = watchlist.includes(id);

  // Review states
  const [commentInput, setCommentInput] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [userRating, setUserRating] = useState<number | null>(null);

  if (!item) {
    return (
      <div className="min-h-screen bg-obsidian-950 pt-24 px-4 sm:px-12 flex flex-col items-center justify-center text-center gap-2">
        <AlertCircle className="w-12 h-12 text-brand-red animate-pulse" />
        <h2 className="text-xl font-bold text-white">Title not found</h2>
        <button onClick={() => router.push('/home')} className="text-xs text-brand-purple hover:underline">
          Return to home page
        </button>
      </div>
    );
  }

  const handlePlay = () => {
    dispatch(addToHistory({ mediaId: item.id }));
    router.push(`/watch/${item.id}`);
  };

  const handleWatchlistToggle = () => {
    dispatch(toggleWatchlist(item.id));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    dispatch(submitMediaReview({
      mediaId: item.id,
      user: activeProfile?.name || 'AetherStreamer',
      rating: ratingInput,
      comment: commentInput
    }));

    setCommentInput('');
    setUserRating(ratingInput);
  };

  // Recommendations filtering
  const similarItems = mediaItems.filter(m => 
    m.id !== item.id && 
    (m.genres.some(g => item.genres.includes(g)) || m.type === item.type)
  ).slice(0, 5);

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* 1. Large Cinematic Backdrop */}
      <div className="relative w-full h-[55vh] rounded-3xl overflow-hidden mb-8 border border-white/5 shadow-2xl">
        <img
          src={item.banner}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover object-top opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="w-16 h-16 rounded-full bg-brand-purple/90 backdrop-blur-md text-white flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:scale-105 transition-transform"
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </button>
        </div>
      </div>

      {/* 2. Metadata Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Left Column: Details Meta */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">{item.title}</h1>
            
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-zinc-400">
              <span className="flex items-center gap-1 text-brand-gold">
                <Star className="w-4 h-4 fill-current" /> {item.rating} IMDb
              </span>
              <span>{item.releaseYear}</span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 scale-90">{item.runtime}</span>
              <span>{item.languages.join(', ')}</span>
            </div>
          </div>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">{item.description}</p>

          {/* Quick interactive buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handlePlay}
              className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-full transition-transform hover:scale-105 active:scale-95 shadow-md"
            >
              Play Video
            </button>
            
            <button
              onClick={handleWatchlistToggle}
              className={`px-5 py-2.5 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5 ${
                isWatchlist 
                  ? 'border-brand-teal bg-brand-teal/20 text-brand-teal-light' 
                  : 'border-white/20 bg-white/5 hover:bg-white/10 text-white'
              }`}
            >
              {isWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {isWatchlist ? 'Saved in List' : 'Add to Watchlist'}
            </button>

            <button className="p-2.5 rounded-full border border-white/20 bg-white/5 text-zinc-400 hover:text-white transition-colors">
              <Heart className="w-4.5 h-4.5" />
            </button>
            <button className="p-2.5 rounded-full border border-white/20 bg-white/5 text-zinc-400 hover:text-white transition-colors">
              <Share2 className="w-4.5 h-4.5" />
            </button>
            <button className="p-2.5 rounded-full border border-white/20 bg-white/5 text-zinc-400 hover:text-white transition-colors">
              <Download className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Season Episodes accordions for series */}
          {item.episodes && item.episodes.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h3 className="text-base font-bold text-white tracking-wide">Season Episodes</h3>
              <div className="space-y-3">
                {item.episodes.map((ep) => (
                  <div
                    key={ep.id}
                    onClick={() => router.push(`/watch/${item.id}?ep=${ep.id}`)}
                    className="p-3 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex flex-col sm:flex-row gap-4 cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    <div className="w-full sm:w-36 aspect-video bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 relative">
                      <img src={ep.thumbnail} alt={ep.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-current opacity-80" />
                      </div>
                    </div>
                    
                    <div className="flex-grow space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-white">Ep {ep.episodeNumber}: {ep.title}</h4>
                        <span className="text-[10px] text-zinc-500 font-semibold">{ep.duration}</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-normal line-clamp-2">{ep.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews list */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <h3 className="text-base font-bold text-white tracking-wide">Reviews & Ratings</h3>

            {/* Write a review form */}
            <form onSubmit={handleReviewSubmit} className="glass-panel border border-white/5 p-4 rounded-xl space-y-3">
              <p className="text-[10px] font-bold text-brand-purple uppercase tracking-wider">Leave a Review</p>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-400">Your Rating:</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      className={`text-sm ${ratingInput >= star ? 'text-brand-gold' : 'text-zinc-600 hover:text-brand-gold'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  placeholder="Share your thoughts about this movie..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  className="w-full h-11 bg-white/5 border border-white/10 focus:border-brand-purple/50 rounded-lg pl-4 pr-12 text-xs text-white outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 p-1.5 rounded-lg bg-brand-purple/20 text-brand-teal-light hover:bg-brand-purple/40"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {item.reviews && item.reviews.length > 0 ? (
                item.reviews.map((rev, i) => (
                  <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-zinc-300">{rev.user}</span>
                      <div className="flex items-center gap-1 text-brand-gold font-semibold text-[10px]">
                        ★ {rev.rating}/5
                      </div>
                    </div>
                    <p className="text-zinc-400 leading-relaxed text-[11px]">{rev.comment}</p>
                    <span className="text-[9px] text-zinc-600 block mt-1">{rev.date}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 italic">No reviews yet. Be the first to share your thoughts!</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Cast & similar */}
        <div className="space-y-6">
          
          {/* Cast */}
          {item.cast && item.cast.length > 0 && (
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300">Cast & Crew</h3>
              <div className="space-y-3">
                {item.cast.map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-full object-cover border border-white/10" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{c.name}</h4>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{c.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Similar Items */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-brand-gold" /> More Like This
            </h3>
            <div className="space-y-4">
              {similarItems.map((similar) => (
                <div key={similar.id} className="w-full">
                  <MediaCard item={similar} />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
