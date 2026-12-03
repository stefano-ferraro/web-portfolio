import { NODES, EDGES, project } from "../lib/network.js";

// Versione statica della rete: arriva subito con l'HTML, funziona senza JavaScript
// e resta visibile se il dispositivo non supporta il 3D o chiede meno movimento.
export default function NetworkSVG({ className }) {
  const pts = Object.fromEntries(Object.entries(NODES).map(([k, n]) => [k, project(n.p)]));
  return (
    <svg className={className} viewBox="0 0 600 600" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="nglow">
          <stop offset="0" stopColor="#38d6ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#38d6ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g opacity="0.35">
        {Array.from({ length: 9 }, (_, i) => {
          const a = project([-4 + i, -1.8, -4]);
          const b = project([-4 + i, -1.8, 4]);
          const c = project([-4, -1.8, -4 + i]);
          const d = project([4, -1.8, -4 + i]);
          return (
            <g key={i} stroke="#4f7dff" strokeWidth="0.6" strokeOpacity="0.35">
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />
            </g>
          );
        })}
      </g>
      {EDGES.map(([a, b, kind]) => (
        <line
          key={a + b}
          x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]}
          stroke={kind === "backup" ? "#ffb347" : "#38d6ff"}
          strokeWidth="1.6"
          strokeOpacity="0.75"
          strokeDasharray={kind === "wifi" ? "4 6" : undefined}
        />
      ))}
      {Object.entries(NODES).map(([k, n]) => {
        const [x, y] = pts[k];
        const big = n.kind === "router" || n.kind === "cloud";
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={big ? 26 : 16} fill="url(#nglow)" opacity="0.5" />
            <rect
              x={x - (big ? 14 : 9)} y={y - (big ? 8 : 6)} width={big ? 28 : 18} height={big ? 16 : 12} rx="3"
              fill="#0d1428" stroke={n.kind === "nas" ? "#ffb347" : "#38d6ff"} strokeWidth="1.4"
            />
          </g>
        );
      })}
    </svg>
  );
}
