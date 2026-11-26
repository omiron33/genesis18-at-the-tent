// Under the first stars the balance on the staff swings and comes level on "right".
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { prayer, at, G, K, W, ROCK } from '/song/lib/world2.js';
import { balance } from '/song/lib/world2.js';
export default shot('s57-judge', {
  sky: { hour: 'stars', az: 200, moonAz: 120, moonEl: 30, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.2, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 }, far: 40000, near: 0.1,
  build(S, P) {
    const Q = prayer(S, P), tr = W('right', P.from); const B = balance(S.scene, at(ROCK[0] - 0.85, ROCK[1] + 1.0), { s: 1.0 });
    return { update(t) { Q.set(t, () => 1, 0.8); const a0 = 0.3 * Math.sin((t - P.from) * 2.7); B.set(t < tr ? a0 * (1 - 0.3 * rise(t, P.from, tr - P.from)) : 0.3 * Math.sin((tr - P.from) * 2.7) * 0.7 * Math.exp(-(t - tr) * 5) * Math.cos((t - tr) * 9)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.6, 0.55, -2.4], [-0.75, 0.6, -2.7], [-0.9, 0.65, -3.0]], look: [[-0.85, 1.1, -5.0], [-0.85, 1.15, -5.0], [-0.85, 1.2, -5.0]], fov: [46, 42], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
