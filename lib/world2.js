// Version 2 of the visitors: the staff ends inside the mantle (no tip above it, which read as a candle wick),
// and the mantle falls wider towards the hem, as a cloak and not a column. Scenes changed in v2 import this file.
import * as THREE from 'three';
import { ridgeSet, abraam, lamps, at, G, K, LORD, WHITE, glow, VIS } from '/song/lib/world.js';
import { sheet, clothMesh, woolMat } from '/song/lib/cloth.js';
import { glory } from '/song/lib/fire.js';
import { br } from '/song/lib/shot.js';
export * from '/song/lib/world.js';
// A visitor: a tall pale pilgrim's staff, and over it a spotless white mantle hung from a ring at the
// shoulder, falling nearly to the ground, open a little at the front, gold at the hem; soft white-gold light.
// tilt(t), az (facing), foot(t) moving foot; light k(t)
export function visitor(S, P, { x, z, h = 2.05, seed = 0, wind, tilt = () => 0.0, az = 0, foot = null, t0 = 2.4, light = 1, glow: o_glow, R = 0.10, ch = 1.62, open = 0.12 }) {
  const sc = S.scene, f = foot ?? (() => [x, G(x, z), z]); const sh = h * 0.88; const st = K.staff(sc, { p: f(P.from), h, seed: 21 + seed, wood: 'paleWood', hook: false, wrap: false }); { const q = K.staffCentre(h, h, 21 + seed, false); K.mesh(new THREE.SphereGeometry(0.034, 24, 16), K.mat('gold'), st, [q[0], h + 0.02, q[2]]); }
  const d = [Math.sin(az), Math.cos(az)];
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
// ---- the prayer on the ridge: a flat rock with fifty small lamps between the staff and the light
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
