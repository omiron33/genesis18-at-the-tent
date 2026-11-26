// Under the oak the three staffs lean against the trunk in deep shade; their mantles settle as the leaves move.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, at, K, W, OAK } from '/song/lib/world2.js';
export default shot('s09-rest-tree', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 10, center: [0, 2, -5], gust: 0.5 },
  build(S, P) {
    const R = mambre(S, { at: [0, -2], n: 45000, r: 11 }), tr = W('rest', P.from); const pos = [[-0.9, -4.6], [0.2, -4.4], [1.2, -4.7]];
    const V = three(S, P, pos, { tilt: (i) => (t) => 0.02 + 0.17 * ease.inOut3((t - tr + 0.3 - 0.2 * i) / 0.9), az: Math.PI });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[3.6, 1.3, -0.6], [2.6, 1.4, -0.9], [1.6, 1.5, -1.2]], look: [[0, 1.4, -5.2], [0, 1.6, -5.4], [-0.2, 1.8, -5.6]], fov: 46, enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
