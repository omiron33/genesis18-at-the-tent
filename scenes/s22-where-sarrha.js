// The light of the three turns away from the meal and goes across the camp to the tent door.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { mambre, three, at, G, K, W, MEAL, DOOR, FACE, sarrha, spread, LORD } from '/song/lib/world2.js';
export default shot('s22-where-sarrha', {
  sky: { hour: 'noon', az: 200, el: 56, extent: 14, center: [-4, 1, -2], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [-3, -1], n: 50000, r: 12 }), sc = S.scene, tw = W('where', P.from); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 });
    const V = three(S, P, [[MEAL[0] - 1.0, MEAL[1] - 0.9], [MEAL[0], MEAL[1] - 1.1], [MEAL[0] + 1.0, MEAL[1] - 0.9]]);
    sarrha(S, P, { a: at(DOOR[0] - 1.9 * FACE[0] - 0.6, DOOR[1] - 1.9 * FACE[1] + 0.25, 1.45), b: at(DOOR[0] - 1.9 * FACE[0] + 0.5, DOOR[1] - 1.9 * FACE[1] - 0.2, 1.45), h: 1.3 });
    const Gy = glory(sc, { from: [MEAL[0], 14, MEAL[1] + 2], to: at(MEAL[0], MEAL[1] - 1), angle: 0.08, I: 7000, air: 2.4, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const k = ease.inOut3((t - tw + 0.2) / 2.2), to = [MEAL[0] + (DOOR[0] - MEAL[0]) * k, 0, MEAL[1] - 1 + (DOOR[1] - MEAL[1] + 1) * k]; Gy.set(t, 0.9, [to[0] + 1, 14, to[2] + 3], at(to[0], to[2], 0.8)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.6, 2.4, 4.6], [0.6, 2.5, 4.0], [-1.6, 2.6, 3.4]], look: [[MEAL[0], 0.8, MEAL[1]], [-3, 0.9, -2.4], [DOOR[0], 1.0, DOOR[1]]], fov: 50, enter: 'moving', exit: 'moving', handheld: 0.12 }),
});
