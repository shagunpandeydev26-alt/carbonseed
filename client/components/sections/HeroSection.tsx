import { useState, useEffect } from "react";

export const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0d0a07",
        color: "white",
      }}
    >
      {mounted && (
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "4rem", marginBottom: "1rem" }}>
            Industrial Heat Is Wasted
          </h1>
          <p style={{ fontSize: "1.5rem", color: "#fbbf24" }}>Every second.</p>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
