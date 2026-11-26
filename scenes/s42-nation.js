// Over the staff into the evening sky: on "great" the first stars come out one after another, then many.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, abraam, at, K, W } from '/song/lib/world.js';
export default shot('s42-nation', {
  sky: { hour: 'sunset', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.3, fogK: 0.25, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.2 }); const st = abraam(S, at(-0.2, -6.2)); K.lean(st, 0.03, Math.PI); const tg = W('great', P.from);
    return { update(t) { R.set(t); S.sky.u.uStars.value = 0.1 + 0.9 * ease.inOut3((t - tg + 0.2) / 2.0); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.4, 0.3, -4.8], [0.3, 0.32, -4.9]], look: [[-0.3, 1.6, -7.6], [-0.4, 3.4, -8]], fov: [50, 56], enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
