import { useState, useRef } from "react";

const CURSOR_THEMES = [
  { name: "Neon Green", primary: "#00ff41", secondary: "#1ee038", code: "neon-green" },
  { name: "Cyber Blue", primary: "#00b4d8", secondary: "#0096c7", code: "cyber-blue" },
  { name: "Hot Pink", primary: "#ff006e", secondary: "#f72585", code: "hot-pink" },
  { name: "Purple Storm", primary: "#a855f7", secondary: "#7c3aed", code: "purple" },
  { name: "Orange Fire", primary: "#f5a623", secondary: "#fb8500", code: "orange" },
  { name: "Cyan Wave", primary: "#06ffa5", secondary: "#00d9ff", code: "cyan" },
];

export function CursorCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(
    localStorage.getItem("cursorTheme") || "neon-green"
  );
  const modalRef = useRef(null);

  const handleThemeSelect = (theme) => {
    setCurrentTheme(theme.code);
    localStorage.setItem("cursorTheme", theme.code);
    
    // Apply theme to cursor
    const root = document.documentElement;
    const selectedTheme = CURSOR_THEMES.find(t => t.code === theme.code);
    if (selectedTheme) {
      root.style.setProperty("--cursor-primary", selectedTheme.primary);
      root.style.setProperty("--cursor-secondary", selectedTheme.secondary);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  const selectedTheme = CURSOR_THEMES.find((t) => t.code === currentTheme);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: "10px 20px",
          fontSize: ".85rem",
          fontFamily: "var(--fm)",
          background: "linear-gradient(135deg, var(--neon)22, var(--neon2)22)",
          color: "var(--neon)",
          border: "1px solid var(--neon)66",
          borderRadius: 4,
          cursor: "pointer",
          transition: "all .3s ease",
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "linear-gradient(135deg, var(--neon)44, var(--neon2)44)";
          e.target.style.boxShadow = "0 0 15px var(--neon)55";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "linear-gradient(135deg, var(--neon)22, var(--neon2)22)";
          e.target.style.boxShadow = "none";
        }}
      >
        🎨 Customize Cursor
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          onClick={handleBackdropClick}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 5000,
            animation: "fadeIn .3s ease",
          }}
        >
          <div
            ref={modalRef}
            style={{
              background: "linear-gradient(135deg, var(--surface)ee, var(--bg)ee)",
              border: "1px solid var(--neon)55",
              borderRadius: 12,
              padding: "32px",
              maxWidth: 520,
              width: "90%",
              maxHeight: "80vh",
              overflow: "auto",
              boxShadow: "0 0 40px var(--neon)44",
              animation: "fadeUp .3s ease",
            }}
          >
            {/* Header */}
            <div style={{ marginBottom: 28 }}>
              <h2
                style={{
                  fontFamily: "var(--fd)",
                  fontSize: "1.5rem",
                  color: "var(--neon)",
                  marginBottom: 8,
                  letterSpacing: 2,
                }}
              >
                CURSOR THEMES
              </h2>
              <div
                style={{
                  height: 2,
                  background: "linear-gradient(90deg, var(--neon), transparent)",
                  margin: "12px 0",
                }}
              />
            </div>

            {/* Current Theme Info */}
            {selectedTheme && (
              <div
                style={{
                  padding: "16px",
                  border: "1px solid var(--neon)55",
                  background: "linear-gradient(135deg, var(--neon)08, transparent)",
                  borderRadius: 6,
                  marginBottom: 24,
                }}
              >
                <div style={{ marginBottom: 12 }}>
                  <span
                    style={{
                      fontFamily: "var(--fm)",
                      fontSize: ".65rem",
                      color: "var(--muted)",
                      letterSpacing: 2,
                    }}
                  >
                    CURRENT THEME
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--fd)",
                      fontSize: "1.1rem",
                      color: "var(--neon)",
                      marginTop: 6,
                    }}
                  >
                    {selectedTheme.name}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: selectedTheme.primary,
                      boxShadow: `0 0 15px ${selectedTheme.primary}`,
                    }}
                  />
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: selectedTheme.secondary,
                      boxShadow: `0 0 10px ${selectedTheme.secondary}`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Theme Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 24,
              }}
            >
              {CURSOR_THEMES.map((theme) => (
                <button
                  key={theme.code}
                  onClick={() => handleThemeSelect(theme)}
                  style={{
                    padding: "16px",
                    border:
                      currentTheme === theme.code
                        ? `2px solid ${theme.primary}`
                        : "1px solid var(--border)",
                    background:
                      currentTheme === theme.code
                        ? `linear-gradient(135deg, ${theme.primary}15, ${theme.secondary}15)`
                        : "var(--bg)",
                    borderRadius: 6,
                    cursor: "pointer",
                    transition: "all .3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = `0 0 20px ${theme.primary}55`;
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = "none";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: theme.primary,
                        boxShadow: `0 0 12px ${theme.primary}`,
                      }}
                    />
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: theme.secondary,
                        boxShadow: `0 0 8px ${theme.secondary}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--fm)",
                      fontSize: ".8rem",
                      color: "var(--text)",
                      textAlign: "left",
                    }}
                  >
                    {theme.name}
                  </div>
                </button>
              ))}
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              style={{
                width: "100%",
                padding: "12px",
                fontFamily: "var(--fm)",
                fontSize: ".85rem",
                background: "transparent",
                color: "var(--text)",
                border: "1px solid var(--text)44",
                borderRadius: 4,
                cursor: "pointer",
                letterSpacing: 1,
                transition: "all .2s ease",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "var(--text)88";
                e.target.style.background = "var(--text)08";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "var(--text)44";
                e.target.style.background = "transparent";
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
