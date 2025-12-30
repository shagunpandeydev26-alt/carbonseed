import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export const InvestorCTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Fade in for CTA section
  const ctaOpacity = progress > 0 ? Math.min(1, progress * 2) : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#0d0a07] via-[#050302] to-[#0d0a07] overflow-hidden section-container"
    >
      {/* Subtle background animation */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            linear-gradient(
              ${progress * 45}deg,
              transparent 0%,
              rgba(38, 92, 50, 0.15) 50%,
              transparent 100%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Main heading */}
        <div
          className="w-full text-center transition-all duration-700"
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${(1 - ctaOpacity) * 40}px)`,
          }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Carbonseed Is Not A Dashboard.
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-400 leading-tight">
            It Is An Intelligence Layer For Industrial Heat.
          </h2>
        </div>

        {/* Value propositions */}
        <div
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8"
          style={{
            opacity: ctaOpacity > 0.5 ? (ctaOpacity - 0.5) * 2 : 0,
          }}
        >
          <div className="p-6 md:p-8 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] hover:border-amber-400 transition-colors duration-300">
            <div className="text-3xl mb-4">🔬</div>
            <h3 className="text-xl font-bold text-white mb-3">
              Physics-Based Control
            </h3>
            <p className="text-[#888888] leading-relaxed">
              Not machine learning. Not heuristics. Pure energy balance, mass
              flow, and combustion thermodynamics. Designed for industrial
              seriousness.
            </p>
          </div>

          <div className="p-6 md:p-8 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] hover:border-industrial-green transition-colors duration-300">
            <div className="text-3xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-3">
              Aligned Economics
            </h3>
            <p className="text-[#888888] leading-relaxed">
              We earn only when you save. Revenue share on verified fuel cost
              reductions. Your wins are our wins.
            </p>
          </div>

          <div className="p-6 md:p-8 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] hover:border-industrial-blue transition-colors duration-300">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-white mb-3">
              Transparent Metrics
            </h3>
            <p className="text-[#888888] leading-relaxed">
              Real-time thermal performance. CO₂ calculated from physics.
              Savings verified against baseline. No black box.
            </p>
          </div>

          <div className="p-6 md:p-8 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] hover:border-industrial-green transition-colors duration-300">
            <div className="text-3xl mb-4">🌍</div>
            <h3 className="text-xl font-bold text-white mb-3">
              Climate Impact
            </h3>
            <p className="text-[#888888] leading-relaxed">
              Scale matters. One facility. A region. Global industrial
              transformation. Real emissions reductions.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px bg-gradient-to-r from-transparent via-[#333333] to-transparent mt-8"
          style={{
            opacity: ctaOpacity > 0.6 ? 1 : 0,
          }}
        />

        {/* CTA Buttons */}
        <div
          className="w-full flex flex-col md:flex-row gap-4 md:gap-6 mt-8 justify-center"
          style={{
            opacity: ctaOpacity > 0.7 ? (ctaOpacity - 0.7) * 5 : 0,
            transform: `translateY(${Math.max(0, 1 - ctaOpacity) * 20}px)`,
            transition: "opacity 0.3s, transform 0.3s",
          }}
        >
          {/* Primary CTA */}
          <button
            className="px-8 py-4 md:px-10 md:py-5 bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-lg hover:from-amber-300 hover:to-amber-400 transition-all duration-300 rounded-sm shadow-lg hover:shadow-xl active:scale-95"
            onClick={() => {
              // Smooth scroll to contact form or schedule call
              alert(
                "Schedule Pilot - Integration with contact form coming soon",
              );
            }}
          >
            Schedule Pilot
          </button>

          {/* Secondary CTA */}
          <button
            className="px-8 py-4 md:px-10 md:py-5 border-2 border-industrial-blue text-industrial-blue font-bold text-lg hover:bg-industrial-blue hover:text-black transition-all duration-300 rounded-sm"
            onClick={() => {
              // Open technical deck
              alert("View Technical Deck - PDF download coming soon");
            }}
          >
            View Technical Deck
          </button>
        </div>

        {/* Supporting text */}
        <div
          className="w-full max-w-2xl text-center mt-8"
          style={{
            opacity: ctaOpacity > 0.8 ? (ctaOpacity - 0.8) * 5 : 0,
          }}
        >
          <p className="text-[#888888] text-sm leading-relaxed">
            Carbonseed is built for industrial leaders who understand that
            thermal efficiency is not a feature—it's the foundation of
            next-generation industrial operations. We work with climate-focused
            investors, industrial VCs, and operations teams who recognize that
            physics-based intelligence drives real returns.
          </p>
        </div>

        {/* Trust indicators */}
        <div
          className="w-full grid grid-cols-3 gap-4 md:gap-8 mt-12 pt-8 border-t border-[#333333]"
          style={{
            opacity: ctaOpacity > 0.85 ? (ctaOpacity - 0.85) * 10 : 0,
          }}
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-amber-400 mb-2">
              30%+
            </div>
            <div className="text-xs md:text-sm text-[#888888] uppercase tracking-widest">
              Fuel Savings
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-industrial-green mb-2">
              40%+
            </div>
            <div className="text-xs md:text-sm text-[#888888] uppercase tracking-widest">
              CO₂ Reduction
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-industrial-blue mb-2">
              Physics
            </div>
            <div className="text-xs md:text-sm text-[#888888] uppercase tracking-widest">
              First
            </div>
          </div>
        </div>

        {/* Final tagline */}
        <div
          className="w-full text-center mt-12 pt-8 border-t border-[#333333]"
          style={{
            opacity: ctaOpacity > 0.9 ? (ctaOpacity - 0.9) * 10 : 0,
          }}
        >
          <p className="text-lg md:text-xl text-white font-semibold mb-2">
            Thermal Efficiency Is The Next Industrial Revolution.
          </p>
          <p className="text-[#888888]">
            Carbonseed builds the operating system for it.
          </p>
        </div>

        {/* Bottom footer info */}
        <div
          className="w-full text-center mt-16 pb-8 text-xs text-[#666666]"
          style={{
            opacity: ctaOpacity > 0.95 ? 1 : 0,
          }}
        >
          <p>
            © 2024 Carbonseed. Physics-based industrial thermal intelligence.
          </p>
          <div className="flex justify-center gap-4 mt-3 text-[#555555]">
            <a href="#" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-amber-400 transition-colors">
              Terms
            </a>
            <span>•</span>
            <a href="#" className="hover:text-amber-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorCTA;
