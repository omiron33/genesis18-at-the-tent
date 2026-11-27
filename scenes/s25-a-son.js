// Inside the tent, behind the red cloth, the empty cradle; on "son" a shaft of light falls into it and it rocks once.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { glory } from '/song/lib/fire.js';
import { sarrha, at, G, K, W, LORD } from '/song/lib/world.js';
export default shot('s25-a-son', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 6, center: [0, 1, 0], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.45 }); const sc = S.scene, ts = W('son', P.from), y = G(0.6, -1.0); K.rug(sc, [0.6, undefined, -1.0], { w: 1.4, d: 0.9, seed: 4 });
    const C = K.cradle(sc, [0.6, y + 0.02, -1.0], { rot: 0.3, s: 1.4, bedCol: [0.80, 0.46, 0.10], hoop: true }); sarrha(S, P, { a: [-1.6, y + 1.65, -0.2], b: [-0.2, y + 1.65, 0.1], h: 1.5 });
    const Gy = glory(sc, { from: [1.4, 3.6, 7.5], to: [0.6, y + 0.3, -1.0], angle: 0.08, I: 2600, air: 3.2, color: LORD });
    return { update(t) { const k = rise(t, ts - 0.25, 0.5); Gy.set(t, 0.05 + 1.0 * k); C.rock(0.22 * ring(t, ts + 0.05, 0.8, 0.5)); C.bells.forEach((b, i) => b.set(0.7 * ring(t, ts + 0.1 + 0.04 * i, 2.5, 0.9), 1.1 * ring(t, ts + 0.15, 2.5, 0.7))); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-1.0, 1.1, 1.6], [-0.5, 1.05, 1.5], [0.0, 1.0, 1.3]], look: [0.6, 0.4, -1.0], fov: [40, 35], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.005, focus: 2.4 }),
});
