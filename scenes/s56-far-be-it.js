// The staff leans towards the light; the fifty flames bow in the wind and stand up again.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
import { U } from '/song/lib/core.js';
export default shot('s56-far-be-it', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.3 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tf = W('far', P.from), gu = (t) => g(t, tf + 0.6, 0.5, 0.6, 1.4);
    return { update(t) { Q.set(t, (i) => 1 - 0.45 * gu(t) * (0.6 + 0.4 * Math.sin(i * 1.3)), 0.7); U.uGust.value = 0.3 + 1.8 * gu(t); K.lean(Q.st, 0.03 + 0.20 * ease.inOut3((t - tf + 0.2) / 1.4), Math.PI / 2 - 0.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.2, 1.0, -4.0], [-2.8, 1.05, -4.6], [-2.4, 1.1, -5.2]], look: [[0, 0.8, -6.0], [0.2, 0.9, -6.1], [0.4, 1.0, -6.2]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
