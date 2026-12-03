import { useEffect, useRef } from "react";

// La linea del metodo si riempie mentre si scorre e accende i passi raggiunti.
export default function Pipeline({ t }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const steps = [...el.querySelectorAll(".step")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
      el.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("is-on", p >= (i + 0.35) / steps.length || p === 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="section" id="metodo" aria-labelledby="metodo-t">
      <div className="wrap">
        <div className="section__head">
          <span className="label reveal">{t.method.label}</span>
          <h2 id="metodo-t" className="h2 reveal d1">{t.method.title}</h2>
        </div>
        <div ref={ref} className="pipe">
          <span className="pipe__rail" aria-hidden="true"><i /></span>
          <ol className="pipe__list">
          {t.method.steps.map((s, i) => (
            <li key={s.n} className={`step reveal d${i}`}>
              <span className="step__node" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
