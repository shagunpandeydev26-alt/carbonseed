import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

interface Particle {
  id: number;
  x: number;
  y: number;
  duration: number;
}

export const InvisibleProblem = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleCountRef = useRef(0);

  // Generate heat particles based on scroll progress
  useEffect(() => {
    const particleCount = Math.floor(progress * 20) + 5;

    if (particleCount > particleCountRef.current) {
      const newParticles: Particle[] = [];
      for (let i = particleCountRef.current; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: 40 + Math.random() * 20,
          y: 30 + Math.random() * 30,
          duration: 2 + Math.random() * 1,
        });
      }
      setParticles((prev) => [...prev, ...newParticles]);
      particleCountRef.current = particleCount;
    } else if (particleCount < particleCountRef.current) {
      setParticles((prev) => prev.slice(0, particleCount));
      particleCountRef.current = particleCount;
    }
  }, [progress]);

  // Calculate metrics based on scroll progress
  const fuelMeterPercent = Math.min(progress * 150, 100);
  const efficiencyPercent = Math.max(100 - progress * 80, 20);
  const heatLossPercent = progress * 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#0d0a07] via-[#050302] to-[#0d0a07] overflow-hidden section-container"
    >
      {/* Background industrial texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,.05) 2px, rgba(255,255,255,.05) 4px),
              repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,.05) 2px, rgba(255,255,255,.05) 4px)
            `,
            backgroundSize: "20px 20px",
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full h-full flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-16 px-6 md:px-8">
        {/* Boiler visualization on left */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-square">
            {/* Boiler container SVG */}
            <svg
              className="w-full h-full"
              viewBox="0 0 300 400"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient
                  id="boilerGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(100,100,100,0.4)" />
                  <stop offset="100%" stopColor="rgba(50,50,50,0.6)" />
                </linearGradient>
                <filter id="glowEffect">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Main boiler body */}
              <rect
                x="50"
                y="100"
                width="200"
                height="200"
                rx="10"
                fill="url(#boilerGrad)"
                stroke="rgba(200,200,200,0.3)"
                strokeWidth="2"
              />

              {/* Boiler pipes */}
              <line
                x1="150"
                y1="100"
                x2="150"
                y2="50"
                stroke="rgba(150,150,150,0.4)"
                strokeWidth="8"
              />
              <rect
                x="140"
                y="40"
                width="20"
                height="20"
                rx="3"
                fill="rgba(200,100,50,0.3)"
              />

              {/* Temperature indicator zones */}
              <rect
                x="60"
                y="120"
                width="180"
                height="30"
                fill="rgba(200,100,50,0.2)"
                stroke="rgba(200,100,50,0.4)"
                strokeWidth="1"
              />
              <text
                x="150"
                y="140"
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize="12"
                fontFamily="Inter"
              >
                HIGH TEMP ZONE
              </text>

              {/* Inefficiency indicator */}
              <circle
                cx="150"
                cy="200"
                r={50 + progress * 20}
                fill="none"
                stroke="rgba(200,100,50,0.3)"
                strokeWidth="2"
                opacity={progress * 0.8}
              />

              {/* Heat loss lines */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <line
                  key={angle}
                  x1="150"
                  y1="200"
                  x2={150 + 70 * Math.cos((angle * Math.PI) / 180)}
                  y2={200 + 70 * Math.sin((angle * Math.PI) / 180)}
                  stroke={`rgba(200,100,50,${progress * 0.6})`}
                  strokeWidth="1.5"
                  opacity={progress}
                />
              ))}
            </svg>

            {/* Heat particles floating up */}
            <div className="absolute inset-0 overflow-hidden">
              {particles.map((particle) => (
                <div
                  key={particle.id}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    left: `${particle.x}%`,
                    top: `${particle.y}%`,
                    backgroundColor: `rgba(200, 100, 50, ${0.8 - particle.y * 0.008})`,
                    boxShadow: `0 0 ${5 + particle.y * 0.1}px rgba(200, 100, 50, ${0.6 - particle.y * 0.006})`,
                    animation: `float-up ${particle.duration}s linear forwards`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Metrics and text on right */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          {/* Main text */}
          <div
            style={{
              opacity: 0.4 + progress * 0.6,
            }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Factories Don't See Heat Loss.
            </h2>
            <p className="text-xl md:text-2xl text-[#b0b0b0] leading-relaxed mb-4">
              They pay for it. Every single day.
            </p>
            <p className="text-lg text-[#888888] leading-relaxed">
              Invisible waste disguised as normal operating costs. No
              visibility. No control. No recovery path.
            </p>
          </div>

          {/* Metrics display */}
          <div className="space-y-6 pt-8 border-t border-[#333333]">
            {/* Heat Loss Meter */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#888888] uppercase tracking-widest">
                  Heat Loss
                </span>
                <span className="text-lg font-bold text-amber-400">
                  {heatLossPercent.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-[#1a1410] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-red-600"
                  style={{
                    width: `${heatLossPercent}%`,
                    transition: "width 0.05s linear",
                  }}
                />
              </div>
            </div>

            {/* Fuel Consumption Meter */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#888888] uppercase tracking-widest">
                  Fuel Consumption
                </span>
                <span className="text-lg font-bold text-red-500">
                  {fuelMeterPercent.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-[#1a1410] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-red-800"
                  style={{
                    width: `${fuelMeterPercent}%`,
                    transition: "width 0.05s linear",
                  }}
                />
              </div>
            </div>

            {/* Efficiency Meter */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#888888] uppercase tracking-widest">
                  System Efficiency
                </span>
                <span className="text-lg font-bold text-green-500">
                  {efficiencyPercent.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2 bg-[#1a1410] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-600 to-green-700"
                  style={{
                    width: `${efficiencyPercent}%`,
                    transition: "width 0.05s linear",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom note */}
          <div
            className="pt-6 border-t border-[#333333] text-sm text-[#666666] italic"
            style={{
              opacity: progress > 0.5 ? 0.8 : 0.3,
            }}
          >
            Industrial systems run at 60-75% thermal efficiency on average. The
            rest is lost to convection, radiation, and exhaust.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-200px) translateX(${Math.random() > 0.5 ? "" : "-"}50px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default InvisibleProblem;
