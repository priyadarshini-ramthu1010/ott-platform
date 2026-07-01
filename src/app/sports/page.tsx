'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { addToHistory } from '@/store/authSlice';
import MediaCard from '@/components/MediaCard';
import { Trophy, Play, Star, Calendar, Users, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SportsPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const mediaItems = useSelector((state: RootState) => state.media.items);

  const sportsItems = mediaItems.filter(item => item.type === 'sport');

  // Dynamic Cricket score simulator
  const [indScore, setIndScore] = useState(172);
  const [indWickets, setIndWickets] = useState(4);
  const [overs, setOvers] = useState(18.2);

  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate ball-by-ball updates
      setOvers((prevOvers) => {
        let currentBalls = Math.round((prevOvers % 1) * 10);
        currentBalls += 1;
        let currentOvers = Math.floor(prevOvers);
        
        if (currentBalls >= 6) {
          currentBalls = 0;
          currentOvers += 1;
        }
        
        if (currentOvers >= 20) {
          // Reset match simulation
          setIndScore(155);
          setIndWickets(2);
          return 0;
        }

        // Add random runs on ball
        const randomRuns = [0, 1, 2, 4, 6, 'wicket'][Math.floor(Math.random() * 6)];
        if (randomRuns === 'wicket') {
          setIndWickets(w => Math.min(10, w + 1));
        } else {
          setIndScore(s => s + (randomRuns as number));
        }

        return Number(`${currentOvers}.${currentBalls}`);
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const liveMatches = sportsItems.filter(s => s.matchStatus === 'live');
  const upcomingMatches = sportsItems.filter(s => s.matchStatus === 'upcoming');
  const completedMatches = sportsItems.filter(s => s.matchStatus === 'completed' || !s.matchStatus);

  const handleWatchLive = (id: string) => {
    dispatch(addToHistory({ mediaId: id }));
    router.push(`/watch/${id}`);
  };

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Page Header */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/30">
          <Trophy className="w-5 h-5 text-brand-gold" />
        </div>
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-wider">Aether Sports</h1>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Live scorecards, fixtures & highlights</p>
        </div>
      </div>

      {/* Live scoreboard ticker */}
      {liveMatches.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-5 rounded-2xl border border-brand-purple/20 mb-8 bg-gradient-to-r from-brand-purple/10 to-transparent shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-2 right-4 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
            <span className="text-[8px] uppercase tracking-wider font-bold text-brand-red">Live Scorecard</span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[9px] uppercase font-extrabold text-zinc-400">T20 International Match</span>
              <h2 className="text-xl font-black text-white">India vs Australia</h2>
              <p className="text-xs text-zinc-400">Melbourne Cricket Ground, Live Broadcast</p>
            </div>

            {/* Score box */}
            <div className="flex items-center gap-8 bg-black/40 px-6 py-3.5 rounded-xl border border-white/5 shadow-inner">
              <div className="text-center">
                <span className="text-[10px] text-zinc-500 font-bold block">IND</span>
                <span className="text-xl sm:text-2xl font-black text-white">{indScore}/{indWickets}</span>
                <span className="text-[9px] text-zinc-400 block mt-0.5">({overs} Ov)</span>
              </div>
              <div className="text-zinc-600 font-black text-sm">VS</div>
              <div className="text-center opacity-80">
                <span className="text-[10px] text-zinc-500 font-bold block">AUS</span>
                <span className="text-xl sm:text-2xl font-black text-white">168/7</span>
                <span className="text-[9px] text-zinc-400 block mt-0.5">(20.0 Ov)</span>
              </div>
            </div>

            <button
              onClick={() => handleWatchLive('cricket-match-mock')}
              className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-full transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow-md flex-shrink-0"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
              Tune In Live
            </button>
          </div>
        </motion.div>
      )}

      {/* Grid segments */}
      <div className="space-y-10">
        
        {/* Live Matches Grid */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red inline-block" /> Live Streams
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {liveMatches.map((match) => (
              <div key={match.id} className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between h-48 relative overflow-hidden group hover:border-brand-purple/40 transition-colors">
                <div className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: `url(${match.thumbnail})` }} />
                
                <div className="flex justify-between items-start z-10">
                  <span className="px-2 py-0.5 bg-brand-red text-[8px] font-bold rounded uppercase tracking-wider">Live</span>
                  <span className="text-[9px] font-bold text-zinc-400 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> {match.liveViewers || '200K'} watching
                  </span>
                </div>

                <div className="z-10 mt-auto space-y-2">
                  <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[8px] uppercase font-bold">{match.sportName}</span>
                  <h4 className="text-sm font-bold text-white">{match.title}</h4>
                  <p className="text-[10px] text-zinc-400 font-medium truncate">{match.scores}</p>
                  
                  <button
                    onClick={() => handleWatchLive(match.id)}
                    className="w-full py-2 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-lg text-[10px] font-bold transition-all mt-1"
                  >
                    Watch Live stream
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Fixtures Grid */}
        {upcomingMatches.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-purple" /> Upcoming Fixtures
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {upcomingMatches.map((fixture) => (
                <div key={fixture.id} className="glass-panel p-4 rounded-xl border border-white/5 flex flex-col justify-between h-36 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <span className="px-1.5 py-0.5 bg-brand-purple/20 text-brand-teal-light rounded text-[8px] font-bold uppercase tracking-wider border border-brand-teal/20">{fixture.sportName}</span>
                    <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Fixture scheduled</span>
                  </div>
                  
                  <div className="mt-auto space-y-1">
                    <h4 className="text-xs font-bold text-white">{fixture.title}</h4>
                    <p className="text-[10px] text-brand-gold font-bold">{fixture.scores}</p>
                    <p className="text-[9px] text-zinc-500">{fixture.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Highlights & Past Matches */}
        {completedMatches.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
              <Star className="w-4.5 h-4.5 text-zinc-400" /> Sports Highlights
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {completedMatches.map((match) => (
                <MediaCard key={match.id} item={match} />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
