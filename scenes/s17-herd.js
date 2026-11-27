// The fold: halter ropes with bells on their pegs along the fence; on "chose" one bell rope lifts from its peg and rings.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W } from '/song/lib/world.js';
export default shot('s17-herd', {
  sky: { hour: 'noon', az: 220, el: 58, extent: 8, center: [6, 0.8, 4], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [5, 4], n: 40000, r: 10, spots: [[7, 5.5, 3.2]] }), sc = S.scene, tc = W('chose', P.from); const bells = [];
    // a fence of thorn and stakes, curving round the trodden fold
    for (let i = 0; i < 11; i++) { const a = -0.9 + i * 0.17, x = 7 + Math.cos(a) * 3.2, z = 5.5 - Math.sin(a) * 3.2, y = G(x, z); K.mesh(K.sweep([K.V(x, y - 0.1, z), K.V(x + 0.01, y + 0.5, z), K.V(x, y + 1.05, z)], 0.035, { S: 8 }), K.mat('wood'), sc); if (i < 10) { const a2 = a + 0.17, x2 = 7 + Math.cos(a2) * 3.2, z2 = 5.5 - Math.sin(a2) * 3.2; for (const h of [0.45, 0.85]) K.mesh(K.sweep([K.V(x, y + h, z), K.V((x + x2) / 2, y + h - 0.03, (z + z2) / 2), K.V(x2, G(x2, z2) + h, z2)], 0.02, { S: 6 }), K.mat('wood'), sc); }
      if (i % 2 === 0 && i > 1 && i < 10) { const b = K.bell(sc, [x - 0.06, y + 0.95, z + 0.03], { s: 1.3 }); const rope = K.mesh(K.sweep([K.V(x - 0.06, y + 1.0, z + 0.03), K.V(x - 0.09, y + 0.7, z + 0.05), K.V(x - 0.05, y + 0.45, z + 0.06)], 0.009, { S: 6 }), K.flaxMat(), sc); bells.push({ b, rope, p: [x, y, z] }); } }
    const pick = bells[2];
    return { update(t) { R.hearth.set(t, 0.5); bells.forEach((B, i) => B.b.set(0.06 * Math.sin(t * 2 + i) + (B === pick ? 0 : 0.25 * ring(t, tc + 0.3 + 0.08 * i, 2.2, 1.0)))); const l = ease.out3((t - tc + 0.1) / 0.5); pick.b.g.position.y = pick.p[1] + 0.95 + 0.06 * l; pick.rope.position.y = 0.06 * l; pick.b.set(0.9 * ring(t, tc + 0.15, 2.6, 0.9), 1.4 * ring(t, tc + 0.2, 2.6, 0.7)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[8.6, 1.25, 6.9], [8.8, 1.2, 6.6], [9.0, 1.15, 6.3]], look: [[10.1, 1.05, 5.3], [10.15, 1.1, 5.2], [10.18, 1.15, 5.15]], fov: [34, 30], enter: 'moving', exit: 'moving', handheld: 0.1, aperture: 0.004, focus: 3 }),
});
