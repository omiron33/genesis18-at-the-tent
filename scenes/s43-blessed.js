// From the brow: a pool of light runs out across the land to every horizon.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { glory } from '/song/lib/fire.js';
import { ridgeSet, abraam, three, at, G, K, W, LORD } from '/song/lib/world2.js';
export default shot('s43-blessed', {
  sky: { hour: 'sunset', az: 20, el: 3.5, extent: 12, center: [0, 1, -5], gust: 0.4, fogK: 0.2 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.1 }); const st = abraam(S, at(-0.8, -6.4)); K.lean(st, 0.03, Math.PI); const V = three(S, P, [[0.3, -6.9], [1.2, -7.1], [2.1, -6.8]], { az: Math.PI }); const tb = W('nations', P.from);
    const Gy = [0, 1].map((i) => glory(S.scene, { from: [0, 3000, 2000], to: [0, -380, -800], angle: 0.11, I: 1.6e9, air: 0.0, pen: 0.9, color: LORD, map: 1024 }));
    return { update(t) { R.set(t); V.set(t); Gy.forEach((gy, i) => { const k = ease.inOut3((t - tb + 0.3 - 0.6 * i) / 2.0), z = -300 - 9000 * k; gy.set(t, (1 - 0.6 * i) * Math.sin(Math.PI * Math.min(1, k * 1.05 + 0.02)), [0, 3000, 2000], [400 * (i - 0.5), G(0, z), z]); }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.2, 1.5, -3.6], [-2.0, 1.9, -4.0]], look: [[0.4, -1, -14], [0.4, -40, -600]], fov: 54, enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
