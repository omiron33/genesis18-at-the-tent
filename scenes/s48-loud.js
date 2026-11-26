// The haze swells up the valley towards the ridge; the far lamps burn red through it.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, abraam, three, at, K, W } from '/song/lib/world2.js';
export default shot('s48-loud', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.9 }), tl = W('loud', P.from); const st = abraam(S, at(-0.6, -6.8)); K.lean(st, 0.03, Math.PI); const V = three(S, P, [[0.6, -7.2], [1.5, -7.4], [2.4, -7.1]], { az: Math.PI });
    return { update(t) { R.hazeK = 0.9 + 0.8 * rise(t, tl, 2); R.set(t); V.set(t); R.cityK(1.2 + 1.2 * rise(t, tl, 1.5)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.6, 1.3, -2.6], [-3.0, 1.35, -3.2], [-2.4, 1.4, -3.8]], look: [[0.6, 0.2, -12], [0.8, -10, -40], [1.0, -60, -400]], fov: 50, enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
