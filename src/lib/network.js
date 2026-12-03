// La piccola rete disegnata nell'hero: la usano sia la scena 3D sia il disegno SVG
// di riserva, così le due versioni coincidono.
export const NODES = {
  internet: { p: [0, 2.7, 0], kind: "cloud" },
  router: { p: [0, 1.3, 0], kind: "router", size: [1.3, 0.32, 0.8] },
  swA: { p: [-2, 0.1, 0.7], kind: "switch", size: [1.1, 0.22, 0.55] },
  swB: { p: [2, 0.1, -0.5], kind: "switch", size: [1.1, 0.22, 0.55] },
  ap: { p: [0.3, 0.2, 2.1], kind: "ap" },
  pc1: { p: [-3.3, -1.1, 1.8], kind: "pc", size: [0.7, 0.5, 0.08] },
  pc2: { p: [-3, -1.1, -0.7], kind: "pc", size: [0.7, 0.5, 0.08] },
  printer: { p: [-1.2, -1.2, 2.5], kind: "box", size: [0.7, 0.35, 0.5] },
  nas: { p: [3.2, -1, 1], kind: "nas", size: [0.45, 0.75, 0.55] },
  server: { p: [2.5, -0.9, -2.1], kind: "nas", size: [0.6, 1.1, 0.6] },
  laptop: { p: [1.6, -1.2, 2.9], kind: "box", size: [0.75, 0.06, 0.5] },
  phone: { p: [-0.7, -1, 3.4], kind: "box", size: [0.22, 0.42, 0.04] },
};

export const EDGES = [
  ["internet", "router", "up"],
  ["router", "swA"],
  ["router", "swB"],
  ["router", "ap"],
  ["swA", "pc1"],
  ["swA", "pc2"],
  ["swA", "printer"],
  ["swB", "nas", "backup"],
  ["swB", "server"],
  ["ap", "laptop", "wifi"],
  ["ap", "phone", "wifi"],
];

// Proiezione isometrica semplice per il disegno SVG (stessa vista della camera 3D).
export function project([x, y, z]) {
  const yaw = (-38 * Math.PI) / 180;
  const pitch = (24 * Math.PI) / 180;
  const cx = x * Math.cos(yaw) - z * Math.sin(yaw);
  const cz = x * Math.sin(yaw) + z * Math.cos(yaw);
  const cy = y * Math.cos(pitch) - cz * Math.sin(pitch);
  return [300 + cx * 70, 318 - cy * 70];
}
