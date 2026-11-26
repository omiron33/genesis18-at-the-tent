// On the ridge at golden hour: the three white mantles and the staff at the brow; below, the plain in haze.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, three, abraam, at, K, W } from '/song/lib/world2.js';
export default shot('s41-hide', {
  sky: { hour: 'golden', az: 20, el: 9, extent: 12, center: [0, 1, -5], gust: 0.5, fogK: 0.25 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.25 }); const st = abraam(S, at(-1.4, -6.4)); K.lean(st, 0.04, Math.PI); const V = three(S, P, [[-0.2, -7.0], [0.8, -7.2], [1.8, -6.9]], { az: Math.PI });
    return { update(t) { R.set(t); V.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[3.6, 1.0, -1.0], [2.6, 1.3, -1.8], [1.6, 1.6, -2.6]], look: [[0, 0.6, -9], [0, 0.0, -14], [0, -2, -24]], fov: 50, enter: 'moving', exit: 'moving', handheld: 0.12 }),
});
