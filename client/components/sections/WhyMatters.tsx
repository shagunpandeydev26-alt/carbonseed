import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export const WhyMatters = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Zoom-out effect: from factory level (scale ~1) to planet view (scale ~0.1)
  const zoomScale = Math.max(0.1, 1 - progress * 0.9);
  const planetOpacity = progress > 0.6 ? (progress - 0.6) * 2.5 : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#050302] via-[#0d0a07] to-[#1a1410] overflow-hidden section-container"
    >
      {/* Animated background stars/particles representing planet view */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: "2px",
              height: "2px",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: "rgba(200, 200, 200, 0.5)",
              opacity: planetOpacity * (Math.random() * 0.8 + 0.2),
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Central visualization with zoom effect */}
        <div className="relative w-full flex items-center justify-center my-8">
          <div
            style={{
              transform: `scale(${zoomScale})`,
              transition: "transform 0.05s linear",
              transformOrigin: "center center",
            }}
          >
            {/* Factory visualization */}
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <svg
                className="w-full h-full"
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <radialGradient id="worldGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(100, 150, 200, 0.3)" />
                    <stop offset="100%" stopColor="rgba(50, 100, 150, 0.1)" />
                  </radialGradient>
                </defs>

                {/* Factory structure */}
                {/* Main building */}
                <rect
                  x="80"
                  y="100"
                  width="240"
                  height="200"
                  fill="rgba(100, 100, 100, 0.2)"
                  stroke="rgba(150, 150, 150, 0.4)"
                  strokeWidth="2"
                />

                {/* Chimneys */}
                <rect
                  x="100"
                  y="40"
                  width="30"
                  height="60"
                  fill="rgba(80, 80, 80, 0.3)"
                  stroke="rgba(150, 150, 150, 0.4)"
                  strokeWidth="2"
                />
                <rect
                  x="185"
                  y="30"
                  width="30"
                  height="70"
                  fill="rgba(80, 80, 80, 0.3)"
                  stroke="rgba(150, 150, 150, 0.4)"
                  strokeWidth="2"
                />
                <rect
                  x="270"
                  y="45"
                  width="30"
                  height="55"
                  fill="rgba(80, 80, 80, 0.3)"
                  stroke="rgba(150, 150, 150, 0.4)"
                  strokeWidth="2"
                />

                {/* Heat indicators before optimization */}
                {progress < 0.5 && (
                  <>
                    {[0, 1, 2].map((i) => (
                      <circle
                        key={`heat-${i}`}
                        cx={115 + i * 85}
                        cy={30}
                        r={8 + Math.sin(progress * Math.PI) * 4}
                        fill="rgba(200, 100, 50, 0.4)"
                      />
                    ))}
                  </>
                )}

                {/* Controlled state indicators after optimization */}
                {progress >= 0.5 && (
                  <>
                    {[0, 1, 2].map((i) => (
                      <circle
                        key={`control-${i}`}
                        cx={115 + i * 85}
                        cy={30}
                        r={6}
                        fill="rgba(38, 92, 50, 0.6)"
                        opacity={(progress - 0.5) * 2}
                      />
                    ))}
                  </>
                )}

                {/* Windows */}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <rect
                    key={`window-${i}`}
                    x={100 + (i % 3) * 60}
                    y={130 + Math.floor(i / 3) * 50}
                    width="20"
                    height="20"
                    fill="rgba(200, 200, 200, 0.1)"
                    stroke="rgba(100, 100, 100, 0.3)"
                    strokeWidth="1"
                  />
                ))}

                {/* Surrounding landscape */}
                <ellipse
                  cx="200"
                  cy="330"
                  rx="150"
                  ry="40"
                  fill="rgba(0, 0, 0, 0.1)"
                />

                {/* City expansion (visible as zoom progresses) */}
                {zoomScale < 0.7 && (
                  <>
                    {[...Array(12)].map((_, i) => {
                      const angle = (i / 12) * Math.PI * 2;
                      const distance = 220;
                      const x = 200 + Math.cos(angle) * distance;
                      const y = 200 + Math.sin(angle) * distance;
                      return (
                        <g key={`building-${i}`} opacity={1 - zoomScale}>
                          <rect
                            x={x - 20}
                            y={y - 20}
                            width="40"
                            height="40"
                            fill="rgba(100, 100, 100, 0.15)"
                            stroke="rgba(100, 100, 100, 0.2)"
                            strokeWidth="1"
                          />
                        </g>
                      );
                    })}
                  </>
                )}
              </svg>

              {/* Planet earth overlay (appears as zooming out) */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `
                    radial-gradient(
                      circle at 30% 30%,
                      rgba(100, 150, 200, ${planetOpacity * 0.5}),
                      rgba(50, 100, 150, ${planetOpacity * 0.3}) 50%,
                      rgba(30, 60, 100, ${planetOpacity * 0.2}) 100%
                    )
                  `,
                  opacity: planetOpacity,
                  border: `2px solid rgba(100, 150, 200, ${planetOpacity * 0.4})`,
                }}
              >
                {/* Planet surface patterns */}
                {planetOpacity > 0.3 && (
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <circle
                      cx="35"
                      cy="35"
                      r="8"
                      fill="rgba(100, 150, 100, 0.3)"
                    />
                    <circle
                      cx="70"
                      cy="60"
                      r="12"
                      fill="rgba(50, 100, 50, 0.3)"
                    />
                    <path
                      d="M 20 50 Q 40 45 60 55"
                      stroke="rgba(50, 100, 50, 0.2)"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Text content with transitions */}
        <div className="w-full max-w-3xl text-center">
          {/* Title changes based on zoom level */}
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6 transition-all duration-500">
            {progress < 0.4 ? (
              <>
                A Single Factory
                <br />
                <span className="text-amber-400">Optimized</span>
              </>
            ) : progress < 0.7 ? (
              <>
                Multiply This Across
                <br />
                <span className="text-amber-400">Industrial Regions</span>
              </>
            ) : (
              <>
                Scaled Globally
                <br />
                <span className="text-industrial-green">
                  Thermal Efficiency is Climate Action
                </span>
              </>
            )}
          </h2>

          {/* Description with different focuses */}
          <p className="text-lg text-[#b0b0b0] leading-relaxed">
            {progress < 0.4
              ? "One factory with improved thermal efficiency saves thousands of tons of CO₂ annually."
              : progress < 0.7
                ? "Industrial clusters worldwide waste enough heat to power cities. Recovery is systemic change."
                : "When thermal intelligence scales globally, emissions drop. Operational costs fall. Industries thrive."}
          </p>

          {/* Impact stats - revealed progressively */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="p-6 rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] transition-all"
              style={{
                opacity: 0.3 + Math.min(1, progress * 2) * 0.7,
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">
                30%
              </div>
              <div className="text-sm text-[#888888] uppercase tracking-widest">
                Average Fuel Savings
              </div>
              <p className="text-xs text-[#666666] mt-2">
                Per optimized facility
              </p>
            </div>

            <div
              className="p-6 rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] transition-all"
              style={{
                opacity: 0.3 + Math.min(1, (progress - 0.2) * 2) * 0.7,
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-industrial-green mb-2">
                40%
              </div>
              <div className="text-sm text-[#888888] uppercase tracking-widest">
                CO₂ Reduction
              </div>
              <p className="text-xs text-[#666666] mt-2">
                Direct emissions impact
              </p>
            </div>

            <div
              className="p-6 rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] transition-all"
              style={{
                opacity: 0.3 + Math.min(1, (progress - 0.4) * 2) * 0.7,
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-industrial-blue mb-2">
                ∞
              </div>
              <div className="text-sm text-[#888888] uppercase tracking-widest">
                Scalable
              </div>
              <p className="text-xs text-[#666666] mt-2">
                Every industry, every region
              </p>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div
          className="w-full text-center pt-8 border-t border-[#333333]"
          style={{
            opacity: progress > 0.7 ? (progress - 0.7) * 5 : 0,
          }}
        >
          <p className="text-lg text-white font-semibold">
            Thermal efficiency is not a feature.
            <br />
            <span className="text-amber-400">
              It is climate action that pays.
            </span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
};

export default WhyMatters;
