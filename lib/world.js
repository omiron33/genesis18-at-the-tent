// Genesis 18's places and actors. Mambre at the height of summer (straw, dust, the oak's one pool of
// shade, the open tent), and the bare ridge east of it above the plain of the Salt Sea, where the cities
// lie far below. The actors: Abraam's staff, Sarrha's red cloth, the three visitors in white.
import * as THREE from 'three';
import { land, grass, flowers, stones, shrubs, bareField, height, rockGeo, instances, setWorld, world } from '/song/lib/land.js';
import { camp, at, G, K, OAK, hearth, flames, glow, smoke, flick } from '/song/lib/sets.js';
import { sheet, clothMesh, woolMat, COL } from '/song/lib/cloth.js';
import { M, U } from '/song/lib/core.js';
import { rng, lerp, fbm3 } from '/song/lib/noise.js';
import { br, g, rise, ring } from '/song/lib/shot.js';
import { SIGNAL } from '/song/lib/look.js';

export { setWorld, world, at, G, K, OAK, flames, glow, smoke, flick, COL };
export const LORD = SIGNAL.split(',').map((v) => +v / 255);
export const WHITE = [0.70, 0.69, 0.66];   // the visitors' mantles: spotless
// the summer ground: straw where the spring had green
export const SUMMER = 'alb = mix(alb, vec3(dot(alb, vec3(.42, .48, .10))) * vec3(1.30, 1.04, .66), .62); alb *= 1.06;';

// ---- Mambre
// the door of the great tent (camp's first tent), the place the visitors stand, the meal under the oak
const T0 = { p: [-9.2, -3.6], rot: 0.42 };
export const DOOR = [T0.p[0] + 2.15 * Math.sin(T0.rot), T0.p[1] + 2.15 * Math.cos(T0.rot)];
export const FACE = [Math.sin(T0.rot), Math.cos(T0.rot)];
export const VIS = [[-1.1, 4.4], [0.0, 4.9], [1.1, 4.4]];
export const MEAL = [1.3, -3.2];
export function mambre(S, o = {}) {
  const R = camp(S, { at: o.at ?? [0, 1], n: o.n ?? 50000, r: o.r ?? 12, dry: 0.9, tall: o.tall ?? 0.9, flowers: o.flowers ?? 60, hearth: o.hearth ?? { I: 6, smokeCol: [0.55, 0.55, 0.58] }, jars: o.jars ?? true, tents: o.tents ?? 3, surf: SUMMER, ...o, spots: [[MEAL[0], MEAL[1], 1.5], [0, 4.6, 1.8], [-1.0, 3.4, 1.5], ...(o.spots ?? [])] });
  return R;
}

