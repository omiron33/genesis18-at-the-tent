// Two of the white mantles go down the slope path into the dusk, smaller and smaller.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, visitor, abraam, at, G, K, along } from '/song/lib/world2.js';
export default shot('s51-departed', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, -5], gust: 0.3, fogK: 0.22, skyK: 1.3, sunK: 1.4 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 1.0, paths: [[1.2, -7, 11, -11, 1.2]] }); const path = [[1.2, -7.0], [4.5, -7.4], [8, -8.6], [11, -11], [14, -16]], t0 = P.from - 0.3, sp = 0.09;
    const V = [0, 1].map((i) => visitor(S, P, { x: 0, z: 0, seed: i, az: Math.PI - 0.1, foot: (t) => { const p = along(path, Math.max(0, (t - t0) * sp - 0.06 * i)); return [p[0], p[1], p[2] + 1.1 * i - 0.55]; } }));
    const L = visitor(S, P, { x: -0.4, z: -6.6, seed: 2, az: 0.3, light: 1.5 }); const st = abraam(S, at(-1.9, -5.1)); K.lean(st, 0.03, 2.5);
    return { update(t) { R.set(t); V.forEach((v) => v.set(t)); L.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.2, 1.5, -3.6], [-1.8, 1.6, -3.9]], look: [[3.0, 0.6, -7.6], [6.0, 0.2, -9.0]], fov: [46, 42], enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
