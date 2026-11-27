// Inside, on "laughed" the red cloth shivers softly from hem to top, and the little bells on the door cord shake.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { sarrha, at, G, K, W } from '/song/lib/world.js';
export default shot('s29-laughed', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 7, center: [0, 1, 1], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.5 }); const sc = S.scene, tl = W('laughed', P.from), y = G(0.5, 1.2), sh = (t) => g(t, tl - 0.05, 0.15, 0.9, 0.6);
    const C = sarrha(S, P, { a: [-0.3, y + 1.7, 1.0], b: [1.3, y + 1.7, 1.3], h: 1.55, wind: (t) => [0.2 * br(t) + 1.6 * sh(t) * Math.sin(t * 23), 1.2 * sh(t) * Math.sin(t * 17), 0.2 + 1.6 * sh(t) * Math.cos(t * 19)] });
    K.line(sc, [-0.6, y + 1.62, 1.85], [1.8, y + 1.62, 1.95], { posts: false }); const B = [0, 1, 2, 3].map((i) => K.bell(sc, [-0.3 + 0.55 * i, y + 1.60, 1.87 + 0.03 * i], { s: 0.8 }));
    return { update(t) { C.set(t); B.forEach((b, i) => b.set(0.03 * Math.sin(t + i) + 0.5 * ring(t, tl + 0.06 * i, 3.2, 1.1), 0.8 * ring(t, tl + 0.1 + 0.06 * i, 3.2, 0.9))); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.0, 1.25, 4.4], [0.3, 1.25, 4.1], [0.6, 1.25, 3.8]], look: [0.5, 1.5, 1.1], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.004, focus: 2.8 }),
});
