// A balance hangs from the staff's hook; it swings, and on "justice" comes level.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, abraam, at, G, K, W, balance } from '/song/lib/world.js';
export default shot('s45-justice', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 6, center: [0, 1, -5], gust: 0.3, fogK: 0.25, skyK: 1.4, sunK: 1.5 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.25 }), sc = S.scene, tj = W('justice', P.from); const st = abraam(S, at(-0.6, -5.6)); K.lean(st, 0.03, Math.PI);
    const B = balance(sc, at(0.2, -5.6), { s: 1.0 });
    return { update(t) { R.set(t); const a = t < tj ? 0.32 * Math.sin((t - P.from) * 3.1) * Math.exp(-(t - P.from) * 0.15) : 0.32 * Math.sin((tj - P.from) * 3.1) * Math.exp(-(tj - P.from) * 0.15) * Math.exp(-(t - tj) * 5) * Math.cos((t - tj) * 9); B.set(a); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.6, 1.1, -3.4], [1.2, 1.05, -3.6], [0.8, 1.0, -3.8]], look: [0.2, 0.75, -5.6], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.004, focus: 2.4 }),
  post: { exposure: 1.1 },
});
