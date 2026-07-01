import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-obsidian-950 border-t border-white/5 pt-16 pb-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 space-y-4">
          <Link href="/home" className="flex items-center gap-2">
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-brand-purple to-brand-teal bg-clip-text text-transparent">
              AETHERSTREAM
            </span>
          </Link>
          <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
            AetherStream is an independent next-generation premium OTT streaming provider, delivering state-of-the-art cinematic adventures, live broadcast, and original content in immersive 4K resolution.
          </p>
          <div className="flex gap-4">
            <span className="text-zinc-600 hover:text-white cursor-pointer transition-colors text-xs font-semibold">FB</span>
            <span className="text-zinc-600 hover:text-white cursor-pointer transition-colors text-xs font-semibold">TW</span>
            <span className="text-zinc-600 hover:text-white cursor-pointer transition-colors text-xs font-semibold">IG</span>
            <span className="text-zinc-600 hover:text-white cursor-pointer transition-colors text-xs font-semibold">YT</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">Explore</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li><Link href="/movies" className="hover:text-white transition-colors">Movies</Link></li>
            <li><Link href="/tv-shows" className="hover:text-white transition-colors">TV Shows</Link></li>
            <li><Link href="/web-series" className="hover:text-white transition-colors">Web Series</Link></li>
            <li><Link href="/live-tv" className="hover:text-white transition-colors">Live TV</Link></li>
            <li><Link href="/sports" className="hover:text-white transition-colors">Sports</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">Help & Support</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li><Link href="/settings" className="hover:text-white transition-colors">Account Settings</Link></li>
            <li><Link href="/subscribe" className="hover:text-white transition-colors">Subscription Plans</Link></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Help Center</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Supported Devices</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">System Status</span></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white tracking-widest uppercase">Legal</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Use</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Parental Controls</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Cookie Preferences</span></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-zinc-600">
          © {new Date().getFullYear()} AetherStream Inc. Developed with Next.js & Redux. All rights reserved.
        </p>
        <div className="flex gap-3 text-[10px] text-zinc-600">
          <span className="cursor-pointer hover:underline">Download App on iOS</span>
          <span>•</span>
          <span className="cursor-pointer hover:underline">Download App on Android</span>
        </div>
      </div>
    </footer>
  );
}
