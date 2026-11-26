// On "do as you have said" the three mantles lift together in one breath of air and their light brightens.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { mambre, three, at, K, W, LORD } from '/song/lib/world2.js';
export default shot('s13-do-as-said', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 9, center: [0, 1.5, -4], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [0, -3], n: 45000, r: 11 }), sc = S.scene, td = W('do', P.from), gust = (t) => g(t, td - 0.1, 0.4, 0.8, 1.2);
    const V = three(S, P, [[-0.9, -4.6], [0.2, -4.4], [1.2, -4.7]], { tilt: () => () => 0.19, az: Math.PI, wind: (t) => [0.3 * br(t) + 0.3 * gust(t), 2.6 * gust(t), 0.2 + 0.4 * gust(t)], light: () => (t) => 1 + 2.5 * gust(t) });
    const Gy = glory(sc, { from: [1, 15, 2], to: at(0.2, -4.6), angle: 0.16, I: 2600, air: 1.4, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); Gy.set(t, 0.2 + 1.0 * gust(t)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.6, 1.0, -0.4], [-1.6, 1.05, -0.6], [-0.6, 1.1, -0.9]], look: [[0.2, 1.3, -4.6], [0.2, 1.4, -4.6], [0.2, 1.5, -4.6]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
