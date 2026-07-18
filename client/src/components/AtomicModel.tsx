import { useEffect, useRef } from 'react';

const LANGUAGES = [
  { name: 'JavaScript', short: 'JS' },
  { name: 'TypeScript', short: 'TS' },
  { name: 'React', short: 'JSX' },
  { name: 'Python', short: 'PY' },
  { name: 'Node.js', short: 'NODE' },
  { name: 'CSS', short: 'CSS' },
];

export default function AtomicModel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Rotate the container
    let rotation = 0;
    const interval = setInterval(() => {
      rotation += 2;
      container.style.transform = `rotateZ(${rotation}deg)`;
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Calculate positions for items in a circle
  const radius = 80;
  const angleSlice = (360 / LANGUAGES.length) * (Math.PI / 180);

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Outer Ring */}
      <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-pulse" />
      <div className="absolute inset-8 rounded-full border border-cyan-400/20" />
      <div className="absolute inset-16 rounded-full border border-cyan-400/10" />

      {/* Center Nucleus */}
      <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-400/50 flex items-center justify-center z-20">
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-900">⚛</div>
          <p className="text-xs font-semibold text-slate-900 mt-1">TECH</p>
        </div>
      </div>

      {/* Rotating Orbits Container */}
      <div ref={containerRef} className="absolute inset-0 will-change-transform">
        {LANGUAGES.map((lang, index) => {
          const angle = angleSlice * index;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div
              key={lang.short}
              className="absolute w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/50 flex items-center justify-center shadow-lg shadow-cyan-400/20 hover:shadow-cyan-400/40 transition-all duration-300 hover:scale-110 cursor-pointer group"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                zIndex: 10,
              }}
            >
              <div className="text-center">
                <p className="text-xs font-bold text-cyan-300 group-hover:text-cyan-200 transition-colors">
                  {lang.short}
                </p>
                <p className="text-[10px] text-cyan-400/60 group-hover:text-cyan-400/100 transition-colors">
                  {lang.name}
                </p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-md group-hover:bg-cyan-400/20 transition-all duration-300" />
            </div>
          );
        })}
      </div>

      {/* Electron Paths */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 320"
      >
        {/* Orbit paths */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          fill="none"
          stroke="url(#orbitGradient)"
          strokeWidth="1"
          strokeDasharray="5,5"
          opacity="0.3"
        />
        <circle
          cx="160"
          cy="160"
          r={radius * 0.7}
          fill="none"
          stroke="url(#orbitGradient)"
          strokeWidth="1"
          strokeDasharray="5,5"
          opacity="0.2"
        />

        <defs>
          <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated Electrons */}
      <div className="absolute inset-0">
        {[0, 120, 240].map((offset) => (
          <div
            key={offset}
            className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/80"
            style={{
              left: '50%',
              top: '50%',
              animation: `orbit 8s linear infinite`,
              animationDelay: `${offset / 360 * 8}s`,
              transformOrigin: `0 0`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes orbit {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) translateX(${radius}px) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) translateX(${radius}px) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
}