// ---- the ridge above the plain (setWorld('ridge') first)
// the cities: far lamps on the plain, and the haze over them
export const SODOM = [[-900, -6200], [1500, -7400]];
export function ridgeSet(S, o = {}) {
  const sc = S.scene, bare = bareField([[0, -3, 3.4], ...(o.spots ?? [])], [[0, 12, 0, -9, 1.4], ...(o.paths ?? [])]);
  U.uFogH.value = o.fogH ?? 0.0022; const R = { bare }; R.land = land(sc, { center: [0, -2], bare, surf: SUMMER + 'alb *= mix(1., .82, smoothstep(-20., -300., hgt));', rMax: 26000 });
  if (o.n !== 0) grass(sc, { at: o.at ?? [0, -2], r: o.r ?? 11, n: o.n ?? 30000, bare, dry: 1.0, tall: 0.7 });
  stones(sc, { at: o.rocks ?? [[3.4, -4.6, 0.5, 8], [-3.8, -6.0, 0.6, 9], [-5.5, 1.5, 0.4, 7], [5.8, 0.5, 0.45, 7], [1.5, -8.2, 0.7, 10]], seed: 5 });
  shrubs(sc, { at: o.scrub ?? [], far: [60, 300, 200], colA: [0.10, 0.09, 0.04], colB: [0.20, 0.17, 0.08] });
  // the Salt Sea, far below and east
  if (o.sea) { const g = new THREE.PlaneGeometry(9000, 26000, 1, 1); g.rotateX(-Math.PI / 2); const w = new THREE.Mesh(g, M('water', { env: 1.6, surf: 'rough = .05; alb = vec3(.02, .035, .04);' })); w.position.set(5200, -396, -11000); w.receiveShadow = true; sc.add(w); }
  // the cities of the plain: warm points in clusters
  const C = []; const r = rng(9); for (const [cx, cz] of SODOM) for (let i = 0; i < 260; i++) { const a = r() * 6.283, d = Math.pow(r(), 0.7) * 260, x = cx + Math.cos(a) * d * 1.4, z = cz + Math.sin(a) * d; C.push([x, height(x, z) + 4 + 8 * r(), z, 4 + 6 * r()]); }
  const cm = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.45, 0.16), toneMapped: false }), C.length); const m4 = new THREE.Matrix4();
  C.forEach(([x, y, z, s], i) => { m4.makeScale(s, s, s); m4.setPosition(x, y, z); cm.setMatrixAt(i, m4); }); cm.frustumCulled = false; sc.add(cm); R.city = cm; R.cityK = (k) => { cm.material.color.setRGB(1.0 * k, 0.45 * k, 0.16 * k); };
  // the cry: a brown haze that rises over them
  R.haze = SODOM.map(([x, z], i) => smoke(sc, { at: (b) => { const xx = x + 520 * Math.sin(b * 13.1 + i), zz = z + 260 * Math.cos(b * 7.3 + i); return [xx, height(xx, zz) + 10, zz]; }, n: 70, life: 6, size: [220, 700], color: [0.34, 0.22, 0.14], a: 0.11, rise: 90, wind: () => [12, 0, 4], seed: 3 + i, on: () => R.hazeK }));
  R.hazeK = o.haze ?? 0.4; R.set = (t) => { R.haze.forEach((h) => h.set(t)); };
  return R;
}

