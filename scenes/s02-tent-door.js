// The staff leans in the shade of the open tent door; the door cloth hangs dead still in the heat; on "noon" a breath lifts its fringe.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, abraam, sarrha, at, G, DOOR, FACE, K, W } from '/song/lib/world.js';
import { hang, clothMesh, woolMat, COL } from '/song/lib/cloth.js';
export default shot('s02-tent-door', {
  sky: { hour: 'noon', az: 205, el: 62, extent: 8, center: [DOOR[0], 1, DOOR[1]], gust: 0.15 },
  build(S, P) {
    const R = mambre(S, { at: [-6, -1], n: 40000, r: 10 }), sc = S.scene, tn = W('noon', P.from); const st = abraam(S, at(DOOR[0] + 0.35, DOOR[1] + 0.25)); K.lean(st, 0.07, 0.4 + Math.PI);
    // the door cloth, rolled half up on its line across the opening
    const a = at(DOOR[0] - 1.2 * FACE[1], DOOR[1] + 1.2 * FACE[0], 1.22), b = at(DOOR[0] + 1.2 * FACE[1], DOOR[1] - 1.2 * FACE[0], 1.22);
    const D = hang({ a, b, h: 0.32, t0: P.from - 2, nx: 30, ny: 16, gather: 1.15, seed: 3, wind: (t) => [0.15 * FACE[0] + 2.6 * g(t, tn - 0.1, 0.25, 0.4, 0.9) * FACE[0], 0, 0.15 * FACE[1] + 2.6 * g(t, tn - 0.1, 0.25, 0.4, 0.9) * FACE[1]], ground: G }), dm = clothMesh(sc, D, woolMat(COL.cream, { threads: 110, border: { uBorder: 0.2, uBorderMetal: 0, uBorderCol: [0.40, 0.12, 0.05], uBTeeth: 10 } }));
    const C = sarrha(S, P, { a: at(DOOR[0] - 1.6 * FACE[0] - 0.7, DOOR[1] - 1.6 * FACE[1] + 0.3, 1.7), b: at(DOOR[0] - 1.6 * FACE[0] + 0.6, DOOR[1] - 1.6 * FACE[1] - 0.25, 1.7), h: 1.5 });
    return { update(t) { R.hearth.set(t, 0.5); dm.set(t); C.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[DOOR[0] + 4.6, 1.0, DOOR[1] + 3.0], [DOOR[0] + 3.8, 0.95, DOOR[1] + 2.8], [DOOR[0] + 3.0, 0.92, DOOR[1] + 2.6]], look: [[DOOR[0], 1.0, DOOR[1] - 0.6], [DOOR[0], 1.0, DOOR[1] - 0.7], [DOOR[0] - 0.1, 1.0, DOOR[1] - 0.8]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.1, aperture: 0.004, focus: 4.8 }),
});
