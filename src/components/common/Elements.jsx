import { useState, useEffect } from "react";

export function Typewriter({ phrases }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = phrases[idx];
    const t = setTimeout(() => {
      if (!del && text === cur) {
        setTimeout(() => setDel(true), 1800);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setIdx((i) => (i + 1) % phrases.length);
        return;
      }
      setText(del ? text.slice(0, -1) : cur.slice(0, text.length + 1));
    }, del ? 35 : 75);
    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);

  return (
    <span style={{ color: "var(--neon)", fontFamily: "var(--fm)" }}>
      {text}
      <span style={{ animation: "blink 1s infinite" }}>▋</span>
    </span>
  );
}

export function Glitch({ children, sz }) {
  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        lineHeight: 1.02,
      }}
    >
      <span
        style={{
          position: "relative",
          zIndex: 2,
          fontSize: sz,
          fontFamily: "var(--fd)",
          fontWeight: 900,
          animation: "glitch1 6s infinite",
          display: "block",
        }}
      >
        {children}
      </span>
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          fontSize: sz,
          fontFamily: "var(--fd)",
          fontWeight: 900,
          color: "var(--neon3)",
          zIndex: 1,
          animation: "glitch2 6s infinite",
          pointerEvents: "none",
          display: "block",
        }}
      >
        {children}
      </span>
    </div>
  );
}

export function Atom() {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        position: "relative",
        margin: "0 auto",
        animation: "tiltShift 6s ease-in-out infinite",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 44,
          height: 44,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,var(--neon) 30%,var(--neon2) 100%)",
          boxShadow:
            "0 0 30px var(--neon),0 0 60px var(--neon)66",
        }}
      />
      {[0, 60, 120].map((deg, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `1px solid var(--neon)${["66", "44", "33"][i]}`,
            transform: `rotate(${deg}deg) rotateX(${[0, 70, 40][i]}deg)`,
            animation: `rotateOrbit ${[3, 3.8, 4.6][i]}s linear infinite${
              i % 2 === 1 ? " reverse" : ""
            }`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 4,
              left: "50%",
              transform: "translateX(-50%)",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: ["var(--neon)", "var(--neon2)", "var(--neon3)"][i],
              boxShadow: `0 0 12px ${
                ["var(--neon)", "var(--neon2)", "var(--neon3)"][i]
              }`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function ProgressBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const t = document.documentElement.scrollHeight - window.innerHeight;
      setP(t > 0 ? (window.scrollY / t) * 100 : 0);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return <div id="prog" style={{ width: p + "%" }} />;
}

export function OnlinePanel() {
  const [vis, setVis] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const GHOST_NAMES = [
    { n: "HAXOR_X", c: "#ff006e", e: "👾" },
    { n: "dev_girl", c: "#00b4d8", e: "💻" },
    { n: "GamerBhai", c: "#f5a623", e: "🎮" },
    { n: "Phantom", c: "#a855f7", e: "👻" },
  ];

  useEffect(() => {
    setTimeout(() => setVis(true), 1800);
  }, []);

  if (!vis) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9000,
        background: "rgba(7,18,28,.95)",
        border: "1px solid var(--border)",
        backdropFilter: "blur(16px)",
        padding: "14px 18px",
        borderRadius: 8,
        minWidth: isOpen ? 180 : "auto",
        animation: "fadeIn .5s ease",
        transition: "all .3s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: isOpen ? 12 : 0, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--neon)",
              boxShadow: "0 0 8px var(--neon)",
              animation: "onlinePulse 1.5s ease-in-out infinite",
            }}
          />
          {isOpen && (
            <span
              style={{
                fontFamily: "var(--fm)",
                fontSize: ".6rem",
                color: "var(--neon)",
                letterSpacing: 3,
              }}
            >
              {GHOST_NAMES.length + 1} ONLINE
            </span>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--neon)",
            cursor: "pointer",
            fontFamily: "var(--fm)",
            fontSize: ".7rem",
            padding: "2px 6px",
            transition: "all .2s ease",
            transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
          }}
          title={isOpen ? "Minimize" : "Expand"}
        >
          ⌄
        </button>
      </div>
      
      {isOpen && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {GHOST_NAMES.map((g, i) => (
            <div
              key={g.n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                opacity: 0,
                animation: `tagPop .4s ${i * 0.1}s ease forwards`,
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: g.c,
                  boxShadow: `0 0 6px ${g.c}`,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--fm)",
                  fontSize: ".65rem",
                  color: "var(--muted)",
                }}
              >
                {g.e} {g.n}
              </span>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              borderTop: "1px solid var(--border)",
              paddingTop: 8,
              marginTop: 2,
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "var(--neon)",
                animation: "onlinePulse 1s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontFamily: "var(--fm)",
                fontSize: ".65rem",
                color: "var(--neon)",
              }}
            >
              ⚛ YOU (NYN)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
