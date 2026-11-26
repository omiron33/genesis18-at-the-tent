// The bells on the door cord shake once more; the light rests on the red cloth, gently, and does not go.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { inside } from '/song/lib/sets.js';
import { glory } from '/song/lib/fire.js';
import { sarrha, at, G, K, W, LORD } from '/song/lib/world.js';
export default shot('s38-did-laugh', {
  sky: { hour: 'noon', az: 10, el: 55, extent: 7, center: [0, 1, 1], gust: 0.2 },
  build(S, P) {
    inside(S, { fill: 0.45 }); const sc = S.scene, tl = W('laugh', P.from), y = G(0.5, 1.2);
    const C = sarrha(S, P, { a: [-0.3, y + 1.7, 1.0], b: [1.3, y + 1.7, 1.3], h: 1.55 });
    K.line(sc, [-0.6, y + 1.95, 2.2], [1.8, y + 1.95, 2.3], { posts: false }); const B = [0, 1, 2, 3].map((i) => K.bell(sc, [-0.3 + 0.55 * i, y + 1.93, 2.22 + 0.03 * i], { s: 0.8 }));
    const Gy = glory(sc, { from: [1.5, 9, 6], to: [0.5, y + 1.0, 1.15], angle: 0.10, I: 1200, air: 1.6, color: LORD });
    return { update(t) { C.set(t); B.forEach((b, i) => b.set(0.03 * Math.sin(t + i) + 0.45 * ring(t, tl + 0.06 * i, 3.2, 1.2), 0.7 * ring(t, tl + 0.1 + 0.06 * i, 3.2, 1.0))); Gy.set(t, 0.3 + 0.7 * rise(t, tl + 0.3, 1.0)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.2, 1.3, -0.4], [0.4, 1.32, -0.2], [0.6, 1.34, 0.0]], look: [[0.5, 1.55, 3.0], [0.55, 1.6, 3.0], [0.6, 1.65, 3.0]], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.05 }),
});
