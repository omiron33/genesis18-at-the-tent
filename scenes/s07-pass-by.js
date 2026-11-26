// The road beyond: the staff stands across the path in front of the three, its shadow lying over the way: do not pass by.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, abraam, at, VIS, K, W } from '/song/lib/world2.js';
export default shot('s07-pass-by', {
  sky: { hour: 'noon', az: 245, el: 52, extent: 10, center: [0, 0.5, 6], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [0, 6], n: 50000, r: 12, paths: [[0, 2, 2, 14, 1.4]] }), tp = W('pass', P.from); const st = abraam(S, at(-0.1, 6.4)); const V = three(S, P, [[-0.9, 4.6], [0.1, 4.2], [1.0, 4.7]], { az: 0.1 });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); K.lean(st, 0.03 + 0.16 * anticipate(t, tp, { lead: 0.4, back: 0.08, dur: 0.6 }), Math.PI); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[3.6, 2.2, 11.0], [2.4, 2.4, 10.4], [1.1, 2.6, 9.8]], look: [[0, 0.6, 5.2], [0, 0.6, 5.2], [0, 0.6, 5.0]], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
