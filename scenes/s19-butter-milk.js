// Bowls set down one after another on the cloth: butter, milk, a covered dish; the milk sways and settles.
export const kind = 'three';
import { shot, THREE, br, g, rise, ring, ease } from '/song/lib/shot.js';
import { rig, spring, anticipate } from '/kit/motion.js';
import { mambre, at, G, K, W, MEAL, bread, spread, bowl } from '/song/lib/world.js';
export default shot('s19-butter-milk', {
  sky: { hour: 'noon', az: 200, el: 60, extent: 5, center: [MEAL[0], 0.3, MEAL[1]], gust: 0.4 },
  build(S, P) {
    const R = mambre(S, { at: [1, -2], n: 30000, r: 9 }), sc = S.scene, y = G(...MEAL); spread(sc, at(...MEAL), { w: 1.7, d: 1.1, rot: 0.2 }); bread(sc, [MEAL[0] - 0.35, y + 0.02, MEAL[1] + 0.1], { rot: 0.4 });
    const items = [['butter', 'butter', -0.18, -0.26], ['milk', 'milk', 0.44, -0.12], ['calf', 'water', 0.1, 0.34]].map(([w, what, x, z], i) => ({ o: bowl(sc, [MEAL[0] + x, y + 0.01, MEAL[1] + z], { what, s: i === 2 ? 1.0 : 0.75, mt: i === 2 ? 'bronze' : 'clay', seed: i + 2 }), t: W(w, P.from), y0: y + 0.01 }));
    const lid = K.mesh(new THREE.SphereGeometry(0.2, 32, 12, 0, 6.283, 0, 1.2), K.mat('bronze'), items[2].o.grp, [0, 0.07, 0]); lid.scale.set(1, 0.5, 1);
    return { update(t) { R.hearth.set(t, 0.5); items.forEach((it, i) => { const d = 1 - ease.out3((t - it.t + 0.3) / 0.45); it.o.grp.position.y = it.y0 + 0.02 * d; it.o.grp.position.x = MEAL[0] + [-0.18, 0.44, 0.1][i] + 0.6 * d; }); const m = items[1]; m.o.surf.rotation.x = -Math.PI / 2 + 0.05 * ring(t, m.t + 0.15, 1.6, 1.2); m.o.surf.rotation.y = 0.04 * ring(t, m.t + 0.2, 1.3, 1.0); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[MEAL[0] + 1.1, 0.75, MEAL[1] + 1.2], [MEAL[0] + 0.6, 0.7, MEAL[1] + 1.3], [MEAL[0] + 0.1, 0.68, MEAL[1] + 1.3]], look: [MEAL[0] + 0.1, 0.1, MEAL[1] + 0.05], fov: [40, 36], enter: 'moving', exit: 'moving', handheld: 0.06, aperture: 0.006, focus: 1.4 }),
});
