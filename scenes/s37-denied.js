// The red cloth draws back behind the curtain into the dark, folding in on itself.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { sarrha, at, G, K, W } from '/song/lib/world.js';
export default shot('s37-denied', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 7, center: [0, 1, 0], gust: 0.1 },
  build(S, P) {
    inside(S, { fill: 0.35 }); const sc = S.scene, td = W('denied', P.from), y = G(0, -1.6), back = (t) => ease.inOut3((t - td + 0.2) / 1.6);
    const C = sarrha(S, P, { a: [-0.9, y + 1.62, -1.2], b: [0.7, y + 1.62, -1.3], h: 1.5, open: (t) => 1 - 0.55 * back(t), wind: (t) => [0, 0, -0.6 * back(t) * (1 - back(t)) * 4 - 0.1] });
    return { update(t) { C.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.8, 1.2, 2.4], [0.5, 1.2, 2.1], [0.2, 1.2, 1.9]], look: [-0.1, 1.0, -1.6], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.004, focus: 3.5 }),
  post: { exposure: 0.92 },
});
