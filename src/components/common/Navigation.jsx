import { useState } from "react";
import { LINKS } from "../../data/constants";
import { useNavScroll } from "../../hooks/useHooks";

export function Navbar() {
  const { sc, ac } = useNavScroll();
  const [op, setOp] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 800,
        height: 64,
        background: sc ? "rgba(3,10,15,.96)" : "transparent",
        backdropFilter: sc ? "blur(16px)" : "none",
        borderBottom: sc ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all .45s",
        padding: "0 clamp(20px,6vw,120px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontFamily: "var(--fd)",
          fontSize: ".9rem",
          fontWeight: 900,
          letterSpacing: 3,
          color: "var(--neon)",
          textShadow: "0 0 14px var(--neon)88",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <img 
          src="/logo.svg" 
          alt="NYN Logo" 
          style={{ width: 32, height: 32, filter: "drop-shadow(0 0 8px var(--neon))" }}
        />
        NYN<span style={{ color: "var(--white)" }}>.DEV</span>
      </div>
      <div className="desktop-nav" style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={`nav-link${ac === l.toLowerCase() ? " active" : ""}`}
          >
            {l}
          </a>
        ))}
        <a
          href="mailto:Nayansrajput265@gmail.com"
          className="btn btn-p"
          style={{ padding: "6px 18px", fontSize: ".68rem" }}
        >
          Hire Me
        </a>
      </div>
      <button
        className="hamburger"
        onClick={() => setOp(!op)}
        style={{
          display: "none",
          background: "none",
          border: "1px solid var(--border)",
          color: "var(--neon)",
          padding: "6px 12px",
          fontFamily: "var(--fm)",
          fontSize: ".8rem",
        }}
      >
        {op ? "✕" : "≡"}
      </button>
      {op && (
        <div
          style={{
            position: "fixed",
            top: 64,
            left: 0,
            right: 0,
            background: "rgba(3,10,15,.98)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border)",
            padding: 28,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            zIndex: 799,
          }}
        >
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="nav-link"
              onClick={() => setOp(false)}
              style={{ fontSize: ".95rem" }}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "24px clamp(20px,8vw,140px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
        position: "relative",
        zIndex: 2,
        background: "var(--bg)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--fm)",
          fontSize: ".65rem",
          color: "var(--border)",
        }}
      >
        © 2025 NAYANRAJPUT — BUILT WITH REACT ⚛ + LOVE ❤️
      </span>
      <span
        style={{
          fontFamily: "var(--fm)",
          fontSize: ".65rem",
          color: "var(--neon)",
        }}
      >
        SURAT, GUJARAT, INDIA 🇮🇳
      </span>
    </footer>
  );
}