// ---- the actors
// Abraam: the dark hooked staff
export const abraam = (S, p, o = {}) => K.staff(S.scene, { p, h: 1.75, seed: 2, ...o });
// A visitor: a tall pale pilgrim's staff, and over it a spotless white mantle hung from a ring at the
// shoulder, falling nearly to the ground, open a little at the front, gold at the hem; soft white-gold light.
// tilt(t), az (facing), foot(t) moving foot; light k(t)
export function visitor(S, P, { x, z, h = 2.05, seed = 0, wind, tilt = () => 0.0, az = 0, foot = null, t0 = 2.4, light = 1, glow: o_glow, R = 0.10, ch = 1.62, open = 0.12 }) {
  const sc = S.scene, f = foot ?? (() => [x, G(x, z), z]); const st = K.staff(sc, { p: f(P.from), h, seed: 21 + seed, wood: 'paleWood', hook: false, wrap: false });
  const d = [Math.sin(az), Math.cos(az)], sh = h * 0.88;
  const point = (t, y) => { const p = f(t), a = tilt(t), e = K.staffCentre(y, h, 21 + seed, false); return [p[0] + y * d[0] * Math.sin(a) + e[0], p[1] + y * Math.cos(a), p[2] + y * d[1] * Math.sin(a) + e[2]]; };
  // the ring the mantle hangs from, opening towards az
  const nx = 30, ny = 30, ring = (u, t) => { const c = point(t, sh), q = az + Math.PI + (u - 0.5) * (2 * Math.PI - open), sx = Math.sin(q - az) * 2.4 * R, sz = Math.cos(q - az) * 0.9 * R, ca = Math.cos(az), sa = Math.sin(az); return [c[0] + sx * ca + sz * sa, c[1] - 0.10 * Math.pow(Math.abs(Math.sin(q - az)), 3), c[2] - sx * sa + sz * ca]; };
  const C = sheet({ w: 2 * Math.PI * R * 2.4, h: ch, nx, ny, t0: P.from - t0, seed: 30 + seed, turb: 0.3, bend: 0.04, aero: 1.6, rest: (u, v) => { const q = ring(u, P.from - t0), c = point(P.from - t0, sh); const k = 1 + 0.5 * v; return [c[0] + (q[0] - c[0]) * k, q[1] - v * ch, c[2] + (q[2] - c[2]) * k]; }, pin: (i, j) => (j === 0 ? (t) => ring(i / (nx - 1), t) : null), wind: wind ?? ((t) => [0.5 * br(t + seed), 0, 0.25 * br(t + 2 + seed)]), ground: G, balls: (t) => { const c = point(t, sh - 0.30), ca = Math.cos(az), sa = Math.sin(az); return [-1, 1].map((e) => [c[0] + e * 1.6 * R * ca, c[1], c[2] - e * 1.6 * R * sa, R * 0.9]); } });
    const wm = woolMat(WHITE, { threads: 220, transl: 0.25, border: { uBorder: 0.035, uBorderMetal: 1, uBorderCol: [0.90, 0.72, 0.38], uBTeeth: 0, uBorderGlow: 0 } }); wm.userData.u.uNoFringe.value = 1; wm.emissive = new THREE.Color(1.0, 0.95, 0.84); const cm = clothMesh(sc, C, wm);
  const L = glow(sc, [0, 0, 0], { color: LORD, I: 0, decay: 2 });
  const K0 = typeof light === 'function' ? light : () => light;
  return { st, C, L, set(t) { const p = f(t); st.position.set(...p); K.lean(st, tilt(t), az); cm.set(t); const q = point(t, sh - 0.3); L.position.set(q[0] + 1.2 * d[0], q[1] + 0.3, q[2] + 1.2 * d[1]); L.intensity = 0.8 * K0(t); wm.userData.u.uBorderGlow.value = 0.35 * K0(t); wm.emissiveIntensity = (o_glow ?? 0.07) * K0(t); }, point };
}
// the three together: positions [[x,z],...]; o.foot(i)(t), o.light(i)(t), o.tilt(i)(t)
export function three(S, P, pos = VIS, o = {}) {
  const V = pos.map(([x, z], i) => visitor(S, P, { x, z, seed: i, az: o.az ?? 0, foot: o.foot?.(i), light: o.light?.(i) ?? o.k ?? 1, tilt: o.tilt?.(i), wind: o.wind, h: o.h ?? 2.05 - 0.03 * i }));
  return { V, set(t) { V.forEach((v) => v.set(t)); } };
}
// Sarrha: the red cloth with its gold hem (given in Genesis 17), hung from a line a..b.
// open(t) 0..1 spreads the pins; wind(t); gold 0..1
export function sarrha(S, P, { a, b, h = 1.6, open = () => 1, wind, gold = 1, seed = 4, t0 = 1.6, nx = 36, ny = 30 }) {
  const sc = S.scene, W = Math.hypot(b[0] - a[0], b[2] - a[2]) * 1.15, m = woolMat(COL.red, { border: { uBorder: 0.15, uBorderGlow: 0, uBorderOn: gold, uBTeeth: 18 }, transl: 0.8 });
  const L = (u, t) => { const k = open(t), c = (a[0] + b[0]) / 2, cz = (a[2] + b[2]) / 2; return [c + (lerp(a[0], b[0], u) - c) * (0.55 + 0.45 * k), lerp(a[1], b[1], u) + 0.02 * Math.sin(t * 1.7 + u * 5), cz + (lerp(a[2], b[2], u) - cz) * (0.55 + 0.45 * k)]; };
  const C = sheet({ w: W, h, nx, ny, t0: P.from - t0, seed, iter: 14, rest: (u, v) => { const p = L(u, P.from - t0); return [p[0], p[1] - v * h, p[2] + 0.06 * Math.sin(u * 13)]; }, pin: (i, j, NX) => (j === 0 && (i % 5 === 0 || i === NX - 1) ? (t) => L(i / (NX - 1), t) : null), wind: wind ?? ((t) => [0.3 * br(t), 0.1, 0.4 * br(t + 2)]), ground: G });
  const cm = clothMesh(sc, C, m); K.line(sc, a, b, { sag: 0.02, posts: false });
  return { C, m, cm, set(t) { cm.set(t); } };
}

