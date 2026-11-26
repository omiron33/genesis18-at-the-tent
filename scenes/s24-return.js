// The oak's shadow wheels round its trunk like the hand of a dial, once round: "at this season".
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W, OAK, sarrha } from '/song/lib/world.js';
import { sunv } from '/song/lib/sky.js';
export default shot('s24-return', {
  sky: { hour: 'noon', az: 200, el: 36, extent: 16, center: [0, 1, -6], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [0, -4], n: 50000, r: 12 }), tr = W('return', P.from), tsn = W('season', P.from);
    return { update(t) { R.hearth.set(t, 0.5); const k = ease.inOut3((t - tr) / (tsn - tr + 0.6)); const az = 200 + 360 * k, el = 36; S.sky.setSun(sunv(az, el)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[OAK[0] + 12, 5.5, OAK[1] + 10], [OAK[0] + 11, 6.0, OAK[1] + 8.5]], look: [OAK[0], 0.8, OAK[1] + 0.5], fov: 50, enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
