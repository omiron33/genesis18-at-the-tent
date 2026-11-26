// The staff stands alone on the brow before the third white mantle and its light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { glory } from '/song/lib/fire.js';
import { ridgeSet, visitor, abraam, at, K, W, LORD } from '/song/lib/world2.js';
export default shot('s52-still-stood', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.22, skyK: 1.2, sunK: 1.2 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 1.0 }), sc = S.scene, ts = W('stood', P.from); const L = visitor(S, P, { x: 0.6, z: -7.0, seed: 2, az: -Math.PI / 2, light: (t) => 1.4 + 1.2 * rise(t, ts, 1.0) }); const st = abraam(S, at(-0.9, -6.9)); K.lean(st, 0.03, Math.PI / 2);
    const Gy = glory(sc, { from: [0.6, 12, -4], to: at(0, -7), angle: 0.13, I: 2000, air: 1.6, color: LORD });
    return { update(t) { R.set(t); L.set(t); Gy.set(t, 0.5 + 0.6 * rise(t, ts, 1.0)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.4, 0.9, -1.0], [-0.2, 0.95, -1.6], [0.0, 1.0, -2.2]], look: [-0.1, 1.0, -7.0], fov: [42, 38], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
