// On the flat rock between them, lamps in the dusk, some lit and some dark; a shadow passes over them all.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
export default shot('s54-righteous', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.3 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P, { light: 1.6 }), tw = W('wicked', P.from), sh = (t) => g(t, tw - 0.3, 0.6, 1.2, 1.0);
    const lit = (i) => ((i * 7) % 11 < 3 ? 1 : 0);
    return { update(t) { Q.set(t, (i) => lit(i) * (1 - 0.7 * sh(t)), 0.6 * (1 - 0.8 * sh(t))); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.9, 0.9, -4.6], [0.4, 0.85, -4.7], [-0.1, 0.8, -4.8]], look: [0, 0.35, -6.0], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.004, focus: 1.3 }),
});
