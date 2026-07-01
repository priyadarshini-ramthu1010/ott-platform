'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import MediaCard from '@/components/MediaCard';
import { Heart, PlusCircle } from 'lucide-react';

export default function MyListPage() {
  const router = useRouter();
  
  const watchlist = useSelector((state: RootState) => state.watchlist.items);
  const mediaItems = useSelector((state: RootState) => state.media.items);
  const activeProfile = useSelector((state: RootState) => state.auth.activeProfile);

  // Filter items matching saved watchlist IDs and child profile constraints
  const watchlistItems = mediaItems.filter(item => {
    const isSaved = watchlist.includes(item.id);
    if (!isSaved) return false;
    
    if (activeProfile?.isKids) {
      return item.categories.includes('Kids') || item.genres.includes('Kids');
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-8">
        <Heart className="w-6 h-6 text-brand-purple fill-current" />
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-wider">My Saved List</h1>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Bookmarks & watchlist items</p>
        </div>
      </div>

      {/* Grid */}
      {watchlistItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {watchlistItems.map((item) => (
            <div key={item.id} className="transition-transform duration-300 hover:scale-103">
              <MediaCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="h-96 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-300">Your List is Empty</p>
            <p className="text-xs text-zinc-500 max-w-xs mt-1">Explore titles on the Home screen and click the "+" icon to save them here.</p>
          </div>
          <button
            onClick={() => router.push('/home')}
            className="px-5 py-2 bg-brand-purple hover:brightness-110 text-white rounded-full text-xs font-bold transition-all shadow-md mt-2"
          >
            Explore Catalog
          </button>
        </div>
      )}

    </div>
  );
}
