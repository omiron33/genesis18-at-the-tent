// The light lifts off the ridge and goes up into the stars.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, K, W, ROCK } from '/song/lib/world.js';
export default shot('s68-finished', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const tf = W('finished', P.from), up = (t) => ease.inOut3((t - tf) / 2.6), base = at(ROCK[0] + 1.35, ROCK[1] - 0.25); const Q = prayer(S, P, { noVisitor: true, light: (t) => 2.2 * (1 - up(t)) });
    return { update(t) { const k = up(t); Q.set(t, (i) => (i < 10 ? 1 : 0), 1.2 * (1 - k)); Q.Gy.set(t, 1.2 * (1 - k), [ROCK[0] + 1.0, 11 + 30 * k, ROCK[1] + 2.5], [ROCK[0] + 0.6, Q.top + 8 * k * k, ROCK[1]]); K.lean(Q.st, 0.6 - 0.55 * rise(t, P.from, 2), Math.PI / 2 - 0.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.2, 1.0, -2.2], [-0.2, 1.1, -2.4]], look: [[0.6, 1.3, -6.2], [0.6, 3.6, -7]], fov: [46, 54], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
