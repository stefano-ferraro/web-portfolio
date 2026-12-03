import { projects } from "../content/projects.js";
import { ArrowUpRight, Arrow } from "./icons.jsx";

// Anteprime disegnate per i progetti senza immagine: finestre di browser stilizzate.
function Mock({ kind }) {
  const common = { stroke: "#38d6ff", strokeOpacity: 0.55, fill: "none", strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="200" fill="#080d1c" />
      <rect x="24" y="22" width="272" height="170" rx="8" fill="#0d1428" stroke="#4f7dff" strokeOpacity="0.4" />
      <path d="M24 40h272" stroke="#4f7dff" strokeOpacity="0.4" />
      <circle cx="36" cy="31" r="3" fill="#ff5f57" /><circle cx="46" cy="31" r="3" fill="#febc2e" /><circle cx="56" cy="31" r="3" fill="#28c840" />
      {kind === "shop" && (
        <g>
          <text x="40" y="78" fill="#eef3ff" fontFamily="sans-serif" fontWeight="700" fontSize="20" letterSpacing="3">CONCRETE</text>
          <text x="40" y="100" fill="#ffb347" fontFamily="sans-serif" fontWeight="700" fontSize="20" letterSpacing="3">DREAMS</text>
          {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 82} y="118" width="70" height="56" rx="4" {...common} />)}
        </g>
      )}
      {kind === "landing" && (
        <g>
          <rect x="40" y="60" width="120" height="12" rx="3" fill="#eef3ff" fillOpacity="0.85" />
          <rect x="40" y="80" width="90" height="8" rx="3" fill="#9aabcf" fillOpacity="0.6" />
          <rect x="40" y="96" width="64" height="18" rx="9" fill="#ffb347" />
          <circle cx="232" cy="98" r="40" {...common} />
          <circle cx="232" cy="98" r="22" {...common} />
          <path d="M40 140h236M40 156h180M40 172h210" {...common} strokeOpacity="0.3" />
        </g>
      )}
      {kind === "doc" && (
        <g>
          <rect x="40" y="56" width="70" height="70" rx="6" {...common} />
          <path d="M126 64h150M126 80h120M126 96h140M126 112h90" {...common} strokeOpacity="0.4" />
          <rect x="40" y="140" width="112" height="36" rx="6" {...common} />
          <rect x="164" y="140" width="112" height="36" rx="6" {...common} />
          <text x="58" y="98" fill="#38d6ff" fontFamily="monospace" fontSize="16">2026</text>
        </g>
      )}
    </svg>
  );
}

export default function Works({ t, lang }) {
  return (
    <section className="section" id="lavori" aria-labelledby="lavori-t">
      <div className="wrap">
        <div className="section__head">
          <span className="label reveal">{t.work.label}</span>
          <h2 id="lavori-t" className="h2 reveal d1">{t.work.title}</h2>
          <p className="work-note reveal d2">{t.work.note}</p>
        </div>
        <ul className="works">
          {projects.map((p, i) => {
            const c = p[lang];
            const href = typeof p.href === "string" ? p.href : p.href[lang];
            const ext = p.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <li key={p.id} className={`reveal d${i % 3}`}>
                <a className="wcard" href={href} {...ext}>
                  <div className="wcard__media">
                    {p.image ? <img src={p.image} alt="" loading="lazy" decoding="async" width="1200" height="675" /> : <Mock kind={p.visual} />}
                  </div>
                  <div className="wcard__body">
                    <span className="wcard__label">{c.label}</span>
                    <h3>
                      {c.title} {p.external ? <ArrowUpRight /> : <Arrow />}
                      {p.external && <span className="sr-only"> ({t.work.external})</span>}
                    </h3>
                    <p>{c.text}</p>
                    <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
