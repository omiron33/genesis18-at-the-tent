// A round of bread is set down on a cloth; the cloth ripples out flat around it.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W, MEAL, bread, spread } from '/song/lib/world.js';
export default shot('s10-bread', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 5, center: [MEAL[0], 0.3, MEAL[1]], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [1, -2], n: 30000, r: 9 }), sc = S.scene, tb = W('bread', P.from), y = G(...MEAL); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 });
    const B = bread(sc, [MEAL[0], y + 0.02, MEAL[1]], { rot: 0.4 }); K.jar(sc, at(MEAL[0] + 0.7, MEAL[1] - 0.3), { s: 0.6, seed: 2 });
    return { update(t) { R.hearth.set(t, 0.5); const d = 1 - ease.out3((t - tb + 0.35) / 0.5); B.grp.position.y = y + 0.02 + 0.35 * d + 0.006 * ring(t, tb + 0.15, 4, 9); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[MEAL[0] + 0.9, 0.55, MEAL[1] + 1.2], [MEAL[0] + 0.6, 0.5, MEAL[1] + 1.05]], look: [MEAL[0], 0.1, MEAL[1]], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.006, focus: 1.3 }),
});
