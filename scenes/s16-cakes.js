// Cakes on a hot stone by the fire: they puff and brown, and one turns over.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W, bread, hearth } from '/song/lib/world.js';
export default shot('s16-cakes', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 5, center: [-4.6, 0.3, 1.2], gust: 0.3 },
  build(S, P) {
    const R = mambre(S, { at: [-4, 1], n: 30000, r: 9 }), sc = S.scene, tc = W('cakes', P.from), c = at(-4.0, 1.75); K.slab(sc, [c[0] + 0.05, c[1] + 0.03, c[2]], { w: 0.62, d: 0.5, h: 0.08, seed: 9, tint: 0.5 });
    const B = [[-0.13, -0.08], [0.12, -0.1], [0, 0.12]].map(([x, z], i) => bread(sc, [c[0] + x, c[1] + 0.09, c[2] + z], { r: 0.09, rot: i }));
    return { update(t) { R.hearth.set(t, 1.0); B.forEach((b, i) => { const p = rise(t, P.from + 0.3 * i, 1.6); b.grp.scale.set(1, 0.7 + 0.5 * p, 1); }); const fl = Math.max(0, Math.min(1, (t - tc + 0.1) / 0.45)); B[2].grp.rotation.x = Math.PI * ease.inOut3(fl); B[2].grp.position.y = c[1] + 0.09 + 0.1 * Math.sin(Math.PI * fl) + (fl > 0.5 ? 0.03 : 0); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.3, 0.6, 2.6], [-3.5, 0.55, 2.55], [-3.7, 0.52, 2.5]], look: [-4.0, 0.15, 1.75], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.006, focus: 0.9 }),
});
