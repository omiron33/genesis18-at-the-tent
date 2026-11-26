// The light comes down and rests on the staff; the wind drops.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { U } from '/song/lib/core.js';
import { glory } from '/song/lib/fire.js';
import { ridgeSet, abraam, three, at, K, W, LORD } from '/song/lib/world2.js';
export default shot('s46-spoken', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.6, fogK: 0.25, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.3 }), sc = S.scene, ts = W('spoken', P.from); const st = abraam(S, at(-0.6, -5.8)); K.lean(st, 0.03, Math.PI); const V = three(S, P, [[0.6, -6.6], [1.5, -6.8], [2.4, -6.5]], { az: -2.4, k: 1.4 });
    const Gy = glory(sc, { from: [-0.4, 12, -2], to: at(-0.6, -5.8), angle: 0.07, I: 1800, air: 1.8, color: LORD });
    return { update(t) { R.set(t); V.set(t); U.uGust.value = 0.6 * (1 - rise(t, ts - 0.5, 1.5)) + 0.08; Gy.set(t, rise(t, P.from + 0.3, 2.2)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.8, 1.3, -2.4], [-2.4, 1.35, -2.8], [-2.0, 1.4, -3.2]], look: [-0.4, 1.0, -6.0], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
