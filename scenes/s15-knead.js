// Inside: three measures of fine flour run down into a trough, one heap after another on the beat; the dough folds over.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { sarrha, at, G, K, W, trough, flourHeap, bowl } from '/song/lib/world.js';
export default shot('s15-knead', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 6, center: [0, 1, 0], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.6 }); const sc = S.scene, tm = W('three', P.from), tk = W('knead', P.from), y = G(0, 0.6);
    const T = trough(sc, [0, y, 0.6], { rot: 0.1 }); const H = [-0.22, 0, 0.22].map((x, i) => ({ m: flourHeap(sc, [x, y + T.H - 0.03, 0.62], 0.001), t: tm + 0.35 * i + 0.25 })); bowl(sc, at(0.85, 0.9), { what: 'flour', s: 0.9 });
    sarrha(S, P, { a: [-1.4, y + 1.6, -1.2], b: [0.2, y + 1.6, -1.6], h: 1.45 });
    const dust = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.02, 0.6, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xeee6d6, transparent: true, opacity: 0.22, depthWrite: false })); sc.add(dust);
    return { update(t) { H.forEach((h) => h.m.scale.setScalar(Math.max(0.001, ease.out3((t - h.t + 0.2) / 0.45)))); const act = H.findIndex((h) => t > h.t - 0.25 && t < h.t + 0.15); dust.visible = false; if (act >= 0) dust.position.set([-0.22, 0, 0.22][act], y + T.H + 0.3, 0.62);
      const f = ease.inOut3((t - tk - 0.8) / 1.0); T.dough.scale.set(0.30 - 0.05 * f, 0.06 + 0.03 * f + 0.01 * Math.sin(t * 6) * f, 0.15); T.dough.rotation.z = 0.3 * Math.sin((t - tk) * 3) * f; H.forEach((h) => h.m.position.y = y + T.H - 0.03 - 0.06 * f); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.9, 1.25, 2.1], [0.6, 1.2, 1.95], [0.3, 1.15, 1.8]], look: [[0, 0.25, 0.6], [0, 0.25, 0.6], [0, 0.25, 0.6]], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.08, aperture: 0.005, focus: 1.5 }),
});
