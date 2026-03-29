import { useState, useRef } from "react";
import { useInView } from "../../hooks/useHooks";
import { SKILLS, COURSES } from "../../data/constants";

function SkillBar({ name, level, delay, visible }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: "var(--fm)", fontSize: ".78rem", color: "var(--text)" }}>
          {name}
        </span>
        <span
          style={{
            fontFamily: "var(--fm)",
            fontSize: ".72rem",
            color: "var(--neon)",
            opacity: visible ? 1 : 0,
            transition: `opacity .5s ${delay + 600}ms`,
          }}
        >
          {level}%
        </span>
      </div>
      <div style={{ height: 5, background: "var(--surface)", borderRadius: 3, overflow: "hidden", border: "1px solid var(--border)" }}>
        <div
          className="skill-fill"
          style={{
            width: visible ? level + "%" : "0%",
            transitionDelay: delay + "ms",
          }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef();
  const vis = useInView(ref);

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: "110px clamp(20px,8vw,140px)",
        background: "linear-gradient(180deg,var(--bg),var(--surface),var(--bg))",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div className={`fade-up${vis ? " in" : ""}`} style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className="sl">// SKILL_TREE.JSON</p>
        <h2 className="st" style={{ marginBottom: 56 }}>
          My Stack<span className="neon">.</span>
        </h2>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
          {Object.entries(SKILLS).map(([cat, list]) => (
            <div key={cat}>
              <div
                style={{
                  fontFamily: "var(--fd)",
                  fontSize: ".72rem",
                  color: "var(--neon2)",
                  letterSpacing: 4,
                  marginBottom: 28,
                  paddingBottom: 14,
                  borderBottom: "1px solid var(--border)",
                  position: "relative",
                }}
              >
                {cat.toUpperCase()}
                <span
                  style={{
                    position: "absolute",
                    bottom: -1,
                    left: 0,
                    width: vis ? "30%" : "0%",
                    height: 1,
                    background: "var(--neon2)",
                    transition: "width 1s ease",
                    display: "block",
                  }}
                />
              </div>
              {list.map((s, i) => (
                <SkillBar key={s.name} {...s} delay={i * 120} visible={vis} />
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 56,
            padding: 32,
            border: "1px solid var(--border)",
            background: "var(--card)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ fontFamily: "var(--fd)", fontSize: ".72rem", color: "var(--neon3)", letterSpacing: 3, marginBottom: 20 }}>
            CURRENTLY EXPLORING
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["TypeScript", "Prisma", "PostgreSQL", "Three.js", "Framer Motion", "Docker", "AWS", "GraphQL"].map((t, i) => (
              <span
                key={t}
                className="tag"
                style={{
                  opacity: vis ? 1 : 0,
                  transform: vis ? "scale(1)" : "scale(.8)",
                  transition: `opacity .4s ${i * 80}ms,transform .4s ${i * 80}ms`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            padding: "16px 24px",
            border: "1px solid var(--border)55",
            display: "flex",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--muted)", letterSpacing: 2 }}>
            PLAYER_PROFILE:
          </span>
          {["BGMI 🔥", "GTA V 🚗", "Minecraft ⛏️", "ETS 2 🚛", "Free Fire 🔫"].map((g) => (
            <span
              key={g}
              style={{
                fontFamily: "var(--fm)",
                fontSize: ".72rem",
                color: "var(--muted)",
                padding: "3px 10px",
                border: "1px solid var(--border)66",
                borderRadius: 2,
                transition: "all .3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "var(--neon4)";
                e.target.style.color = "var(--neon4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "var(--border)66";
                e.target.style.color = "var(--muted)";
              }}
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState("Web Development");
  const ref = useRef();
  const vis = useInView(ref);

  return (
    <section
      id="courses"
      ref={ref}
      style={{
        padding: "110px clamp(20px,8vw,140px)",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className={`sl fade-up${vis ? " in" : ""}`}>// LEARNING_PATHS.EXE</p>
        <h2 className={`st fade-up${vis ? " in" : ""}`} style={{ marginBottom: 56, transitionDelay: ".1s" }}>
          Choose Your <span className="neon">Course</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 40 }}>
          {Object.keys(COURSES).map((course, i) => (
            <button
              key={course}
              onClick={() => setSelectedCourse(course)}
              style={{
                padding: "12px 20px",
                border: selectedCourse === course ? "1px solid var(--neon)" : "1px solid var(--border)",
                background: selectedCourse === course ? "var(--neon)08" : "transparent",
                color: selectedCourse === course ? "var(--neon)" : "var(--muted)",
                fontFamily: "var(--fm)",
                fontSize: ".78rem",
                letterSpacing: 2,
                cursor: "pointer",
                transition: "all .3s",
                borderRadius: 4,
                textTransform: "uppercase",
                opacity: vis ? 1 : 0,
                transform: vis ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                if (selectedCourse !== course) {
                  e.target.style.borderColor = "var(--neon2)";
                  e.target.style.color = "var(--neon2)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCourse !== course) {
                  e.target.style.borderColor = "var(--border)";
                  e.target.style.color = "var(--muted)";
                }
              }}
            >
              {course}
            </button>
          ))}
        </div>

        {selectedCourse && (
          <div
            style={{
              padding: 32,
              border: "1px solid var(--neon)44",
              background: "linear-gradient(135deg, var(--card), var(--surface))",
              borderRadius: 8,
              opacity: 1,
              animation: "fadeIn .4s ease",
            }}
          >
            <h3 style={{ fontFamily: "var(--fd)", fontSize: "1.4rem", color: "var(--neon)", marginBottom: 12 }}>
              {selectedCourse}
            </h3>
            <p style={{ color: "var(--text)", fontSize: ".95rem", marginBottom: 20, lineHeight: 1.7 }}>
              {COURSES[selectedCourse].description}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 24 }}>
              <div>
                <span style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--neon2)", letterSpacing: 1 }}>DURATION</span>
                <p style={{ fontFamily: "var(--fd)", fontSize: "1.2rem", color: "var(--white)", marginTop: 4 }}>
                  {COURSES[selectedCourse].duration}
                </p>
              </div>
              <div>
                <span style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--neon3)", letterSpacing: 1 }}>LEVEL</span>
                <p style={{ fontFamily: "var(--fd)", fontSize: "1.2rem", color: "var(--white)", marginTop: 4 }}>
                  {COURSES[selectedCourse].level}
                </p>
              </div>
              <div>
                <span style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--neon4)", letterSpacing: 1 }}>PROJECTS</span>
                <p style={{ fontFamily: "var(--fd)", fontSize: "1.2rem", color: "var(--white)", marginTop: 4 }}>
                  {COURSES[selectedCourse].projects}
                </p>
              </div>
            </div>

            <div>
              <span style={{ fontFamily: "var(--fm)", fontSize: ".72rem", color: "var(--text)", letterSpacing: 2, display: "block", marginBottom: 12 }}>
                TOPICS COVERED
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {COURSES[selectedCourse].topics.map((topic) => (
                  <span key={topic} className="tag">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <button
              style={{
                marginTop: 24,
                padding: "11px 30px",
                fontFamily: "var(--fm)",
                fontSize: ".78rem",
                letterSpacing: 2,
                border: "1px solid var(--neon)",
                color: "var(--neon)",
                background: "transparent",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                transition: "all .3s",
                textTransform: "uppercase",
              }}
              className="btn btn-p"
            >
              Explore Path →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
