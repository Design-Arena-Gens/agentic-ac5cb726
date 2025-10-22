'use client';

import { useRouter } from 'next/navigation';
import { Check, Zap } from 'lucide-react';

export default function Pricing() {
  const router = useRouter();

  const handlePurchase = (plan: string) => {
    localStorage.setItem('selectedPlan', plan);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black opacity-90"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 top-1/4 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 bottom-1/4 right-1/4 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-5xl w-full space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-white">Buy Your Freedom</h1>
          <p className="text-xl text-gray-300">Choose the plan that will change your life</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full">
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-orange-500 font-semibold">50% OFF for first 100 users only</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="card-dark p-8 space-y-6 hover:scale-105 transition-transform">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Freedom Starter</h3>
              <p className="text-gray-400">For those ready to begin</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">₹599</span>
                <span className="text-gray-500 line-through">₹1199</span>
              </div>
              <p className="text-sm text-gray-400">One-time payment</p>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Track one addiction</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Daily streak counter</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Progress statistics</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Motivational notifications</span>
              </li>
            </ul>

            <button
              onClick={() => handlePurchase('starter')}
              className="w-full px-6 py-4 bg-white/10 border border-orange-500 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors"
            >
              Start Your Journey
            </button>
          </div>

          <div className="card-dark p-8 space-y-6 border-2 border-orange-500 hover:scale-105 transition-transform relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="px-4 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold rounded-full">
                MOST POPULAR
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Total Control</h3>
              <p className="text-gray-400">For complete transformation</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">₹2,999</span>
                <span className="text-gray-500 line-through">₹5,999</span>
              </div>
              <p className="text-sm text-gray-400">One-time payment</p>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Track unlimited addictions</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Advanced analytics & insights</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Accountability partner system</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Custom notification schedules</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Relapse prevention tools</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Priority support</span>
              </li>
            </ul>

            <button
              onClick={() => handlePurchase('premium')}
              className="btn-primary w-full text-lg py-4"
            >
              Unlock My Freedom
            </button>
          </div>
        </div>

        <div className="text-center space-y-4">
          <p className="text-gray-400 text-sm">
            "The best time to quit was yesterday. The second best time is now."
          </p>
          <p className="text-gray-500 text-xs">
            Secure payment powered by Razorpay • 100% money-back guarantee if you don't see results
          </p>
        </div>
      </div>
    </div>
  );
}
