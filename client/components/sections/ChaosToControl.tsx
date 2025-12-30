import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export const ChaosToControl = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Metrics that change from bad to good
  const fuelConsumption = Math.max(40, 100 - progress * 40);
  const efficiency = Math.min(100, 60 + progress * 25);
  const heatLoss = Math.max(10, 100 - progress * 65);
  const stability = Math.min(100, 30 + progress * 65);

  // Visualization progress (0 = before, 1 = after)
  const transformProgress = Math.min(1, progress * 1.2);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#050302] via-[#0d0a07] to-[#1a1410] overflow-hidden section-container"
    >
      {/* Background animation effect */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          background: `
            radial-gradient(
              ellipse at ${50 + progress * 30}% ${50 - progress * 20}%,
              rgba(200, 100, 50, 0.2) 0%,
              transparent 70%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Main heading */}
        <div className="w-full text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            <span
              style={{
                opacity: 1 - transformProgress * 0.7,
              }}
            >
              From Chaos
            </span>
            <br />
            <span
              className="text-amber-400"
              style={{
                opacity: transformProgress * 0.7 + 0.3,
              }}
            >
              To Control
            </span>
          </h2>
        </div>

        {/* Before / After visualization */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Before State */}
          <div
            style={{
              opacity: 1 - transformProgress * 0.5,
              transform: `scale(${1 - transformProgress * 0.1})`,
              transition: "opacity 0.05s ease-out, transform 0.05s ease-out",
            }}
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Before
              </h3>
              <p className="text-[#888888]">Uncontrolled thermal dynamics</p>
            </div>

            <div className="relative w-full aspect-square bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] rounded-lg p-6 md:p-8">
              {/* Chaotic flow visualization */}
              <svg
                className="w-full h-full"
                viewBox="0 0 200 200"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient
                    id="chaosGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(200,100,50,0.4)" />
                    <stop offset="100%" stopColor="rgba(200,50,50,0.6)" />
                  </linearGradient>
                </defs>

                {/* Chaotic heat paths */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M ${20 + i * 40} 0 Q ${40 + i * 40 + Math.sin(Date.now() / 500 + i) * 30} 50 ${20 + i * 40 + Math.cos(Date.now() / 400 + i) * 40} 200`}
                    stroke={`rgba(${200 + Math.random() * 20}, ${100 - Math.random() * 50}, ${50}, ${0.4 + Math.random() * 0.3})`}
                    strokeWidth="3"
                    fill="none"
                    opacity={0.6}
                  />
                ))}

                {/* Red warning zones */}
                {[0, 1, 2].map((i) => (
                  <circle
                    key={`warn-${i}`}
                    cx={50 + i * 60}
                    cy={100 + Math.sin(progress * Math.PI + i) * 30}
                    r={15}
                    fill="none"
                    stroke="rgba(200,50,50,0.5)"
                    strokeWidth="2"
                    opacity={0.6}
                  />
                ))}

                {/* Amber alert zones */}
                {[0, 1].map((i) => (
                  <circle
                    key={`alert-${i}`}
                    cx={75 + i * 50}
                    cy={50 + Math.cos(progress * Math.PI + i) * 20}
                    r={10}
                    fill="rgba(200,100,50,0.2)"
                    stroke="rgba(200,100,50,0.6)"
                    strokeWidth="1.5"
                    opacity={0.7}
                  />
                ))}
              </svg>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d0a07] to-transparent p-4 text-center">
                <span className="text-sm font-semibold text-red-500 uppercase tracking-widest">
                  Unstable
                </span>
              </div>
            </div>
          </div>

          {/* After State */}
          <div
            style={{
              opacity: transformProgress * 0.5 + 0.5,
              transform: `scale(${0.9 + transformProgress * 0.1})`,
              transition: "opacity 0.05s ease-out, transform 0.05s ease-out",
            }}
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                After
              </h3>
              <p className="text-[#888888]">Optimized thermal efficiency</p>
            </div>

            <div className="relative w-full aspect-square bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-industrial-green rounded-lg p-6 md:p-8">
              {/* Smooth controlled flow visualization */}
              <svg
                className="w-full h-full"
                viewBox="0 0 200 200"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient
                    id="controlGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(38,92,50,0.4)" />
                    <stop offset="100%" stopColor="rgba(38,92,50,0.6)" />
                  </linearGradient>
                </defs>

                {/* Smooth controlled heat paths */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M ${20 + i * 40} 0 Q ${30 + i * 40} 50 ${20 + i * 40} 200`}
                    stroke={`rgba(38,92,50,${0.5 + transformProgress * 0.3})`}
                    strokeWidth="3"
                    fill="none"
                    opacity={transformProgress * 0.8 + 0.2}
                  />
                ))}

                {/* Green stable zones */}
                {[0, 1, 2, 3].map((i) => (
                  <circle
                    key={`stable-${i}`}
                    cx={50 + i * 50}
                    cy={100}
                    r={8}
                    fill="rgba(38,92,50,0.3)"
                    stroke="rgba(38,92,50,0.8)"
                    strokeWidth="1.5"
                    opacity={transformProgress * 0.8 + 0.2}
                  />
                ))}
              </svg>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d0a07] to-transparent p-4 text-center">
                <span className="text-sm font-semibold text-green-500 uppercase tracking-widest">
                  Stable
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics display */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12">
          <div className="p-4 md:p-6 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07]">
            <div className="text-xs md:text-sm font-semibold text-[#888888] uppercase tracking-widest mb-3">
              Fuel Consumption
            </div>
            <div className="text-3xl md:text-4xl font-bold text-amber-400">
              {fuelConsumption.toFixed(0)}%
            </div>
            <div
              className="w-full h-1 bg-[#1a1410] rounded-full mt-3 overflow-hidden"
              style={{
                background: `linear-gradient(90deg, rgba(200,100,50,0.3) 0%, rgba(200,100,50,0.1) ${fuelConsumption}%)`,
              }}
            >
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-red-600"
                style={{
                  width: `${fuelConsumption}%`,
                  transition: "width 0.05s linear",
                }}
              />
            </div>
          </div>

          <div className="p-4 md:p-6 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07]">
            <div className="text-xs md:text-sm font-semibold text-[#888888] uppercase tracking-widest mb-3">
              System Efficiency
            </div>
            <div className="text-3xl md:text-4xl font-bold text-industrial-green">
              {efficiency.toFixed(0)}%
            </div>
            <div className="w-full h-1 bg-[#1a1410] rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-600 to-green-700"
                style={{
                  width: `${efficiency}%`,
                  transition: "width 0.05s linear",
                }}
              />
            </div>
          </div>

          <div className="p-4 md:p-6 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07]">
            <div className="text-xs md:text-sm font-semibold text-[#888888] uppercase tracking-widest mb-3">
              Heat Loss
            </div>
            <div className="text-3xl md:text-4xl font-bold text-red-500">
              {heatLoss.toFixed(0)}%
            </div>
            <div className="w-full h-1 bg-[#1a1410] rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-800"
                style={{
                  width: `${heatLoss}%`,
                  transition: "width 0.05s linear",
                }}
              />
            </div>
          </div>

          <div className="p-4 md:p-6 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07]">
            <div className="text-xs md:text-sm font-semibold text-[#888888] uppercase tracking-widest mb-3">
              System Stability
            </div>
            <div className="text-3xl md:text-4xl font-bold text-industrial-green">
              {stability.toFixed(0)}%
            </div>
            <div className="w-full h-1 bg-[#1a1410] rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-600 to-green-700"
                style={{
                  width: `${stability}%`,
                  transition: "width 0.05s linear",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom message */}
        <div
          className="w-full text-center mt-12 pt-8 border-t border-[#333333]"
          style={{
            opacity:
              transformProgress > 0.7 ? (transformProgress - 0.7) * 5 : 0,
          }}
        >
          <p className="text-xl md:text-2xl text-white font-semibold">
            Control changes everything.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChaosToControl;
