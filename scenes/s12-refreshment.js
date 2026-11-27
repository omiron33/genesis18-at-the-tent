// A water skin hangs from a low bough of the oak, swinging and dripping into the shade; the mantles beyond.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, at, G, K, W, basin } from '/song/lib/world2.js';
export default shot('s12-refreshment', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 8, center: [0, 1.5, -4], gust: 0.5 },
  build(S, P) {
    const R = mambre(S, { at: [0, -3], n: 40000, r: 10 }), sc = S.scene, tr = W('refreshment', P.from); const V = three(S, P, [[-0.9, -4.6], [0.2, -4.4], [1.2, -4.7]], { tilt: () => () => 0.19, az: Math.PI });
    const piv = [2.7, G(2.7, -2.2) + 2.1, -2.2]; const grp = new THREE.Group(); grp.position.set(...piv); sc.add(grp); K.line(sc, [piv[0] - 0.02, piv[1] + 0.6, piv[2]], piv, { posts: false, sag: 0 }); const bag = K.bag(grp, [0, -0.55, 0], { s: 1.2, seed: 6 }); bag.rotation.x = Math.PI;
    const B = basin(sc, at(2.7, -2.2), { r: 0.22 });
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); grp.rotation.z = 0.10 * Math.sin((t - P.from) * 2.1) * Math.exp(-(t - P.from) * 0.15) + 0.06 * ring(t, tr, 0.7, 0.6); grp.rotation.x = 0.05 * Math.sin((t - P.from) * 1.7); B.w.set(0.003 + 0.004 * Math.abs(Math.sin(t * 3.3))); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[3.4, 1.4, 0.0], [2.8, 1.45, -0.4], [2.2, 1.5, -0.7]], look: [[1.2, 1.2, -3.4], [1.0, 1.25, -3.6], [0.8, 1.3, -3.8]], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.08, aperture: 0.004, focus: 2.4 }),
});
