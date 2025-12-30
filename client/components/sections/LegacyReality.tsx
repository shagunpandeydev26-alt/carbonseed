import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

interface Panel {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const panels: Panel[] = [
  {
    id: 1,
    title: "Legacy Boilers",
    description: "Built decades ago. No sensors. No data. Manual operation.",
    icon: (
      <svg
        className="w-16 h-16"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="12"
          y="24"
          width="40"
          height="28"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="32"
          y1="24"
          x2="32"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="28"
          y="8"
          width="8"
          height="8"
          rx="1"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="20" cy="38" r="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="44" cy="38" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Analog Gauges",
    description: "Temperature, pressure, flow. All read by eye. No trend data.",
    icon: (
      <svg
        className="w-16 h-16"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2" />
        <line
          x1="32"
          y1="32"
          x2="32"
          y2="18"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
        <path
          d="M 32 14 A 18 18 0 0 1 50 32"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Manual Logbooks",
    description: "Handwritten records. Inconsistent. Unreliable. Lost to time.",
    icon: (
      <svg
        className="w-16 h-16"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="14"
          y="12"
          width="36"
          height="40"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="24"
          y1="20"
          x2="52"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="24"
          y1="28"
          x2="52"
          y2="28"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="24"
          y1="36"
          x2="52"
          y2="36"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="24"
          y1="44"
          x2="52"
          y2="44"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.6"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Disconnected Systems",
    description:
      "No integration. Boiler, burner, and controls operate independently.",
    icon: (
      <svg
        className="w-16 h-16"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="8"
          y="24"
          width="16"
          height="24"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="40"
          y="24"
          width="16"
          height="24"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="24"
          y1="36"
          x2="40"
          y2="36"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.4"
          strokeDasharray="4"
        />
      </svg>
    ),
  },
];

export const LegacyReality = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Calculate horizontal scroll based on vertical scroll progress
  // Progress 0-1 maps to scroll 0 to full width
  const scrollPercentage = Math.min(progress * 1.5, 1);
  const maxScroll = Math.max(
    0,
    (scrollContainerRef.current?.scrollWidth || 0) -
      (scrollContainerRef.current?.clientWidth || 0),
  );
  const translateX = -scrollPercentage * maxScroll;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#050302] via-[#0d0a07] to-[#1a1410] overflow-hidden section-container"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(200,100,50,0.05) 25%, rgba(200,100,50,0.05) 26%, transparent 27%, transparent 74%, rgba(200,100,50,0.05) 75%, rgba(200,100,50,0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(200,100,50,0.05) 25%, rgba(200,100,50,0.05) 26%, transparent 27%, transparent 74%, rgba(200,100,50,0.05) 75%, rgba(200,100,50,0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "80px 80px",
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Section title */}
        <div className="w-full max-w-7xl px-6 md:px-8 mb-12 md:mb-20">
          <h2
            className="text-3xl md:text-5xl font-bold text-white leading-tight transition-all duration-500"
            style={{
              opacity: 0.5 + progress * 0.5,
            }}
          >
            Most Factories Run On
            <br />
            <span className="text-amber-400">Legacy Thermal Systems.</span>
          </h2>
        </div>

        {/* Horizontal scroll container */}
        <div className="w-full overflow-hidden px-6 md:px-8">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 md:gap-8 pb-12"
            style={{
              transform: `translateX(${translateX}px)`,
              transition: "transform 0.05s linear",
              width: "fit-content",
            }}
          >
            {panels.map((panel, index) => (
              <div
                key={panel.id}
                className="flex-shrink-0 w-80 md:w-96"
                style={{
                  opacity: 0.6 + (progress - index * 0.25) * 2,
                  transform: `scale(${0.95 + (progress - index * 0.25) * 0.1})`,
                  transition: "opacity 0.05s linear, transform 0.05s linear",
                }}
              >
                <div
                  className="h-full bg-gradient-to-br from-[#1a1410] to-[#0d0a07] border border-[#333333] rounded-lg p-8 flex flex-col items-center text-center hover:border-amber-400 transition-colors duration-300"
                  style={{
                    transform: `translateY(${Math.sin(progress * Math.PI * 2 + index) * 10}px)`,
                  }}
                >
                  <div className="text-amber-400 mb-6 opacity-70">
                    {panel.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                    {panel.title}
                  </h3>
                  <p className="text-[#888888] leading-relaxed">
                    {panel.description}
                  </p>

                  {/* Parallax depth indicator */}
                  <div className="mt-6 pt-6 border-t border-[#333333] w-full">
                    <div className="flex items-center justify-center gap-2">
                      <div
                        className="h-1 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                        style={{
                          width: `${40 + (progress - index * 0.25) * 40}%`,
                          opacity: 0.4 + (progress - index * 0.25) * 0.6,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="w-full max-w-7xl px-6 md:px-8 mt-12">
          <div className="flex items-center gap-3 text-[#666666] text-sm">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#333333] to-transparent" />
            <span className="opacity-50">
              Scroll to explore legacy patterns
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#333333] to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegacyReality;
