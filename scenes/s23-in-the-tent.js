// The tent door: just inside, the red cloth with its gold hem hangs still in the shadow.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { mambre, abraam, at, G, K, W, DOOR, FACE, sarrha, LORD } from '/song/lib/world.js';
export default shot('s23-in-the-tent', {
  sky: { hour: 'noon', az: 205, el: 56, extent: 8, center: [DOOR[0], 1, DOOR[1]], gust: 0.2 },
  build(S, P) {
    const R = mambre(S, { at: [-6, -1], n: 35000, r: 9 }), sc = S.scene, tt = W('tent', P.from); const st = abraam(S, at(DOOR[0] + 1.4 * FACE[0] + 0.6, DOOR[1] + 1.4 * FACE[1])); 
    const C = sarrha(S, P, { a: at(DOOR[0] - 1.9 * FACE[0] - 0.6, DOOR[1] - 1.9 * FACE[1] + 0.25, 1.45), b: at(DOOR[0] - 1.9 * FACE[0] + 0.5, DOOR[1] - 1.9 * FACE[1] - 0.2, 1.45), h: 1.3, wind: (t) => [0.1, 0, 0.1] });
    const Gy = glory(sc, { from: [DOOR[0] + 6, 14, DOOR[1] + 8], to: at(DOOR[0], DOOR[1], 0.8), angle: 0.10, I: 1400, air: 1.0, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); C.set(t); K.lean(st, 0.05 + 0.18 * anticipate(t, tt, { lead: 0.4, back: 0.06, dur: 0.6 }), Math.PI + 0.42); Gy.set(t, 0.6); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[DOOR[0] + 3.4 * FACE[0] + 1.4, 1.0, DOOR[1] + 3.4 * FACE[1] - 0.2], [DOOR[0] + 2.8 * FACE[0] + 0.8, 1.0, DOOR[1] + 2.8 * FACE[1]], [DOOR[0] + 2.4 * FACE[0] + 0.3, 1.0, DOOR[1] + 2.4 * FACE[1]]], look: [DOOR[0] - 1.0 * FACE[0], 1.05, DOOR[1] - 1.0 * FACE[1]], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.08, aperture: 0.004, focus: 3.4 }),
});
