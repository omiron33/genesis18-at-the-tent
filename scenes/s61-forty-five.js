// The light comes over the forty-five lamps that are left.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s61-forty-five', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tw = W('forty-five', P.from), n0 = 45, n1 = 45, dt = Math.min(0.32, 2.2 / Math.max(1, n0 - n1));
    return { update(t) { Q.set(t, (i) => (i < n1 ? 1 : i >= n0 ? 0 : 1 - rise(t, tw - 0.1 + (n0 - 1 - i) * dt, 0.18)), 0.5 + 1.1 * rise(t, tw - 0.3, 0.7));  } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-5.0, 1.2, -3.0], [-4.6, 1.3, -3.4], [-4.2, 1.4, -3.8]], look: [0, 0.4, -6.6], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
