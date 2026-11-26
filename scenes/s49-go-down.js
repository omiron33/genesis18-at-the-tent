// The light leans out over the brow towards the plain, and the shadows of the mantles reach down the slope.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { glory } from '/song/lib/fire.js';
import { ridgeSet, abraam, three, at, K, W, LORD } from '/song/lib/world2.js';
export default shot('s49-go-down', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.9 }), sc = S.scene, td = W('down', P.from); const st = abraam(S, at(-0.8, -6.4)); K.lean(st, 0.03, Math.PI); const V = three(S, P, [[0.4, -7.2], [1.3, -7.4], [2.2, -7.1]], { az: Math.PI, k: 1.4 });
    const Gy = glory(sc, { from: [1.3, 9, -3], to: at(1.3, -9), angle: 0.22, I: 900, air: 1.0, color: LORD });
    return { update(t) { R.set(t); V.set(t); const k = ease.inOut3((t - td + 0.4) / 2.4); Gy.set(t, 0.8, [1.3, 9, -1 - 6 * k], at(1.3, -9 - 30 * k, -20 * k)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[3.6, 2.2, -1.6], [3.0, 2.6, -2.2], [2.4, 3.0, -2.8]], look: [[0.8, 0, -9], [0.8, -2, -14], [0.6, -8, -30]], fov: 50, enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
