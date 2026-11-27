// The red cloth by the door curtain leans towards the gap, as if listening; the voices are outside in the light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { sarrha, at, G, K, W } from '/song/lib/world.js';
export default shot('s26-heard', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 7, center: [0, 1, 1], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.5 }); const sc = S.scene, th = W('heard', P.from), y = G(1.6, 1.8), lean = (t) => ease.inOut3((t - th + 0.3) / 1.2);
    const C = sarrha(S, P, { a: [0.8, y + 1.5, 1.5], b: [2.3, y + 1.5, 1.75], h: 1.35, wind: (t) => [0.2 * br(t), 0, 1.4 * lean(t) + 0.2] });
    return { update(t) { C.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.6, 1.2, -0.6], [-0.3, 1.15, -0.3], [0.0, 1.1, 0.0]], look: [[1.6, 1.0, 2.2], [1.7, 1.0, 2.4], [1.8, 1.0, 2.6]], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.004, focus: 2.4 }),
  post: { exposure: 0.95 },
});
