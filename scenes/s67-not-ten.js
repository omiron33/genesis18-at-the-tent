// The light comes down over the ten lamps and stays; far below the city lamps burn on.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s67-not-ten', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tw = W('ten', P.from), n0 = 10, n1 = 10, dt = Math.min(0.32, 2.2 / Math.max(1, n0 - n1));
    return { update(t) { Q.set(t, (i) => (i < n1 ? 1 : i >= n0 ? 0 : 1 - rise(t, tw - 0.1 + (n0 - 1 - i) * dt, 0.18)), 0.5 + 1.4 * rise(t, tw - 0.3, 0.9)); K.lean(Q.st, 0.58 - 0.3 * rise(t, tw + 1, 3), Math.PI / 2 - 0.2); Q.R.cityK(1.3); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.2, 1.0, -3.8], [0.0, 1.6, -3.4], [-0.2, 2.6, -2.6]], look: [[0, 0.35, -6.0], [0, 0.2, -6.5], [0, -20, -100]], fov: [40, 48], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
