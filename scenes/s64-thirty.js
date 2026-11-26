// The staff bows low to the ground; ten more lamps go out.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s64-thirty', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tw = W('thirty', P.from), n0 = 40, n1 = 30, dt = Math.min(0.32, 2.2 / Math.max(1, n0 - n1));
    return { update(t) { Q.set(t, (i) => (i < n1 ? 1 : i >= n0 ? 0 : 1 - rise(t, tw - 0.1 + (n0 - 1 - i) * dt, 0.18)), 0.6); K.lean(Q.st, 0.03 + 0.45 * ease.inOut3((t - P.from - 0.3) / 1.6), Math.PI / 2 - 0.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.8, 0.6, -5.0], [-2.6, 0.62, -5.4], [-2.4, 0.64, -5.8]], look: [[-0.6, 0.5, -6.0], [-0.4, 0.45, -6.1], [-0.2, 0.4, -6.2]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
