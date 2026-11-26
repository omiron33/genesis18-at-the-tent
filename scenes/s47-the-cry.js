// Far below on the dark plain, the lamps of the cities; on "cry" a brown haze rises from them.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, abraam, at, K, W, SODOM } from '/song/lib/world.js';
export default shot('s47-the-cry', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.05 }), tc = W('cry', P.from); const st = abraam(S, at(-0.3, -7.4)); K.lean(st, 0.03, Math.PI);
    return { update(t) { R.hazeK = 0.05 + 1.4 * rise(t, tc - 0.3, 1.2); R.set(t); R.cityK(1.6); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.4, 1.3, -4.4], [0.2, 1.35, -4.9]], look: [[-300, -380, -6500], [-200, -380, -6500]], fov: [34, 28], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
