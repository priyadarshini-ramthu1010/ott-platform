'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { signup } from '@/store/authSlice';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, User } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; terms?: string }>({});

  const validate = () => {
    const tempErrors: typeof errors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required.';
    }
    
    if (!email) {
      tempErrors.email = 'Email address is required.';
    } else if (!email.includes('@')) {
      tempErrors.email = 'Invalid email address format.';
    }
    
    if (!password) {
      tempErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters.';
    }

    if (!agreeTerms) {
      tempErrors.terms = 'You must agree to the Terms of Service.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      dispatch(signup({ email }));
      router.push('/subscribe'); // Route new users to plans checkout first!
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07070a] flex items-center justify-center px-4 font-sans">
      
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-radial-glow opacity-60 z-0 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] bg-brand-teal/10 rounded-full blur-[120px] -bottom-96 -right-96 z-0" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-black tracking-widest bg-gradient-to-r from-brand-purple to-brand-teal bg-clip-text text-transparent">
            AETHERSTREAM
          </Link>
          <h2 className="text-lg font-bold text-white mt-3">Create your account</h2>
          <p className="text-xs text-zinc-500 mt-1">Start your 7-day premium free trial.</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          
          {/* Name input */}
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold ml-1">Full Name</label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-zinc-500 absolute left-3" />
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-purple/50 focus:bg-white/10 rounded-lg pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all"
              />
            </div>
            {errors.name && (
              <span className="text-[10px] text-brand-red font-semibold ml-1">{errors.name}</span>
            )}
          </div>

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold ml-1">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3" />
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-purple/50 focus:bg-white/10 rounded-lg pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all"
              />
            </div>
            {errors.email && (
              <span className="text-[10px] text-brand-red font-semibold ml-1">{errors.email}</span>
            )}
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 font-semibold ml-1">Password</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-purple/50 focus:bg-white/10 rounded-lg pl-10 pr-10 text-sm text-white placeholder-zinc-500 outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-zinc-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <span className="text-[10px] text-brand-red font-semibold ml-1">{errors.password}</span>
            )}
          </div>

          {/* Terms checkbox */}
          <div className="space-y-1 py-1">
            <div className="flex items-start gap-2 px-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded bg-white/5 border-white/10 text-brand-purple focus:ring-0 cursor-pointer mt-0.5"
              />
              <label htmlFor="terms" className="text-[11px] text-zinc-400 cursor-pointer select-none leading-relaxed">
                I agree to the{' '}
                <span className="text-brand-purple hover:underline">Terms of Service</span> and{' '}
                <span className="text-brand-purple hover:underline">Privacy Policy</span>.
              </label>
            </div>
            {errors.terms && (
              <span className="text-[10px] text-brand-red font-semibold ml-1 block">{errors.terms}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full h-11 bg-gradient-to-r from-brand-purple to-brand-purple-dark text-white rounded-lg text-sm font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all mt-2"
          >
            Start Membership
          </button>
        </form>

        <div className="text-center mt-6 pt-4 border-t border-white/5">
          <p className="text-xs text-zinc-500">
            Already have an account?{' '}
            <Link href="/login" className="text-brand-teal-light font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
