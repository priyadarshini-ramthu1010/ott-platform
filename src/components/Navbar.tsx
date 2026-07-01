'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { logout, markNotificationsRead } from '@/store/authSlice';
import { Search, Bell, Menu, X, User, LogOut, Settings, Award, Tv, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  
  const { user, activeProfile, isAuthenticated, notifications } = useSelector((state: RootState) => state.auth);
  
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchFocused(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Movies', path: '/movies' },
    { name: 'TV Shows', path: '/tv-shows' },
    { name: 'Web Series', path: '/web-series' },
    { name: 'Live TV', path: '/live-tv' },
    { name: 'Sports', path: '/sports' },
    { name: 'Kids', path: '/kids' },
    { name: 'My List', path: '/my-list' },
  ];

  // If user is kids profile, filter navbar links to family friendly
  const filteredNavLinks = activeProfile?.isKids 
    ? navLinks.filter(link => ['Home', 'Kids', 'My List'].includes(link.name)) 
    : navLinks;

  // Don't show full navigation if not authenticated or if on profile selection, watch player, login/signup
  const showFullNav = isAuthenticated && 
    pathname !== '/' && 
    pathname !== '/login' && 
    pathname !== '/signup' && 
    pathname !== '/profile' && 
    !pathname.startsWith('/watch/');

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled || mobileMenuOpen ? 'bg-obsidian-950/95 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          
          {/* Logo & Main Nav */}
          <div className="flex items-center gap-8">
            <Link href={isAuthenticated ? "/home" : "/"} className="flex items-center gap-2 group">
              <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-brand-purple to-brand-teal bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
                AETHER<span className="text-white">STREAM</span>
              </span>
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="w-2.5 h-2.5 rounded-full bg-brand-teal-light shadow-[0_0_10px_rgba(45,212,191,0.8)]"
              />
            </Link>

            {showFullNav && (
              <div className="hidden md:flex items-center gap-6">
                {filteredNavLinks.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      href={link.path}
                      className={`text-sm font-medium transition-all duration-300 relative ${
                        isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="navIndicator"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-teal"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            
            {showFullNav && (
              <>
                {/* Search Bar */}
                <form onSubmit={handleSearchSubmit} className="relative hidden sm:flex items-center">
                  <motion.div 
                    animate={{ width: searchFocused ? 240 : 36 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="flex items-center h-9 px-3 rounded-full border border-white/10 bg-white/5 focus-within:border-brand-purple/50 focus-within:bg-white/10"
                  >
                    <Search className="w-4.5 h-4.5 text-zinc-400 cursor-pointer" onClick={() => setSearchFocused(!searchFocused)} />
                    <input
                      type="text"
                      placeholder="Titles, people, genres..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => {
                        if (!searchQuery) setSearchFocused(false);
                      }}
                      className="w-full bg-transparent border-none text-xs text-white placeholder-zinc-500 focus:ring-0 ml-2 outline-none"
                    />
                  </motion.div>
                </form>

                {/* Mobile Search Icon */}
                <Link href="/search" className="sm:hidden p-1.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white">
                  <Search className="w-5 h-5" />
                </Link>

                {/* Notifications */}
                <div className="relative" ref={notificationsRef}>
                  <button
                    onClick={() => {
                      setNotificationsOpen(!notificationsOpen);
                      if (!notificationsOpen) dispatch(markNotificationsRead());
                    }}
                    className="p-1.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors relative"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadNotifications > 0 && (
                      <span className="absolute top-0 right-0 w-4 h-4 bg-brand-red text-[10px] font-bold rounded-full flex items-center justify-center text-white scale-90">
                        {unreadNotifications}
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {notificationsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="absolute right-0 mt-3 w-80 glass-panel rounded-xl shadow-2xl p-4 overflow-hidden border border-white/10"
                      >
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-brand-gold" /> Notifications
                          </h4>
                          <span className="text-xs text-zinc-500">Unread ({unreadNotifications})</span>
                        </div>
                        <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
                          {notifications.map((notif) => (
                            <div key={notif.id} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                              <h5 className="text-xs font-semibold text-zinc-200">{notif.title}</h5>
                              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{notif.message}</p>
                              <span className="text-[9px] text-zinc-500 mt-1 block">{notif.time}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Selector Menu */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <img
                      src={activeProfile?.avatar}
                      alt={activeProfile?.name}
                      className="w-8 h-8 rounded-md object-cover border border-white/20 hover:border-brand-purple transition-colors cursor-pointer"
                    />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-56 glass-panel rounded-xl shadow-2xl overflow-hidden border border-white/10 p-1.5"
                      >
                        <div className="px-3 py-2 border-b border-white/5 mb-1.5">
                          <p className="text-xs text-zinc-400">Signed in as</p>
                          <p className="text-sm font-bold text-white truncate">{user?.email}</p>
                          <span className="inline-block px-1.5 py-0.5 bg-brand-purple/20 text-brand-teal-light border border-brand-teal/30 rounded text-[10px] font-semibold mt-1">
                            {user?.plan} Member
                          </span>
                        </div>
                        
                        <div className="space-y-0.5">
                          <Link
                            href="/profile"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                          >
                            <User className="w-4 h-4 text-brand-purple" />
                            Manage Profiles
                          </Link>
                          
                          {user && user.plan === 'Free' && (
                            <Link
                              href="/subscribe"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-brand-gold hover:bg-brand-gold/10 transition-colors"
                            >
                              <Award className="w-4 h-4" />
                              Upgrade Account
                            </Link>
                          )}
                          
                          {activeProfile && !activeProfile.isKids && (
                            <Link
                              href="/admin"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                            >
                              <Tv className="w-4 h-4 text-brand-teal-light" />
                              Admin Dashboard
                            </Link>
                          )}

                          <Link
                            href="/settings"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                          >
                            <Settings className="w-4 h-4 text-zinc-400" />
                            Account Settings
                          </Link>

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-brand-red hover:bg-brand-red/10 transition-colors text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            Log Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}

            {!isAuthenticated && pathname !== '/login' && pathname !== '/signup' && (
              <Link
                href="/login"
                className="px-4 py-1.5 text-xs font-semibold rounded-full bg-white text-black hover:bg-white/90 transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger menu */}
            {showFullNav && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && showFullNav && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-obsidian-950 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {filteredNavLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive ? 'bg-brand-purple/20 text-white border-l-2 border-brand-purple' : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
