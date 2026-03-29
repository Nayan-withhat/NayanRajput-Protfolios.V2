import { useEffect, useRef, useState, useCallback } from "react";

// ─── Config ───────────────────────────────────────────────────────────────────
const GHOSTS = [
  { id: 1, name: "HAXOR_X",   color: "#ff006e", emoji: "👾" },
  { id: 2, name: "dev_girl",  color: "#00b4d8", emoji: "💻" },
  { id: 3, name: "GamerBhai", color: "#f5a623", emoji: "🎮" },
  { id: 4, name: "Phantom",   color: "#a855f7", emoji: "👻" },
];

const PARTICLE_COLORS = ["#00f5d4","#00b4d8","#ff006e","#f5a623","#a855f7","#ffffff"];

// ─── Easing ───────────────────────────────────────────────────────────────────
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ─── Ghost path generator ─────────────────────────────────────────────────────
function generateGhostPath(vw, vh) {
  const points = [];
  const count = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    points.push({
      x: 60 + Math.random() * (vw - 120),
      y: 60 + Math.random() * (vh - 120),
      duration: 2500 + Math.random() * 3500,
    });
  }
  return points;
}

// ─── Canvas Cursor Engine ─────────────────────────────────────────────────────
export function MultiplayerCursor() {
  const canvasRef = useRef();
  const stateRef = useRef({
    mouse: { x: -200, y: -200 },
    ring: { x: -200, y: -200 },
    trail: [],
    particles: [],
    clickRings: [],
    ghosts: [],
    hovering: false,
    frame: 0,
  });
  const rafRef = useRef();

  // ── Init ghosts ────────────────────────────────────────────────────────────
  const initGhosts = useCallback((vw, vh) => {
    stateRef.current.ghosts = GHOSTS.map((g, i) => {
      const path = generateGhostPath(vw, vh);
      return {
        ...g,
        x: path[0].x,
        y: path[0].y,
        trail: [],
        path,
        pathIdx: 0,
        pathT: 0,
        typing: false,
        typingTimer: 0,
        typingText: "",
        active: true,
        // stagger start
        startDelay: i * 1200,
        started: false,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let vw = canvas.width = window.innerWidth;
    let vh = canvas.height = window.innerHeight;

    initGhosts(vw, vh);

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      vw = canvas.width = window.innerWidth;
      vh = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // ── Mouse move ────────────────────────────────────────────────────────────
    const onMove = (e) => {
      const s = stateRef.current;
      s.mouse.x = e.clientX;
      s.mouse.y = e.clientY;

      // Trail
      s.trail.push({ x: e.clientX, y: e.clientY, life: 1, size: 4 + Math.random() * 3 });
      if (s.trail.length > 28) s.trail.shift();
    };
    window.addEventListener("mousemove", onMove);

    // ── Click explosion ───────────────────────────────────────────────────────
    const onClick = (e) => {
      const s = stateRef.current;
      // Burst particles
      for (let i = 0; i < 22; i++) {
        const angle = (Math.PI * 2 * i) / 22 + Math.random() * 0.3;
        const speed = 2.5 + Math.random() * 5.5;
        const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
        s.particles.push({
          x: e.clientX, y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1, size: 2.5 + Math.random() * 3.5,
          color, decay: 0.02 + Math.random() * 0.03,
          gravity: 0.08,
        });
      }
      // Click rings
      s.clickRings.push({ x: e.clientX, y: e.clientY, r: 8, life: 1, color: "#00f5d4" });
      s.clickRings.push({ x: e.clientX, y: e.clientY, r: 4, life: 1, color: "#ffffff", delay: 3 });
    };
    window.addEventListener("click", onClick);

    // ── Hover detection ───────────────────────────────────────────────────────
    const onEnter = () => { stateRef.current.hovering = true; };
    const onLeave = () => { stateRef.current.hovering = false; };
    const interactives = () => document.querySelectorAll("a,button,.card,.btn,.social-link,.nav-link,[role='button']");
    const attachHover = () => {
      interactives().forEach(el => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };
    attachHover();
    const hoverInterval = setInterval(attachHover, 2000);

    // ── Ghost typing messages ─────────────────────────────────────────────────
    const ghostMessages = [
      "nice portfolio bhai 🔥", "React go brrr ⚛", "khatnak design!",
      "let's collab?", "BGMI later?", "shiping code...", "git commit -m 'vibes'",
      "npm install everything", "console.log(bhai)", "/* TODO: sleep */",
    ];

    // ── Render loop ───────────────────────────────────────────────────────────
    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now) => {
      const dt = now - lastTime;
      lastTime = now;
      elapsed += dt;

      const s = stateRef.current;
      ctx.clearRect(0, 0, vw, vh);

      // ── Ring lerp ──────────────────────────────────────────────────────────
      s.ring.x += (s.mouse.x - s.ring.x) * 0.11;
      s.ring.y += (s.mouse.y - s.ring.y) * 0.11;

      // ── USER TRAIL ─────────────────────────────────────────────────────────
      s.trail.forEach((pt, i) => {
        pt.life -= 0.06;
        if (pt.life <= 0) return;
        const a = pt.life * 0.5;
        const sz = pt.size * pt.life;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,245,212,${a})`;
        ctx.fill();
        // glow
        ctx.shadowColor = "#00f5d4";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      s.trail = s.trail.filter(p => p.life > 0);

      // ── PARTICLES ──────────────────────────────────────────────────────────
      s.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.97;
        p.life -= p.decay;
        if (p.life <= 0) return;

        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      });
      s.particles = s.particles.filter(p => p.life > 0);

      // ── CLICK RINGS ────────────────────────────────────────────────────────
      s.clickRings.forEach(r => {
        if (r.delay) { r.delay--; return; }
        r.r += 4.5;
        r.life -= 0.055;
        if (r.life <= 0) return;
        ctx.save();
        ctx.globalAlpha = r.life * 0.8;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      s.clickRings = s.clickRings.filter(r => r.life > 0);

      // ── GHOST CURSORS ──────────────────────────────────────────────────────
      s.ghosts.forEach((g, gi) => {
        if (!g.started) {
          if (elapsed < g.startDelay) return;
          g.started = true;
        }

        // Move along path
        const from = g.path[g.pathIdx];
        const to = g.path[(g.pathIdx + 1) % g.path.length];
        g.pathT += dt / to.duration;
        if (g.pathT >= 1) {
          g.pathT = 0;
          g.pathIdx = (g.pathIdx + 1) % g.path.length;
          // Occasionally trigger typing
          if (Math.random() < 0.3) {
            g.typing = true;
            g.typingTimer = 120;
            g.typingText = ghostMessages[Math.floor(Math.random() * ghostMessages.length)];
          }
          // Regenerate path occasionally
          if (g.pathIdx === 0) {
            g.path = generateGhostPath(vw, vh);
          }
        }
        const t = easeInOutCubic(Math.min(g.pathT, 1));
        g.x = from.x + (to.x - from.x) * t;
        g.y = from.y + (to.y - from.y) * t;

        // Ghost trail
        g.trail.push({ x: g.x, y: g.y, life: 1 });
        if (g.trail.length > 16) g.trail.shift();

        // Draw ghost trail
        g.trail.forEach((pt, i) => {
          pt.life -= 0.07;
          if (pt.life <= 0) return;
          const a = pt.life * 0.25;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5 * pt.life, 0, Math.PI * 2);
          ctx.fillStyle = g.color;
          ctx.globalAlpha = a;
          ctx.fill();
          ctx.globalAlpha = 1;
        });
        g.trail = g.trail.filter(p => p.life > 0);

        // Draw ghost cursor SVG-style arrow
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.shadowColor = g.color;
        ctx.shadowBlur = 14;

        // Arrow cursor shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 18);
        ctx.lineTo(4.5, 13.5);
        ctx.lineTo(8, 20);
        ctx.lineTo(10, 19);
        ctx.lineTo(6.5, 12.5);
        ctx.lineTo(12, 12.5);
        ctx.closePath();
        ctx.fillStyle = g.color;
        ctx.fill();
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();

        // Name tag
        const tag = `${g.emoji} ${g.name}`;
        ctx.font = "bold 11px 'Share Tech Mono', monospace";
        const tw = ctx.measureText(tag).width;
        const tx = g.x + 16;
        const ty = g.y + 2;

        // Tag bg
        ctx.save();
        ctx.shadowColor = g.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.roundRect(tx - 4, ty - 12, tw + 12, 20, 4);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#000";
        ctx.font = "bold 11px 'Share Tech Mono', monospace";
        ctx.fillText(tag, tx + 2, ty + 1);

        // Typing bubble
        if (g.typing && g.typingTimer > 0) {
          g.typingTimer--;
          if (g.typingTimer <= 0) g.typing = false;

          const progress = 1 - g.typingTimer / 120;
          const visibleChars = Math.floor(progress * g.typingText.length);
          const visText = g.typingText.slice(0, visibleChars) + (g.typingTimer > 10 ? "▋" : "");

          ctx.font = "12px 'Share Tech Mono', monospace";
          const bw = ctx.measureText(visText).width + 20;
          const bx = g.x + 16;
          const by = g.y + 28;

          ctx.save();
          ctx.globalAlpha = Math.min(1, g.typingTimer < 20 ? g.typingTimer / 20 : 1);
          ctx.fillStyle = "rgba(10,24,37,0.92)";
          ctx.strokeStyle = g.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, 26, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#e8f4fd";
          ctx.fillText(visText, bx + 10, by + 17);
          ctx.restore();
        }
      });

      // ── USER DOT ───────────────────────────────────────────────────────────
      const { x, y } = s.mouse;
      const hovering = s.hovering;
      const dotR = hovering ? 5 : 7;
      const ringR = hovering ? 22 : 16;

      // Outer ring
      ctx.save();
      ctx.strokeStyle = hovering ? "#ff006e" : "#00f5d4";
      ctx.lineWidth = 1;
      ctx.shadowColor = hovering ? "#ff006e" : "#00f5d4";
      ctx.shadowBlur = 12;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(s.ring.x, s.ring.y, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Crosshair ticks on ring
      if (hovering) {
        const ticks = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];
        ticks.forEach(angle => {
          ctx.save();
          ctx.strokeStyle = "#ff006e";
          ctx.lineWidth = 1.5;
          ctx.shadowColor = "#ff006e";
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.moveTo(s.ring.x + Math.cos(angle) * (ringR - 5), s.ring.y + Math.sin(angle) * (ringR - 5));
          ctx.lineTo(s.ring.x + Math.cos(angle) * (ringR + 5), s.ring.y + Math.sin(angle) * (ringR + 5));
          ctx.stroke();
          ctx.restore();
        });
      }

      // Dot
      ctx.save();
      ctx.shadowColor = hovering ? "#ff006e" : "#00f5d4";
      ctx.shadowBlur = 20;
      ctx.fillStyle = hovering ? "#ff006e" : "#00f5d4";
      ctx.beginPath();
      ctx.arc(x, y, dotR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Pulse ring on dot
      const pulseR = dotR + 4 + Math.sin(elapsed * 0.005) * 3;
      ctx.save();
      ctx.strokeStyle = hovering ? "#ff006e" : "#00f5d4";
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.3 + Math.sin(elapsed * 0.005) * 0.2;
      ctx.beginPath();
      ctx.arc(x, y, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      clearInterval(hoverInterval);
    };
  }, [initGhosts]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", inset: 0,
        zIndex: 99999,
        pointerEvents: "none",
        width: "100vw", height: "100vh",
      }}
    />
  );
}

// ─── CSS to hide default cursor ───────────────────────────────────────────────
export const cursorCSS = `
  * { cursor: none !important; }
  body { cursor: none !important; }
`;
