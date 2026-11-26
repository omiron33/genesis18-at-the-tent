// Night: the staff goes back down the road to the tent at Mambre; a lamp at the door.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, abraam, at, K, W, DOOR, FACE, along, flames, flick } from '/song/lib/world.js';
export default shot('s69-returned', {
  sky: { hour: 'stars', az: 200, moonAz: 300, moonEl: 30, extent: 16, center: [-4, 1, 0], gust: 0.3, skyK: 1.5, sunK: 1.8, envK: 1.5, cover: 0.15 },
  build(S, P) {
    const R = mambre(S, { at: [-3, 2], n: 50000, r: 12, hearth: { I: 14, smokeCol: [0.18, 0.18, 0.22] } }), sc = S.scene, path = [[6, 8], [1, 4], [-4, 1.4], [DOOR[0] + 0.9, DOOR[1] + 0.9]], t0 = P.from, d = P.to - P.from + 0.8;
    const st = abraam(S, at(...path[0])); const lp = K.lampBody(sc, at(DOOR[0] + 0.5 * FACE[0], DOOR[1] + 0.5 * FACE[1], 0.02), { s: 1.2 }); const F = flames(sc, [{ p: lp.tip(), h: 0.09, seed: 3 }], { gain: 1.4 });
    const L = new THREE.PointLight(new THREE.Color(1, 0.58, 0.24), 6, 0, 2); L.position.set(...at(DOOR[0] + 0.5 * FACE[0], DOOR[1] + 0.5 * FACE[1], 0.4)); sc.add(L);
    return { update(t) { R.hearth.set(t, 0.8); F.set(0, flick(t, 2)); L.intensity = 6 * flick(t, 2); const k = Math.min(1, Math.max(0, (t - t0) / d)), p = along(path, k); st.position.set(p[0], p[1] + 0.03 * Math.abs(Math.sin((t - t0) * 4.5)), p[2]); K.lean(st, 0.06 + 0.03 * Math.sin((t - t0) * 4.5), p[3]); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[4, 2.0, 12], [1, 2.2, 10], [-2, 2.4, 8.4]], look: [[2, 0.8, 5], [-2, 0.8, 2.5], [-5.5, 0.9, 0.5]], fov: 48, enter: 'moving', exit: 'moving', handheld: 0.1 }),
});
