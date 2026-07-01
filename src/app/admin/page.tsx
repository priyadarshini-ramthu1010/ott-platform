'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { addMedia, editMedia, deleteMedia } from '@/store/mediaSlice';
import { addNotification } from '@/store/authSlice';
import { 
  BarChart3, Plus, Edit3, Trash2, Video, Database, 
  TrendingUp, Users, DollarSign, Sparkles, X, Check, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminPage() {
  const dispatch = useDispatch();
  const mediaItems = useSelector((state: RootState) => state.media.items);

  // States
  const [activeTab, setActiveTab] = useState<'analytics' | 'catalog' | 'banners'>('analytics');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editTargetId, setEditTargetId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'movie' | 'show' | 'series' | 'sport' | 'livetv'>('movie');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80');
  const [banner, setBanner] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80');
  const [videoUrl, setVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
  const [rating, setRating] = useState(8.0);
  const [releaseYear, setReleaseYear] = useState(2026);
  const [runtime, setRuntime] = useState('2h 0m');
  const [genres, setGenres] = useState<string[]>(['Action']);
  const [languages, setLanguages] = useState<string[]>(['English']);
  const [categories, setCategories] = useState<string[]>(['Action']);

  const analyticsData = {
    revenue: '₹4,89,620',
    users: '48.9K',
    views: '1.2M',
    growth: '+14.2%',
    monthlyTraffic: [45, 62, 54, 78, 91, 120] // Mock monthly chart data
  };

  const handleOpenAdd = () => {
    setEditTargetId(null);
    setTitle('');
    setType('movie');
    setDescription('');
    setThumbnail('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80');
    setBanner('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80');
    setVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
    setRating(8.0);
    setReleaseYear(2026);
    setRuntime('2h 0m');
    setGenres(['Action']);
    setLanguages(['English']);
    setCategories(['Action']);
    setEditorOpen(true);
  };

  const handleOpenEdit = (mediaId: string) => {
    const target = mediaItems.find(m => m.id === mediaId);
    if (target) {
      setEditTargetId(mediaId);
      setTitle(target.title);
      setType(target.type);
      setDescription(target.description);
      setThumbnail(target.thumbnail);
      setBanner(target.banner);
      setVideoUrl(target.videoUrl);
      setRating(target.rating);
      setReleaseYear(target.releaseYear);
      setRuntime(target.runtime);
      setGenres(target.genres);
      setLanguages(target.languages);
      setCategories(target.categories);
      setEditorOpen(true);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    if (editTargetId) {
      // Edit existing
      const original = mediaItems.find(m => m.id === editTargetId);
      if (original) {
        dispatch(editMedia({
          ...original,
          title,
          type,
          description,
          thumbnail,
          banner,
          videoUrl,
          rating,
          releaseYear,
          runtime,
          genres,
          languages,
          categories
        }));
        
        dispatch(addNotification({
          title: 'Catalog Content Updated',
          message: `The item "${title}" has been modified successfully in the database.`
        }));
      }
    } else {
      // Add new
      dispatch(addMedia({
        title,
        type,
        description,
        thumbnail,
        banner,
        trailerUrl: 'https://www.youtube.com/embed/tgbNymZ7vqY',
        videoUrl,
        rating,
        releaseYear,
        runtime,
        genres,
        languages,
        subtitles: ['English'],
        categories,
        cast: []
      }));

      dispatch(addNotification({
        title: 'New Content Released',
        message: `The item "${title}" has been uploaded to AetherStream catalog.`
      }));
    }

    setEditorOpen(false);
  };

  const handleDelete = (id: string, titleName: string) => {
    if (confirm(`Are you sure you want to remove "${titleName}" from the database?`)) {
      dispatch(deleteMedia(id));
      dispatch(addNotification({
        title: 'Catalog Content Removed',
        message: `The item "${titleName}" has been deleted from AetherStream catalog.`
      }));
    }
  };

  const toggleCategory = (cat: string) => {
    setCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const categoriesList = ['Action', 'Comedy', 'Thriller', 'Romance', 'Horror', 'Sci-Fi', 'Anime', 'South Indian', 'Hollywood', 'Bollywood', 'Kids', 'Live TV', 'Sports'];

  return (
    <div className="min-h-screen bg-obsidian-950 pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/20">
            <Database className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white uppercase tracking-wider">Control Center</h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Platform Admin & Analytics</p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-teal text-white rounded-full text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-md flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add New Stream
        </button>
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-2 border-b border-white/5 pb-4 mb-6 text-xs font-bold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'analytics' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Analytics Dashboard
        </button>
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'catalog' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Database Catalog ({mediaItems.length})
        </button>
      </div>

      {/* 1. Analytics tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {/* Info blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-zinc-500">
                <span className="text-[10px] uppercase font-bold tracking-wider">Total Revenue</span>
                <DollarSign className="w-4 h-4 text-brand-purple" />
              </div>
              <p className="text-2xl font-black text-white">{analyticsData.revenue}</p>
              <span className="text-[9px] text-emerald-400 font-bold">{analyticsData.growth} Monthly Growth</span>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-zinc-500">
                <span className="text-[10px] uppercase font-bold tracking-wider">Active Users</span>
                <Users className="w-4 h-4 text-brand-teal-light" />
              </div>
              <p className="text-2xl font-black text-white">{analyticsData.users}</p>
              <span className="text-[9px] text-emerald-400 font-bold">+8.9% Daily active logs</span>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-zinc-500">
                <span className="text-[10px] uppercase font-bold tracking-wider">Video Views</span>
                <Video className="w-4.5 h-4.5 text-zinc-400" />
              </div>
              <p className="text-2xl font-black text-white">{analyticsData.views}</p>
              <span className="text-[9px] text-zinc-500">Across smart-TVs and web app</span>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-brand-teal/20 bg-brand-teal/5 space-y-2">
              <div className="flex justify-between items-center text-brand-teal-light">
                <span className="text-[10px] uppercase font-bold tracking-wider">Server Status</span>
                <Check className="w-4 h-4" />
              </div>
              <p className="text-2xl font-black text-white">99.98%</p>
              <span className="text-[9px] text-zinc-500">All CDN clusters operational</span>
            </div>
          </div>

          {/* Bar Chart graph */}
          <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
              <BarChart3 className="w-4.5 h-4.5" /> Traffic analytics (Active Sessions / month)
            </h3>
            
            <div className="h-64 flex items-end justify-between gap-3 pt-6 border-b border-white/5 px-2">
              {analyticsData.monthlyTraffic.map((value, idx) => {
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
                const heightPercentage = Math.floor((value / 120) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2.5 h-full justify-end">
                    <div className="text-[10px] font-bold text-zinc-500">{value}K</div>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercentage}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="w-full bg-gradient-to-t from-brand-purple to-brand-teal rounded-t-lg shadow-lg max-w-[40px]"
                    />
                    <div className="text-[10px] font-semibold text-zinc-500">{months[idx]}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. Catalog tab */}
      {activeTab === 'catalog' && (
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-zinc-400 font-bold uppercase text-[10px]">
                  <th className="p-4">Title</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Release</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Runtime</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mediaItems.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-bold text-white flex items-center gap-3">
                      <img src={item.thumbnail} alt={item.title} className="w-12 h-8 object-cover rounded" />
                      <span className="truncate max-w-[200px]">{item.title}</span>
                    </td>
                    <td className="p-4 capitalize text-zinc-400 font-semibold">{item.type}</td>
                    <td className="p-4 text-zinc-500 font-medium">{item.releaseYear}</td>
                    <td className="p-4 text-brand-gold font-bold">★ {item.rating}</td>
                    <td className="p-4 text-zinc-400">{item.runtime}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleOpenEdit(item.id)}
                          className="p-1.5 rounded bg-white/5 text-zinc-400 hover:text-white"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.title)}
                          className="p-1.5 rounded bg-brand-red/10 text-brand-red hover:bg-brand-red/20"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form Editor Modal */}
      <AnimatePresence>
        {editorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl glass-panel border border-white/10 p-6 rounded-2xl shadow-2xl relative my-8"
            >
              <button 
                onClick={() => setEditorOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" /> {editTargetId ? 'Edit Media Source' : 'Upload New Media'}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Configure global catalog streaming index data.</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Inception"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 outline-none"
                    />
                  </div>

                  {/* Type */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Stream Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-3 text-sm text-white focus:border-brand-purple/50 outline-none"
                    >
                      <option value="movie" className="bg-obsidian-900">Movie</option>
                      <option value="show" className="bg-obsidian-900">TV Show</option>
                      <option value="series" className="bg-obsidian-900">Web Series</option>
                      <option value="sport" className="bg-obsidian-900">Sports Event</option>
                      <option value="livetv" className="bg-obsidian-900">Live TV Channel</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Description Overview</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Enter short description plot..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-brand-purple/50 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Rating */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">IMDb Rating</label>
                    <input
                      type="number"
                      step={0.1}
                      min={1}
                      max={10}
                      required
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 outline-none"
                    />
                  </div>

                  {/* Release Year */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Release Year</label>
                    <input
                      type="number"
                      required
                      value={releaseYear}
                      onChange={(e) => setReleaseYear(Number(e.target.value))}
                      className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 outline-none"
                    />
                  </div>

                  {/* Runtime */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Runtime duration</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2h 15m"
                      value={runtime}
                      onChange={(e) => setRuntime(e.target.value)}
                      className="w-full h-11 bg-white/5 border border-white/10 rounded-lg px-4 text-sm text-white focus:border-brand-purple/50 outline-none"
                    />
                  </div>
                </div>

                {/* Categories Checkboxes */}
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Assign Categories</label>
                  <div className="flex flex-wrap gap-2 py-1">
                    {categoriesList.map(cat => {
                      const selected = categories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                            selected 
                              ? 'border-brand-teal bg-brand-teal text-white' 
                              : 'border-white/10 bg-white/5 text-zinc-400'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Subtitle assets & URLs */}
                <div className="space-y-4 pt-2 border-t border-white/5">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Thumbnail Poster URL</label>
                    <input
                      type="text"
                      value={thumbnail}
                      onChange={(e) => setThumbnail(e.target.value)}
                      className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Cinematic Backdrop Banner URL</label>
                    <input
                      type="text"
                      value={banner}
                      onChange={(e) => setBanner(e.target.value)}
                      className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Stream Video Source URL</label>
                    <input
                      type="text"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-11 bg-gradient-to-r from-brand-purple to-brand-teal text-white font-bold rounded-lg text-xs hover:brightness-110 transition-all flex items-center justify-center gap-1"
                >
                  {editTargetId ? 'Save Changes' : 'Publish to Catalog'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
