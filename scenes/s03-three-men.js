// Out in the white glare beyond the shade, three tall staffs in white mantles stand in a row; their light comes up as the shimmer clears.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, at, VIS, K, W } from '/song/lib/world2.js';
export default shot('s03-three-men', {
  sky: { hour: 'noon', az: 200, el: 63, extent: 10, center: [0, 1, 3], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [0, 3], n: 60000, r: 12 }), t3 = W('three', P.from);
    const V = three(S, P, VIS, { light: (i) => (t) => rise(t, t3 - 0.3 + 0.25 * i, 0.9) });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-7.0, 0.9, -1.2], [-6.2, 0.95, -0.4], [-5.3, 1.0, 0.4]], look: [[0, 1.3, 4.6], [0, 1.3, 4.6], [0, 1.35, 4.6]], fov: [40, 34], enter: 'moving', exit: 'moving', handheld: 0.12, aperture: 0.003, focus: 8 }),
  post: (t) => ({ exposure: 1.0 }),
});
