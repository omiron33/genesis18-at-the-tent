// Close on the meal in the dappled shade: on "ate" the round of bread parts in three along its scores.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, at, G, K, W, MEAL, bread, spread, bowl } from '/song/lib/world2.js';
export default shot('s21-as-they-ate', {
  sky: { hour: 'noon', az: 200, el: 58, extent: 5, center: [MEAL[0], 0.5, MEAL[1]], gust: 0.6 },
  build(S, P) {
    const R = mambre(S, { at: [1, -2], n: 30000, r: 9 }), sc = S.scene, y = G(...MEAL), te = W('ate', P.from); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 }); const B = bread(sc, [MEAL[0] - 0.1, y + 0.02, MEAL[1] + 0.1], { r: 0.13 }); bowl(sc, at(MEAL[0] + 0.3, MEAL[1] - 0.2), { what: 'milk', s: 0.8 }); bowl(sc, at(MEAL[0] - 0.45, MEAL[1] - 0.15), { what: 'butter', s: 0.75 });
    const V = three(S, P, [[MEAL[0] - 1.0, MEAL[1] - 0.9], [MEAL[0], MEAL[1] - 1.1], [MEAL[0] + 1.0, MEAL[1] - 0.9]]);
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); B.split(1.8 * ease.out3((t - te + 0.1) / 0.6)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[MEAL[0] + 0.5, 0.55, MEAL[1] + 1.0], [MEAL[0] + 0.25, 0.5, MEAL[1] + 0.9]], look: [[MEAL[0] - 0.1, 0.12, MEAL[1] + 0.05], [MEAL[0] - 0.1, 0.1, MEAL[1] + 0.08]], fov: [38, 34], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.007, focus: 0.9 }),
});
