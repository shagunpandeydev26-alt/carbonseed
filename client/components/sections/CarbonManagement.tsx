import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export const CarbonManagement = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Metrics animated from before to after
  const baselineFuel = 100;
  const currentFuel = Math.max(60, 100 - progress * 35);
  const fuelSavings = ((baselineFuel - currentFuel) / baselineFuel) * 100;

  const baselineCarbon = 250; // kg CO2
  const currentCarbon = Math.max(150, 250 - progress * 85);
  const carbonReduction =
    ((baselineCarbon - currentCarbon) / baselineCarbon) * 100;

  const costPerHour = 45;
  const hoursSaved = fuelSavings * 2.5;
  const monthlySavings = hoursSaved * costPerHour * 30;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#050302] via-[#0d0a07] to-[#1a1410] overflow-hidden section-container"
    >
      {/* Background animation */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          background: `
            linear-gradient(
              ${progress * 90}deg,
              rgba(38, 92, 50, 0.2) 0%,
              transparent 50%,
              rgba(200, 100, 50, 0.2) 100%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Main heading */}
        <div className="w-full text-center mb-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Management &{" "}
            <span className="text-amber-400">Carbon Intelligence</span>
          </h2>
          <p className="text-lg text-[#888888] mt-4">
            Carbon is not estimated. It is calculated from physics.
          </p>
        </div>

        {/* Charts and metrics in grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Fuel usage chart */}
          <div className="flex flex-col">
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Fuel Usage Stabilization
              </h3>
              <p className="text-[#888888]">
                Daily fuel consumption normalized
              </p>
            </div>

            <div className="flex-1 bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] rounded-lg p-6 md:p-8">
              {/* Line chart visualization */}
              <svg
                className="w-full h-40"
                viewBox="0 0 300 120"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient
                    id="fuelGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(200, 100, 50, 0.3)" />
                    <stop offset="100%" stopColor="rgba(200, 100, 50, 0)" />
                  </linearGradient>
                  <filter id="chartBlur">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
                  </filter>
                </defs>

                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h-${i}`}
                    x1="0"
                    y1={20 + i * 20}
                    x2="300"
                    y2={20 + i * 20}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                ))}

                {/* Before line (baseline) */}
                <polyline
                  points="20,30 80,35 140,32 200,38 260,36"
                  fill="none"
                  stroke="rgba(200,100,50,0.3)"
                  strokeWidth="2"
                  opacity="0.6"
                />

                {/* After line (optimized) - smoothing towards bottom */}
                <polyline
                  points={`20,${100 - 50} 80,${100 - 45 - progress * 15} 140,${100 - 42 - progress * 18} 200,${100 - 46 - progress * 16} 260,${100 - 44 - progress * 17}`}
                  fill="none"
                  stroke={`rgba(38, 92, 50, ${0.3 + progress * 0.7})`}
                  strokeWidth="2"
                  filter="url(#chartBlur)"
                />

                {/* Fill area under optimized line */}
                <path
                  d={`M 20,${100 - 50} L 80,${100 - 45 - progress * 15} L 140,${100 - 42 - progress * 18} L 200,${100 - 46 - progress * 16} L 260,${100 - 44 - progress * 17} L 260,110 L 20,110 Z`}
                  fill="url(#fuelGradient)"
                  opacity={progress * 0.6}
                />

                {/* Y-axis label */}
                <text x="10" y="25" fontSize="10" fill="rgba(255,255,255,0.3)">
                  100%
                </text>
                <text x="10" y="110" fontSize="10" fill="rgba(255,255,255,0.3)">
                  0%
                </text>
              </svg>

              {/* Stats below chart */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-amber-400">
                    {currentFuel.toFixed(0)}%
                  </div>
                  <div className="text-xs md:text-sm text-[#888888] uppercase tracking-widest mt-1">
                    Current
                  </div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-green-500">
                    {fuelSavings.toFixed(1)}%
                  </div>
                  <div className="text-xs md:text-sm text-[#888888] uppercase tracking-widest mt-1">
                    Savings
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carbon emissions tracking */}
          <div className="flex flex-col">
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                CO₂ Reduction
              </h3>
              <p className="text-[#888888]">
                Calculated from physics, not estimates
              </p>
            </div>

            <div className="flex-1 bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] rounded-lg p-6 md:p-8 flex flex-col justify-between">
              {/* Circular carbon indicator */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    {/* Background circle */}
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="4"
                    />

                    {/* Progress circle */}
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke={`rgba(${200 - carbonReduction * 1.62}, ${50 + carbonReduction * 0.42}, ${50}, ${0.6 + progress * 0.4})`}
                      strokeWidth="4"
                      strokeDasharray={`${(carbonReduction / 100) * 314} 314`}
                      strokeLinecap="round"
                      style={{
                        transform: "rotate(-90deg)",
                        transformOrigin: "60px 60px",
                      }}
                    />

                    {/* Center text */}
                    <text
                      x="60"
                      y="65"
                      textAnchor="middle"
                      fontSize="24"
                      fontWeight="bold"
                      fill="white"
                    >
                      {carbonReduction.toFixed(0)}%
                    </text>
                  </svg>
                </div>
              </div>

              {/* Carbon stats */}
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#333333]">
                  <span className="text-[#888888]">
                    Baseline Daily Emissions
                  </span>
                  <span className="font-semibold text-white">
                    {baselineCarbon} kg CO₂
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#333333]">
                  <span className="text-[#888888]">
                    Current Daily Emissions
                  </span>
                  <span className="font-semibold text-green-500">
                    {currentCarbon.toFixed(0)} kg CO₂
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#888888]">Daily Reduction</span>
                  <span className="font-bold text-amber-400">
                    {(baselineCarbon - currentCarbon).toFixed(0)} kg
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Economic impact section */}
        <div
          className="w-full bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-industrial-green rounded-lg p-8 md:p-12 mt-4"
          style={{
            opacity: 0.5 + progress * 0.5,
          }}
        >
          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              Economic Impact
            </h3>
            <p className="text-[#888888]">Real savings from efficiency gains</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Monthly savings */}
            <div>
              <div className="text-sm text-[#888888] uppercase tracking-widest mb-3">
                Monthly Cost Savings
              </div>
              <div className="text-4xl md:text-5xl font-bold text-industrial-green">
                ${monthlySavings.toFixed(0)}
              </div>
              <div className="text-xs text-[#666666] mt-2">
                Based on {currentFuel.toFixed(0)}% fuel consumption
              </div>
            </div>

            {/* Annual savings */}
            <div>
              <div className="text-sm text-[#888888] uppercase tracking-widest mb-3">
                Annual Savings
              </div>
              <div className="text-4xl md:text-5xl font-bold text-amber-400">
                ${(monthlySavings * 12).toFixed(0)}
              </div>
              <div className="text-xs text-[#666666] mt-2">
                Compounded fuel recovery
              </div>
            </div>

            {/* Carbon offset value */}
            <div>
              <div className="text-sm text-[#888888] uppercase tracking-widest mb-3">
                Annual CO₂ Offset
              </div>
              <div className="text-4xl md:text-5xl font-bold text-industrial-blue">
                {(((baselineCarbon - currentCarbon) * 365) / 1000).toFixed(0)}T
              </div>
              <div className="text-xs text-[#666666] mt-2">
                Equivalent to{" "}
                {(
                  ((baselineCarbon - currentCarbon) * 365) /
                  1000 /
                  4.6
                ).toFixed(0)}{" "}
                trees planted
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="w-full text-center pt-8 border-t border-[#333333]">
          <p className="text-[#888888] italic">
            Every percentage point of efficiency gain directly reduces
            operational cost and environmental impact.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CarbonManagement;
