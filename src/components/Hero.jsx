import { lazy, Suspense, useEffect, useRef, useState } from "react";
import NetworkSVG from "./NetworkSVG.jsx";
import { Arrow } from "./icons.jsx";
import { prefersReducedMotion } from "../lib/useEffects.js";

// three.js pesa: si scarica solo nel browser, dopo il resto della pagina.
const Hero3D = lazy(() => import("./Hero3D.jsx"));

function canWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

export default function Hero({ t, mailHref }) {
  const box = useRef(null);
  const [want3D, setWant3D] = useState(false);
  const [visible, setVisible] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !canWebGL()) return;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
    idle(() => setWant3D(true));
    // ferma l'animazione quando l'hero non si vede o la scheda è in background
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="prompt reveal"><b>&gt;</b> {t.hero.prompt} <span className="caret" aria-hidden="true" /></p>
          <h1 id="hero-title" className="reveal d1">
            {t.hero.title[0]} {t.hero.title[1]} <span className="glow">{t.hero.title[2]}</span>
          </h1>
          <p className="lead reveal d2">{t.hero.lead}</p>
          <div className="hero__actions reveal d3">
            <a className="btn btn--primary" href={mailHref || "#contatti"}>{t.hero.primary} <Arrow /></a>
            <a className="btn" href="#lavori">{t.hero.secondary}</a>
          </div>
          <p className="status reveal d3"><i aria-hidden="true" /> {t.hero.status}</p>
        </div>
        <div ref={box} className={"hero__visual" + (live ? " is-live" : "")}>
          <NetworkSVG className="hero__fallback" />
          {want3D && (
            <Suspense fallback={null}>
              <Hero3D active={visible} label={t.hero.canvas} onReady={() => setLive(true)} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
