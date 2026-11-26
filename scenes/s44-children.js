// On the road behind, small lamps come up the path in a line, one after another: a household after him.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { setWorld } from '/song/lib/land.js';
setWorld('ridge');
import { ridgeSet, abraam, at, G, K, W, lamps, flames, flick } from '/song/lib/world.js';
export default shot('s44-children', {
  sky: { hour: 'dusk', az: 20, el: 2, extent: 10, center: [0, 1, 0], gust: 0.3, fogK: 0.25, skyK: 1.3 }, far: 40000, near: 0.1,
  build(S, P) {
    const R = ridgeSet(S, { haze: 0.2 }), sc = S.scene; const st = abraam(S, at(0.1, -5.4)); K.lean(st, 0.03, Math.PI); const tc = W('children', P.from);
    const N = 14, pos = [...Array(N)].map((_, i) => { const z = -4.2 + i * 0.95, x = 0.35 * Math.sin(i * 0.6); return at(x, z, 0.02); }); pos.forEach((p) => K.lampBody(sc, p, { s: 0.9, rot: Math.PI / 2 }));
    const F = flames(sc, pos.map((p, i) => ({ p: [p[0] - 0.07, p[1] + 0.05, p[2]], h: 0.08, seed: i * 2.1 })), { gain: 1.3 }); const L = [3, 8, 13].map((i) => { const l = new THREE.PointLight(new THREE.Color(1, 0.6, 0.26), 0, 0, 2); l.position.set(pos[i][0], pos[i][1] + 0.3, pos[i][2]); sc.add(l); return [l, i]; });
    return { update(t) { R.set(t); pos.forEach((_, i) => F.set(i, rise(t, tc - 0.6 + 0.28 * (N - 1 - i), 0.25) * flick(t, i))); L.forEach(([l, i]) => { l.intensity = 2.2 * rise(t, tc - 0.6 + 0.28 * (N - 1 - i), 0.3); }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.6, 0.9, -6.6], [1.4, 1.0, -6.2], [1.2, 1.1, -5.8]], look: [[-0.2, 0.3, 4], [-0.2, 0.3, 4], [-0.2, 0.4, 3]], fov: [46, 42], enter: 'moving', exit: 'moving', handheld: 0.08 }),
});
