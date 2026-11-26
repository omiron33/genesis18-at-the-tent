// The staff comes nearer, step by step, and stops before the light.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { glory } from '/song/lib/fire.js';
import { ridgeSet, visitor, abraam, at, G, K, W, LORD } from '/song/lib/world2.js';
export default shot('s53-came-near', {
  sky: { hour: 'dusk', az: 20, el: 1, extent: 8, center: [0, 1, -6], gust: 0.3, fogK: 0.22, skyK: 1.2, sunK: 1.2 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 1.0 }), sc = S.scene, tn = W('near', P.from); const L = visitor(S, P, { x: 0.6, z: -7.0, seed: 2, az: -Math.PI / 2, light: 2.4 }); const st = abraam(S, at(-0.9, -6.9));
    const Gy = glory(sc, { from: [0.6, 12, -4], to: at(0, -7), angle: 0.13, I: 2000, air: 1.6, color: LORD });
    return { update(t) { R.set(t); L.set(t); Gy.set(t, 1.0); const s = Math.min(3, Math.max(0, (t - P.from + 0.2) / 0.55)), k = (Math.floor(s) + ease.inOut3(s - Math.floor(s))) / 3, x = -1.9 + 1.2 * k; st.position.set(...at(x, -6.9)); st.position.y += 0.04 * Math.sin(Math.PI * (s % 1)); K.lean(st, 0.03 + 0.08 * Math.sin(Math.PI * (s % 1)), Math.PI / 2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.6, 0.7, -4.4], [-2.2, 0.75, -4.6], [-1.8, 0.8, -4.8]], look: [-0.4, 0.9, -7.0], fov: [44, 40], enter: 'moving', exit: 'moving', handheld: 0.06 }),
});
