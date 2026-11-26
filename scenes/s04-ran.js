// The staff runs from the tent across the dust towards them, puffs of dust at every stride.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { puff } from '/song/lib/fire.js';
import { mambre, three, abraam, at, VIS, DOOR, K, W, along } from '/song/lib/world2.js';
export default shot('s04-ran', {
  sky: { hour: 'noon', az: 200, el: 62, extent: 14, center: [-4, 1, 1.5], gust: 0.35 },
  build(S, P) {
    const R = mambre(S, { at: [-3, 1], n: 55000, r: 12 }), sc = S.scene, tr = P.from + 0.05, dur = P.to - P.from + 0.3, path = [[DOOR[0] + 0.6, DOOR[1] + 0.6], [-5.5, 1.6], [-3.0, 3.2], [-1.8, 3.6]];
    const st = abraam(S, at(...path[0])); const V = three(S, P, VIS);
    const u = (t) => { const x = Math.max(0, (t - tr) / dur); return x < 1 ? (x * x * (2.2 - 1.2 * x)) : 1; };
    const steps = [...Array(9)].map((_, i) => { const k = (i + 0.5) / 9, tt = tr + dur * k * 0.9; return puff(sc, { at: () => { const p = along(path, k); return [p[0], p[1], p[2]]; }, t0: tt, n: 24, spread: 0.45, size: 0.2, a: 0.28, life: 1.6, up: 0.18, seed: i }); });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const k = u(t), p = along(path, k); st.position.set(p[0], p[1] + 0.07 * Math.abs(Math.sin((t - tr) * 12)) * (k > 0 && k < 1), p[2]); K.lean(st, 0.06 + 0.28 * Math.sin(Math.PI * Math.min(1, k * 1.05)) + 0.04 * Math.sin((t - tr) * 9), p[3]); steps.forEach((s) => s.set(t)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-9.5, 0.7, 3.6], [-7.0, 0.75, 5.6], [-3.6, 0.8, 6.8]], look: [[-7, 0.8, 0], [-4.6, 0.85, 2.0], [-2.2, 0.9, 3.4]], fov: 46, enter: 'moving', exit: 'moving', handheld: 0.25 }),
});
