import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

interface Sensor {
  id: number;
  x: number;
  y: number;
  label: string;
}

const sensors: Sensor[] = [
  { id: 1, x: 20, y: 30, label: "Temperature" },
  { id: 2, x: 80, y: 35, label: "Pressure" },
  { id: 3, x: 50, y: 70, label: "Flow Rate" },
  { id: 4, x: 30, y: 65, label: "Composition" },
  { id: 5, x: 70, y: 75, label: "Combustion" },
];

const textLines = [
  "Physics before prediction.",
  "Energy balance first.",
  "Mass flow dynamics.",
  "Combustion logic.",
];

export const ThermalIntelligence = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Different progress stages for text reveal
  const getTextOpacity = (lineIndex: number) => {
    const progressPerLine = progress * 4;
    const lineFade = progressPerLine - lineIndex;
    return Math.max(0, Math.min(1, lineFade));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302] overflow-hidden section-container"
    >
      {/* Background animated gradient */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            linear-gradient(
              ${progress * 180}deg,
              rgba(200, 100, 50, 0.1) 0%,
              transparent 50%,
              rgba(38, 92, 50, 0.1) 100%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col lg:flex-row items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Left: Sensor visualization */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square">
            {/* SVG with industrial machine and sensors */}
            <svg
              className="w-full h-full"
              viewBox="0 0 400 400"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient
                  id="machineGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(100,100,100,0.3)" />
                  <stop offset="100%" stopColor="rgba(50,50,50,0.5)" />
                </linearGradient>
                <filter id="sensorGlow">
                  <feGaussianBlur stdDeviation="2" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.8" />
                  </feComponentTransfer>
                </filter>
              </defs>

              {/* Central machine silhouette */}
              <rect
                x="80"
                y="80"
                width="240"
                height="240"
                rx="8"
                fill="url(#machineGrad)"
                stroke="rgba(200,200,200,0.2)"
                strokeWidth="1"
              />

              {/* Central heat zone indicator */}
              <circle
                cx="200"
                cy="200"
                r={60 + progress * 30}
                fill="none"
                stroke={`rgba(200,100,50,${0.3 + progress * 0.3})`}
                strokeWidth="2"
              />

              {/* Sensor nodes */}
              {sensors.map((sensor) => {
                const sensorX = (sensor.x / 100) * 400;
                const sensorY = (sensor.y / 100) * 400;
                const delayFactor = sensor.id * 0.1;
                const sensorProgress = Math.max(0, progress - delayFactor);

                return (
                  <g key={sensor.id}>
                    {/* Sensor node circle */}
                    <circle
                      cx={sensorX}
                      cy={sensorY}
                      r={4 + sensorProgress * 2}
                      fill="none"
                      stroke={`rgba(${38 + sensorProgress * 62}, ${92 - sensorProgress * 42}, ${50 + sensorProgress * 100},${0.6 + sensorProgress * 0.4})`}
                      strokeWidth="2"
                      opacity={sensorProgress}
                    />

                    {/* Sensor glow */}
                    <circle
                      cx={sensorX}
                      cy={sensorY}
                      r={4 + sensorProgress * 2}
                      fill={`rgba(200,100,50,${sensorProgress * 0.2})`}
                      opacity={sensorProgress * 0.5}
                    />

                    {/* Pulsing indicator */}
                    <circle
                      cx={sensorX}
                      cy={sensorY}
                      r={6 + sensorProgress * 4}
                      fill="none"
                      stroke={`rgba(200,100,50,${(0.4 - sensorProgress * 0.4) * Math.max(0, 1 - ((progress - delayFactor) % 1))})`}
                      strokeWidth="1"
                      opacity={sensorProgress}
                    />

                    {/* Data flow lines to center (only after sensor appears) */}
                    {sensorProgress > 0.3 && (
                      <line
                        x1={sensorX}
                        y1={sensorY}
                        x2="200"
                        y2="200"
                        stroke={`rgba(200,100,50,${(sensorProgress - 0.3) * 0.4})`}
                        strokeWidth="1"
                        opacity={(sensorProgress - 0.3) * 0.6}
                      />
                    )}
                  </g>
                );
              })}

              {/* Central processing core */}
              <rect
                x="180"
                y="180"
                width="40"
                height="40"
                rx="4"
                fill="none"
                stroke={`rgba(${200 + progress * 20}, ${100 - progress * 20}, ${50}, ${0.4 + progress * 0.6})`}
                strokeWidth="2"
                opacity={0.4 + progress * 0.6}
              />
              <circle
                cx="200"
                cy="200"
                r={3 + progress * 5}
                fill={`rgba(200,100,50,${0.4 + progress * 0.6})`}
                opacity={0.6 + progress * 0.4}
              />
            </svg>
          </div>
        </div>

        {/* Right: Text content */}
        <div className="w-full lg:w-1/2">
          <div
            className="mb-8"
            style={{
              opacity: 0.3 + progress * 0.7,
            }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Thermal Intelligence
              <br />
              <span className="text-amber-400">Awakens.</span>
            </h2>
            <p className="text-lg text-[#b0b0b0]">
              Sensors attach to machines. Data flows into a unified thermal
              model.
            </p>
          </div>

          {/* Sequential text lines */}
          <div className="space-y-6 md:space-y-8 mt-12">
            {textLines.map((line, index) => {
              const opacity = getTextOpacity(index);
              const scale = 0.95 + opacity * 0.05;
              const translateX = (1 - opacity) * 20;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4"
                  style={{
                    opacity,
                    transform: `translateX(${translateX}px) scaleX(${scale})`,
                    transition:
                      "opacity 0.1s ease-out, transform 0.1s ease-out",
                  }}
                >
                  <div className="flex-shrink-0 w-1 h-12 bg-gradient-to-b from-amber-400 to-transparent rounded-full" />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {line}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Bottom stats box */}
          <div
            className="mt-12 p-6 md:p-8 border border-[#333333] rounded-lg bg-gradient-to-br from-[#1a1410] to-[#0d0a07]"
            style={{
              opacity: Math.max(0, progress - 0.6) * 2,
              transform: `translateY(${Math.max(0, 1 - progress) * 20}px)`,
            }}
          >
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-amber-400">
                  5+
                </div>
                <div className="text-xs md:text-sm text-[#666666] uppercase tracking-widest mt-2">
                  Sensor Types
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-industrial-blue">
                  Real-time
                </div>
                <div className="text-xs md:text-sm text-[#666666] uppercase tracking-widest mt-2">
                  Data Stream
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-industrial-green">
                  1ms
                </div>
                <div className="text-xs md:text-sm text-[#666666] uppercase tracking-widest mt-2">
                  Response
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThermalIntelligence;
