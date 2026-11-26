// A water jar tips; water pours into a stone basin at the foot of the white mantles; rings run out.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, three, at, G, K, W, basin } from '/song/lib/world2.js';
export default shot('s08-water', {
  sky: { hour: 'noon', az: 200, el: 62, extent: 6, center: [0.2, 0.5, 3.6], gust: 0.25 },
  build(S, P) {
    const R = mambre(S, { at: [0, 3], n: 40000, r: 10 }), sc = S.scene, tw = W('water', P.from); const V = three(S, P, [[-0.9, 3.2], [0.0, 2.9], [0.9, 3.2]]);
    const B = basin(sc, at(0, 3.9)), y = G(0, 3.9); const J = K.jar(sc, [0.55, y + 0.21, 3.95], { s: 0.7, seed: 4 }); const wm = new THREE.MeshPhysicalMaterial({ color: 0x9fb4b8, roughness: 0.04, transparent: true, opacity: 0.45, depthWrite: false }); const T = K.liveTube(sc, wm, { n: 30, S: 8, r: 0.02 }); T.mesh.castShadow = false;
    return { update(t) { R.hearth.set(t, 0.5); V.set(t); const tip = ease.inOut3((t - tw + 0.4) / 0.6) - ease.inOut3((t - P.to + 0.6) / 0.5); J.rotation.z = 1.6 * tip; J.position.y = y + 0.21 + 0.04 * tip;
      const pour = Math.max(0, tip - 0.6) / 0.4, top = [0.55 - 0.34 * tip, y + 0.52, 3.95]; T.set((q) => [top[0] - 0.08 * q, top[1] - (top[1] - y - 0.16) * q * q, 3.95 + 0.01 * Math.sin(q * 9 - t * 20)], Math.max(0.01, pour), (q) => 0.016 - 0.006 * q); T.mesh.visible = pour > 0.05; B.w.set(0.002 + 0.008 * pour + 0.004 * rise(t, tw, 0.4) * Math.exp(-(t - tw) * 0.6)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.8, 0.9, 6.0], [1.1, 0.8, 5.6], [0.5, 0.75, 5.3]], look: [[0.1, 0.35, 3.9], [0.1, 0.3, 3.9], [0.05, 0.3, 3.9]], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.08, aperture: 0.005, focus: 1.6 }),
});
