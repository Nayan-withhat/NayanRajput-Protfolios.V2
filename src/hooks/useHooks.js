import { useState, useEffect } from "react";

export function useInView(ref, thr = 0.12) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setV(true);
    }, { threshold: thr });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, thr]);
  return v;
}

export function useNavScroll() {
  const [sc, setSc] = useState(false);
  const [ac, setAc] = useState("home");

  useEffect(() => {
    const fn = () => {
      setSc(window.scrollY > 50);
      const links = ["home", "about", "skills", "courses", "projects", "connect"];
      for (const id of [...links].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setAc(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return { sc, ac };
}

export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const t = document.documentElement.scrollHeight - window.innerHeight;
      setP(t > 0 ? (window.scrollY / t) * 100 : 0);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return p;
}
