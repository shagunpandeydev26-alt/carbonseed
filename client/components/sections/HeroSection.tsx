import { useState, useEffect } from 'react';

export const HeroSection = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const show = [
    progress > 0.05,
    progress > 0.35,
    progress > 0.65,
    progress > 0.85,
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302] flex items-center justify-center overflow-hidden">
      {/* Simple background gradient */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(${45 + progress * 30}deg, rgba(38, 92, 50, 0.1) 0%, transparent 50%)`
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {show[0] && (
          <div className="mb-8 transition-all duration-700" style={{opacity: show[0] ? 1 : 0}}>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8">
              Industrial Heat Is Wasted Every Second.
            </h1>
          </div>
        )}

        {show[1] && (
          <div className="mb-8 transition-all duration-700" style={{opacity: show[1] ? 1 : 0}}>
            <p className="text-2xl md:text-4xl text-[#d4d4d4]">
              That Waste Becomes Cost. That Cost Becomes Carbon.
            </p>
          </div>
        )}

        {show[2] && (
          <div className="mb-12 transition-all duration-700" style={{opacity: show[2] ? 1 : 0}}>
            <h2 className="text-4xl md:text-6xl font-black text-amber-400">
              Carbonseed Turns Heat Into Control.
            </h2>
          </div>
        )}

        {show[3] && (
          <div className="transition-all duration-700" style={{opacity: show[3] ? 1 : 0}}>
            <button className="px-8 py-4 text-lg font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded">
              Enter the System
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
