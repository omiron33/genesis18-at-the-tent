// Close on the far city under its haze, very small and still; the light stops above it.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, at, K, W, SODOM, LORD } from '/song/lib/world.js';
export default shot('s50-i-will-know', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 10, center: [0, 1, -5], gust: 0.2, fogK: 0.2, skyK: 1.2 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 1.2 }), sc = S.scene, tk = W('know', P.from); const c = SODOM[0];
    const star = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(...LORD).multiplyScalar(3), toneMapped: false })); star.position.set(c[0] + 200, -100, c[1]); sc.add(star);
    return { update(t) { R.set(t); R.cityK(1.8); const k = ease.out3((t - P.from) / (tk - P.from + 0.3)); star.position.y = 600 - 540 * k; star.scale.setScalar(0.6 + 0.6 * k); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0, 1.6, -6.0], [0.1, 1.6, -6.2]], look: [[-700, -200, -6200], [-700, -300, -6200]], fov: [16, 13], enter: 'moving', exit: 'moving', handheld: 0.03 }),
});
