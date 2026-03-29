import { useState, useEffect, useRef } from "react";

export function ReactCanvas() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let W = (c.width = window.innerWidth);
    const H = (c.height = window.innerHeight * 5);
    let id;
    const BITS = [
      "⚛",
      "const",
      "=>",
      "{}",
      "[]",
      "</>",
      "useState",
      "useRef",
      "0xFF",
      "npm i",
      "git push",
      "01",
      "10",
      "null",
      "async",
      "await",
      "props",
      "map",
      "&&",
      "||",
      "return",
      "export",
      "import",
      "jsx",
      "tsx",
      "useEffect",
      "onClick",
      "className",
    ];
    const cols = Math.floor(W / 26);
    const drops = Array.from({ length: cols }, () => -Math.random() * 80);
    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.3 + 0.06,
      sz: Math.random() * 8 + 7,
      txt: BITS[Math.floor(Math.random() * BITS.length)],
      col: ["#00f5d4", "#00b4d8", "#ff006e", "#f5a623", "#00f5d4", "#00b4d8"][
        Math.floor(Math.random() * 6)
      ],
      ph: Math.random() * Math.PI * 2,
      spd: Math.random() * 0.018 + 0.004,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = "10px 'Share Tech Mono'";
      const chars = "01アイウカキクサシスタチツ";
      for (let i = 0; i < cols; i++) {
        if (drops[i] * 26 > 0 && drops[i] * 26 < H) {
          ctx.fillStyle = `rgba(0,245,212,${0.05 + Math.random() * 0.04})`;
          ctx.fillText(
            chars[Math.floor(Math.random() * chars.length)],
            i * 26,
            drops[i] * 26
          );
        }
        if (drops[i] * 26 > H && Math.random() > 0.988) drops[i] = 0;
        drops[i] += 0.3;
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x,
            dy = pts[i].y - pts[j].y,
            d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(0,245,212,${(1 - d / 150) * 0.07})`;
            ctx.lineWidth = 0.4;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      pts.forEach((p) => {
        p.ph += p.spd;
        ctx.font = `${p.sz}px 'Share Tech Mono'`;
        ctx.globalAlpha = Math.min(0.5, Math.max(0, p.a + Math.sin(p.ph) * 0.12));
        ctx.shadowColor = p.col;
        ctx.shadowBlur = 6;
        ctx.fillStyle = p.col;
        ctx.fillText(p.txt, p.x, p.y);
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -60) p.x = W + 10;
        if (p.x > W + 60) p.x = -10;
        if (p.y < -20) p.y = H + 10;
        if (p.y > H + 20) p.y = 0;
      });
      id = requestAnimationFrame(loop);
    };
    loop();
    const onResize = () => {
      W = c.width = window.innerWidth;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
