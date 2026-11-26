// The three staffs rise from the oak, white mantles falling straight, and turn to the east.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, abraam, at, K, W } from '/song/lib/world2.js';
export default shot('s39-rose', {
  sky: { hour: 'afternoon', az: 250, el: 30, extent: 10, center: [0, 1.5, -4], gust: 0.5 },
  build(S, P) {
    const R = mambre(S, { at: [0, -2], n: 45000, r: 11 }), tr = W('rose', P.from); const st = abraam(S, at(2.4, -3.2)); K.lean(st, 0.05, 4.2);
    const V = three(S, P, [[-0.9, -4.6], [0.2, -4.4], [1.2, -4.7]], { tilt: (i) => (t) => 0.19 * (1 - ease.inOut3((t - tr + 0.2 - 0.2 * i) / 1.0)), az: Math.PI });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.0, 0.7, -0.6], [-2.2, 0.75, -0.9], [-1.4, 0.8, -1.2]], look: [[0.2, 1.4, -4.6], [0.2, 1.55, -4.6], [0.2, 1.7, -4.6]], fov: [46, 42], enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
