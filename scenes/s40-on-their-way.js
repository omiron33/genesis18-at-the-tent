// The road east at golden hour: three white mantles and the staff go along it, their long shadows ahead.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, visitor, abraam, at, G, K, along } from '/song/lib/world2.js';
export default shot('s40-on-their-way', {
  sky: { hour: 'golden', az: 240, el: 10, extent: 16, center: [10, 1, 8], gust: 0.5 },
  build(S, P) {
    const R = mambre(S, { rocks: [[-6.6, 5.2, 0.34, 7], [2.6, -8.4, 0.5, 6], [-3.2, -8.2, 0.4, 6]], at: [10, 8], n: 50000, r: 13, paths: [[1, -2, 12, 9, 1.3], [12, 9, 30, 12, 1.3]] }), road = [[4, 2], [12, 9], [26, 12]], t0 = P.from - 1.0, sp = 0.055;
    const k = (i) => (t) => along(road, Math.max(0, (t - t0) * sp - 0.05 * i)); const V = [0, 1, 2].map((i) => visitor(S, P, { x: 0, z: 0, seed: i, az: 1.1, foot: (t) => { const p = k(i + 1)(t); return [p[0] + (i - 1) * 0.5, p[1], p[2] + (i - 1) * 0.3]; } })); const st = abraam(S, [0, 0, 0]);
    return { update(t) { R.hearth.set(t, 0.3); V.forEach((v) => v.set(t)); const p = k(0)(t); st.position.set(p[0] - 0.3, p[1] + 0.03 * Math.abs(Math.sin(t * 5)), p[2] + 0.6); K.lean(st, 0.08 + 0.04 * Math.sin(t * 5), p[3]); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.6, 2.0, 8.2], [3.4, 2.1, 9.2], [5.2, 2.2, 10.2]], look: [[5.4, 1.0, 3.4], [7.0, 1.0, 4.8], [8.6, 1.0, 6.2]], fov: 48, enter: 'moving', exit: 'moving', handheld: 0.12 }),
});
