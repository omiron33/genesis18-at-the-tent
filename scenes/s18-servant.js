// A short staff takes the bell rope and goes off along the fence at a run; smoke rises from the cooking fire.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { smoke } from '/song/lib/fire.js';
import { mambre, at, G, K, along } from '/song/lib/world.js';
export default shot('s18-servant', {
  sky: { hour: 'noon', az: 220, el: 58, extent: 12, center: [3, 0.8, 3], gust: 0.5 },
  build(S, P) {
    const R = mambre(S, { at: [3, 3], n: 45000, r: 11 }), sc = S.scene, path = [[9.6, 5.6], [7.2, 4.2], [3.0, 2.6], [-3.4, 1.4]];
    const st = K.staff(sc, { p: at(...path[0]), h: 1.25, seed: 14, wood: 'paleWood', hook: false }); const b = K.bell(st, [0.05, 1.05, 0], { s: 1.3 });
    const sm = smoke(sc, { at: () => at(-4.6, 1.2, 0.8), wind: (t) => [0.5 * br(t), 0, 0.15], color: [0.55, 0.55, 0.58], a: 0.10, n: 40 });
    const t0 = P.from + 0.2, d = P.to - P.from + 0.6;
    return { update(t) { R.hearth.set(t, 1.2); sm.set(t); const k = Math.max(0, Math.min(1, (t - t0) / d)), p = along(path, k); st.position.set(p[0], p[1] + 0.04 * Math.abs(Math.sin((t - t0) * 9)), p[2]); K.lean(st, 0.2 + 0.05 * Math.sin((t - t0) * 9), p[3]); b.set(0.5 * Math.sin((t - t0) * 9), 0.8 * Math.sin((t - t0) * 9 - 0.6)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[9.0, 1.0, 9.2], [6.0, 1.05, 8.0], [2.6, 1.1, 7.0]], look: [[8.6, 0.8, 5.0], [5.6, 0.8, 3.6], [2.0, 0.8, 2.4]], fov: 44, enter: 'moving', exit: 'moving', handheld: 0.2 }),
});
