// Wide under the oak: the cloth spread with the meal before the three white mantles; the staff stands beside them.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, abraam, at, G, K, W, MEAL, bread, spread, bowl } from '/song/lib/world2.js';
export default shot('s20-set-before', {
  sky: { hour: 'noon', az: 200, el: 58, extent: 10, center: [0.5, 1.5, -3.6], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [0, -2], n: 50000, r: 11 }), sc = S.scene, y = G(...MEAL), ts = W('stood', P.from); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 }); bread(sc, [MEAL[0] - 0.35, y + 0.02, MEAL[1] + 0.1]); bowl(sc, at(MEAL[0], MEAL[1] - 0.15), { what: 'butter', s: 0.8 }); bowl(sc, at(MEAL[0] + 0.35, MEAL[1] + 0.05), { what: 'milk', s: 0.8 }); bowl(sc, at(MEAL[0] + 0.15, MEAL[1] + 0.3), { what: 'water', s: 1.25, mt: 'bronze' });
    const V = three(S, P, [[MEAL[0] - 1.0, MEAL[1] - 0.9], [MEAL[0], MEAL[1] - 1.1], [MEAL[0] + 1.0, MEAL[1] - 0.9]], { az: 0 }); const st = abraam(S, at(MEAL[0] + 1.6, MEAL[1] + 0.4)); const p0 = at(MEAL[0] + 2.6, MEAL[1] + 1.4);
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const k = ease.inOut3((t - ts + 0.9) / 1.0), q = at(p0[0] + (MEAL[0] + 1.6 - p0[0]) * k, p0[2] + (MEAL[1] + 0.4 - p0[2]) * k); st.position.set(...q); K.lean(st, 0.03 + 0.12 * Math.sin(Math.PI * k), -2.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[MEAL[0] - 1.8, 1.3, MEAL[1] + 5.6], [MEAL[0] - 0.6, 1.4, MEAL[1] + 5.2], [MEAL[0] + 0.6, 1.5, MEAL[1] + 4.9]], look: [[MEAL[0], 0.8, MEAL[1] - 0.6], [MEAL[0] + 0.3, 0.85, MEAL[1] - 0.6], [MEAL[0] + 0.5, 0.9, MEAL[1] - 0.6]], fov: 46, enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
