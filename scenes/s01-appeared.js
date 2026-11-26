// On "appeared" white-gold light comes down through the oak; the leaf shadows swing round and the straw bows away.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { U } from '/song/lib/core.js';
import { glory } from '/song/lib/fire.js';
import { mambre, abraam, at, DOOR, K, W } from '/song/lib/world.js';
export default shot('s01-appeared', {
  sky: { hour: 'noon', az: 200, el: 62, extent: 14, center: [-2, 3, -4], gust: 0.3, cover: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [-2, 0], n: 60000, r: 12 }), ta = W('appeared', P.from); const st = abraam(S, at(DOOR[0] + 0.5, DOOR[1] + 0.5)); K.lean(st, 0.10, 0.9);
    const Gy = glory(S.scene, { from: [3, 18, -2], to: at(0, -4), angle: 0.30, I: 9000, air: 1.8 });
    return { update(t) { R.hearth.set(t, 0.6); const k = rise(t, ta - 0.2, 0.9) * (1 + 0.15 * g(t, ta + 0.4, 0.3, 0.1, 0.8)), sw = 1 - rise(t, ta - 0.3, 2.0);
      U.uGust.value = 0.3 + 2.0 * g(t, ta + 0.1, 0.35, 0.4, 1.6); Gy.set(t, k, [3 + 8 * sw, 18, -2 + 6 * sw], at(0, -4)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[5.5, 1.1, 6.5], [4.2, 1.3, 6.0], [2.8, 1.6, 5.6]], look: [[0, 3.0, -6], [-0.2, 3.6, -6.2], [-0.4, 4.2, -6.4]], fov: [54, 50], enter: 'moving', exit: 'moving', handheld: 0.15 }),
  post: { exposure: 1.05 },
});
