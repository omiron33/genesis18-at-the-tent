// At the staff's foot, ash and dust lift off the ground in the wind and drift through the light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
import { puff } from '/song/lib/fire.js';
export default shot('s59-earth-ashes', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), te = W('earth', P.from), ta = W('ashes', P.from), f = at(ROCK[0] - 1.75, ROCK[1] + 0.25);
    const A = [te, ta, ta + 1.2].map((t0, i) => puff(S.scene, { at: () => [f[0] + 0.1 * i, f[1], f[2] + 0.05], t0: t0 - 0.1, n: 70, dir: -0.2, spread: 1.4, size: 0.14, a: 0.32, life: 3.6, up: 1.1, color: [0.82, 0.76, 0.66], seed: 4 + i }));
    return { update(t) { Q.set(t, () => 1, 0.9); A.forEach((a) => a.set(t)); K.lean(Q.st, 0.03 + 0.20 * rise(t, te - 0.4, 1.2), Math.PI / 2 - 0.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.4, 0.35, -4.0], [-2.1, 0.4, -4.3], [-1.8, 0.45, -4.6]], look: [[-1.2, 0.35, -5.7], [-1.0, 0.5, -5.8], [-0.8, 0.7, -5.9]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.004, focus: 1.6 }),
});
