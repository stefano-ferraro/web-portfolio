import { useCallback, useEffect, useRef, useState } from "react";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import { Close, ChevronL, ChevronR } from "../components/icons.jsx";
import { usePageEffects } from "../lib/useEffects.js";
import { pathFor } from "../routes.js";

const IMAGES = ["/assets/blender/images/render-1.png", "/assets/blender/images/render-2.png"];
const VIDEOS = ["/assets/blender/videos/animation-1.webm"];

function Lightbox({ t, index, onClose, onMove }) {
  const closeRef = useRef(null);
  const touch = useRef(null);
  useEffect(() => {
    const prevFocus = document.activeElement;
    closeRef.current.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onMove(1);
      else if (e.key === "ArrowLeft") onMove(-1);
      else if (e.key === "Tab") {
        // tiene il focus dentro la finestra
        const f = [...document.querySelectorAll(".lightbox button")];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus && prevFocus.focus();
    };
  }, [onClose, onMove]);

  return (
    <div
      className="lightbox" role="dialog" aria-modal="true" aria-label={t.blender.lb.label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) onMove(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <img src={IMAGES[index]} alt={`${t.blender.alt} ${index + 1}`} />
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label={t.blender.lb.close}><Close /></button>
      <button type="button" className="lightbox__btn lightbox__prev" onClick={() => onMove(-1)} aria-label={t.blender.lb.prev}><ChevronL /></button>
      <button type="button" className="lightbox__btn lightbox__next" onClick={() => onMove(1)} aria-label={t.blender.lb.next}><ChevronR /></button>
      <span className="lightbox__count" aria-live="polite">{index + 1} / {IMAGES.length}</span>
    </div>
  );
}

export default function Blender({ t, lang }) {
  usePageEffects();
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d) => setOpen((i) => (i + d + IMAGES.length) % IMAGES.length), []);
  return (
    <>
      <Nav t={t} lang={lang} page="blender" />
      <main id="main" className="wrap">
        <header className="page-head">
          <a className="back reveal" href={pathFor("home", lang) + "#lavori"}>← {t.blender.back}</a>
          <span className="label reveal">{t.blender.eyebrow}</span>
          <h1 className="reveal d1">{t.blender.title}</h1>
          <p className="lead reveal d2">{t.blender.lead}</p>
        </header>
        <h2 className="sub">{t.blender.images}</h2>
        <ul className="gallery">
          {IMAGES.map((src, i) => (
            <li key={src} className={`reveal d${i}`}>
              <button type="button" className="shot" onClick={() => setOpen(i)} aria-label={`${t.blender.open} ${i + 1}`}>
                <img src={src} alt={`${t.blender.alt} ${i + 1}`} loading="lazy" decoding="async" />
                <span aria-hidden="true">render_0{i + 1}.png</span>
              </button>
            </li>
          ))}
        </ul>
        <h2 className="sub">{t.blender.videos}</h2>
        <ul className="gallery">
          {VIDEOS.map((src, i) => (
            <li key={src} className="reveal">
              <figure className="clip">
                <video controls muted playsInline preload="metadata">
                  <source src={src} type="video/webm" />
                  {t.blender.videoFallback}
                </video>
                <figcaption>{t.blender.video} {i + 1}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </main>
      <Footer t={t} />
      {open !== null && <Lightbox t={t} index={open} onClose={close} onMove={move} />}
    </>
  );
}
