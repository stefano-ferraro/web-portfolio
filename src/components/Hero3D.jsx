import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { NODES, EDGES } from "../lib/network.js";

const CYAN = new THREE.Color("#38d6ff");
const AMBER = new THREE.Color("#ffb347");
const BODY = new THREE.Color("#16264d");

function Device({ node }) {
  const { p, kind, size } = node;
  const accent = kind === "nas" ? AMBER : CYAN;
  if (kind === "cloud") {
    return (
      <mesh position={p}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.85} />
      </mesh>
    );
  }
  if (kind === "ap") {
    return (
      <group position={p}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.36, 0.1, 32]} />
          <meshStandardMaterial color={BODY} emissive={CYAN} emissiveIntensity={0.35} roughness={0.4} metalness={0.3} />
        </mesh>
        <WifiRings />
      </group>
    );
  }
  return (
    <group position={p}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color={BODY} emissive={accent} emissiveIntensity={0.08} roughness={0.35} metalness={0.4} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(...size)]} />
        <lineBasicMaterial color={accent} transparent opacity={0.9} />
      </lineSegments>
      {/* LED */}
      <mesh position={[size[0] / 2 - 0.09, size[1] / 2 - 0.06, size[2] / 2 + 0.005]}>
        <planeGeometry args={[0.06, 0.03]} />
        <meshBasicMaterial color={kind === "nas" ? AMBER : "#5ee6a0"} />
      </mesh>
    </group>
  );
}

function WifiRings() {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const t = (clock.elapsedTime * 0.6 + i / 3) % 1;
      m.scale.setScalar(0.4 + t * 1.6);
      m.material.opacity = 0.6 * (1 - t);
    });
  });
  return [0, 1, 2].map((i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
      <ringGeometry args={[0.5, 0.53, 48]} />
      <meshBasicMaterial color={CYAN} transparent opacity={0.5} side={THREE.DoubleSide} />
    </mesh>
  ));
}

function Links() {
  const { lines, curves } = useMemo(() => {
    const curves = EDGES.map(([a, b, kind]) => {
      const pa = new THREE.Vector3(...NODES[a].p);
      const pb = new THREE.Vector3(...NODES[b].p);
      // spezzata "a L" come i cavi in canalina, morbida agli angoli
      const mid = new THREE.Vector3(pb.x, pa.y, pb.z);
      const curve = new THREE.QuadraticBezierCurve3(pa, mid.lerp(pa.clone().lerp(pb, 0.5), 0.35), pb);
      return { curve, kind };
    });
    const lines = curves.map(({ curve, kind }) => {
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
      const mat =
        kind === "wifi"
          ? new THREE.LineDashedMaterial({ color: CYAN, dashSize: 0.12, gapSize: 0.12, transparent: true, opacity: 0.6 })
          : new THREE.LineBasicMaterial({ color: kind === "backup" ? AMBER : CYAN, transparent: true, opacity: 0.55 });
      const line = new THREE.Line(geo, mat);
      if (kind === "wifi") line.computeLineDistances();
      return line;
    });
    return { lines, curves };
  }, []);

  return (
    <>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      <Packets curves={curves} />
    </>
  );
}

// I "pacchetti": puntini luminosi che viaggiano sui cavi.
function Packets({ curves }) {
  const items = useMemo(
    () =>
      curves.flatMap((c, i) =>
        [0, 0.5].map((off) => ({
          c,
          off: off + i * 0.13,
          speed: 0.18 + ((i * 37) % 10) / 60,
          back: c.kind === "backup" ? true : (i + off * 2) % 2 === 1,
        }))
      ),
    [curves]
  );
  const refs = useRef([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    items.forEach((it, i) => {
      const m = refs.current[i];
      if (!m) return;
      let t = (clock.elapsedTime * it.speed + it.off) % 1;
      if (it.back) t = 1 - t;
      it.c.curve.getPoint(t, tmp);
      m.position.copy(tmp);
      const s = 0.6 + Math.sin(t * Math.PI) * 0.6;
      m.scale.setScalar(s);
    });
  });
  return items.map((it, i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)}>
      <sphereGeometry args={[0.055, 10, 10]} />
      <meshBasicMaterial color={it.c.kind === "backup" ? AMBER : "#bff3ff"} toneMapped={false} />
    </mesh>
  ));
}

function Floor() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(10, 20, "#4f7dff", "#4f7dff");
    g.material.transparent = true;
    g.material.opacity = 0.12;
    g.position.y = -1.8;
    return g;
  }, []);
  return <primitive object={grid} />;
}

function Rig({ children }) {
  const ref = useRef();
  useFrame(({ pointer, clock }, dt) => {
    const g = ref.current;
    const targetY = clock.elapsedTime * 0.08 + pointer.x * 0.35;
    const targetX = -pointer.y * 0.12;
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, dt * 2.5);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, dt * 2.5);
  });
  return <group ref={ref}>{children}</group>;
}

export default function Hero3D({ active, label, onReady }) {
  return (
    <Canvas
      className="hero__canvas"
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [8.4, 5.6, 9.8], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-label={label}
      role="img"
      onCreated={({ camera }) => { camera.lookAt(0, 0.2, 0); requestAnimationFrame(() => onReady && onReady()); }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 5, 4]} intensity={30} color="#7fb4ff" />
      <pointLight position={[-4, 2, -3]} intensity={18} color="#38d6ff" />
      <Rig>
        <Floor />
        {Object.entries(NODES).map(([k, n]) => (
          <Device key={k} node={n} />
        ))}
        <Links />
      </Rig>
    </Canvas>
  );
}
