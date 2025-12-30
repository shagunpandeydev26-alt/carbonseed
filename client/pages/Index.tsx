import { useState, useEffect } from "react";
import { HeroSection } from "@/components/sections/HeroSection";

export default function Index() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const progress =
    scrollY / (document.documentElement.scrollHeight - window.innerHeight);

  return (
    <div
      style={{
        backgroundColor: "#0d0a07",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* SECTION 1: HERO */}
      <HeroSection />

      {/* SECTION 2: INVISIBLE PROBLEM */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050302",
          backgroundImage: `linear-gradient(135deg, rgba(200,100,50,${progress * 0.2}) 0%, transparent 100%)`,
        }}
      >
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "3rem",
              marginBottom: "1.5rem",
              color: "#f59e0b",
            }}
          >
            Factories Don't See Heat Loss
          </h2>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#888888",
              marginBottom: "2rem",
            }}
          >
            They pay for it. Every single day.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1.5rem",
            }}
          >
            <div
              style={{
                padding: "1.5rem",
                border: "1px solid #333333",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#f59e0b",
                }}
              >
                {(progress * 100).toFixed(0)}%
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#666666",
                  marginTop: "0.5rem",
                }}
              >
                HEAT LOSS
              </div>
            </div>
            <div
              style={{
                padding: "1.5rem",
                border: "1px solid #333333",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#ef4444",
                }}
              >
                {Math.min(100, progress * 150).toFixed(0)}%
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#666666",
                  marginTop: "0.5rem",
                }}
              >
                FUEL COST
              </div>
            </div>
            <div
              style={{
                padding: "1.5rem",
                border: "1px solid #333333",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#22c55e",
                }}
              >
                {Math.max(20, 100 - progress * 80).toFixed(0)}%
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#666666",
                  marginTop: "0.5rem",
                }}
              >
                EFFICIENCY
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: LEGACY REALITY */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1410",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "3rem",
            textAlign: "center",
          }}
        >
          Most Factories Run On{" "}
          <span style={{ color: "#f59e0b" }}>Legacy Thermal Systems</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
            maxWidth: "1000px",
            width: "100%",
          }}
        >
          {[
            "Legacy Boilers",
            "Analog Gauges",
            "Manual Logbooks",
            "Disconnected Systems",
          ].map((title, i) => (
            <div
              key={i}
              style={{
                padding: "2rem",
                border: "1px solid #333333",
                borderRadius: "0.5rem",
                backgroundColor: "#0d0a07",
                opacity: progress > 0.15 ? 1 : 0.5,
                transform: `translateY(${Math.max(0, 1 - progress) * 20}px)`,
                transition: "all 0.3s ease",
              }}
            >
              <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>
                {title}
              </h3>
              <p style={{ fontSize: "0.9rem", color: "#888888" }}>
                Industrial operations running independently
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4: THERMAL INTELLIGENCE */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050302",
        }}
      >
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <h2 style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>
            Thermal Intelligence{" "}
            <span style={{ color: "#f59e0b" }}>Awakens</span>
          </h2>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#888888",
              marginBottom: "2rem",
            }}
          >
            Sensors attach to machines. Data flows into a unified thermal model.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            <div
              style={{
                padding: "1.5rem",
                backgroundColor: "#1a1410",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#f59e0b",
                }}
              >
                5+
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#888888",
                  marginTop: "0.5rem",
                }}
              >
                SENSOR TYPES
              </div>
            </div>
            <div
              style={{
                padding: "1.5rem",
                backgroundColor: "#1a1410",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#60a5fa",
                }}
              >
                Real-time
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#888888",
                  marginTop: "0.5rem",
                }}
              >
                DATA STREAM
              </div>
            </div>
            <div
              style={{
                padding: "1.5rem",
                backgroundColor: "#1a1410",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "#22c55e",
                }}
              >
                1ms
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#888888",
                  marginTop: "0.5rem",
                }}
              >
                RESPONSE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: CHAOS TO CONTROL */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1410",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "3rem",
            textAlign: "center",
          }}
        >
          From Chaos <span style={{ color: "#f59e0b" }}>To Control</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            maxWidth: "900px",
            width: "100%",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              padding: "2rem",
              backgroundColor: "#0d0a07",
              borderRadius: "0.5rem",
              border: "1px solid #333333",
            }}
          >
            <h3 style={{ marginBottom: "1rem" }}>Before</h3>
            <div
              style={{
                height: "150px",
                backgroundColor: "#1a1410",
                borderRadius: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#ef4444" }}>⚠ UNSTABLE</span>
            </div>
          </div>
          <div
            style={{
              padding: "2rem",
              backgroundColor: "#0d0a07",
              borderRadius: "0.5rem",
              border: "1px solid #22c55e",
              opacity: progress > 0.45 ? 1 : 0.5,
            }}
          >
            <h3 style={{ marginBottom: "1rem" }}>After</h3>
            <div
              style={{
                height: "150px",
                backgroundColor: "#1a1410",
                borderRadius: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#22c55e" }}>✓ STABLE</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: OPERATOR UI */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050302",
        }}
      >
        <div style={{ maxWidth: "500px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
            Operator Experience
          </h2>
          <p style={{ color: "#888888", marginBottom: "2rem" }}>
            No dashboards. Just decisions.
          </p>

          {/* Phone mockup */}
          <div
            style={{
              width: "100%",
              maxWidth: "300px",
              aspectRatio: "9/16",
              margin: "0 auto",
              backgroundColor: "black",
              border: "8px solid black",
              borderRadius: "2.5rem",
              overflow: "hidden",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#0d0a07",
                display: "flex",
                flexDirection: "column",
                padding: "1rem",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  height: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "0.75rem",
                  color: "#666666",
                }}
              >
                <span>9:41</span>
                <span>●●●</span>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "50%",
                      margin: "0 auto 1rem",
                      backgroundColor:
                        progress > 0.6
                          ? "rgba(200, 100, 50, 0.6)"
                          : progress > 0.4
                            ? "rgba(239, 68, 68, 0.6)"
                            : "rgba(34, 197, 94, 0.6)",
                    }}
                  />
                  <p style={{ fontSize: "0.75rem", color: "#888888" }}>
                    {progress > 0.65
                      ? "ZONE 2 OVERHEATING"
                      : progress > 0.4
                        ? "REDUCE EXCESS AIR"
                        : "RUNNING STABLE"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 7: CARBON MANAGEMENT */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1410",
        }}
      >
        <div style={{ maxWidth: "900px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>
            Management &{" "}
            <span style={{ color: "#f59e0b" }}>Carbon Intelligence</span>
          </h2>
          <p style={{ color: "#888888", marginBottom: "3rem" }}>
            Carbon is not estimated. It is calculated from physics.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "2rem",
            }}
          >
            {[
              {
                label: "Fuel Consumption",
                value: `${Math.min(100, progress * 150).toFixed(0)}%`,
                color: "#ef4444",
              },
              {
                label: "System Efficiency",
                value: `${(60 + progress * 25).toFixed(0)}%`,
                color: "#22c55e",
              },
              {
                label: "CO₂ Reduction",
                value: `${(progress * 40).toFixed(0)}%`,
                color: "#60a5fa",
              },
              {
                label: "Annual Savings",
                value: `$${(progress * 120000).toFixed(0)}`,
                color: "#f59e0b",
              },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  padding: "2rem",
                  backgroundColor: "#0d0a07",
                  border: "1px solid #333333",
                  borderRadius: "0.5rem",
                }}
              >
                <div
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: "bold",
                    color: stat.color,
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#888888",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 8: PAY-AS-YOU-SAVE */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050302",
        }}
      >
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
            Pay-as-You-Save <span style={{ color: "#f59e0b" }}>Model</span>
          </h2>
          <p style={{ color: "#888888", marginBottom: "2rem" }}>
            If you don't save, we don't earn.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
              marginTop: "2rem",
            }}
          >
            {[
              { day: "0", label: "Baseline", desc: "Measure" },
              { day: "7", label: "7 Days", desc: "Analyze" },
              { day: "14", label: "14 Days", desc: "Confirm" },
              { day: "21+", label: "21+ Days", desc: "Revenue" },
            ].map((phase, i) => (
              <div
                key={i}
                style={{
                  padding: "1.5rem",
                  backgroundColor: "#1a1410",
                  border: `1px solid ${progress > i / 4 ? "#22c55e" : "#333333"}`,
                  borderRadius: "0.5rem",
                  opacity: progress > i / 4 ? 1 : 0.5,
                }}
              >
                <div
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                  }}
                >
                  {phase.day}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#888888",
                    marginBottom: "0.5rem",
                  }}
                >
                  {phase.label}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#666666" }}>
                  {phase.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 9: WHY IT MATTERS */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1410",
        }}
      >
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
            Scaled Globally
          </h2>
          <h3
            style={{
              fontSize: "1.75rem",
              color: "#22c55e",
              marginBottom: "2rem",
            }}
          >
            Thermal Efficiency is Climate Action
          </h3>
          <p
            style={{
              color: "#888888",
              fontSize: "1.1rem",
              marginBottom: "3rem",
            }}
          >
            Industrial heat waste represents billions in lost potential. When
            optimized globally, emissions drop. Operations thrive.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
            }}
          >
            <div
              style={{
                padding: "2rem",
                backgroundColor: "#0d0a07",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#f59e0b",
                  marginBottom: "0.5rem",
                }}
              >
                30%+
              </div>
              <div style={{ fontSize: "0.85rem", color: "#888888" }}>
                Average Fuel Savings
              </div>
            </div>
            <div
              style={{
                padding: "2rem",
                backgroundColor: "#0d0a07",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#22c55e",
                  marginBottom: "0.5rem",
                }}
              >
                40%
              </div>
              <div style={{ fontSize: "0.85rem", color: "#888888" }}>
                CO₂ Reduction
              </div>
            </div>
            <div
              style={{
                padding: "2rem",
                backgroundColor: "#0d0a07",
                borderRadius: "0.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#60a5fa",
                  marginBottom: "0.5rem",
                }}
              >
                ∞
              </div>
              <div style={{ fontSize: "0.85rem", color: "#888888" }}>
                Scalable
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 10: INVESTOR CTA */}
      <div
        style={{
          minHeight: "100vh",
          padding: "4rem 2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0d0a07",
        }}
      >
        <div style={{ maxWidth: "800px", textAlign: "center" }}>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "bold",
              marginBottom: "1.5rem",
            }}
          >
            Carbonseed Is Not A Dashboard.
          </h1>
          <h2
            style={{ fontSize: "2rem", color: "#f59e0b", marginBottom: "3rem" }}
          >
            It Is An Intelligence Layer For Industrial Heat.
          </h2>

          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "3rem",
            }}
          >
            <button
              style={{
                padding: "1rem 2rem",
                backgroundColor: "#f59e0b",
                color: "black",
                fontWeight: "bold",
                border: "none",
                borderRadius: "0.25rem",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              Schedule Pilot
            </button>
            <button
              style={{
                padding: "1rem 2rem",
                border: "2px solid #60a5fa",
                backgroundColor: "transparent",
                color: "#60a5fa",
                fontWeight: "bold",
                borderRadius: "0.25rem",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              View Technical Deck
            </button>
          </div>

          <p style={{ color: "#888888", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Carbonseed is built for industrial leaders who understand that
            thermal efficiency is the foundation of next-generation operations.
            We work with climate-focused investors and industrial VCs who
            recognize that physics-based intelligence drives real returns.
          </p>
        </div>
      </div>
    </div>
  );
}
