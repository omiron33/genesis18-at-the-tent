// The light of the three comes to the tent door; the door cloth lifts a little in it.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { hang, clothMesh, woolMat, COL } from '/song/lib/cloth.js';
import { mambre, abraam, sarrha, at, G, K, W, DOOR, FACE, LORD } from '/song/lib/world.js';
export default shot('s32-why-laugh', {
  sky: { hour: 'noon', az: 205, el: 56, extent: 8, center: [DOOR[0], 1, DOOR[1]], gust: 0.2 },
  build(S, P) {
    const R = mambre(S, { at: [-6, -1], n: 35000, r: 9 }), sc = S.scene, tw = W('why', P.from), lift = (t) => rise(t, tw, 1.2);
    const a = at(DOOR[0] - 1.2 * FACE[1], DOOR[1] + 1.2 * FACE[0], 1.22), b = at(DOOR[0] + 1.2 * FACE[1], DOOR[1] - 1.2 * FACE[0], 1.22);
    const D = hang({ a, b, h: 0.32, t0: P.from - 2, nx: 30, ny: 16, gather: 1.15, seed: 3, wind: (t) => [-1.2 * lift(t) * FACE[0], 0.8 * lift(t), -1.2 * lift(t) * FACE[1]], ground: G }), dm = clothMesh(sc, D, woolMat(COL.cream, { threads: 110, border: { uBorder: 0.2, uBorderMetal: 0, uBorderCol: [0.40, 0.12, 0.05], uBTeeth: 10 } }));
    const C = sarrha(S, P, { a: at(DOOR[0] - 1.2 * FACE[0] - 0.7, DOOR[1] - 1.2 * FACE[1] + 0.3, 1.7), b: at(DOOR[0] - 1.2 * FACE[0] + 0.6, DOOR[1] - 1.2 * FACE[1] - 0.25, 1.7), h: 1.5 });
    const Gy = glory(sc, { from: [DOOR[0] + 7, 12, DOOR[1] + 9], to: at(DOOR[0] - 0.6 * FACE[0], DOOR[1] - 0.6 * FACE[1], 0.8), angle: 0.09, I: 2600, air: 1.4, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); dm.set(t); C.set(t); Gy.set(t, 0.2 + 1.0 * lift(t)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[DOOR[0] + 5.5, 1.3, DOOR[1] + 4.0], [DOOR[0] + 4.6, 1.25, DOOR[1] + 3.6], [DOOR[0] + 3.8, 1.2, DOOR[1] + 3.2]], look: [DOOR[0] - 0.5, 1.0, DOOR[1] - 0.6], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
