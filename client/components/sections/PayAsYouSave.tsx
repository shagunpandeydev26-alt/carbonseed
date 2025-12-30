import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

interface TimelinePhase {
  id: number;
  day: number;
  label: string;
  description: string;
}

const phases: TimelinePhase[] = [
  {
    id: 1,
    day: 0,
    label: "Baseline",
    description: "Establish normal operating conditions",
  },
  {
    id: 2,
    day: 7,
    label: "7 Days",
    description: "Thermal model accumulates data",
  },
  {
    id: 3,
    day: 14,
    label: "14 Days",
    description: "Baseline established. Savings measured.",
  },
  {
    id: 4,
    day: 21,
    label: "21+ Days",
    description: "Revenue shares only begin after savings confirmed",
  },
];

export const PayAsYouSave = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Progress through the timeline phases
  const timelineProgress = Math.min(progress * 1.3, 1);
  const savingsRevealProgress = Math.max(0, timelineProgress - 0.4) * 2;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302] overflow-hidden section-container"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(38,92,50,0.05) 25%, rgba(38,92,50,0.05) 26%, transparent 27%, transparent 74%, rgba(38,92,50,0.05) 75%, rgba(38,92,50,0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(38,92,50,0.05) 25%, rgba(38,92,50,0.05) 26%, transparent 27%, transparent 74%, rgba(38,92,50,0.05) 75%, rgba(38,92,50,0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "60px 60px",
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Section title */}
        <div className="w-full text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Pay-as-You-Save <span className="text-amber-400">Model</span>
          </h2>
          <p className="text-lg text-[#888888] mt-4">
            If you don't save, we don't earn.
          </p>
        </div>

        {/* Timeline visualization */}
        <div className="w-full max-w-4xl">
          {/* Horizontal timeline */}
          <div className="relative py-12 px-6">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#333333] via-[#555555] to-[#333333]" />

            {/* Progress indicator line */}
            <div
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-amber-400 to-green-500"
              style={{
                width: `${timelineProgress * 100}%`,
                transition: "width 0.05s linear",
              }}
            />

            {/* Timeline nodes */}
            <div className="relative flex justify-between items-center">
              {phases.map((phase, index) => {
                const isActive = index <= timelineProgress * phases.length;
                const nodeProgress = Math.max(
                  0,
                  Math.min(1, timelineProgress * phases.length - index),
                );

                return (
                  <div
                    key={phase.id}
                    className="flex flex-col items-center gap-4"
                  >
                    {/* Node circle */}
                    <div
                      className="w-8 h-8 rounded-full border-4 transition-all duration-300 z-10 relative"
                      style={{
                        borderColor: isActive
                          ? "rgba(38, 92, 50, 1)"
                          : "rgba(100, 100, 100, 0.5)",
                        backgroundColor: isActive
                          ? "rgba(38, 92, 50, 0.2)"
                          : "rgba(20, 20, 20, 1)",
                        boxShadow: isActive
                          ? "0 0 12px rgba(38, 92, 50, 0.6)"
                          : "none",
                        transform: `scale(${1 + nodeProgress * 0.3})`,
                      }}
                    />

                    {/* Content below node */}
                    <div
                      className="text-center transition-all duration-300"
                      style={{
                        opacity: 0.5 + nodeProgress * 0.5,
                      }}
                    >
                      <div className="text-sm md:text-base font-bold text-white mb-1">
                        Day {phase.day}
                      </div>
                      <div className="text-xs md:text-sm font-semibold text-amber-400 mb-2">
                        {phase.label}
                      </div>
                      <p className="text-xs text-[#666666] max-w-20">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed breakdown cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Days 0-14: Measurement */}
            <div
              className="p-6 md:p-8 border rounded-lg transition-all duration-500"
              style={{
                borderColor:
                  timelineProgress > 0
                    ? "rgba(200, 100, 50, 0.8)"
                    : "rgba(100, 100, 100, 0.3)",
                backgroundColor:
                  timelineProgress > 0
                    ? "rgba(200, 100, 50, 0.1)"
                    : "transparent",
              }}
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold text-amber-400 flex-shrink-0">
                  14
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                    Day Baseline Period
                  </h3>
                  <ul className="space-y-2 text-sm text-[#888888]">
                    <li>✓ System profiles thermal signature</li>
                    <li>✓ Accumulates operational patterns</li>
                    <li>✓ Establishes efficiency baseline</li>
                    <li>✓ No revenue share during period</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Days 15+: Savings & Revenue */}
            <div
              className="p-6 md:p-8 border rounded-lg transition-all duration-500"
              style={{
                borderColor:
                  savingsRevealProgress > 0
                    ? "rgba(38, 92, 50, 0.8)"
                    : "rgba(100, 100, 100, 0.3)",
                backgroundColor:
                  savingsRevealProgress > 0
                    ? "rgba(38, 92, 50, 0.1)"
                    : "transparent",
              }}
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold text-green-500 flex-shrink-0">
                  ∞
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                    Ongoing Savings Phase
                  </h3>
                  <ul className="space-y-2 text-sm text-[#888888]">
                    <li>✓ System optimizes operations</li>
                    <li>✓ Savings measured against baseline</li>
                    <li>✓ Revenue share calculated monthly</li>
                    <li>✓ Transparent, verifiable metrics</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue model breakdown */}
        <div
          className="w-full bg-gradient-to-r from-[#1a1410] to-[#0d0a07] border border-[#333333] rounded-lg p-8 md:p-12 mt-8"
          style={{
            opacity: savingsRevealProgress > 0.5 ? 1 : 0.5,
            transform: `translateY(${Math.max(0, 1 - savingsRevealProgress) * 20}px)`,
            transition: "opacity 0.3s, transform 0.3s",
          }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
            How Revenue Sharing Works
          </h3>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 bg-amber-400 text-black font-bold rounded-full">
                1
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  Measure Baseline
                </h4>
                <p className="text-sm text-[#888888]">
                  14-day period establishes your normal fuel consumption and
                  costs
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 bg-amber-400 text-black font-bold rounded-full">
                2
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  Activate Optimization
                </h4>
                <p className="text-sm text-[#888888]">
                  Carbonseed system begins optimizing your thermal operations
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 bg-industrial-green text-black font-bold rounded-full">
                3
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">
                  Measure Savings
                </h4>
                <p className="text-sm text-[#888888]">
                  System calculates fuel saved and CO₂ reduced vs baseline
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 bg-industrial-green text-black font-bold rounded-full">
                4
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Share Revenue</h4>
                <p className="text-sm text-[#888888]">
                  Carbonseed takes a percentage of verified fuel cost savings
                  only
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#333333] bg-gradient-to-br from-[#0d0a07] to-transparent p-6 rounded">
            <p className="text-amber-400 font-semibold mb-2">Key principle:</p>
            <p className="text-[#888888]">
              Carbonseed's success is directly tied to your operational savings.
              We only earn when your facility saves money and reduces emissions.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className="w-full text-center pt-8 border-t border-[#333333]"
          style={{
            opacity: savingsRevealProgress > 0.7 ? 1 : 0.4,
          }}
        >
          <p className="text-[#888888] italic">
            This alignment ensures Carbonseed is invested in your long-term
            success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PayAsYouSave;
