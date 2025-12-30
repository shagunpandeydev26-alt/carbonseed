import { useState, useEffect } from 'react';

export default function Index() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full bg-background text-foreground">
      {/* Test Hero */}
      <div className="relative w-full min-h-screen bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4">Carbonseed</h1>
          <p className="text-2xl text-amber-400 mb-8">Industrial Thermal Intelligence</p>
          <p className="text-[#888888]">Scroll Y: {scrollY}</p>
        </div>
      </div>

      {/* Test spacer */}
      <div className="w-full min-h-screen bg-[#0d0a07] flex items-center justify-center">
        <h2 className="text-4xl text-white">Section 2</h2>
      </div>

      <div className="w-full min-h-screen bg-[#1a1410] flex items-center justify-center">
        <h2 className="text-4xl text-white">Section 3</h2>
      </div>
    </div>
  );
}
