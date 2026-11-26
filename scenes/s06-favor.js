// Low over the fallen staff: the light of the three comes over it, and it rises slowly, leaning towards them.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { mambre, three, abraam, at, VIS, K, W, LORD } from '/song/lib/world2.js';
export default shot('s06-favor', {
  sky: { hour: 'noon', az: 200, el: 62, extent: 8, center: [-0.6, 0.5, 3.6], gust: 0.25 },
  build(S, P) {
    const R = mambre(S, { at: [0, 3], n: 50000, r: 11 }), sc = S.scene, tf = W('favor', P.from); const st = abraam(S, at(-1.6, 3.0)); const V = three(S, P, VIS, { light: () => (t) => 1 + 0.8 * rise(t, tf - 0.4, 1.2) });
    const Gy = glory(sc, { from: [0.5, 12, 7], to: at(-0.9, 3.4), angle: 0.12, I: 1800, air: 1.2, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const up = ease.out3((t - W('lord', P.from) + 0.1) / 2.5); K.lean(st, 1.55 - 1.30 * up, 0.6); Gy.set(t, 0.3 + 0.9 * rise(t, P.from + 0.3, 1.5)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.9, 0.3, 1.9], [-2.8, 0.42, 2.0], [-2.7, 0.55, 2.1]], look: [[-1.0, 0.25, 3.4], [-1.0, 0.4, 3.4], [-0.9, 0.7, 3.6]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.1, aperture: 0.004, focus: 2.4 }),
});
