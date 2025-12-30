import { useEffect, useRef, useState } from 'react';

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [visibleTexts, setVisibleTexts] = useState<number[]>([0]);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? window.scrollY / docHeight : 0;
      setProgress(Math.max(0, Math.min(1, scrollPercent)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const visible = [];
    if (progress > 0.05) visible.push(0);
    if (progress > 0.35) visible.push(1);
    if (progress > 0.65) visible.push(2);
    if (progress > 0.85) visible.push(3);
    setVisibleTexts(visible);
  }, [progress]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden sticky top-0"
      style={{
        height: '100vh',
        zIndex: 10,
      }}
    >
      {/* Background with animated heat lines */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302]">
        {/* Animated heat gradient background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              linear-gradient(
                ${45 + progress * 30}deg,
                transparent 0%,
                rgba(38, 92, 50, 0.1) 20%,
                transparent 40%
              ),
              linear-gradient(
                ${135 - progress * 30}deg,
                transparent 0%,
                rgba(200, 100, 50, 0.1) 30%,
                transparent 60%
              )
            `,
            animation: `heat-flow ${8 + progress * 4}s ease-in-out infinite`,
          }}
        />

        {/* SVG Heat lines pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1200 800"
        >
          <defs>
            <linearGradient id="heatGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(38, 92, 50)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="rgb(200, 100, 50)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="heatGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(200, 100, 50)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="rgb(38, 92, 50)" stopOpacity={0} />
            </linearGradient>
            <filter id="heatBlur">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            </filter>
          </defs>

          {/* Flowing heat lines */}
          <path
            d="M 0 200 Q 300 150 600 200 T 1200 200"
            stroke="url(#heatGradient1)"
            strokeWidth="3"
            fill="none"
            filter="url(#heatBlur)"
            style={{
              opacity: 0.4 + progress * 0.2,
              transform: `translateY(${progress * 30}px)`,
            }}
          />
          <path
            d="M 0 400 Q 300 450 600 400 T 1200 400"
            stroke="url(#heatGradient2)"
            strokeWidth="3"
            fill="none"
            filter="url(#heatBlur)"
            style={{
              opacity: 0.4 + progress * 0.2,
              transform: `translateY(${-progress * 30}px)`,
            }}
          />
          <path
            d="M 0 600 Q 200 550 400 600 Q 800 650 1200 600"
            stroke="url(#heatGradient1)"
            strokeWidth="2"
            fill="none"
            filter="url(#heatBlur)"
            style={{
              opacity: 0.3 + progress * 0.15,
              transform: `translateY(${progress * 20}px)`,
            }}
          />
        </svg>

        {/* Subtle thermal grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(200, 100, 50, 0.05) 25%, rgba(200, 100, 50, 0.05) 26%, transparent 27%, transparent 74%, rgba(200, 100, 50, 0.05) 75%, rgba(200, 100, 50, 0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(200, 100, 50, 0.05) 25%, rgba(200, 100, 50, 0.05) 26%, transparent 27%, transparent 74%, rgba(200, 100, 50, 0.05) 75%, rgba(200, 100, 50, 0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 md:px-8 text-center">
        {/* Text 1 */}
        <div
          className="transition-all duration-700 ease-out"
          style={{
            opacity: visibleTexts.includes(0) ? 1 : 0,
            transform: visibleTexts.includes(0)
              ? 'translateY(0) scale(1)'
              : 'translateY(20px) scale(0.95)',
            pointerEvents: visibleTexts.includes(0) ? 'auto' : 'none',
          }}
        >
          <h1 className="text-5xl md:text-7xl font-black leading-tight text-white mb-8">
            Industrial Heat Is Wasted Every Second.
          </h1>
        </div>

        {/* Text 2 */}
        <div
          className="transition-all duration-700 ease-out"
          style={{
            opacity: visibleTexts.includes(1) ? 1 : 0,
            transform: visibleTexts.includes(1)
              ? 'translateY(0) scale(1)'
              : 'translateY(20px) scale(0.95)',
            pointerEvents: visibleTexts.includes(1) ? 'auto' : 'none',
          }}
        >
          <p className="text-2xl md:text-4xl leading-relaxed text-[#d4d4d4] mb-12">
            That Waste Becomes Cost.
            <br />
            That Cost Becomes Carbon.
          </p>
        </div>

        {/* Text 3 */}
        <div
          className="transition-all duration-700 ease-out"
          style={{
            opacity: visibleTexts.includes(2) ? 1 : 0,
            transform: visibleTexts.includes(2)
              ? 'translateY(0) scale(1)'
              : 'translateY(20px) scale(0.95)',
            pointerEvents: visibleTexts.includes(2) ? 'auto' : 'none',
          }}
        >
          <h2 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent leading-tight mb-16">
            Carbonseed Turns Heat Into Control.
          </h2>
        </div>

        {/* CTA */}
        <div
          className="transition-all duration-700 ease-out"
          style={{
            opacity: visibleTexts.includes(3) ? 1 : 0,
            transform: visibleTexts.includes(3)
              ? 'translateY(0) scale(1)'
              : 'translateY(20px) scale(0.95)',
            pointerEvents: visibleTexts.includes(3) ? 'auto' : 'none',
          }}
        >
          <button
            className="px-8 py-4 md:px-12 md:py-5 text-lg md:text-xl font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors duration-300 rounded-sm"
            onClick={() => {
              const nextSection = containerRef.current?.nextElementSibling;
              nextSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Enter the System
          </button>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div
          className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2"
          style={{
            opacity: 0.5 + (1 - progress) * 0.5,
          }}
        >
          <div
            className="w-1 h-2 bg-white rounded-full"
            style={{
              animation: 'scroll-pulse 2s infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes heat-flow {
          0%, 100% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 100% 100%;
          }
        }

        @keyframes scroll-pulse {
          0%, 100% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            transform: translateY(6px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;
