// Fifty small lamps are lit on the flat rock one after another, row by row.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s55-fifty', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.3 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tf = W('fifty', P.from), d = (W('city', P.from) + 2.5 - tf) / 50;
    return { update(t) { Q.set(t, (i) => rise(t, tf - 0.3 + d * i, 0.2), 0.5); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.8, 1.7, -3.6], [-0.2, 1.4, -4.0], [0.5, 1.15, -4.3]], look: [[0, 0.3, -6.0], [0, 0.3, -6.0], [0.1, 0.35, -6.1]], fov: [42, 36], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
