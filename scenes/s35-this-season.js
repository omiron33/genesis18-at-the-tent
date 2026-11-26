// The oak's acorns drop; a seedling breaks the dust beside the cradle's rocker.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W, OAK } from '/song/lib/world.js';
import { grow, branches, leafMat } from '/song/lib/tree.js';
export default shot('s35-this-season', {
  sky: { hour: 'noon', az: 200, el: 56, extent: 5, center: [1.2, 0.3, -3.6], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [1, -3], n: 30000, r: 9 }), sc = S.scene, ts = W('season', P.from), c = at(1.2, -3.6); K.cradle(sc, [c[0] - 0.35, c[1] + 0.02, c[2] - 0.1], { rot: 0.5, s: 1.4, bedCol: [0.80, 0.46, 0.10], hoop: true });
    const ac = [0, 1, 2, 3].map((i) => K.mesh(new THREE.SphereGeometry(0.012, 14, 10), K.mat('wood'), sc, [c[0] + 0.3 + 0.1 * i, c[1] + 2.0, c[2] + 0.2 - 0.12 * i]));
    const sp = new THREE.Group(); sp.position.set(c[0] + 0.32, c[1], c[2] + 0.12); sc.add(sp); const stem = K.mesh(K.sweep([K.V(0, -0.02, 0), K.V(0.005, 0.06, 0), K.V(-0.01, 0.13, 0.005)], 0.004, { S: 6 }), K.mat('plain', { surf: 'alb = vec3(.25, .32, .10); rough = .6;' }, 'stem'), sp);
    const lv = [1, -1].map((s) => { const m = K.mesh(new THREE.PlaneGeometry(0.05, 0.025), leafMat ? K.mat('leaf', { side: THREE.DoubleSide, u: { uColA: [0.18, 0.30, 0.06], uColB: [0.25, 0.38, 0.08] } }, 'seedleaf') : null, sp, [s * 0.026, 0.13, 0]); m.rotation.set(-0.5, 0, s * 0.3); return m; });
    return { update(t) { R.hearth.set(t, 0.5); ac.forEach((a, i) => { const t0 = P.from + 0.25 + 0.45 * i, d = Math.max(0, t - t0); const y = c[1] + 2.0 - 4.9 * d * d; a.position.y = Math.max(c[1] + 0.012, y) + (y < c[1] + 0.012 ? 0.02 * Math.abs(Math.sin((d - 0.64) * 12)) * Math.exp(-(d - 0.64) * 6) : 0); }); const k = ease.out3((t - ts + 0.1) / 1.4); sp.scale.setScalar(Math.max(0.001, k)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[c1(0) + 1.0, 0.45, -3.6 + 1.0], [c1(0) + 0.8, 0.35, -3.6 + 0.85]], look: [1.4, 0.15, -3.5], fov: [40, 34], enter: 'moving', exit: 'moving', handheld: 0.05, aperture: 0.007, focus: 1.1 }),
});
function c1() { return 1.2; }