// ---- things of the meal and the work
const breadMat = () => K.mat('plain', { surf: 'float f = fb(p * 40.), g = fb3(p * 140.); float top = smoothstep(.0, .6, n.y); vec3 crust = mix(vec3(.42, .22, .08), vec3(.72, .48, .22), f); vec3 crumb = vec3(.80, .68, .48); alb = mix(crumb, crust, top * .85 + .15) * (.8 + .4 * g); alb *= 1. - .45 * smoothstep(.55, .75, fb(p * 22. + 3.)) * top; rough = .8; h = .002 * f + .0008 * g;' }, 'bread');
// a flat round cake of bread; split(k) breaks it in three along its scores
export function bread(sc, p, { r = 0.11, th = 0.028, rot = 0 } = {}) {
  const grp = new THREE.Group(); grp.position.set(...p); grp.rotation.y = rot; sc.add(grp); const parts = [];
  for (let i = 0; i < 3; i++) { const geo = new THREE.CylinderGeometry(r, r * 0.96, th, 40, 3, false, i * 2.094 + 0.02, 2.05), q = geo.attributes.position; for (let k = 0; k < q.count; k++) { const x = q.getX(k), y = q.getY(k), z = q.getZ(k), rr = Math.hypot(x, z) / r; q.setY(k, y + (y > 0 ? 0.010 * (1 - rr * rr) + 0.004 * fbm3(x * 30, 0, z * 30, 2) : 0)); } geo.computeVertexNormals(); const m = K.mesh(geo, breadMat(), grp, [0, th / 2, 0]); parts.push(m); }
  return { grp, split(k) { parts.forEach((m, i) => { const a = i * 2.094 + 1.05; m.position.set(Math.sin(a) * 0.03 * k, 0.014 + 0.002 * k, Math.cos(a) * 0.03 * k); m.rotation.set(0.0, 0, 0); }); } };
}
// a bowl holding milk, butter or water; fill 0..1, surface colour
export function bowl(sc, p, { s = 1, what = 'milk', fill = 0.8, mt = 'clay', seed = 2 } = {}) {
  const grp = K.jar(sc, p, { s, kind: 'bowl', mt, seed, handles: false }); const col = { milk: 'alb = vec3(.86, .84, .78); rough = .22;', butter: 'alb = vec3(.86, .70, .30) * (.85 + .2 * fb(p * 60.)); rough = .5; h = .002 * fb(p * 50.);', water: 'alb = vec3(.02, .03, .03); rough = .03;', flour: 'alb = vec3(.86, .83, .76) * (.9 + .15 * fb(p * 90.)); rough = .95; h = .002 * fb(p * 80.);' }[what];
  const d = K.mesh(new THREE.CircleGeometry(0.19 * (0.7 + 0.3 * fill), 48), K.mat('plain', { surf: col }, 'bw' + what), grp, [0, 0.04 + 0.085 * fill, 0]); d.rotation.x = -Math.PI / 2; d.castShadow = false;
  return { grp, surf: d };
}
// a woven cloth laid on the ground, a little rumpled
export function spread(sc, p, { w = 1.6, d = 1.0, rot = 0, seed = 6, col = [0.70, 0.62, 0.47] } = {}) {
  const geo = new THREE.PlaneGeometry(w, d, 60, 40); geo.rotateX(-Math.PI / 2); const q = geo.attributes.position; const c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i), wx = p[0] + x * c + z * s, wz = p[2] - x * s + z * c; q.setY(i, G(wx, wz) - p[1] + 0.012 + 0.008 * fbm3(x * 4 + seed, z * 4, 1, 2)); } geo.computeVertexNormals();
  const m = K.mesh(geo, woolMat(col, { threads: 120, transl: 0, border: { uBorder: 0.12, uBorderMetal: 0, uBorderCol: [0.42, 0.10, 0.05], uBTeeth: 14 } }), sc, p); m.rotation.y = rot; return m;
}
// a stone basin for water, with its rim
export function basin(sc, p, { r = 0.34, s = 1 } = {}) {
  const pr = [[0, 0.02], [r * 0.6, 0.0], [r, 0.03], [r * 1.08, 0.12], [r * 1.12, 0.20], [r * 1.02, 0.215], [r * 0.92, 0.17], [r * 0.6, 0.09], [0, 0.08]].map((q) => new THREE.Vector2(...q));
  const geo = new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 64); const grp = new THREE.Group(); grp.position.set(...p); grp.scale.setScalar(s); sc.add(grp); K.mesh(geo, K.mat('limestone', { side: THREE.DoubleSide }), grp);
  const w = K.waterDisc(grp, [0, 0.15, 0], r * 0.95, { amp: 0.004 }); return { grp, w };
}
// a wooden trough of dough
export function trough(sc, p, { rot = 0 } = {}) {
  const grp = new THREE.Group(); grp.position.set(...p); grp.rotation.y = rot; sc.add(grp); const L = 0.9, W = 0.42, H = 0.16;
  const geo = new THREE.BoxGeometry(L, H, W, 30, 6, 16), q = geo.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); const k = 1 - 0.18 * Math.pow(Math.abs(x) / (L / 2), 4); q.setXYZ(i, x, y + H / 2, z * k * (y > 0 ? 1 : 0.8)); } geo.computeVertexNormals(); K.mesh(geo, K.mat('wood'), grp);
  const dg = new THREE.SphereGeometry(1, 64, 32), dq = dg.attributes.position; for (let i = 0; i < dq.count; i++) dq.setY(i, Math.max(-0.1, dq.getY(i))); dg.computeVertexNormals();
  const dough = K.mesh(dg, K.mat('plain', { surf: 'alb = vec3(.86, .80, .66) * (.9 + .12 * fb(p * 30.)); rough = .62; h = .003 * fb(p * 18.);' }, 'dough'), grp, [0, H + 0.005, 0]); dough.scale.set(0.30, 0.06, 0.15);
  return { grp, dough, H };
}
// a heap of fine flour (measure k 0..1)
export function flourHeap(sc, p, k = 1) {
  const g = new THREE.ConeGeometry(0.12, 0.08, 48, 6), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), r = Math.hypot(x, z); q.setY(i, y * (0.7 + 0.3 * Math.cos(r * 9)) + 0.004 * fbm3(x * 60, y, z * 60, 2)); } g.computeVertexNormals();
  const m = K.mesh(g, K.mat('plain', { surf: 'alb = vec3(.88, .85, .78) * (.9 + .1 * fb(p * 120.)); rough = .96;' }, 'flour'), sc, [p[0], p[1] + 0.04, p[2]]); m.scale.setScalar(Math.max(0.001, k)); return m;
}
// a balance: a post, a beam, two pans on cords; set(a) beam angle
export function balance(sc, p, { s = 1 } = {}) {
  const grp = new THREE.Group(); grp.position.set(...p); grp.scale.setScalar(s); sc.add(grp); K.mesh(K.sweep([K.V(0, 0, 0), K.V(0.004, 0.5, 0), K.V(0, 1.0, 0)], 0.022, { S: 10 }), K.mat('wood'), grp);
  const beam = new THREE.Group(); beam.position.y = 1.0; grp.add(beam); K.mesh(K.sweep([K.V(-0.42, 0, 0), K.V(0, 0.012, 0), K.V(0.42, 0, 0)], 0.012, { S: 8 }), K.mat('bronze'), beam);
  const pans = [-0.40, 0.40].map((x) => { const pg = new THREE.Group(); grp.add(pg); const pan = K.mesh(K.turned('bowl', 48, 4), K.mat('bronze', { side: THREE.DoubleSide }), pg); pan.scale.set(0.75, 0.35, 0.75); for (const a of [0, 2.09, 4.19]) K.mesh(K.sweep([K.V(Math.cos(a) * 0.13, 0.05, Math.sin(a) * 0.13), K.V(0, 0.42, 0)], 0.002, { S: 4 }), K.flaxMat(), pg); return { pg, x }; });
  const set = (a) => { beam.rotation.z = a; pans.forEach(({ pg, x }) => pg.position.set(x * Math.cos(a), 1.0 + x * Math.sin(a) - 0.42, 0)); }; set(0); return { grp, set };
}
// lamps in rows on a flat top at y: n lamps in a grid centred at c; set(t, k(i)) lights them
export function lamps(sc, c, n, { cols = 10, dx = 0.15, dz = 0.15, s = 0.8, seed = 3 } = {}) {
  const r = rng(seed), P = [], rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) { const cx = i % cols, cz = Math.floor(i / cols), x = c[0] + (cx - (cols - 1) / 2) * dx + (r() - 0.5) * 0.02, z = c[2] + (cz - (rows - 1) / 2) * dz + (r() - 0.5) * 0.02; const L = K.lampBody(sc, [x, c[1], z], { s, rot: -Math.PI / 2 + (r() - 0.5) * 0.5 }); P.push(L); }
  const F = flames(sc, P.map((L, i) => ({ p: L.tip(), h: 0.12, seed: i * 1.7 + seed })), { gain: 2.0 });
  return { P, F, set(t, k) { P.forEach((_, i) => F.set(i, k(i) * flick(t, i))); } };
}
export { br, g, rise, ring, hearth };

