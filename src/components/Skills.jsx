import { useRef } from "react";

function WebIcon() {
  return (
    <svg className="svc__icon" viewBox="0 0 92 92" aria-hidden="true" focusable="false">
      <rect className="ic-stroke ic-dim" x="8" y="14" width="76" height="60" rx="7" />
      <path className="ic-stroke ic-dim" d="M8 26h76" />
      <circle className="ic-dot" cx="15" cy="20" r="2" /><circle cx="22" cy="20" r="2" fill="#2a3554" /><circle cx="29" cy="20" r="2" fill="#2a3554" />
      <path className="ic-stroke ic-draw" d="M18 38h34" />
      <path className="ic-stroke ic-draw d2" d="M18 48h52" />
      <path className="ic-stroke ic-draw d3" d="M18 58h24" />
      <rect className="ic-stroke ic-draw d3" x="54" y="54" width="18" height="10" rx="3" />
    </svg>
  );
}
function NetIcon() {
  return (
    <svg className="svc__icon" viewBox="0 0 92 92" aria-hidden="true" focusable="false">
      <path className="ic-stroke ic-wave w3" d="M20 38a37 37 0 0 1 52 0" />
      <path className="ic-stroke ic-wave w2" d="M29 47a24 24 0 0 1 34 0" />
      <path className="ic-stroke ic-wave" d="M38 56a11 11 0 0 1 16 0" />
      <circle className="ic-dot" cx="46" cy="64" r="3.5" />
      <rect className="ic-stroke ic-dim" x="14" y="74" width="64" height="10" rx="3" />
      <path className="ic-stroke" d="M22 79h4M30 79h4M38 79h4" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg className="svc__icon" viewBox="0 0 92 92" aria-hidden="true" focusable="false">
      <path className="ic-stroke ic-dim" d="M46 14 74 30v32L46 78 18 62V30z" />
      <path className="ic-stroke ic-draw" d="M18 30l28 16 28-16" />
      <path className="ic-stroke ic-draw d2" d="M46 46v32" />
      <circle className="ic-dot" cx="46" cy="46" r="3" />
    </svg>
  );
}

const ICONS = { web: WebIcon, net: NetIcon, "3d": CubeIcon };

function Card({ s, i, proof }) {
  const Icon = ICONS[s.id];
  const ref = useRef(null);
  // il bagliore segue il puntatore (variabili CSS impostate via JS, compatibili con la CSP)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} className={`svc reveal d${i + 1}`} onPointerMove={onMove}>
      <div className="svc__top">
        <span className="svc__tag">{s.tag}</span>
        <Icon />
      </div>
      <h3>{s.title}</h3>
      <p>{s.lead}</p>
      <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <p className="svc__for"><span>{proof}:</span> {s.proof}</p>
    </article>
  );
}

export default function Skills({ t }) {
  return (
    <section className="section" id="competenze" aria-labelledby="competenze-t">
      <div className="wrap">
        <div className="section__head">
          <span className="label reveal">{t.skills.label}</span>
          <h2 id="competenze-t" className="h2 reveal d1">{t.skills.title}</h2>
        </div>
        <div className="services">
          {t.skills.items.map((s, i) => <Card key={s.id} s={s} i={i} proof={t.skills.proof} />)}
        </div>
      </div>
    </section>
  );
}
