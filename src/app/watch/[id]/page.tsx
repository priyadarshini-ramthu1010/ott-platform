'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updatePlaybackProgress } from '@/store/playerSlice';
import VideoPlayer from '@/components/VideoPlayer';
import { AlertCircle } from 'lucide-react';

export default function WatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const id = params.id as string;
  const startParam = searchParams.get('t'); // Optional resume time parameter

  const mediaItems = useSelector((state: RootState) => state.media.items);
  const progressRecord = useSelector((state: RootState) => state.player.progressRecord);

  const item = mediaItems.find(m => m.id === id);
  const savedProgress = progressRecord[id];

  const [initialSeekTime, setInitialSeekTime] = useState(0);

  useEffect(() => {
    if (startParam) {
      setInitialSeekTime(Number(startParam));
    } else if (savedProgress) {
      setInitialSeekTime(savedProgress.progress);
    }
  }, [startParam, savedProgress]);

  if (!item) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center gap-2">
        <AlertCircle className="w-12 h-12 text-brand-red" />
        <h2 className="text-xl font-bold text-white">Stream not found</h2>
        <button onClick={() => router.push('/home')} className="text-xs text-brand-purple hover:underline">
          Return Home
        </button>
      </div>
    );
  }

  const handleTimeUpdate = (currentTime: number, duration: number) => {
    // Dispatch to redux store to update continue watching progress
    dispatch(updatePlaybackProgress({
      mediaId: item.id,
      progress: Math.floor(currentTime),
      duration: Math.floor(duration)
    }));
  };

  const handleNextEpisode = () => {
    // If it has episodes, play the next one
    if (item.episodes && item.episodes.length > 1) {
      router.push(`/watch/${item.id}?ep=${item.episodes[1].id}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden flex items-center justify-center w-screen h-screen">
      <VideoPlayer
        videoUrl={item.videoUrl}
        title={item.title}
        subtitle={item.genres.join(' • ')}
        initialTime={initialSeekTime}
        onTimeUpdate={handleTimeUpdate}
        onNextEpisode={item.episodes ? handleNextEpisode : undefined}
      />
    </div>
  );
}