// ---- time on the sung word: the start of the k-th word w at or after t0
import lyrics from '/timing.js';
const nw = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
export const W = (w, t0 = 0, k = 0) => { const m = lyrics.words.filter((x) => x.start >= t0 - 0.08 && nw(x.w) === nw(w)); return (m[k] ?? m[0] ?? { start: t0 + 1 }).start; };
// a point along a polyline of [x, z] at 0..1 (by length), with heading
export function along(pts, u) {
  const L = []; let tot = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; }
  let d = Math.max(0, Math.min(1, u)) * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; } const k = L[i] ? d / L[i] : 0, a = pts[i], b = pts[i + 1];
  const x = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k; return [x, G(x, z), z, Math.atan2(b[0] - a[0], b[1] - a[1])];
}

// ---- the prayer on the ridge: a flat rock with fifty small lamps between the staff and the light
import { glory } from '/song/lib/fire.js';
export const ROCK = [0, -6.0];
export function prayer(S, P, o = {}) {
  const R = ridgeSet(S, { haze: o.haze ?? 0.8, n: o.n ?? 26000 }), sc = S.scene, y = G(...ROCK);
  K.slab(sc, [ROCK[0], y - 0.32, ROCK[1]], { w: 1.8, d: 1.0, h: 0.62, seed: 31, tint: 0.7 }); const top = y + 0.27;
  const top0 = 0; const Lm = lamps(sc, [ROCK[0], top, ROCK[1]], 50, { cols: 10, dx: 0.15, dz: 0.16, s: 0.75 });
  const st = abraam(S, at(ROCK[0] - 1.75, ROCK[1] + 0.25)); const V = o.noVisitor ? { set() {}, L: {} } : visitor(S, P, { x: ROCK[0] + 1.35, z: ROCK[1] - 0.25, seed: 2, az: -Math.PI / 2, light: o.light ?? 2.2, foot: o.foot, glow: 0.22 });
  const Gy = glory(sc, { from: [ROCK[0] + 1.0, 11, ROCK[1] + 2.5], to: [ROCK[0], top, ROCK[1]], angle: 0.16, I: o.I ?? 800, air: 1.2, color: LORD });
  const fill = new THREE.PointLight(new THREE.Color(1, 0.6, 0.28), 0, 0, 2); fill.position.set(ROCK[0], top + 0.5, ROCK[1] + 0.3); sc.add(fill);
  return { R, Lm, st, V, Gy, top, set(t, lit, glo = 1) { R.set(t); V.set(t); let n = 0; Lm.set(t, (i) => { const k = lit(i, t); n += k; return k; }); fill.intensity = 0.09 * n; Gy.set(t, Math.min(1.1, glo)); } };
}
