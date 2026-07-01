'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { login } from '@/store/authSlice';
import { Play, Shield, Tv, Laptop, Sparkles, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [emailInput, setEmailInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "What is AetherStream?", a: "AetherStream is a next-generation entertainment provider offering an extensive catalog of blockbuster movies, popular TV shows, original web series, live broadcast channels, and sports networks directly to your devices in crystal clear 4K HDR quality." },
    { q: "How much does AetherStream cost?", a: "We offer plans suited to every budget, beginning with a Free plan (ad-supported) up to our Premium plan (4K UHD, HDR, 4 simultaneous screens, ad-free) for ₹649/month. There are no contracts or hidden fees—you can cancel online anytime." },
    { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your AetherStream account to watch instantly on the web at aetherstream.com, or install our app on smart TVs, game consoles, tablets, smartphones, and streaming players." },
    { q: "How do I configure Parental Controls?", a: "Each account supports up to 5 individual profiles. You can create specialized Kids profiles with content filters, or lock adult profiles with a secure 4-digit PIN in the Account Settings panel." },
    { q: "Is there a contract or cancellation fee?", a: "No. AetherStream is completely flexible. You pay month-to-month, and you can upgrade, downgrade, or cancel your subscription at any time without any cancellation fees." }
  ];

  const handleStartWatching = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    dispatch(login({ email: emailInput }));
    router.push('/profile');
  };

  const handleFaqToggle = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="relative min-h-screen bg-[#07070a] text-white flex flex-col font-sans overflow-x-hidden">
      
      {/* Cinematic Banner Video Loop / Background Image */}
      <div className="absolute inset-0 h-[85vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&auto=format&fit=crop&q=80"
          alt="Cinematic background"
          className="w-full h-full object-cover opacity-25 filter blur-xs"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/80 to-[#07070a]/40" />
      </div>

      {/* Main Hero Header */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-24 text-center flex flex-col items-center flex-grow justify-center">
        
        {/* Animated Feature Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/35 text-xs text-brand-teal-light font-medium tracking-wide mb-6 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
          Introducing AetherStream Original Series
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black tracking-tight leading-tight max-w-4xl text-gradient"
        >
          Unlimited movies, TV shows, and live sports.
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-sm sm:text-lg mt-4 max-w-2xl leading-relaxed"
        >
          Stream in gorgeous 4K HDR quality with Dolby Atmos sound. Cancel anytime. Start watching immediately.
        </motion.p>

        {/* Instant Access Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleStartWatching}
          className="w-full max-w-xl mt-8 flex flex-col sm:flex-row gap-3 relative"
        >
          <div className="flex-1 relative">
            <input
              type="email"
              placeholder="Enter your email address"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full h-12 px-4 rounded-full border border-white/10 bg-white/5 focus:border-brand-purple/50 focus:bg-white/10 outline-none text-sm placeholder-zinc-500 transition-all text-white"
            />
            {errorMsg && (
              <span className="absolute -bottom-5 left-4 text-[10px] text-brand-red font-semibold">{errorMsg}</span>
            )}
          </div>
          <button
            type="submit"
            className="h-12 px-6 bg-gradient-to-r from-brand-purple to-brand-purple-dark text-white rounded-full font-bold text-sm shadow-[0_4px_20px_rgba(139,92,246,0.4)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            Get Started
            <Play className="w-3.5 h-3.5 fill-current" />
          </button>
        </motion.form>
      </div>

      {/* Feature Grid Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/20">
              <Tv className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Watch on your Smart TV</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Available on Apple TV, Chromecast, Xbox, Playstation, FireTV, and major Android-based smart television sets.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-2xl flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal-light border border-brand-teal/20">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Download & Watch Offline</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Save your cellular data bandwidth. Download full web seasons or movies offline on Apple iOS and Android devices.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold border border-brand-gold/20">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Safe Kids Profiles</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Send children on space cartoon adventures in a child-protected, age-filtered interface secured with a profile PIN lock.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-10">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="glass-panel border border-white/5 rounded-xl overflow-hidden">
                <button
                  onClick={() => handleFaqToggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-white hover:bg-white/5 transition-colors focus:outline-none"
                >
                  {faq.q}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-zinc-400" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="p-5 pt-0 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
      
    </div>
  );
}
