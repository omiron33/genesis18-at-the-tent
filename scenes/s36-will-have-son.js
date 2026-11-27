// The cradle rocks under the light; along the red cloth the gold hem lights from end to end.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { glory } from '/song/lib/fire.js';
import { sarrha, at, G, K, W, LORD } from '/song/lib/world.js';
export default shot('s36-will-have-son', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 6, center: [0, 1, 0], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.5 }); const sc = S.scene, ts = W('son', P.from), y = G(0.6, -1.0); K.rug(sc, [0.6, undefined, -1.0], { w: 1.4, d: 0.9, seed: 4 });
    const C = K.cradle(sc, [0.6, y + 0.02, -1.0], { rot: 0.3, s: 1.4, bedCol: [0.80, 0.46, 0.10], hoop: false }); const R = sarrha(S, P, { a: [-1.0, y + 1.65, -1.25], b: [0.4, y + 1.65, -1.5], h: 1.5, gold: 0 });
    const Gy = glory(sc, { from: [1.2, 3.6, 7.5], to: [0.4, y + 0.6, -1.3], angle: 0.14, I: 1100, air: 1.8, color: LORD });
    return { update(t) { R.set(t); const k = rise(t, ts - 0.2, 0.7); R.m.userData.u.uBorderOn.value = Math.min(1, 0.4 + k); R.m.userData.u.uBorderGlow.value = 0.9 * k * (0.7 + 0.3 * Math.sin(t * 2)); Gy.set(t, 0.6 + 0.6 * k); C.rock(0.12 * Math.sin((t - P.from) * 2.6) * rise(t, P.from, 0.8)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.2, 1.2, 1.5], [1.6, 1.15, 1.4], [1.0, 1.1, 1.3]], look: [[0.4, 0.6, -1.2], [0.3, 0.7, -1.3], [0.2, 0.8, -1.4]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
