// A dry cistern of cut stone, cracked, a little dust blowing over its floor.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { puff } from '/song/lib/fire.js';
import { mambre, at, G, K } from '/song/lib/world.js';
export default shot('s28-past-time', {
  sky: { hour: 'noon', az: 215, el: 56, extent: 6, center: [4.5, 0, -0.5], gust: 0.7 },
  build(S, P) {
    const R = mambre(S, { at: [4, 0], n: 35000, r: 9, spots: [[4.5, -0.5, 1.6]] }), sc = S.scene, c = at(4.5, -0.5);
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; K.slab(sc, [c[0] + Math.cos(a) * 0.75, c[1] - 0.05, c[2] + Math.sin(a) * 0.75], { w: 0.42, d: 0.26, h: 0.32, seed: 20 + i, rot: -a, tint: 0.65 }); }
    const fl = K.mesh(new THREE.CircleGeometry(0.66, 48), K.mat('limestone', { surf: 'vec3 cc = cell(p * 7.); alb *= 1. - .7 * smoothstep(.05, .0, abs(cc.y - cc.x)); alb *= .8;' }, 'cistfloor'), sc, [c[0], c[1] - 0.18, c[2]]); fl.rotation.x = -Math.PI / 2;
    const D = [0, 1, 2].map((i) => puff(sc, { at: () => [c[0] - 0.3 + 0.3 * i, c[1] - 0.15, c[2]], t0: P.from + 0.4 + 1.0 * i, n: 22, dir: 0.3, spread: 0.6, size: 0.12, a: 0.10, life: 2.0, up: 0.05, seed: i }));
    return { update(t) { R.hearth.set(t, 0.5); D.forEach((d) => d.set(t)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[c0(0) + 1.9, 1.5, -0.5 + 1.8], [c0(0) + 1.4, 1.35, -0.5 + 1.5], [c0(0) + 0.9, 1.2, -0.5 + 1.3]], look: [4.5, -0.1, -0.5], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
function c0() { return 4.5; }
