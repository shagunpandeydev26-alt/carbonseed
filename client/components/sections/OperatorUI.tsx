import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

type UIState = "green" | "amber" | "red";

export const OperatorUI = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useScrollProgress();

  // Determine UI state based on scroll progress
  let uiState: UIState = "green";
  let stateLabel = "Running Stable";
  let stateMessage = "All systems nominal";
  let accentColor = "from-green-600 to-green-700";

  if (progress > 0.4 && progress <= 0.7) {
    uiState = "amber";
    stateLabel = "Reduce Excess Air";
    stateMessage = "6% excess air detected. Action recommended.";
    accentColor = "from-amber-500 to-amber-600";
  } else if (progress > 0.7) {
    uiState = "red";
    stateLabel = "Zone 2 Overheating";
    stateMessage = "Temperature exceeds threshold. Immediate action required.";
    accentColor = "from-red-600 to-red-700";
  }

  // State transition progress
  const stateTransition = progress < 0.4 ? 0 : progress > 0.7 ? 2 : 1;
  const stateOpacity =
    stateTransition === Math.floor(stateTransition) ? 1 : 0.6;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-b from-[#1a1410] via-[#0d0a07] to-[#050302] overflow-hidden section-container"
    >
      {/* Background glow effect */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(
              ellipse at 50% ${50 - stateTransition * 10}%,
              ${
                stateTransition === 0
                  ? "rgba(38, 92, 50, 0.2)"
                  : stateTransition === 1
                    ? "rgba(200, 100, 50, 0.2)"
                    : "rgba(200, 50, 50, 0.2)"
              } 0%,
              transparent 70%
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col items-center justify-center gap-12 md:gap-16 px-6 md:px-8">
        {/* Section title */}
        <div className="w-full text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Operator Experience
          </h2>
          <p className="text-lg text-[#888888] mt-4">
            No dashboards. Just decisions.
          </p>
        </div>

        {/* Mobile UI Mockup */}
        <div className="flex items-center justify-center">
          {/* Phone frame */}
          <div
            className="relative w-72 md:w-80 bg-black rounded-3xl border-8 border-black shadow-2xl overflow-hidden"
            style={{ aspectRatio: "9/19.5" }}
          >
            {/* Screen */}
            <div className="w-full h-full bg-gradient-to-b from-[#1a1410] to-[#050302] rounded-2xl overflow-hidden flex flex-col relative">
              {/* Status bar */}
              <div className="bg-black h-8 flex items-center justify-between px-4">
                <span className="text-white text-xs font-semibold">9:41</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-white rounded-full" />
                  <div className="w-1 h-1 bg-white rounded-full" />
                  <div className="w-1 h-1 bg-white rounded-full" />
                </div>
              </div>

              {/* Main content area with transitions */}
              <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6">
                {/* Status indicator */}
                <div
                  className={`transition-all duration-500 ease-out`}
                  style={{
                    opacity: stateOpacity,
                  }}
                >
                  {/* Color circle */}
                  <div
                    className={`w-24 h-24 rounded-full mx-auto mb-4 shadow-lg transition-all duration-500`}
                    style={{
                      background:
                        uiState === "green"
                          ? "radial-gradient(circle at 30% 30%, rgba(38,92,50,1), rgba(20,40,25,1))"
                          : uiState === "amber"
                            ? "radial-gradient(circle at 30% 30%, rgba(200,100,50,1), rgba(100,50,20,1))"
                            : "radial-gradient(circle at 30% 30%, rgba(200,50,50,1), rgba(100,20,20,1))",
                      animation:
                        uiState === "amber"
                          ? "pulse-amber 2s ease-in-out infinite"
                          : uiState === "red"
                            ? "pulse-red 1s ease-in-out infinite"
                            : "pulse-green 3s ease-in-out infinite",
                    }}
                  />

                  {/* Status label */}
                  <h3 className="text-center text-sm font-bold text-white uppercase tracking-widest mb-2">
                    {stateLabel}
                  </h3>
                  <p className="text-center text-xs text-[#999999]">
                    {stateMessage}
                  </p>
                </div>

                {/* Action button */}
                <button
                  className={`w-full mt-4 py-3 px-4 rounded text-white font-bold text-sm uppercase tracking-widest transition-all duration-500 ${
                    uiState === "green"
                      ? "bg-green-700 hover:bg-green-600"
                      : uiState === "amber"
                        ? "bg-amber-600 hover:bg-amber-500"
                        : "bg-red-700 hover:bg-red-600"
                  }`}
                  style={{
                    opacity: progress > 0.3 ? 1 : 0.5,
                  }}
                >
                  {uiState === "green" ? "View Trends" : "Take Action"}
                </button>

                {/* Secondary info */}
                <div
                  className="w-full mt-4 p-3 rounded border text-xs space-y-1"
                  style={{
                    borderColor:
                      uiState === "green"
                        ? "rgba(38,92,50,0.5)"
                        : uiState === "amber"
                          ? "rgba(200,100,50,0.5)"
                          : "rgba(200,50,50,0.5)",
                    backgroundColor:
                      uiState === "green"
                        ? "rgba(38,92,50,0.1)"
                        : uiState === "amber"
                          ? "rgba(200,100,50,0.1)"
                          : "rgba(200,50,50,0.1)",
                  }}
                >
                  <div className="flex justify-between text-[#666666]">
                    <span>Temperature</span>
                    <span className="text-white font-semibold">
                      {uiState === "red"
                        ? "95°C"
                        : uiState === "amber"
                          ? "88°C"
                          : "82°C"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Efficiency</span>
                    <span className="text-white font-semibold">
                      {uiState === "red"
                        ? "64%"
                        : uiState === "amber"
                          ? "76%"
                          : "82%"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Fuel Rate</span>
                    <span className="text-white font-semibold">
                      {uiState === "red"
                        ? "45 L/h"
                        : uiState === "amber"
                          ? "42 L/h"
                          : "38 L/h"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom navigation */}
              <div className="bg-black bg-opacity-50 h-12 flex items-center justify-around border-t border-[#333333]">
                <div className="text-xs text-[#666666]">Status</div>
                <div className="text-xs text-[#666666]">History</div>
                <div className="text-xs text-[#666666]">Settings</div>
              </div>
            </div>

            {/* Phone notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-50" />
          </div>
        </div>

        {/* Below phone explanation */}
        <div className="w-full max-w-2xl text-center mt-8">
          <p className="text-[#888888] leading-relaxed">
            {uiState === "green"
              ? "System running at optimal efficiency. All parameters within target range."
              : uiState === "amber"
                ? "Minor optimization opportunity detected. Recommended action displayed."
                : "Critical condition. Operator intervention required immediately."}
          </p>
        </div>

        {/* State indicators at bottom */}
        <div className="w-full max-w-2xl grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#333333]">
          <div
            className="text-center p-4 rounded border transition-all duration-500"
            style={{
              borderColor:
                stateTransition < 0.5
                  ? "rgba(38,92,50,0.8)"
                  : "rgba(38,92,50,0.2)",
              backgroundColor:
                stateTransition < 0.5 ? "rgba(38,92,50,0.1)" : "transparent",
            }}
          >
            <div className="text-2xl font-bold text-green-500 mb-1">1</div>
            <div className="text-xs text-[#666666]">Green</div>
          </div>
          <div
            className="text-center p-4 rounded border transition-all duration-500"
            style={{
              borderColor:
                stateTransition > 0.4 && stateTransition < 1.5
                  ? "rgba(200,100,50,0.8)"
                  : "rgba(200,100,50,0.2)",
              backgroundColor:
                stateTransition > 0.4 && stateTransition < 1.5
                  ? "rgba(200,100,50,0.1)"
                  : "transparent",
            }}
          >
            <div className="text-2xl font-bold text-amber-500 mb-1">2</div>
            <div className="text-xs text-[#666666]">Amber</div>
          </div>
          <div
            className="text-center p-4 rounded border transition-all duration-500"
            style={{
              borderColor:
                stateTransition > 1.5
                  ? "rgba(200,50,50,0.8)"
                  : "rgba(200,50,50,0.2)",
              backgroundColor:
                stateTransition > 1.5 ? "rgba(200,50,50,0.1)" : "transparent",
            }}
          >
            <div className="text-2xl font-bold text-red-500 mb-1">3</div>
            <div className="text-xs text-[#666666]">Red</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-green {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(38, 92, 50, 0.7);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(38, 92, 50, 0);
          }
        }

        @keyframes pulse-amber {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(200, 100, 50, 0.7);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(200, 100, 50, 0);
          }
        }

        @keyframes pulse-red {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(200, 50, 50, 0.7);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(200, 50, 50, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default OperatorUI;
