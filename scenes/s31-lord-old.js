// The staff outside in the heat, bent at its hook, leaning on the oak.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, abraam, at, G, K, OAK } from '/song/lib/world.js';
export default shot('s31-lord-old', {
  sky: { hour: 'noon', az: 200, el: 58, extent: 6, center: [OAK[0], 1, OAK[1] + 1], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [0, -3], n: 35000, r: 9 }); const st = abraam(S, at(OAK[0] + 0.55, OAK[1] + 0.95)); K.lean(st, 0.22, Math.PI + 0.3);
    return { update(t) { R.hearth.set(t, 0.5); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[OAK[0] + 2.4, 1.6, OAK[1] + 3.4], [OAK[0] + 1.8, 1.55, OAK[1] + 3.0], [OAK[0] + 1.2, 1.5, OAK[1] + 2.7]], look: [OAK[0] + 0.35, 1.2, OAK[1] + 0.8], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.004, focus: 2.4 }),
});
