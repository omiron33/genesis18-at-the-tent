// The dry cistern: on "impossible" water wells up through its cracked floor and fills it, holding the light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { glory } from '/song/lib/fire.js';
import { mambre, at, G, K, W, LORD } from '/song/lib/world.js';
export default shot('s34-impossible', {
  sky: { hour: 'noon', az: 215, el: 56, extent: 6, center: [4.5, 0, -0.5], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [4, 0], n: 35000, r: 9, spots: [[4.5, -0.5, 1.6]] }), sc = S.scene, c = at(4.5, -0.5), ti = W('impossible', P.from);
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; K.slab(sc, [c[0] + Math.cos(a) * 0.75, c[1] - 0.05, c[2] + Math.sin(a) * 0.75], { w: 0.42, d: 0.26, h: 0.32, seed: 20 + i, rot: -a, tint: 0.65 }); }
    const fl = K.mesh(new THREE.CircleGeometry(0.66, 48), K.mat('limestone', { surf: 'vec3 cc = cell(p * 7.); alb *= 1. - .7 * smoothstep(.05, .0, abs(cc.y - cc.x)); alb *= .8;' }, 'cistfloor'), sc, [c[0], c[1] - 0.18, c[2]]); fl.rotation.x = -Math.PI / 2;
    const Wd = K.waterDisc(sc, [c[0], c[1] - 0.17, c[2]], 0.64, { amp: 0.006 });
    const Gy = glory(sc, { from: [c[0] + 2, 12, c[2] + 3], to: c, angle: 0.07, I: 1500, air: 1.2, color: LORD });
    return { update(t) { R.hearth.set(t, 0.5); const f = ease.out3((t - ti + 0.1) / 1.6); Wd.mesh.position.y = c[1] - 0.17 + 0.2 * f; Wd.mesh.visible = f > 0.01; Wd.set(0.008 * (1 - 0.6 * f), 0.8 * f); Gy.set(t, 0.2 + 0.9 * rise(t, ti, 0.8)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[6.4, 1.5, 1.3], [5.9, 1.35, 1.0], [5.4, 1.2, 0.8]], look: [4.5, -0.05, -0.5], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
