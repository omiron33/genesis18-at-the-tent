// Close on old things: the staff's worn foot, cracked grey wood, a faded fold of the red cloth.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, abraam, sarrha, at, G, K, DOOR, FACE } from '/song/lib/world.js';
export default shot('s27-old', {
  sky: { hour: 'noon', az: 210, el: 55, extent: 5, center: [DOOR[0] + 1, 0.5, DOOR[1] + 1], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [-6, 0], n: 30000, r: 8, jars: false }), sc = S.scene, p = at(DOOR[0] + 1.2, DOOR[1] + 1.1); const st = abraam(S, p, { wood: 'paleWood' }); K.lean(st, 0.12, 2.5);
    sarrha(S, P, { a: at(DOOR[0] + 0.2, DOOR[1] + 1.8, 1.25), b: at(DOOR[0] + 1.6, DOOR[1] + 2.1, 1.25), h: 1.1 });
    return { update(t) { R.hearth.set(t, 0.5); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[DOOR[0] + 1.9, 0.18, DOOR[1] + 0.2], [DOOR[0] + 1.85, 0.6, DOOR[1] + 0.3], [DOOR[0] + 1.8, 1.05, DOOR[1] + 0.45]], look: [[DOOR[0] + 1.2, 0.08, DOOR[1] + 1.1], [DOOR[0] + 1.15, 0.6, DOOR[1] + 1.3], [DOOR[0] + 1.0, 1.0, DOOR[1] + 1.9]], fov: 28, enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.006, focus: 1.0 }),
});
