import { useRef, useState } from "react";
import { useInView } from "../../hooks/useHooks";
import { Glitch, Typewriter, Atom, OnlinePanel } from "../common/Elements";
import { CursorCustomizer } from "../common/CursorCustomizer";

export function HeroSection() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "80px clamp(20px,8vw,140px) 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg,transparent,var(--neon)44,transparent)",
          animation: "scanLine 8s linear infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle,var(--neon)07 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle,var(--neon3)06 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          flexWrap: "wrap",
          gap: 40,
        }}
      >
        <div style={{ maxWidth: 680, animation: "fadeUp .9s ease forwards" }}>
          <p className="sl" style={{ marginBottom: 20 }}>
            // PORTFOLIO_v2.0 — MULTIPLAYER MODE ✓
          </p>
          <p
            style={{
              fontFamily: "var(--fm)",
              fontSize: "clamp(.85rem,2vw,1.05rem)",
              color: "var(--muted)",
              letterSpacing: 4,
              marginBottom: 10,
            }}
          >
            Hello, I'm
          </p>
          <Glitch sz="clamp(3rem,10vw,6.5rem)">NAYAN</Glitch>
          <div
            style={{
              fontFamily: "var(--fd)",
              fontSize: "clamp(3rem,10vw,6.5rem)",
              color: "var(--neon)",
              fontWeight: 900,
              letterSpacing: -2,
              textShadow: "0 0 50px var(--neon)55",
              lineHeight: 1.02,
              marginBottom: 20,
            }}
          >
            RAJPUT
          </div>
          <p style={{ fontSize: "clamp(1rem,2.5vw,1.3rem)", color: "var(--text)", marginBottom: 28 }}>
            <Typewriter
              phrases={[
                "Frontend Developer 🖥️",
                "Gamer at Heart 🎮",
                "UI Experimenter ⚡",
                "Building Daily 🔥",
                "React Learner ⚛",
              ]}
            />
          </p>
          <p
            style={{
              color: "var(--muted)",
              fontFamily: "var(--fm)",
              fontSize: ".82rem",
              marginBottom: 44,
              maxWidth: 500,
              lineHeight: 1.9,
            }}
          >
            Beginner dev from Surat, Gujarat. Gaming aesthetics → clean web UIs. Turning tea ☕ into code since 2024.
          </p>

          {/* Cursor Customizer Section */}
          <div
            style={{
              marginBottom: 44,
              padding: "24px",
              border: "1px solid var(--neon)44",
              background: "linear-gradient(135deg, var(--neon)06, transparent)",
              borderRadius: 6,
            }}
          >
            <div
              style={{
                fontFamily: "var(--fm)",
                fontSize: ".75rem",
                color: "var(--muted)",
                marginBottom: 16,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              🎮 Customize Your Experience
            </div>
            <CursorCustomizer />
          </div>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
            <a href="#about" className="btn btn-p">
              Start Journey ↓
            </a>
            <a href="#connect" className="btn btn-s">
              Get In Touch
            </a>
          </div>
          <div style={{ display: "flex", gap: 44, flexWrap: "wrap" }}>
            {[
              ["5+", "Projects"],
              ["1+", "Year"],
              ["∞", "Grind"],
            ].map(([n, l], i) => (
              <div key={l} style={{ animation: `fadeUp .9s ${0.2 + i * 0.15}s ease both` }}>
                <div
                  style={{
                    fontFamily: "var(--fd)",
                    fontSize: "clamp(1.6rem,4vw,2.4rem)",
                    fontWeight: 900,
                    color: "var(--neon)",
                    textShadow: "0 0 20px var(--neon)88",
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontFamily: "var(--fm)",
                    fontSize: ".6rem",
                    color: "var(--muted)",
                    letterSpacing: 3,
                    marginTop: 4,
                  }}
                >
                  {l.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ animation: "fadeIn 1.2s .4s ease both", flex: "0 0 auto" }}>
          <Atom />
        </div>
      </div>

      {/* Online Panel - Hero Only */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9000 }}>
        <OnlinePanel />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ fontFamily: "var(--fm)", fontSize: ".6rem", color: "var(--muted)", letterSpacing: 3 }}>
          SCROLL
        </span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,var(--neon),transparent)" }} />
        <div
          style={{
            width: 6,
            height: 6,
            background: "var(--neon)",
            borderRadius: "50%",
            animation: "float 1.5s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}

export function AboutSection() {
  const ref = useRef();
  const vis = useInView(ref);

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "110px clamp(20px,8vw,140px)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "35%",
          background: "linear-gradient(90deg,transparent,var(--neon)03)",
          pointerEvents: "none",
        }}
      />
      <div className={`fade-up${vis ? " in" : ""}`} style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className="sl">// ABOUT.EXE</p>
        <h2 className="st" style={{ marginBottom: 52 }}>
          Who Am I<span className="neon">?</span>
        </h2>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            {[
              "Yo! I'm **Nayan Rajput** — a beginner developer with a gamer's heart 🎮. Based in Surat, Gujarat, India.",
              "My journey started from gaming and tech curiosity — now I'm deep into coding, design, and backend logic.",
              "Every day I learn something new and push my skills forward — because the grind never stops 🔥",
            ].map((para, i) => (
              <p
                key={i}
                style={{
                  color: i === 0 ? "var(--text)" : "var(--muted)",
                  lineHeight: 1.9,
                  fontSize: i === 0 ? "1.05rem" : ".95rem",
                  fontWeight: 300,
                  marginBottom: 20,
                  opacity: vis ? 1 : 0,
                  transform: vis ? "translateX(0)" : "translateX(-20px)",
                  transition: `opacity .7s ${i * 0.15}s,transform .7s ${i * 0.15}s`,
                }}
              >
                {para.split("**").map((part, pi) =>
                  pi % 2 === 1 ? (
                    <strong key={pi} style={{ color: "var(--white)" }}>
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["Location", "Surat, Gujarat, India 🇮🇳"],
              ["Status", "Open to Collabs & Freelance ✅"],
              ["Focus", "Frontend → Full Stack 🚀"],
              ["Interests", "Gaming, UI/UX, Open Source"],
              ["Email", "Nayansrajput265@gmail.com"],
            ].map(([k, v], i) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                  padding: "13px 18px",
                  borderLeft: "2px solid var(--neon)55",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  opacity: vis ? 1 : 0,
                  transform: vis ? "translateX(0)" : "translateX(20px)",
                  transition: `opacity .6s ${0.1 + i * 0.1}s,transform .6s ${0.1 + i * 0.1}s`,
                }}
              >
                <span style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--neon)", letterSpacing: 1, minWidth: 76, paddingTop: 2 }}>
                  {k}:
                </span>
                <span style={{ color: "var(--text)", fontSize: ".88rem", fontWeight: 300 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
