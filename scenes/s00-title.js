// High noon at Mambre: low over hot straw to the great oak and the open tent; heat shakes the air; the title stands in the sky.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, abraam, at, DOOR, VIS, K } from '/song/lib/world.js';
export default shot('s00-title', {
  sky: { hour: 'noon', az: 200, el: 64, extent: 16, center: [-3, 1, -1], gust: 0.35, cover: 0.32 },
  build(S, P) {
    const R = mambre(S, { at: [-1, 3], n: 70000, r: 13, tall: 1.1 }); const st = abraam(S, at(DOOR[0] + 0.5, DOOR[1] + 0.5)); K.lean(st, 0.10, 0.9);
    return { update(t) { R.hearth.set(t, 0.6); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[6.5, 0.35, 15.5], [4.4, 0.9, 12.6], [2.2, 1.6, 9.8]], look: [[-2.4, 1.6, -2], [-3, 2.6, -3], [-3.4, 3.4, -4]], fov: 52, enter: 'moving', exit: 'moving', handheld: 0.15 }),
  post: { vignette: 0.16 },
});
