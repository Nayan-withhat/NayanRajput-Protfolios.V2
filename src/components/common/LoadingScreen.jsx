import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 30;
      if (current > 100) current = 100;
      setProgress(current);

      if (current === 100) {
        clearInterval(interval);
        setTimeout(onComplete, 800);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--bg)",
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        animation: progress === 100 ? "fadeOut .6s ease forwards" : "none",
      }}
    >
      <style>{`
        @keyframes fadeOut {
          to { opacity: 0; pointer-events: none; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "3rem",
            fontFamily: "var(--fd)",
            fontWeight: 900,
            color: "var(--neon)",
            textShadow: "0 0 30px var(--neon)88",
            marginBottom: 20,
            animation: "pulse 1.5s ease-in-out infinite",
          }}
        >
          ⚛
        </div>
        <div
          style={{
            fontFamily: "var(--fd)",
            fontSize: "1.5rem",
            color: "var(--white)",
            letterSpacing: 2,
            marginBottom: 10,
          }}
        >
          NYN.DEV
        </div>
        <div
          style={{
            fontFamily: "var(--fm)",
            fontSize: ".8rem",
            color: "var(--neon)",
            letterSpacing: 3,
          }}
        >
          INITIALIZING...
        </div>
      </div>

      <div style={{ width: 250 }}>
        <div
          style={{
            height: 2,
            background: "var(--border)",
            borderRadius: 1,
            overflow: "hidden",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              height: "100%",
              background: `linear-gradient(90deg, var(--neon2), var(--neon), var(--neon3))`,
              boxShadow: "0 0 10px var(--neon)",
              width: progress + "%",
              transition: "width .3s ease",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: "var(--fm)",
            fontSize: ".65rem",
            color: "var(--muted)",
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          {Math.round(progress)}%
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 20,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--neon)",
              boxShadow: "0 0 8px var(--neon)",
              animation: `pulse .6s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
