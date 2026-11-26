// Over the bread and the shade to the white road winding away east in the heat.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, MEAL, bread, spread } from '/song/lib/world.js';
export default shot('s11-your-way', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 12, center: [2, 0.5, 2], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [3, 2], n: 50000, r: 12, paths: [[1, -2, 12, 9, 1.3], [12, 9, 30, 12, 1.3]] }), sc = S.scene, y = G(...MEAL); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 }); bread(sc, [MEAL[0], y + 0.02, MEAL[1]], { rot: 0.4 });
    return { update(t) { R.hearth.set(t, 0.5); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[MEAL[0] - 0.8, 0.45, MEAL[1] - 0.9], [MEAL[0] - 0.6, 0.8, MEAL[1] - 0.5], [MEAL[0] - 0.4, 1.2, MEAL[1] - 0.1]], look: [[MEAL[0], 0.05, MEAL[1]], [6, 0.5, 6], [16, 1.0, 11]], fov: 48, enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
