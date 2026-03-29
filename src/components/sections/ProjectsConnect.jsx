import { useState, useRef } from "react";
import { useInView } from "../../hooks/useHooks";
import { PROJECTS, SOCIALS } from "../../data/constants";

function ProjectCard({ proj, index, visible }) {
  const [hov, setHov] = useState(false);
  const sc = { LIVE: "var(--neon)", WIP: "var(--neon3)", OPEN: "var(--neon2)" }[proj.status];

  return (
    <div
      className="card"
      style={{
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(.95)",
        transition: `opacity .7s ${index * 0.15}s,transform .7s ${index * 0.15}s`,
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 100,
          height: 100,
          background: `radial-gradient(circle at top right,${sc}11,transparent)`,
          transition: "opacity .4s",
          opacity: hov ? 1 : 0,
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: "var(--fm)",
            fontSize: ".58rem",
            letterSpacing: 2,
            padding: "3px 10px",
            borderRadius: 2,
            background: sc + "15",
            color: sc,
            border: `1px solid ${sc}33`,
          }}
        >
          <span style={{ animation: hov ? "blink .8s infinite" : "none" }}>◉</span> {proj.status}
        </span>
        <span style={{ fontFamily: "var(--fm)", color: "var(--border)", fontSize: ".72rem" }}>0{index + 1}</span>
      </div>
      <h3 style={{ fontFamily: "var(--fd)", fontSize: "1.15rem", fontWeight: 700, color: hov ? sc : "var(--white)", transition: "color .3s" }}>
        {proj.title}
      </h3>
      <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.75, fontWeight: 300, flex: 1 }}>
        {proj.desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {proj.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <a
        href={proj.link}
        target="_blank"
        rel="noreferrer"
        className="btn btn-p"
        style={{ textAlign: "center", fontSize: ".68rem", marginTop: 6 }}
      >
        {proj.status === "LIVE" ? "View Live →" : proj.status === "WIP" ? "In Progress..." : "Collaborate →"}
      </a>
    </div>
  );
}

export function ProjectsSection() {
  const ref = useRef();
  const vis = useInView(ref);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: "110px clamp(20px,8vw,140px)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className={`sl fade-up${vis ? " in" : ""}`}>// PROJECTS.LOG</p>
        <h2 className={`st fade-up${vis ? " in" : ""}`} style={{ marginBottom: 56, transitionDelay: ".1s" }}>
          What I've <span className="neon">Built</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={i} proj={p} index={i} visible={vis} />
          ))}
        </div>
        <p
          style={{
            marginTop: 40,
            fontFamily: "var(--fm)",
            fontSize: ".72rem",
            color: "var(--muted)",
            textAlign: "center",
            opacity: vis ? 1 : 0,
            transition: "opacity .8s .5s",
          }}
        >
          // More coming soon —{" "}
          <a href="https://github.com/Nayan-withhat" target="_blank" rel="noreferrer" style={{ color: "var(--neon)", textDecoration: "none" }}>
            GitHub ↗
          </a>
        </p>
      </div>
    </section>
  );
}

export function ConnectSection() {
  const ref = useRef();
  const vis = useInView(ref);

  return (
    <section
      id="connect"
      ref={ref}
      style={{
        padding: "110px clamp(20px,8vw,140px)",
        background: "linear-gradient(180deg,var(--bg),var(--surface))",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <p className={`sl fade-up${vis ? " in" : ""}`}>// CONNECT.SSH</p>
        <h2 className={`st fade-up${vis ? " in" : ""}`} style={{ marginBottom: 16, transitionDelay: ".1s" }}>
          Let's <span className="neon">Link Up</span>
        </h2>
        <p
          style={{
            color: "var(--muted)",
            marginBottom: 52,
            fontSize: ".98rem",
            fontWeight: 300,
            lineHeight: 1.85,
            opacity: vis ? 1 : 0,
            transition: "opacity .7s .25s",
          }}
        >
          DM or collaborate on new ideas. Always open to premium builds, performance gigs, and collab projects.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
          {SOCIALS.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="social-link"
              style={{
                opacity: vis ? 1 : 0,
                transform: vis ? "translateX(0)" : "translateX(-20px)",
                transition: `opacity .6s ${i * 0.08}s,transform .6s ${i * 0.08}s`,
              }}
            >
              <span style={{ color: s.color, fontSize: "1.1rem", width: 20, textAlign: "center" }}>{s.icon}</span>
              <span style={{ color: "var(--muted)", fontSize: ".68rem", letterSpacing: 2, flex: 1, textAlign: "left" }}>
                {s.label.toUpperCase()}
              </span>
              <span style={{ color: "var(--border)", fontSize: ".72rem" }}>→</span>
            </a>
          ))}
        </div>
        <div
          style={{
            padding: "20px 28px",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            background: "var(--card)",
            opacity: vis ? 1 : 0,
            transition: "opacity .7s .5s",
            animation: vis ? "neonPulse 3s ease-in-out infinite" : "none",
          }}
        >
          <span style={{ color: "var(--neon)", fontSize: "1.3rem" }}>✉</span>
          <a
            href="mailto:Nayansrajput265@gmail.com"
            style={{
              fontFamily: "var(--fm)",
              fontSize: ".83rem",
              color: "var(--text)",
              textDecoration: "none",
              letterSpacing: 1,
            }}
          >
            Nayansrajput265@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
