// The staff hurries back to the tent; the door cloth swings aside as it passes in; within, the red cloth.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { hang, clothMesh, woolMat, COL } from '/song/lib/cloth.js';
import { mambre, abraam, sarrha, at, G, DOOR, FACE, K, along } from '/song/lib/world.js';
export default shot('s14-hurried', {
  sky: { hour: 'noon', az: 205, el: 60, extent: 9, center: [DOOR[0], 1, DOOR[1]], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [-6, -1], n: 40000, r: 10 }), sc = S.scene, path = [[DOOR[0] + 3.2, DOOR[1] + 4.8], [DOOR[0] + 1.0, DOOR[1] + 1.6], [DOOR[0] - 0.4 * FACE[0], DOOR[1] - 0.4 * FACE[1]], [DOOR[0] - 1.4 * FACE[0], DOOR[1] - 1.4 * FACE[1]]];
    const st = abraam(S, at(...path[0])), t0 = P.from + 0.1, dur = (P.to - P.from) * 0.85; const u = (t) => ease.inOut2 ? ease.inOut2((t - t0) / dur) : ease.inOut3((t - t0) / dur);
    const push = (t) => g(t, t0 + dur * 0.55, 0.25, 0.4, 0.9);
    const a = at(DOOR[0] - 1.2 * FACE[1], DOOR[1] + 1.2 * FACE[0], 1.22), b = at(DOOR[0] + 1.2 * FACE[1], DOOR[1] - 1.2 * FACE[0], 1.22);
    const D = hang({ a, b, h: 0.32, t0: P.from - 2, nx: 30, ny: 16, gather: 1.15, seed: 3, wind: (t) => [-3.2 * push(t) * FACE[0] + 0.1, 0, -3.2 * push(t) * FACE[1]], ground: G }), dm = clothMesh(sc, D, woolMat(COL.cream, { threads: 110, border: { uBorder: 0.2, uBorderMetal: 0, uBorderCol: [0.40, 0.12, 0.05], uBTeeth: 10 } }));
    const C = sarrha(S, P, { a: at(DOOR[0] - 1.9 * FACE[0] - 0.7, DOOR[1] - 1.9 * FACE[1] + 0.3, 1.7), b: at(DOOR[0] - 1.9 * FACE[0] + 0.6, DOOR[1] - 1.9 * FACE[1] - 0.25, 1.7), h: 1.5, wind: (t) => [-1.4 * push(t - 0.3) * FACE[0], 0, -1.4 * push(t - 0.3) * FACE[1]] });
    return { update(t) { R.hearth.set(t, 0.5); dm.set(t); C.set(t); const k = Math.min(1, Math.max(0, u(t))), p = along(path, k); st.position.set(p[0], p[1] + 0.04 * Math.abs(Math.sin((t - t0) * 8)) * (k < 1), p[2]); K.lean(st, 0.08 + 0.18 * Math.sin(Math.PI * k), p[3]); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[DOOR[0] + 5.2, 1.2, DOOR[1] + 5.0], [DOOR[0] + 3.6, 1.1, DOOR[1] + 3.2], [DOOR[0] + 2.4, 1.05, DOOR[1] + 2.3]], look: [[DOOR[0] + 1.5, 0.9, DOOR[1] + 2.0], [DOOR[0], 0.95, DOOR[1]], [DOOR[0] - 0.8 * FACE[0], 1.0, DOOR[1] - 0.8 * FACE[1]]], fov: 46, enter: 'moving', exit: 'moving', handheld: 0.18 }),
});
