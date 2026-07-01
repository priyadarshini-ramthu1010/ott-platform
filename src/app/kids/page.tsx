'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import MediaCard from '@/components/MediaCard';
import { Sparkles, Laugh } from 'lucide-react';

export default function KidsPage() {
  const mediaItems = useSelector((state: RootState) => state.media.items);

  // Filter kids friendly content
  const kidsContent = mediaItems.filter(item => 
    item.categories.includes('Kids') || item.genres.includes('Kids')
  );

  const heroKids = kidsContent.find(k => k.id === 'kids-space-adventure') || kidsContent[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1128] to-[#07070a] pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Playful Kids Banner */}
      {heroKids && (
        <div className="relative w-full h-[45vh] rounded-3xl overflow-hidden mb-10 flex items-end border-3 border-brand-teal-light/20 shadow-2xl">
          <img
            src={heroKids.banner}
            alt={heroKids.title}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-[#0a1128]/30 to-transparent" />
          
          <div className="relative z-10 p-6 sm:p-10 space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal-light text-black text-[10px] font-black uppercase tracking-widest shadow-md">
              <Sparkles className="w-3.5 h-3.5" /> Space Fun
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md leading-none">
              {heroKids.title}
            </h1>
            <p className="text-zinc-200 text-xs sm:text-sm line-clamp-2 leading-relaxed drop-shadow-xs">
              {heroKids.description}
            </p>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal-light border border-brand-teal/30">
          <Laugh className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-black text-white tracking-wider uppercase">Kids Playhouse</h2>
          <p className="text-[10px] text-brand-teal-light font-medium uppercase tracking-widest">Safe & Friendly Content for Families</p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {kidsContent.map((kidsItem) => (
          <div key={kidsItem.id} className="transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-brand-teal-light/45 rounded-xl overflow-hidden">
            <MediaCard item={kidsItem} />
          </div>
        ))}
      </div>
    </div>
  );
}
