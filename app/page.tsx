'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      text: "Every habit is a cage.",
      subtext: "You think you're free, but you're trapped."
    },
    {
      text: "If you don't quit today, you'll regret it forever.",
      subtext: "Time doesn't wait. Neither should you."
    },
    {
      text: "Commit app is your first step to freedom.",
      subtext: "Take control. Right now."
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black opacity-90"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 -bottom-48 -right-48 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center space-y-12">
        <div className="space-y-6 min-h-64 flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-in">
            {slides[currentSlide].text}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 animate-fade-in-delay">
            {slides[currentSlide].subtext}
          </p>
        </div>

        <div className="flex justify-center gap-3">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-12 bg-orange-500'
                  : 'w-2 bg-gray-600'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="btn-primary w-full max-w-md mx-auto flex items-center justify-center gap-2 text-lg py-4"
        >
          {currentSlide === slides.length - 1 ? "I'm ready to change" : "Continue"}
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="text-sm text-gray-500">
          Slide {currentSlide + 1} of {slides.length}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-delay {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in-delay 0.6s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
}
