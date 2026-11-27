// The red cloth draws in around the empty cradle, as if to cover it.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { sarrha, at, G, K, W } from '/song/lib/world.js';
export default shot('s33-truly-bear', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 6, center: [0, 1, 0], gust: 0.1 },
  build(S, P) {
    inside(S, { fill: 0.45 }); const sc = S.scene, tb = W('bear', P.from), y = G(0.6, -1.0); K.rug(sc, [0.6, undefined, -1.0], { w: 1.4, d: 0.9, seed: 4 }); K.cradle(sc, [0.6, y + 0.02, -1.0], { rot: 0.3, s: 1.4, bedCol: [0.80, 0.46, 0.10], hoop: false });
    const C = sarrha(S, P, { a: [-0.4, y + 1.6, -1.45], b: [1.5, y + 1.6, -1.8], h: 1.5, open: (t) => 1 - 0.6 * ease.inOut3((t - tb + 0.3) / 1.6), wind: (t) => [0.1, 0, -0.3 - 0.6 * rise(t, tb, 1.5)] });
    return { update(t) { C.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.8, 1.4, 1.4], [1.4, 1.35, 1.3], [1.0, 1.3, 1.2]], look: [0.6, 0.6, -1.0], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.004, focus: 2.4 }),
});
