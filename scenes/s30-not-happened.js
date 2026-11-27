// The empty cradle in the shadow of the tent, still; dust turns in a thin beam of light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { glory } from '/song/lib/fire.js';
import { at, G, K } from '/song/lib/world.js';
export default shot('s30-not-happened', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 6, center: [0, 1, 0], gust: 0.1 },
  build(S, P) {
    inside(S, { fill: 0.35 }); const sc = S.scene, y = G(0.6, -1.0); K.rug(sc, [0.6, undefined, -1.0], { w: 1.4, d: 0.9, seed: 4 }); K.cradle(sc, [0.6, y + 0.02, -1.0], { rot: 0.3, s: 1.4, bedCol: [0.80, 0.46, 0.10], hoop: false });
    const Gy = glory(sc, { from: [2.2, 3.4, 7.5], to: [0.9, y, -0.9], angle: 0.035, I: 700, air: 3.0, color: [1, 0.9, 0.75] });
    return { update(t) { Gy.set(t, 0.8); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.2, 0.7, 1.0], [1.8, 0.75, 0.9], [1.4, 0.8, 0.8]], look: [0.6, 0.35, -1.0], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.04, aperture: 0.005, focus: 2.2 }),
  post: { exposure: 0.95 },
});
