import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="flex flex-col items-center gap-4">
        {/* Animated Logo */}
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 animate-pulse-glow rounded-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-cyan-400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Upward Arrow Symbol */}
              <path
                d="M50 20L50 70M50 20L35 35M50 20L65 35"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Geometric Circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.3"
              />
            </svg>
          </div>
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <p className="text-white font-sora text-lg font-semibold">
            Crafting Your Portfolio
          </p>
          <div className="flex gap-1 justify-center mt-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
