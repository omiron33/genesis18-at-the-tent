// The light comes down over the fifty lamps, and far below the haze over the city thins.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s58-spare-fifty', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P, { haze: 1.4 }), ts = W('spare', P.from);
    return { update(t) { Q.R.hazeK = 1.4 - 1.0 * rise(t, ts, 3); Q.R.cityK(1.4); Q.set(t, () => 1, 0.4 + 1.2 * rise(t, ts - 0.3, 0.8)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.4, 1.9, -2.6], [0.2, 2.6, -2.2], [0.0, 3.4, -1.6]], look: [[0, 0.3, -6.0], [0, -2, -12], [0, -60, -400]], fov: [44, 50], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
