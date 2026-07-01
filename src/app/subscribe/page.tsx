'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { upgradePlan, addNotification } from '@/store/authSlice';
import { Check, ShieldCheck, CreditCard, Landmark, Wallet, Sparkles, X, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SubscribePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  // States
  const [selectedPlan, setSelectedPlan] = useState<'Free' | 'Basic' | 'Standard' | 'Premium'>('Premium');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet' | 'netbanking'>('upi');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Card input states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardError, setCardError] = useState('');

  const plans = [
    { name: 'Free', price: '₹0', term: 'forever', resolution: 'SD 480p', screens: 1, ads: 'Contain ads', downloads: 'Disabled', dolby: 'No' },
    { name: 'Basic', price: '₹199', term: 'month', resolution: 'HD 720p', screens: 1, ads: 'Occasional ads', downloads: 'Disabled', dolby: 'No' },
    { name: 'Standard', price: '₹499', term: 'month', resolution: 'Full HD 1080p', screens: 2, ads: 'Ad-Free', downloads: 'Enabled', dolby: 'No' },
    { name: 'Premium', price: '₹649', term: 'month', resolution: '4K Ultra HD + HDR', screens: 4, ads: 'Ad-Free', downloads: 'Enabled', dolby: 'Yes' },
  ];

  const handleSelectPlan = (planName: any) => {
    setSelectedPlan(planName);
    setCheckoutOpen(true);
    setPaymentSuccess(false);
    setCardError('');
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
      setCardError('Invalid card details. Please review your input.');
      return;
    }
    setCardError('');
    executePaymentUpgrade();
  };

  const executePaymentUpgrade = () => {
    setPaymentSuccess(true);
    // Timeout mock completion
    setTimeout(() => {
      dispatch(upgradePlan(selectedPlan));
      dispatch(addNotification({
        title: 'Subscription Activated',
        message: `You are now subscribed to AetherStream ${selectedPlan} membership plan.`
      }));
      setCheckoutOpen(false);
      router.push('/profile');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#07070a] pb-20 pt-20 px-4 sm:px-12 font-sans select-none">
      
      {/* Title Header */}
      <div className="max-w-4xl mx-auto text-center space-y-3 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-[10px] text-brand-gold font-bold uppercase tracking-wider"
        >
          <Sparkles className="w-3.5 h-3.5" /> Premium Membership tiers
        </motion.div>
        
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight text-gradient">Choose the plan that fits your life.</h1>
        <p className="text-zinc-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
          Upgrade, downgrade, or cancel online anytime. Enjoy cinema standard HDR, Dolby Atmos surround acoustics, and offline features.
        </p>
      </div>

      {/* Plans Comparison Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {plans.map((p) => {
          const isCurrent = user?.plan === p.name;
          const isPremium = p.name === 'Premium';

          return (
            <div
              key={p.name}
              className={`glass-panel rounded-2xl p-6 border transition-all flex flex-col justify-between relative ${
                isPremium 
                  ? 'border-brand-purple bg-gradient-to-b from-brand-purple/10 to-transparent shadow-[0_0_25px_rgba(139,92,246,0.15)]' 
                  : 'border-white/5 bg-white/5 hover:border-white/10'
              }`}
            >
              {isPremium && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-purple text-white text-[9px] font-black uppercase tracking-wider shadow-lg">
                  Best Experience
                </span>
              )}

              {/* Top Meta */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-black text-white">{p.name}</h3>
                  <div className="flex items-baseline mt-1.5">
                    <span className="text-3xl font-black text-white">{p.price}</span>
                    <span className="text-[10px] text-zinc-500 font-semibold ml-1">/{p.term}</span>
                  </div>
                </div>

                {/* Features list */}
                <ul className="space-y-3.5 pt-4 border-t border-white/5 text-[11px] text-zinc-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-teal-light flex-shrink-0" />
                    <span>Resolution: <strong className="text-white">{p.resolution}</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-teal-light flex-shrink-0" />
                    <span>Active Screens: <strong className="text-white">{p.screens}</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-teal-light flex-shrink-0" />
                    <span>{p.ads}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-teal-light flex-shrink-0" />
                    <span>Offline Downloads: <strong className="text-white">{p.downloads}</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-teal-light flex-shrink-0" />
                    <span>Dolby Sound: <strong className="text-white">{p.dolby}</strong></span>
                  </li>
                </ul>
              </div>

              {/* Selection button */}
              <div className="pt-6 mt-6 border-t border-white/5">
                <button
                  onClick={() => handleSelectPlan(p.name as any)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                    isCurrent 
                      ? 'bg-brand-teal text-white border border-brand-teal/20 cursor-default' 
                      : isPremium 
                        ? 'bg-brand-purple hover:brightness-110 text-white' 
                        : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
                  }`}
                >
                  {isCurrent ? 'Current Plan' : `Select ${p.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout Dialog Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-panel border border-white/10 p-6 rounded-2xl shadow-2xl relative"
            >
              <button 
                onClick={() => setCheckoutOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 flex gap-3 items-center">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Secure Payment checkout</h3>
                  <p className="text-xs text-zinc-500">Upgrading account to AetherStream {selectedPlan}</p>
                </div>
              </div>

              {/* Checkout layout */}
              {!paymentSuccess ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Left Column: Tab Selectors */}
                  <div className="flex md:flex-col gap-2 border-b md:border-b-0 md:border-r border-white/5 pb-4 md:pb-0 md:pr-4">
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-left w-full transition-colors ${paymentMethod === 'upi' ? 'bg-brand-purple/20 text-brand-teal-light' : 'text-zinc-400 hover:bg-white/5'}`}
                    >
                      <QrCode className="w-4 h-4 flex-shrink-0" />
                      UPI Scan
                    </button>
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-left w-full transition-colors ${paymentMethod === 'card' ? 'bg-brand-purple/20 text-brand-teal-light' : 'text-zinc-400 hover:bg-white/5'}`}
                    >
                      <CreditCard className="w-4 h-4 flex-shrink-0" />
                      Card Entry
                    </button>
                    <button
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-left w-full transition-colors ${paymentMethod === 'netbanking' ? 'bg-brand-purple/20 text-brand-teal-light' : 'text-zinc-400 hover:bg-white/5'}`}
                    >
                      <Landmark className="w-4 h-4 flex-shrink-0" />
                      Net Banking
                    </button>
                  </div>

                  {/* Right Column: Tab View Panels */}
                  <div className="md:col-span-2">
                    
                    {/* UPI Scan */}
                    {paymentMethod === 'upi' && (
                      <div className="flex flex-col items-center justify-center text-center gap-4 py-2">
                        <div className="p-3 bg-white rounded-lg border-2 border-brand-teal shadow-md animate-pulse">
                          <img
                            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=aetherstream@upi%26pn=AetherStream%26am=649"
                            alt="Mock QR Code"
                            className="w-28 h-28"
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-white">Scan QR code using GooglePay, PhonePe, Paytm</p>
                          <p className="text-[10px] text-zinc-500 leading-normal">Scans generate virtual payment mocks. Click below to simulate scans immediately.</p>
                        </div>
                        <button
                          onClick={executePaymentUpgrade}
                          className="w-full py-2 bg-brand-purple hover:brightness-110 text-white rounded-lg text-xs font-bold"
                        >
                          Simulate QR Scan Success
                        </button>
                      </div>
                    )}

                    {/* Credit Card Form */}
                    {paymentMethod === 'card' && (
                      <form onSubmit={handleCardSubmit} className="space-y-3.5">
                        <div className="space-y-1">
                          <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Card Number</label>
                          <input
                            type="text"
                            required
                            maxLength={16}
                            placeholder="4111 2222 3333 4444"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                            className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white focus:border-brand-purple/50 outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Expiry (MM/YY)</label>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              placeholder="12/28"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white focus:border-brand-purple/50 outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">CVV</label>
                            <input
                              type="password"
                              required
                              maxLength={3}
                              placeholder="***"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                              className="w-full h-10 bg-white/5 border border-white/10 rounded-lg px-3 text-xs text-white focus:border-brand-purple/50 outline-none animate-pulse"
                            />
                          </div>
                        </div>
                        
                        {cardError && (
                          <p className="text-[10px] text-brand-red font-semibold">{cardError}</p>
                        )}

                        <button
                          type="submit"
                          className="w-full h-10 bg-brand-purple hover:brightness-110 text-white text-xs font-bold rounded-lg"
                        >
                          Submit Card Info
                        </button>
                      </form>
                    )}

                    {/* Net Banking */}
                    {paymentMethod === 'netbanking' && (
                      <div className="space-y-4 py-2">
                        <div className="space-y-1.5">
                          <p className="text-[9px] text-zinc-500 font-bold uppercase">Popular Banks</p>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-center">
                            {['SBI', 'HDFC', 'ICICI', 'Axis'].map(bank => (
                              <button
                                key={bank}
                                onClick={executePaymentUpgrade}
                                className="py-2.5 rounded-lg bg-white/5 border border-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
                              >
                                {bank} Bank
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-teal/10 border border-brand-teal/30 flex items-center justify-center text-brand-teal-light animate-bounce">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Payment Authorized</h4>
                    <p className="text-xs text-zinc-500 mt-1">Configuring profile permissions for AetherStream {selectedPlan}...</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
