// The tent and the oak under the stars, the lamp at the door; the title again.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, abraam, at, K, DOOR, FACE, flames, flick } from '/song/lib/world.js';
export default shot('s70-end', {
  sky: { hour: 'stars', az: 200, moonAz: 300, moonEl: 30, extent: 18, center: [-3, 2, -3], gust: 0.3, skyK: 1.4, sunK: 1.7, envK: 1.5, cover: 0.08 },
  build(S, P) {
    const R = mambre(S, { at: [-3, 3], n: 50000, r: 12, hearth: { I: 14, smokeCol: [0.16, 0.16, 0.2] } }), sc = S.scene; const st = abraam(S, at(DOOR[0] + 0.9, DOOR[1] + 0.9)); K.lean(st, 0.08, 0.9);
    const lp = K.lampBody(sc, at(DOOR[0] + 0.5 * FACE[0], DOOR[1] + 0.5 * FACE[1], 0.02), { s: 1.2 }); const F = flames(sc, [{ p: lp.tip(), h: 0.09, seed: 3 }], { gain: 1.4 }); const L = new THREE.PointLight(new THREE.Color(1, 0.58, 0.24), 6, 0, 2); L.position.set(...at(DOOR[0] + 0.5 * FACE[0], DOOR[1] + 0.5 * FACE[1], 0.4)); sc.add(L);
    return { update(t) { R.hearth.set(t, 0.8); F.set(0, flick(t, 2)); L.intensity = 6 * flick(t, 2); S.sky.u.uSkyRot.value = 1.0 + (t - P.from) * 0.02; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0, 2.0, 12], [1.2, 3.2, 16]], look: [[-4, 3.6, -3], [-4, 5.2, -4]], fov: 52, enter: 'moving', exit: 'moving', handheld: 0.06 }),
  finish: (t) => ({ grade: { shadows: [0.012, 0.016, 0.03], highlights: [1.0, 0.97, 0.91], amount: 0.35 }, fade: Math.max(0, (t - 326.4) / 1.1) }),
});
