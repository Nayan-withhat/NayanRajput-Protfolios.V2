export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#030a0f;--surface:#07121c;--card:#0a1825;--border:#112233;
  --neon:#00f5d4;--neon2:#00b4d8;--neon3:#ff006e;--neon4:#f5a623;
  --text:#c8e6f5;--muted:#4a7a8f;--white:#e8f4fd;
  --fd:'Orbitron',monospace;--fm:'Share Tech Mono',monospace;--fb:'Rajdhani',sans-serif;
}
html{scroll-behavior:smooth;}
body{background:var(--bg);color:var(--text);font-family:var(--fb);overflow-x:hidden;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:var(--bg);}
::-webkit-scrollbar-thumb{background:var(--neon);border-radius:2px;}

@keyframes fadeUp{from{opacity:0;transform:translateY(40px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes glitch1{0%,89%,100%{clip-path:none;transform:translate(0);}90%{clip-path:inset(10% 0 80% 0);transform:translate(-3px,1px);}92%{clip-path:inset(60% 0 10% 0);transform:translate(3px,-1px);}94%{clip-path:none;}}
@keyframes glitch2{0%,89%,100%{clip-path:none;transform:translate(0);opacity:0;}90%{clip-path:inset(10% 0 80% 0);transform:translate(3px,-1px);opacity:.6;color:var(--neon3);}92%{clip-path:inset(60% 0 10% 0);transform:translate(-3px,1px);opacity:.6;color:var(--neon2);}94%{clip-path:none;opacity:0;}}
@keyframes scanLine{0%{top:-5%;}100%{top:105%;}}
@keyframes rotateOrbit{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
@keyframes tiltShift{0%,100%{transform:perspective(600px) rotateX(0deg) rotateY(0deg);}25%{transform:perspective(600px) rotateX(1deg) rotateY(-1deg);}75%{transform:perspective(600px) rotateX(-1deg) rotateY(1deg);}}
@keyframes neonPulse{0%,100%{box-shadow:0 0 5px var(--neon),0 0 10px var(--neon)44;}50%{box-shadow:0 0 20px var(--neon),0 0 40px var(--neon)66;}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
@keyframes tagPop{from{opacity:0;transform:scale(.7);}to{opacity:1;transform:scale(1);}}
@keyframes onlinePulse{0%,100%{opacity:.6;}50%{opacity:1;}}

.fade-up{opacity:0;transform:translateY(36px);transition:opacity .7s ease,transform .7s ease;}
.fade-up.in{opacity:1;transform:translateY(0);}

.sl{font-family:var(--fm);font-size:.7rem;color:var(--neon);letter-spacing:4px;text-transform:uppercase;margin-bottom:8px;}
.st{font-family:var(--fd);font-size:clamp(1.8rem,4vw,2.8rem);font-weight:900;color:var(--white);line-height:1.05;}
.neon{color:var(--neon);text-shadow:0 0 20px var(--neon)88;}

.btn{display:inline-block;padding:11px 30px;font-family:var(--fm);font-size:.78rem;letter-spacing:2px;text-decoration:none;position:relative;overflow:hidden;transition:all .3s;background:transparent;}
.btn-p{border:1px solid var(--neon);color:var(--neon);}
.btn-p::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,var(--neon)22,transparent);transform:translateX(-100%);transition:transform .5s;}
.btn-p:hover::before{transform:translateX(100%);}
.btn-p:hover{box-shadow:0 0 30px var(--neon)55;text-shadow:0 0 8px var(--neon);}
.btn-s{border:1px solid var(--border);color:var(--muted);}
.btn-s:hover{border-color:var(--neon2);color:var(--neon2);box-shadow:0 0 15px var(--neon2)33;}

.card{background:var(--card);border:1px solid var(--border);transition:border-color .4s,box-shadow .4s,transform .4s;}
.card:hover{border-color:var(--neon)66;box-shadow:0 0 40px var(--neon)0d,0 12px 40px rgba(0,0,0,.5);transform:translateY(-6px);}

.skill-fill{height:100%;border-radius:2px;width:0%;background:linear-gradient(90deg,var(--neon2),var(--neon));box-shadow:0 0 8px var(--neon)66;transition:width 1.6s cubic-bezier(.4,0,.2,1);}

.social-link{display:flex;align-items:center;gap:12px;color:var(--muted);text-decoration:none;font-family:var(--fm);font-size:.78rem;letter-spacing:1px;padding:14px 18px;border:1px solid var(--border);transition:all .35s;position:relative;overflow:hidden;}
.social-link::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--neon);transform:scaleY(0);transition:transform .3s;transform-origin:bottom;}
.social-link:hover{border-color:var(--neon)66;color:var(--neon);background:var(--neon)06;transform:translateX(6px);}
.social-link:hover::before{transform:scaleY(1);}

.tag{background:var(--neon)12;border:1px solid var(--neon)44;color:var(--neon);font-family:var(--fm);font-size:.62rem;letter-spacing:1px;padding:3px 10px;border-radius:2px;transition:all .3s;display:inline-block;}
.tag:hover{background:var(--neon)22;box-shadow:0 0 10px var(--neon)44;transform:scale(1.05);}

.nav-link{color:var(--muted);text-decoration:none;font-family:var(--fm);font-size:.72rem;letter-spacing:2px;text-transform:uppercase;padding:6px 0;position:relative;transition:color .3s;}
.nav-link::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--neon);transition:width .35s;}
.nav-link:hover,.nav-link.active{color:var(--neon);text-shadow:0 0 10px var(--neon);}
.nav-link:hover::after,.nav-link.active::after{width:100%;}

#prog{position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,var(--neon2),var(--neon),var(--neon3));z-index:10000;box-shadow:0 0 8px var(--neon);transition:width .1s linear;}

@media(max-width:700px){
  .desktop-nav{display:none!important;}
  .hamburger{display:block!important;}
  .two-col{grid-template-columns:1fr!important;}
}
`;
