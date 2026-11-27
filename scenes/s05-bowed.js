// On "bowed" the staff goes down full length on the ground before the three white mantles, knocks once and lies still.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { falls } from '/song/lib/sets.js';
import { puff } from '/song/lib/fire.js';
import { mambre, three, abraam, at, VIS, K, W } from '/song/lib/world2.js';
export default shot('s05-bowed', {
  sky: { hour: 'noon', az: 200, el: 62, extent: 8, center: [-0.6, 0.5, 3.6], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [0, 3], n: 50000, r: 11 }), sc = S.scene, tb = W('bowed', P.from); const p0 = at(-1.6, 3.0); const st = abraam(S, p0); const V = three(S, P, VIS);
    const dust = puff(sc, { at: () => at(-0.9, 3.5), t0: tb + 0.55, n: 40, spread: 0.9, size: 0.22, a: 0.14, life: 2.2 });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const a = 0.05 - 0.14 * g(t, tb - 0.75, 0.3, 0.05, 0.25) + falls(t, tb - 0.3, 0.8, 1.47) + 0.03 * ring(t, tb + 0.5, 3, 5); K.lean(st, a, 0.6); dust.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.4, 0.55, 1.5], [-3.0, 0.42, 1.8], [-2.7, 0.32, 2.0]], look: [[-0.8, 0.55, 3.9], [-0.8, 0.4, 3.9], [-0.8, 0.3, 3.9]], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.1, aperture: 0.004, focus: 3.0 }),
});
