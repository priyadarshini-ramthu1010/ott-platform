'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Minimize2, 
  Settings, SkipForward, ArrowLeft, Captions, HelpCircle, 
  Tv, MonitorPlay, FastForward, Check, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  subtitle?: string;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  initialTime?: number;
  onNextEpisode?: () => void;
}

export default function VideoPlayer({ 
  videoUrl, 
  title, 
  subtitle, 
  onTimeUpdate, 
  initialTime = 0,
  onNextEpisode 
}: VideoPlayerProps) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // States
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState('1080p');
  const [audioTrack, setAudioTrack] = useState('English [Original]');
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(false);
  const [subLanguage, setSubLanguage] = useState('English');
  const [subCustomizationOpen, setSubCustomizationOpen] = useState(false);
  const [subFontSize, setSubFontSize] = useState('medium'); // small, medium, large
  const [subColor, setSubColor] = useState('white'); // white, yellow, green
  const [autoPlayNext, setAutoPlayNext] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // Skip options state
  const [showSkipIntro, setShowSkipIntro] = useState(false);
  const [showSkipRecap, setShowSkipRecap] = useState(false);
  const [showNextEpisodePrompt, setShowNextEpisodePrompt] = useState(false);

  // Timer for control visibility
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initial seek if initialTime exists
    if (videoRef.current) {
      videoRef.current.currentTime = initialTime;
    }
  }, [initialTime]);

  // Listen to native error event to prevent React mount race conditions
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleError = (e: Event) => {
      console.error("Native video error caught:", e);
      setVideoError(true);
    };

    video.addEventListener('error', handleError);
    
    if (video.error) {
      setVideoError(true);
    }

    return () => {
      video.removeEventListener('error', handleError);
    };
  }, [videoUrl]);

  // Handle key shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
        return; // Don't interrupt typings
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skip(-10);
          break;
        case 'ArrowRight':
          e.preventDefault();
          skip(10);
          break;
        case 'ArrowUp':
          e.preventDefault();
          adjustVolume(0.1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          adjustVolume(-0.1);
          break;
        case 'KeyF':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'KeyM':
          e.preventDefault();
          toggleMute();
          break;
        default:
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [volume, isMuted, isFullscreen, isPlaying]);

  // Fade out controls on inactivity
  useEffect(() => {
    const resetControlsTimer = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      if (isPlaying) {
        controlsTimeoutRef.current = setTimeout(() => {
          setShowControls(false);
          setSettingsOpen(false);
          setSubCustomizationOpen(false);
        }, 3000);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', resetControlsTimer);
      container.addEventListener('click', resetControlsTimer);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', resetControlsTimer);
        container.removeEventListener('click', resetControlsTimer);
      }
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Check timelines for Skip Overlays
  useEffect(() => {
    // Simulated Intro triggers between 10s and 30s
    setShowSkipIntro(currentTime >= 10 && currentTime <= 30);
    
    // Simulated Recap triggers between 2s and 9s
    setShowSkipRecap(currentTime >= 2 && currentTime <= 8);

    // Simulated Next Episode prompt at end of video (last 20s)
    if (duration > 0) {
      setShowNextEpisodePrompt(duration - currentTime <= 20);
    }
  }, [currentTime, duration]);

  // Video Actions
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + seconds));
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      const dur = videoRef.current.duration || 0;
      setCurrentTime(cur);
      setDuration(dur);
      if (onTimeUpdate) {
        onTimeUpdate(cur, dur);
      }
    }
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const adjustVolume = (delta: number) => {
    const newVol = Math.max(0, Math.min(1, volume + delta));
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
    }
    setIsMuted(newVol === 0);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
    }
    setIsMuted(newVol === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMute = !isMuted;
      videoRef.current.muted = nextMute;
      setIsMuted(nextMute);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error('Error entering fullscreen:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = newSpeed;
    }
  };

  const skipIntroAction = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 31; // Skip past intro timestamp
      setShowSkipIntro(false);
    }
  };

  const skipRecapAction = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 9; // Skip past recap timestamp
      setShowSkipRecap(false);
    }
  };

  const togglePictureInPicture = async () => {
    if (videoRef.current && document.pictureInPictureEnabled) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      } catch (err) {
        console.error('Error triggering picture-in-picture:', err);
      }
    }
  };

  // Format Helper
  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '00:00';
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remainingSecs = Math.floor(secs % 60);

    const formattedMins = mins.toString().padStart(2, '0');
    const formattedSecs = remainingSecs.toString().padStart(2, '0');

    if (hrs > 0) {
      return `${hrs}:${formattedMins}:${formattedSecs}`;
    }
    return `${formattedMins}:${formattedSecs}`;
  };

  // Subtitles custom font size and color CSS
  const getSubtitlesClass = () => {
    let sizeStyle = 'text-lg md:text-2xl';
    if (subFontSize === 'small') sizeStyle = 'text-xs md:text-sm';
    if (subFontSize === 'large') sizeStyle = 'text-2xl md:text-4xl';

    let colorStyle = 'text-white';
    if (subColor === 'yellow') colorStyle = 'text-yellow-300';
    if (subColor === 'green') colorStyle = 'text-emerald-400';

    return `${sizeStyle} ${colorStyle} font-medium px-4 py-1.5 rounded bg-black/60 shadow-lg text-center backdrop-blur-xs select-none max-w-2xl`;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-black select-none overflow-hidden flex items-center justify-center font-sans group"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoUrl}
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onDurationChange={() => {
          if (videoRef.current) setDuration(videoRef.current.duration);
        }}
        onError={() => setVideoError(true)}
        className="w-full max-h-screen object-contain cursor-pointer"
        autoPlay
        playsInline
      />

      {/* Elegant Fallback for Unsupported / Failing Stream Format */}
      {videoError && (
        <div className="absolute inset-0 z-50 bg-obsidian-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center gap-4 border border-brand-red/30">
          <div className="w-16 h-16 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red animate-pulse">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">Playback Stream Unsupported</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Your browser doesn't support direct decoders/codecs for this video stream, or the network stream URL is currently blocked.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-brand-purple text-white hover:brightness-110 text-xs font-bold rounded-lg transition-all shadow-md flex items-center gap-1.5"
            >
              <Tv className="w-4 h-4" /> Open Direct Stream Link
            </a>
            <button
              onClick={() => {
                if (videoRef.current) {
                  setVideoError(false);
                  videoRef.current.src = "https://www.w3schools.com/html/mov_bbb.mp4"; // Universal HTML5 fallback video
                  videoRef.current.load();
                  videoRef.current.play().catch(err => console.log("Fallback play failed:", err));
                }
              }}
              className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg border border-white/10"
            >
              Use HTML5 Fallback Video
            </button>
          </div>
        </div>
      )}

      {/* Mock Subtitles Overlay */}
      {subtitlesEnabled && isPlaying && currentTime > 3 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex justify-center w-full px-4">
          <p className={getSubtitlesClass()}>
            {currentTime < 10 && "[Distant rumble, ambient synthesizers playing]"}
            {currentTime >= 10 && currentTime < 15 && "Elena: 'The telemetry readings are off the charts, Marcus.'"}
            {currentTime >= 15 && currentTime < 21 && "Marcus: 'Could it be a solar flares emission?'"}
            {currentTime >= 21 && currentTime < 27 && "Elena: 'No... this is highly structured. It has coordinates.'"}
            {currentTime >= 27 && currentTime < 35 && "[Tense musical escalation, heartbeats pounding]"}
            {currentTime >= 35 && currentTime < 45 && "Reporter: 'Officials declare state of emergency in high alert zone.'"}
            {currentTime >= 45 && "[Dramatic orchestration playing]"}
          </p>
        </div>
      )}

      {/* Cinematic Top Fade Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/80 to-transparent p-6 z-40 flex items-center gap-4"
          >
            <button
              onClick={() => router.back()}
              className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">{title}</h2>
              {subtitle && <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Large Play/Pause Toggle Animation */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute z-35"
          >
            <button
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-brand-purple/90 backdrop-blur-md text-white flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:scale-105 transition-transform"
            >
              <Play className="w-8 h-8 fill-current ml-1" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Prompts */}
      <AnimatePresence>
        {showSkipRecap && (
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            onClick={skipRecapAction}
            className="absolute bottom-24 right-6 bg-obsidian-950/80 backdrop-blur-md border border-brand-teal/40 text-brand-teal-light text-xs font-bold px-4 py-2 rounded shadow-2xl flex items-center gap-1.5 z-40 hover:bg-brand-teal hover:text-white transition-colors"
          >
            <FastForward className="w-4 h-4" />
            Skip Recap
          </motion.button>
        )}
        
        {showSkipIntro && !showSkipRecap && (
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            onClick={skipIntroAction}
            className="absolute bottom-24 right-6 bg-obsidian-950/80 backdrop-blur-md border border-brand-purple/40 text-brand-teal-light text-xs font-bold px-4 py-2 rounded shadow-2xl flex items-center gap-1.5 z-40 hover:bg-brand-purple hover:text-white transition-colors"
          >
            <SkipForward className="w-4 h-4" />
            Skip Intro
          </motion.button>
        )}
      </AnimatePresence>

      {/* Next Episode overlay */}
      <AnimatePresence>
        {showNextEpisodePrompt && onNextEpisode && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="absolute bottom-24 right-6 glass-panel border border-brand-purple/30 p-4 rounded-xl shadow-2xl max-w-sm z-40"
          >
            <p className="text-[10px] uppercase font-bold text-brand-purple tracking-widest">Next Episode playing soon</p>
            <h4 className="text-xs font-bold text-white mt-1">Episode 2: First Blood</h4>
            <div className="flex gap-3 mt-3">
              <button
                onClick={onNextEpisode}
                className="bg-white text-black text-xs font-bold px-3 py-1.5 rounded hover:bg-zinc-200 transition-colors"
              >
                Play Now
              </button>
              <button
                onClick={() => setShowNextEpisodePrompt(false)}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Bottom Fade Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/90 to-transparent p-6 z-40 flex flex-col justify-end gap-3"
          >
            {/* Play Scrub Bar */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold text-zinc-400 select-none">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleScrubberChange}
                className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-brand-purple"
              />
              <span className="text-[10px] font-semibold text-zinc-400 select-none">
                {formatTime(duration)}
              </span>
            </div>

            {/* Controls panel */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Play/Pause Button */}
                <button
                  onClick={togglePlay}
                  className="text-white hover:text-brand-purple transition-colors p-1"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>

                {/* Skip back 10s */}
                <button
                  onClick={() => skip(-10)}
                  className="text-zinc-400 hover:text-white transition-colors p-1"
                  title="Rewind 10s"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Skip forward 10s */}
                <button
                  onClick={() => skip(10)}
                  className="text-zinc-400 hover:text-white transition-colors p-1"
                  title="Forward 10s"
                >
                  <FastForward className="w-4 h-4 animate-pulse" />
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-2 group/vol">
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-brand-purple transition-colors p-1"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-0 group-hover/vol:w-16 h-1 transition-all duration-300 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>

              {/* Preferences and layout actions */}
              <div className="flex items-center gap-4 relative">
                {/* Subtitles Button */}
                <button
                  onClick={() => setSubtitlesEnabled(!subtitlesEnabled)}
                  className={`p-1 transition-colors relative ${subtitlesEnabled ? 'text-brand-teal-light' : 'text-zinc-400 hover:text-white'}`}
                  title="Subtitles toggle"
                >
                  <Captions className="w-5 h-5" />
                  {subtitlesEnabled && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-teal rounded-full" />}
                </button>

                {/* Chromecast simulation */}
                <button 
                  onClick={togglePictureInPicture}
                  className="text-zinc-400 hover:text-white transition-colors p-1"
                  title="Picture in Picture"
                >
                  <MonitorPlay className="w-5 h-5" />
                </button>

                {/* Settings Toggle */}
                <button
                  onClick={() => setSettingsOpen(!settingsOpen)}
                  className={`p-1 transition-colors ${settingsOpen ? 'text-brand-purple' : 'text-zinc-400 hover:text-white'}`}
                  title="Player Settings"
                >
                  <Settings className="w-5 h-5" />
                </button>

                {/* Fullscreen Button */}
                <button
                  onClick={toggleFullscreen}
                  className="text-white hover:text-brand-purple transition-colors p-1"
                >
                  {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                </button>

                {/* Preferences Menu Popover */}
                <AnimatePresence>
                  {settingsOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 15 }}
                      className="absolute right-0 bottom-12 w-64 glass-panel rounded-xl shadow-2xl p-4 overflow-hidden border border-white/10 z-50 text-left space-y-3.5"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-white mb-2">Speed ({speed}x)</h4>
                        <div className="grid grid-cols-5 gap-1 text-[9px] text-center font-bold">
                          {[0.5, 1, 1.25, 1.5, 2].map((s) => (
                            <button
                              key={s}
                              onClick={() => handleSpeedChange(s)}
                              className={`py-1 rounded transition-colors ${speed === s ? 'bg-brand-purple text-white' : 'bg-white/5 text-zinc-400 hover:bg-white/10'}`}
                            >
                              {s}x
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-white mb-1.5">Stream Quality</h4>
                        <div className="flex gap-1.5 flex-wrap">
                          {['Auto', '480p', '720p', '1080p', '4K'].map((q) => (
                            <button
                              key={q}
                              onClick={() => setQuality(q)}
                              className={`px-2 py-0.5 text-[9px] font-semibold rounded ${quality === q ? 'bg-brand-teal text-white' : 'bg-white/5 text-zinc-400'}`}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/5">
                        <button
                          onClick={() => setSubCustomizationOpen(!subCustomizationOpen)}
                          className="w-full flex items-center justify-between text-xs text-zinc-300 hover:text-white"
                        >
                          <span>Subtitle Customization</span>
                          <span className="text-[10px] text-brand-purple">Configure &gt;</span>
                        </button>

                        <AnimatePresence>
                          {subCustomizationOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden space-y-2 mt-2 pt-2 border-t border-white/5"
                            >
                              <div className="flex items-center justify-between text-[10px] text-zinc-400">
                                <span>Font Size</span>
                                <div className="flex gap-1">
                                  {['small', 'medium', 'large'].map((fs) => (
                                    <button
                                      key={fs}
                                      onClick={() => setSubFontSize(fs)}
                                      className={`px-1 py-0.5 rounded capitalize ${subFontSize === fs ? 'text-white font-bold bg-white/10' : 'text-zinc-500'}`}
                                    >
                                      {fs}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-[10px] text-zinc-400">
                                <span>Text Color</span>
                                <div className="flex gap-1">
                                  {['white', 'yellow', 'green'].map((c) => (
                                    <button
                                      key={c}
                                      onClick={() => setSubColor(c)}
                                      className={`px-1 py-0.5 rounded capitalize ${subColor === c ? 'text-white font-bold bg-white/10' : 'text-zinc-500'}`}
                                    >
                                      {c}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
