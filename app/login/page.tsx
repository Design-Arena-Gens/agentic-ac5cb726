'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Mail } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePhoneLogin = () => {
    if (phoneNumber.length >= 10) {
      router.push('/survey');
    }
  };

  const handleGoogleLogin = () => {
    router.push('/survey');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black opacity-90"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 top-1/4 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 bottom-1/4 right-1/4 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-md w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-white">Commit</h1>
          <p className="text-xl text-gray-300">Your journey to freedom starts here</p>
          <p className="text-sm text-gray-400 italic">"The chains of habit are too weak to be felt until they are too strong to be broken."</p>
        </div>

        <div className="card-dark p-8 space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-300">Phone Number</label>
            <div className="flex gap-3">
              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="flex-1 px-4 py-3 bg-black/40 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <button
              onClick={handlePhoneLogin}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Continue with Phone
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-purple-950/60 text-gray-400">OR</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full px-4 py-3 bg-white text-black rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Continue with Google
          </button>
        </div>

        <p className="text-center text-xs text-gray-500">
          By continuing, you agree to take control of your life and commit to change.
        </p>
      </div>
    </div>
  );
}
