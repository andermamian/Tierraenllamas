// Modelos 3D procedurales: personajes articulados con uniformes texturizados,
// armas detalladas (metal, madera, polímero), vegetación, estructuras y vehículos.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { REG, WREG, humanMaterial, weaponMaterial } from './textures.js';
import { REAL, makeRealHuman, realAnimate, realSetWeapon, realPortrait, realHit } from './humans.js';
export { REAL, realHit };

export let QUALITY = 1;
export let VC_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
export let VC_MAT_DS = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
export function setQuality(q) {
  QUALITY = q;
  VC_MAT = q >= 1 ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }) : new THREE.MeshLambertMaterial({ vertexColors: true });
  VC_MAT_DS = q >= 1 ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
}

const _c = new THREE.Color();
function shade(hex, f) { _c.set(hex); _c.multiplyScalar(f); return _c.getHex(); }
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();

function xform(geo, x, y, z, rx, ry, rz, sx, sy, sz) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s); g.applyMatrix4(_m); return g;
}
function setColor(g, color) {
  _c.set(color); const n = g.attributes.position.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}
// Pieza de color sólido (vegetación, edificios…). Lleva UV en la zona blanca del atlas para servir también a personajes y armas.
export function part(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const g = xform(geo, x, y, z, rx, ry, rz, sx, sy, sz); setColor(g, color);
  const n = g.attributes.position.count, uv = new Float32Array(n * 2), w = REG.white;
  for (let i = 0; i < n; i++) { uv[i * 2] = (w[0] + w[2]) / 2; uv[i * 2 + 1] = (w[1] + w[3]) / 2; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
// Pieza texturizada: sus UV se comprimen dentro de la región del atlas.
export function tpart(geo, reg, tint = 0xffffff, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, uvs = 1) {
  const g = xform(geo, x, y, z, rx, ry, rz, sx, sy, sz); setColor(g, tint);
  const uv = g.attributes.uv; if (!uv) return part(geo, tint, x, y, z, rx, ry, rz, sx, sy, sz);
  const [u0, v0, u1, v1] = reg, pad = 0.004;
  for (let i = 0; i < uv.count; i++) {
    const u = ((uv.getX(i) * uvs) % 1 + 1) % 1, v = ((uv.getY(i) * uvs) % 1 + 1) % 1;
    uv.setXY(i, u0 + pad + u * (u1 - u0 - 2 * pad), v0 + pad + v * (v1 - v0 - 2 * pad));
  }
  return g;
}
export function merge(parts) { const g = mergeGeometries(parts, false); g.computeBoundingSphere(); return g; }
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, s = 8) => new THREE.CylinderGeometry(rt, rb, h, s);
export const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
export const sph = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const ball = (r, ws = 12, hs = 9, t0 = 0, t1 = Math.PI) => new THREE.SphereGeometry(r, ws, hs, 0, Math.PI * 2, t0, t1);
const tube = (r0, r1, h, s = 10) => new THREE.CylinderGeometry(r0, r1, h, s, 1);

// ---------------------------------------------------------------------------
// ARMAS — apuntan a -Z, empuñadura en el origen. Texturas: metal, madera, polímero…
// ---------------------------------------------------------------------------
const W = WREG;
const M = (g, reg, ...a) => tpart(g, reg, 0xffffff, ...a);
function curvedMag(P, x, y, z, segs, len, w, d, curve, reg) {
  let cy = y, cz = z, a = 0;
  for (let i = 0; i < segs; i++) { P.push(M(box(w, len / segs + 0.004, d), reg, x, cy, cz, a, 0, 0)); cy -= Math.cos(a) * len / segs; cz -= Math.sin(a) * len / segs; a -= curve / segs; }
}
export function weaponGeometry(id) {
  const P = [];
  switch (id) {
    case 'machete':
      P.push(M(tube(0.018, 0.02, 0.13, 8), W.madera, 0, 0, 0.04, Math.PI / 2));
      P.push(M(box(0.006, 0.075, 0.5), W.acero, 0, 0.012, -0.29));
      P.push(M(box(0.006, 0.05, 0.12), W.acero, 0, 0.028, -0.58, 0.35));
      P.push(M(box(0.03, 0.02, 0.012), W.metal, 0, 0, -0.03)); break;
    case 'beretta92':
      P.push(M(box(0.032, 0.035, 0.21), W.metal, 0, 0.068, -0.07));
      P.push(M(box(0.03, 0.03, 0.17), W.metal, 0, 0.038, -0.06));
      P.push(M(tube(0.009, 0.009, 0.05, 8), W.acero, 0, 0.07, -0.19, Math.PI / 2));
      P.push(M(box(0.03, 0.12, 0.052), W.polimero, 0, -0.025, 0.02, 0.22));
      P.push(M(box(0.006, 0.03, 0.04), W.metal, 0, 0.02, -0.02)); break;
    case 'remington870':
      P.push(M(box(0.05, 0.075, 0.38), W.metal, 0, 0.04, -0.12));
      P.push(M(tube(0.018, 0.018, 0.62, 10), W.metal, 0, 0.075, -0.6, Math.PI / 2));
      P.push(M(tube(0.016, 0.016, 0.5, 10), W.metal, 0, 0.035, -0.55, Math.PI / 2));
      P.push(M(tube(0.03, 0.03, 0.22, 10), W.madera, 0, 0.035, -0.48, Math.PI / 2));
      P.push(M(box(0.045, 0.1, 0.06), W.madera, 0, -0.03, 0.06, 0.35));
      P.push(M(box(0.045, 0.11, 0.32), W.madera, 0, -0.01, 0.24, -0.12));
      P.push(M(box(0.05, 0.12, 0.02), W.polimero, 0, -0.02, 0.4, -0.12)); break;
    case 'dragunov':
      P.push(M(box(0.045, 0.07, 0.34), W.metal, 0, 0.04, -0.12));
      P.push(M(tube(0.013, 0.015, 0.62, 10), W.metal, 0, 0.055, -0.6, Math.PI / 2));
      P.push(M(tube(0.02, 0.02, 0.06, 10), W.metal, 0, 0.055, -0.93, Math.PI / 2));
      P.push(M(box(0.05, 0.06, 0.26), W.madera, 0, 0.035, -0.4));
      curvedMag(P, 0, 0.0, -0.08, 3, 0.14, 0.04, 0.07, 0.25, W.metal);
      P.push(M(box(0.035, 0.1, 0.045), W.madera, 0, -0.04, 0.06, 0.3));
      P.push(M(box(0.04, 0.03, 0.34), W.madera, 0, 0.06, 0.22));
      P.push(M(box(0.04, 0.03, 0.3), W.madera, 0, -0.06, 0.26, -0.25));
      P.push(M(box(0.04, 0.14, 0.03), W.madera, 0, -0.01, 0.38));
      P.push(M(tube(0.022, 0.022, 0.26, 10), W.polimero, 0, 0.12, -0.12, Math.PI / 2));
      P.push(M(tube(0.03, 0.022, 0.05, 10), W.polimero, 0, 0.12, -0.27, Math.PI / 2));
      P.push(M(tube(0.026, 0.026, 0.04, 10), W.polimero, 0, 0.12, 0.03, Math.PI / 2));
      P.push(M(box(0.02, 0.05, 0.05), W.metal, 0, 0.09, -0.12)); break;
    case 'm60':
      P.push(M(box(0.08, 0.11, 0.5), W.metal, 0, 0.04, -0.14));
      P.push(M(tube(0.022, 0.022, 0.6, 10), W.metal, 0, 0.06, -0.68, Math.PI / 2));
      P.push(M(tube(0.03, 0.03, 0.08, 10), W.metal, 0, 0.06, -0.98, Math.PI / 2));
      P.push(M(box(0.07, 0.06, 0.24), W.polimero, 0, 0.02, -0.45));
      P.push(M(box(0.12, 0.12, 0.14), W.oliva, 0.08, -0.04, -0.12));
      for (let i = 0; i < 6; i++) P.push(M(tube(0.006, 0.006, 0.05, 6), W.laton, 0.03 + i * 0.012, 0.03, -0.12 + i * 0.006, 0, 0, 0.4));
      P.push(M(box(0.03, 0.11, 0.05), W.polimero, 0, -0.05, 0.03, 0.3));
      P.push(M(box(0.06, 0.12, 0.28), W.polimero, 0, 0.01, 0.24));
      P.push(M(tube(0.006, 0.006, 0.3, 6), W.metal, 0.06, -0.1, -0.78, 0.5, 0, 0.3), M(tube(0.006, 0.006, 0.3, 6), W.metal, -0.06, -0.1, -0.78, 0.5, 0, -0.3));
      P.push(M(box(0.02, 0.06, 0.04), W.metal, 0, 0.12, -0.9)); break;
    case 'rpg7':
      P.push(M(tube(0.035, 0.035, 0.95, 12), W.oliva, 0, 0.06, -0.15, Math.PI / 2));
      P.push(M(tube(0.06, 0.04, 0.22, 12), W.metal, 0, 0.06, 0.38, Math.PI / 2));
      P.push(M(tube(0.045, 0.045, 0.18, 12), W.madera, 0, 0.06, -0.15, Math.PI / 2));
      P.push(M(tube(0.02, 0.04, 0.12, 10), W.oliva, 0, 0.06, -0.68, Math.PI / 2));
      P.push(M(cone(0.065, 0.2, 12), W.oliva, 0, 0.06, -0.86, -Math.PI / 2));
      P.push(M(tube(0.065, 0.065, 0.06, 12), W.oliva, 0, 0.06, -0.74, Math.PI / 2));
      P.push(M(box(0.03, 0.11, 0.045), W.polimero, 0, -0.03, -0.06, 0.2), M(box(0.03, 0.1, 0.04), W.polimero, 0, -0.03, -0.3, 0.2));
      P.push(M(box(0.03, 0.06, 0.08), W.metal, 0.05, 0.11, -0.1)); break;
    case 'mini_uzi':
      P.push(M(box(0.045, 0.085, 0.26), W.metal, 0, 0.04, -0.06));
      P.push(M(box(0.032, 0.2, 0.038), W.metal, 0, -0.08, -0.02));
      P.push(M(tube(0.01, 0.01, 0.06, 8), W.metal, 0, 0.06, -0.21, Math.PI / 2));
      P.push(M(box(0.008, 0.02, 0.12), W.metal, 0.018, 0.02, 0.1), M(box(0.008, 0.02, 0.12), W.metal, -0.018, 0.02, 0.1)); break;
    case 'galil':
      P.push(M(box(0.055, 0.09, 0.4), W.polimero, 0, 0.04, -0.12));
      P.push(M(box(0.045, 0.02, 0.38), W.metal, 0, 0.095, -0.15));
      P.push(M(tube(0.014, 0.014, 0.38, 10), W.metal, 0, 0.06, -0.55, Math.PI / 2));
      P.push(M(tube(0.02, 0.02, 0.06, 10), W.metal, 0, 0.06, -0.75, Math.PI / 2));
      P.push(M(box(0.06, 0.07, 0.24), W.polimero, 0, 0.04, -0.42));
      curvedMag(P, 0, -0.01, -0.14, 5, 0.22, 0.032, 0.07, 0.35, W.polimero);
      P.push(M(box(0.04, 0.11, 0.05), W.polimero, 0, -0.04, 0.03, 0.3));
      P.push(M(box(0.035, 0.05, 0.22), W.polimero, 0, 0.04, 0.17), M(box(0.04, 0.12, 0.04), W.polimero, 0, 0.0, 0.29));
      P.push(M(box(0.02, 0.05, 0.03), W.metal, 0, 0.12, -0.6), M(box(0.02, 0.04, 0.03), W.metal, 0, 0.12, 0.02)); break;
    case 'm4a1':
      P.push(M(box(0.05, 0.08, 0.36), W.polimero, 0, 0.04, -0.1));
      P.push(M(box(0.04, 0.02, 0.5), W.metal, 0, 0.09, -0.2));
      for (let i = 0; i < 10; i++) P.push(M(box(0.044, 0.008, 0.012), W.metal, 0, 0.1, -0.02 - i * 0.045));
      P.push(M(tube(0.032, 0.032, 0.25, 10), W.polimero, 0, 0.05, -0.4, Math.PI / 2));
      P.push(M(tube(0.011, 0.011, 0.26, 10), W.metal, 0, 0.05, -0.6, Math.PI / 2));
      P.push(M(tube(0.016, 0.016, 0.05, 8), W.metal, 0, 0.05, -0.74, Math.PI / 2));
      P.push(M(box(0.028, 0.17, 0.06), W.metal, 0, -0.07, -0.12, 0.08));
      P.push(M(box(0.036, 0.1, 0.045), W.polimero, 0, -0.04, 0.04, 0.3));
      P.push(M(tube(0.013, 0.013, 0.2, 8), W.metal, 0, 0.06, 0.16, Math.PI / 2));
      P.push(M(box(0.045, 0.1, 0.13), W.polimero, 0, 0.03, 0.27));
      P.push(M(box(0.03, 0.04, 0.05), W.polimero, 0, 0.13, -0.06), M(box(0.02, 0.05, 0.02), W.metal, 0, 0.12, -0.5)); break;
    case 'ak47':
    default:
      P.push(M(box(0.052, 0.075, 0.38), W.metal, 0, 0.04, -0.1));            // cajón de mecanismos
      P.push(M(tube(0.027, 0.027, 0.32, 10, 1), W.metal, 0, 0.078, -0.08, Math.PI / 2, 0, 0, 1, 1, 0.8)); // tapa
      P.push(M(box(0.056, 0.048, 0.24), W.madera, 0, 0.022, -0.4));          // guardamanos inferior
      P.push(M(box(0.044, 0.03, 0.2), W.madera, 0, 0.068, -0.38));           // guardamanos superior
      P.push(M(tube(0.012, 0.012, 0.22, 10), W.metal, 0, 0.088, -0.53, Math.PI / 2)); // tubo de gases
      P.push(M(tube(0.012, 0.012, 0.42, 10), W.metal, 0, 0.045, -0.55, Math.PI / 2)); // cañón
      P.push(M(tube(0.017, 0.017, 0.05, 10), W.metal, 0, 0.045, -0.78, Math.PI / 2)); // freno de boca
      P.push(M(box(0.02, 0.06, 0.025), W.metal, 0, 0.09, -0.72));            // alza delantera
      P.push(M(box(0.03, 0.025, 0.04), W.metal, 0, 0.1, -0.26));             // alza trasera
      curvedMag(P, 0, 0.0, -0.13, 6, 0.24, 0.03, 0.075, 0.55, W.metal);     // proveedor curvo
      P.push(M(box(0.036, 0.1, 0.045), W.madera, 0, -0.04, 0.05, 0.38));     // empuñadura
      P.push(M(box(0.008, 0.03, 0.07), W.metal, 0, -0.005, -0.03));          // guardamonte
      P.push(M(box(0.045, 0.07, 0.3), W.madera, 0, 0.005, 0.25, -0.12));     // culata
      P.push(M(box(0.048, 0.11, 0.02), W.metal, 0, -0.018, 0.4, -0.12));     // cantonera
  }
  const g = merge(P); g.computeBoundingBox(); MUZZLE_Z[id] = id === 'machete' ? -0.6 : g.boundingBox.min.z + 0.02;
  return g;
}
export const MUZZLE_Z = {};
const WEAPON_GEO_CACHE = {};
export function makeWeapon(id) {
  if (!WEAPON_GEO_CACHE[id]) WEAPON_GEO_CACHE[id] = weaponGeometry(id);
  const m = new THREE.Mesh(WEAPON_GEO_CACHE[id], weaponMaterial(QUALITY));
  m.castShadow = QUALITY >= 1;
  m.userData.weaponId = id;
  return m;
}

// ---------------------------------------------------------------------------
// HUMANOS articulados: torso+cabeza, brazos (hombro y codo), piernas (cadera y rodilla)
// look.uniform: 'ejercito' | 'guerrilla' | 'policia' | 'paramilitar' | 'civil'
// ---------------------------------------------------------------------------
export const UNIFORMS = {
  ejercito:    { uniform: 'ejercito', top: 0x5b6b45, pants: 0x5b6b45, hat: 'casco', hatColor: 0x5b6b45, vestOn: true, boots: 'cuero', bootColor: 0x2a2018, patch: true },
  guerrilla:   { uniform: 'guerrilla', top: 0x56603a, pants: 0x56603a, hat: 'boina', hatColor: 0x1d1d1d, boots: 'caucho', extra: 'canana', vestOn: false },
  policia:     { uniform: 'policia', top: 0x3e5a3c, pants: 0x3e5a3c, hat: 'gorra', hatColor: 0x2a3a2a, boots: 'cuero', bootColor: 0x111111 },
  paramilitar: { uniform: 'paramilitar', top: 0x6c6c68, pants: 0x6c6c68, hat: 'gorra', hatColor: 0x111111, boots: 'cuero', bootColor: 0x161616, armband: 0x111111 },
};
export function makeHuman(look = {}) {
  if (REAL.ready && REAL.on !== false && !look.blocky) return makeRealHuman(look);
  const L = look; const U = L.uniform;
  const w = L.heavy ? 1.14 : L.slim ? 0.9 : L.female ? 0.92 : 1.0;
  const mat = humanMaterial(L, QUALITY);
  const R = REG;
  const skinT = 0xffffff, hairC = L.hair ?? 0x161210;
  const root = new THREE.Group();
  const sleeveBare = L.sleeves === false;
  // ------------------------------------------------ torso y cabeza (pivote en la cadera)
  const T = [];
  T.push(tpart(tube(0.165 * w, 0.17 * w, 0.17, 12), R.pants, skinT, 0, 0.03, 0));                 // pelvis
  T.push(tpart(tube(0.17 * w, 0.158 * w, 0.24, 12), R.top, skinT, 0, 0.22, 0, 0, 0, 0, 1, 1, 0.78)); // abdomen
  T.push(tpart(tube(0.2 * w, 0.17 * w, 0.26, 12), R.top, skinT, 0, 0.44, 0, 0, 0, 0, 1, 1, 0.72));   // pecho
  T.push(tpart(ball(0.085 * w, 10, 8), R.top, skinT, 0.19 * w, 0.54, 0), tpart(ball(0.085 * w, 10, 8), R.top, skinT, -0.19 * w, 0.54, 0)); // hombros
  T.push(part(box(0.36 * w, 0.035, 0.27 * w), 0x2a2218, 0, 0.12, 0));                                // cinturón
  if (L.female) T.push(tpart(ball(0.07, 10, 8), R.top, skinT, 0.075, 0.43, -0.1, 0, 0, 0, 1, 0.8, 0.7), tpart(ball(0.07, 10, 8), R.top, skinT, -0.075, 0.43, -0.1, 0, 0, 0, 1, 0.8, 0.7));
  if (L.vestOn || L.vest !== undefined) T.push(tpart(tube(0.215 * w, 0.185 * w, 0.34, 12), R.vest, skinT, 0, 0.38, 0, 0, 0, 0, 1, 1, 0.8));
  if (L.extra === 'canana') { for (let i = 0; i < 7; i++) T.push(tpart(box(0.035, 0.05, 0.03), R.extra, 0xc0a060, -0.13 + i * 0.045, 0.3 + i * 0.045, -0.15 * w, 0, 0, 0.7)); T.push(tpart(box(0.05, 0.62, 0.02), R.extra, skinT, 0, 0.34, -0.147 * w, 0, 0, 0.75)); }
  if (L.extra === 'mochila' || U === 'guerrilla' || U === 'ejercito') T.push(tpart(box(0.3 * w, 0.4, 0.15), U === 'ejercito' ? R.vest : R.top, skinT, 0, 0.36, 0.17 * w), part(box(0.32 * w, 0.1, 0.12), 0x2a2a1a, 0, 0.12 + 0.1, 0.17 * w));
  if (L.extra === 'cruz') T.push(part(box(0.09, 0.025, 0.01), 0xcc2222, 0.1, 0.48, -0.145), part(box(0.025, 0.09, 0.01), 0xcc2222, 0.1, 0.48, -0.145));
  if (L.extra === 'corbata') T.push(part(box(0.15, 0.38, 0.01), 0xf0f0f0, 0, 0.42, -0.132), part(box(0.045, 0.32, 0.012), 0x7a1010, 0, 0.42, -0.14));
  if (L.extra === 'cadena') T.push(part(tube(0.07, 0.07, 0.01, 12), 0xd8b030, 0, 0.56, -0.07, 0.6));
  if (L.armband) T.push(part(tube(0.06, 0.06, 0.05, 8), L.armband, 0.215 * w, 0.42, 0));
  if (L.patch) T.push(part(box(0.005, 0.03, 0.04), 0xf0d020, 0.205 * w, 0.48, 0), part(box(0.005, 0.015, 0.04), 0x2050c0, 0.205 * w, 0.457, 0), part(box(0.005, 0.015, 0.04), 0xd02020, 0.205 * w, 0.443, 0));
  // cuello y cabeza
  T.push(tpart(tube(0.052, 0.058, 0.1, 10), R.skin, skinT, 0, 0.62, 0.005));
  T.push(tpart(ball(0.112, 14, 12), R.skin, skinT, 0, 0.77, 0, 0, 0, 0, 0.92, 1.1, 1.02));                 // cráneo
  T.push(tpart(ball(0.09, 12, 8), R.skin, skinT, 0, 0.71, -0.02, 0, 0, 0, 0.88, 0.75, 0.95));               // mandíbula
  T.push(tpart(cone(0.022, 0.05, 6), R.skin, 0xe6dccc, 0, 0.765, -0.118, -Math.PI / 2 + 0.25));              // nariz
  T.push(tpart(ball(0.025, 8, 6), R.skin, 0xe6dccc, 0.105, 0.77, 0.005, 0, 0, 0, 0.5, 1, 0.8), tpart(ball(0.025, 8, 6), R.skin, 0xe6dccc, -0.105, 0.77, 0.005, 0, 0, 0, 0.5, 1, 0.8)); // orejas
  for (const sx of [-1, 1]) { T.push(part(ball(0.017, 8, 6), 0xf2f2ee, sx * 0.04, 0.792, -0.093), part(ball(0.009, 6, 4), 0x1a120c, sx * 0.04, 0.792, -0.108)); T.push(part(box(0.045, 0.01, 0.015), hairC, sx * 0.042, 0.818, -0.1, 0, 0, sx * -0.12)); }
  T.push(part(box(0.045, 0.008, 0.01), 0x6a3a30, 0, 0.718, -0.1));                                          // boca
  // pelo
  if (L.hat !== 'casco' && L.hat !== 'turbante') T.push(tpart(ball(0.118, 14, 8, 0, Math.PI * 0.5), R.hair, skinT, 0, 0.79, 0.01, -0.35, 0, 0, 0.96, 1, 1.05));
  if (L.longHair) T.push(tpart(box(0.22, 0.3, 0.06), R.hair, skinT, 0, 0.66, 0.1), tpart(ball(0.1, 10, 8), R.hair, skinT, 0, 0.78, 0.06, 0, 0, 0, 1.12, 1, 1));
  if (L.beard) T.push(tpart(ball(0.098, 12, 8, Math.PI * 0.55, Math.PI * 0.45), R.hair, skinT, 0, 0.75, -0.012, 0, 0, 0, 0.92, 1, 1));
  if (L.mustache) T.push(part(box(0.07, 0.014, 0.018), hairC, 0, 0.735, -0.104));
  if (L.glasses) T.push(part(box(0.16, 0.035, 0.015), 0x050505, 0, 0.792, -0.112), part(box(0.005, 0.01, 0.1), 0x050505, 0.08, 0.795, -0.06), part(box(0.005, 0.01, 0.1), 0x050505, -0.08, 0.795, -0.06));
  // sombreros y cascos
  const hc = L.hatColor ?? 0x333333;
  switch (L.hat) {
    case 'casco': T.push(tpart(ball(0.142, 14, 8, 0, Math.PI * 0.52), R.hat, skinT, 0, 0.8, 0.005, 0, 0, 0, 1, 0.92, 1.05), tpart(tube(0.148, 0.15, 0.02, 14), R.hat, 0xcccccc, 0, 0.8, 0.005)); if (U === 'ejercito') T.push(part(box(0.06, 0.03, 0.02), 0x1a1a1a, 0, 0.87, -0.135)); break;
    case 'gorra': T.push(tpart(ball(0.122, 14, 8, 0, Math.PI * 0.5), R.hat, skinT, 0, 0.8, 0, 0, 0, 0, 1, 0.8, 1.04), tpart(box(0.17, 0.012, 0.11), R.hat, skinT, 0, 0.805, -0.15, 0.12)); if (U === 'policia') T.push(part(box(0.04, 0.03, 0.01), 0xd8b030, 0, 0.86, -0.12)); break;
    case 'boina': T.push(tpart(tube(0.13, 0.12, 0.05, 14), R.hat, skinT, 0.015, 0.87, 0, 0, 0, -0.14, 1, 1, 1.05), part(box(0.02, 0.015, 0.02), 0xc02020, 0.06, 0.88, -0.11)); break;
    case 'panoleta': T.push(tpart(ball(0.122, 12, 8, 0, Math.PI * 0.5), R.hat, skinT, 0, 0.8, 0, -0.1), tpart(box(0.04, 0.12, 0.02), R.hat, skinT, 0.03, 0.75, 0.125, 0.3)); break;
    case 'aguadeno': case 'vueltiao':
      T.push(tpart(tube(0.27, 0.27, 0.012, 20), R.hat, skinT, 0, 0.84, 0), tpart(tube(0.11, 0.125, 0.12, 16), R.hat, skinT, 0, 0.9, 0), part(tube(0.127, 0.127, 0.025, 16), 0x1a1a1a, 0, 0.86, 0)); break;
    case 'quepis': T.push(tpart(tube(0.125, 0.118, 0.1, 14), R.hat, skinT, 0, 0.87, 0), part(box(0.17, 0.012, 0.09), 0x111111, 0, 0.83, -0.14, 0.15)); break;
    case 'corona': T.push(tpart(tube(0.13, 0.12, 0.06, 12), R.hat, skinT, 0, 0.86, 0)); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; T.push(part(box(0.025, 0.16, 0.008), i % 2 ? 0xe0c020 : 0x2080d0, Math.sin(a) * 0.12, 0.95, Math.cos(a) * 0.12, 0, a, 0)); } break;
    case 'turbante': T.push(tpart(ball(0.135, 12, 8, 0, Math.PI * 0.6), R.hat, skinT, 0, 0.79, 0.01, 0, 0, 0, 1.05, 1.1, 1.08)); break;
  }
  const torso = new THREE.Mesh(merge(T), mat); torso.position.y = 0.95; root.add(torso);
  // ------------------------------------------------ brazos
  const mkArm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * 0.215 * w, 0.52, 0); torso.add(sh);
    const up = new THREE.Mesh(merge([tpart(tube(0.056 * w, 0.048 * w, 0.3, 10), R.top, skinT, 0, -0.15, 0)]), mat); sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
    const fore = new THREE.Mesh(merge([tpart(tube(0.047 * w, 0.039 * w, 0.26, 10), sleeveBare ? R.skin : R.top, skinT, 0, -0.13, 0), tpart(box(0.065, 0.09, 0.035), R.skin, skinT, 0, -0.305, 0), tpart(box(0.025, 0.05, 0.025), R.skin, skinT, side * -0.035, -0.28, -0.01, 0, 0, side * 0.4)]), mat);
    el.add(fore); return { sh, el };
  };
  const aL = mkArm(-1), aR = mkArm(1);
  // ------------------------------------------------ piernas
  const tall = L.boots === 'caucho';
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.09 * w, 0.95, 0); root.add(hip);
    const th = new THREE.Mesh(merge([tpart(tube(0.088 * w, 0.07 * w, 0.46, 10), R.pants, skinT, 0, -0.23, 0)]), mat); hip.add(th);
    const kn = new THREE.Group(); kn.position.y = -0.46; hip.add(kn);
    const sp = [tpart(tube(0.068 * w, 0.052, 0.42, 10), R.pants, skinT, 0, -0.2, 0)];
    sp.push(tpart(tube(tall ? 0.068 : 0.06, 0.058, tall ? 0.36 : 0.17, 10), R.boots, skinT, 0, tall ? -0.25 : -0.345, 0));
    sp.push(tpart(box(0.1, 0.07, 0.26), R.boots, skinT, 0, -0.455, -0.05), part(box(0.105, 0.02, 0.27), 0x0a0a0a, 0, -0.485, -0.05));
    const sh = new THREE.Mesh(merge(sp), mat); kn.add(sh);
    return { hip, kn };
  };
  const lL = mkLeg(-1), lR = mkLeg(1);
  const mount = new THREE.Group(); mount.position.set(0.15, 0.46, -0.22); torso.add(mount);
  root.userData = { torso, armL: aL.sh, armR: aR.sh, elL: aL.el, elR: aR.el, legL: lL.hip, legR: lR.hip, knL: lL.kn, knR: lR.kn, mount, weapon: null, anim: 0, mat };
  root.rotation.order = 'YXZ';
  root.traverse(m => { if (m.isMesh) m.castShadow = QUALITY >= 1; });
  return root;
}

export function setHumanWeapon(h, id) {
  const u = h.userData;
  if (u.real) return realSetWeapon(h, id, makeWeapon);
  if (u.weapon) { if (u.weapon.parent) u.weapon.parent.remove(u.weapon); u.weapon = null; }
  if (id) {
    u.weapon = makeWeapon(id); u.weaponId = id;
    if (id === 'machete') { u.weapon.position.set(0, -0.31, -0.02); u.elR.add(u.weapon); }
    else { u.weapon.position.set(id === 'beretta92' ? -0.08 : 0, id === 'beretta92' ? 0.02 : 0, id === 'beretta92' ? -0.12 : 0); u.mount.add(u.weapon); }
  } else u.weaponId = null;
}

// Animación procedural.
// pose: 'idle'|'walk'|'run'|'aim'|'crouch'|'surrender'|'kneel'|'cower'
// moveAim: true si camina apuntando (las piernas andan y los brazos apuntan)
export function animateHuman(h, dt, speed, pose, aimPitch = 0) {
  if (h.userData.real) return realAnimate(h, dt, speed, pose, aimPitch);
  const u = h.userData; u.anim += dt * (speed * 1.9 + 0.001);
  const ph = u.anim, s = Math.sin(ph), amp = Math.min(1, speed / 4.5) * 0.65;
  const { torso, armL, armR, elL, elR, legL, legR, knL, knR, mount } = u;
  const crouch = pose === 'crouch' || pose === 'kneel' || pose === 'cower';
  const run = pose === 'run';
  // piernas
  legL.rotation.set(s * amp, 0, 0); legR.rotation.set(-s * amp, 0, 0);
  knL.rotation.x = -Math.max(0, Math.sin(ph + 1.2)) * amp * (run ? 2 : 1.4) - 0.04;
  knR.rotation.x = -Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * amp * (run ? 2 : 1.4) - 0.04;
  let hipY = 0.95 - Math.abs(Math.sin(ph)) * 0.025 * amp;
  torso.rotation.set(run ? 0.18 : 0.02, Math.sin(ph) * 0.06 * amp, 0);
  if (crouch) {
    hipY = 0.62;
    if (pose === 'kneel') { legL.rotation.x = 1.45; knL.rotation.x = -1.5; legR.rotation.x = -0.1; knR.rotation.x = -1.45; hipY = 0.55; }
    else { const k = speed > 0.3 ? s * 0.35 : 0; legL.rotation.x = 1.25 + k; legR.rotation.x = 1.0 - k; knL.rotation.x = -1.9; knR.rotation.x = -1.7; }
    torso.rotation.x = 0.22;
  }
  torso.position.y = hipY; legL.position.y = legR.position.y = hipY;
  const w = u.weaponId, armed = !!u.weapon && w !== 'machete';
  if (u.weapon) u.weapon.visible = pose !== 'surrender';
  if (pose === 'surrender') { armL.rotation.set(Math.PI - 0.15, 0, -0.35); armR.rotation.set(Math.PI - 0.15, 0, 0.35); elL.rotation.x = elR.rotation.x = 0.4; return; }
  if (pose === 'cower') { armL.rotation.set(2.4, 0, 0.5); armR.rotation.set(2.4, 0, -0.5); elL.rotation.x = elR.rotation.x = 1.9; return; }
  if (pose === 'kneel' && !armed) { armL.rotation.set(0.25, 0, 0.25); armR.rotation.set(0.25, 0, -0.25); elL.rotation.x = elR.rotation.x = 0.9; return; }
  if (armed) {
    const p = aimPitch;
    if (w === 'beretta92') { armR.rotation.set(Math.PI / 2 + p - 0.05, 0, -0.12); elR.rotation.x = 0.05; armL.rotation.set(Math.PI / 2 + p - 0.1, 0, 0.5); elL.rotation.x = 0.15; }
    else if (w === 'rpg7') { armR.rotation.set(Math.PI / 2 + p - 0.3, 0, -0.05); elR.rotation.x = 1.2; armL.rotation.set(Math.PI / 2 + p - 0.2, 0, 0.45); elL.rotation.x = 0.6; }
    else { armR.rotation.set(0.45 + p * 0.6, 0, -0.32); elR.rotation.x = 1.55 + p * 0.4; armL.rotation.set(Math.PI / 2 + p - 0.1, 0, 0.72); elL.rotation.x = 0.3; }
    if (run && pose !== 'aim') { armR.rotation.x -= 0.5; armL.rotation.x -= 0.5; }
    mount.rotation.x = p; mount.position.y = 0.46 + (run ? -0.06 : 0);
  } else {
    armL.rotation.set(-s * amp * 0.9, 0, 0.06); armR.rotation.set(s * amp * 0.9 - (u.swing || 0), 0, -0.06);
    elL.rotation.x = 0.25 + Math.max(0, -s) * amp * 0.6; elR.rotation.x = 0.25 + Math.max(0, s) * amp * 0.6 + (u.swing ? 0.6 : 0);
    mount.rotation.x = 0;
  }
}


// ---------------------------------------------------------------------------
// VEGETACIÓN (geometrías combinadas para InstancedMesh)
// ---------------------------------------------------------------------------
export function treeGeometry(kind, rnd = Math.random) {
  const P = [];
  const trunk = 0x5a4030, dg = 0x2e5a22, mg = 0x3f7a2c, lg = 0x5a9a38;
  switch (kind) {
    case 'ceiba': {
      P.push(part(cyl(0.45, 0.8, 12, 7), 0x6a5a48, 0, 6, 0));
      for (let i = 0; i < 4; i++) P.push(part(box(0.25, 1.4, 1.6), 0x6a5a48, 0, 0.7, 0, 0, i * Math.PI / 2, 0));
      P.push(part(sph(4.5, 0), dg, 0, 13, 0, 0, 0, 0, 1.3, 0.45, 1.3));
      P.push(part(sph(3.2, 0), mg, 2, 14, 1, 0, 0, 0, 1.2, 0.5, 1.2));
      P.push(part(sph(3, 0), mg, -2, 13.6, -1.5, 0, 0, 0, 1.2, 0.5, 1.2)); break; }
    case 'palma': case 'coco': case 'moriche': {
      const h = kind === 'moriche' ? 11 : kind === 'coco' ? 8 : 7, lean = kind === 'coco' ? 0.18 : 0.05;
      for (let i = 0; i < 5; i++) P.push(part(cyl(0.18, 0.24, h / 5 + 0.1, 6), 0x7a6a50, lean * i * h / 5, h / 10 + i * h / 5, 0, 0, 0, -lean));
      const tx = lean * h, ty = h;
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; P.push(part(box(0.5, 0.04, 2.6), i % 2 ? mg : lg, tx + Math.sin(a) * 1.2, ty - 0.3, Math.cos(a) * 1.2, 0.45, a, 0)); }
      if (kind === 'coco') P.push(part(sph(0.35, 0), 0x6a4a20, tx, ty - 0.4, 0.2));
      if (kind === 'moriche') P.push(part(sph(1.2, 0), mg, tx, ty + 0.2, 0, 0, 0, 0, 1, 0.6, 1)); break; }
    case 'palma_cera': {
      P.push(part(cyl(0.2, 0.28, 24, 6), 0xd8d0c0, 0, 12, 0));
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; P.push(part(box(0.4, 0.04, 2.4), mg, Math.sin(a) * 1.1, 23.8, Math.cos(a) * 1.1, 0.5, a, 0)); } break; }
    case 'pino': P.push(part(cyl(0.2, 0.3, 3, 6), trunk, 0, 1.5, 0)); P.push(part(cone(2.2, 4, 7), dg, 0, 4.5, 0)); P.push(part(cone(1.6, 3.4, 7), mg, 0, 6.6, 0)); P.push(part(cone(1.0, 2.4, 7), mg, 0, 8.3, 0)); break;
    case 'cafeto': P.push(part(sph(1.0, 0), 0x2e6a2a, 0, 1.0, 0, 0, 0, 0, 1, 1.1, 1)); for (let i = 0; i < 5; i++) P.push(part(sph(0.09, 0), 0xc02020, Math.sin(i * 2) * 0.8, 0.8 + (i % 3) * 0.3, Math.cos(i * 2) * 0.8)); break;
    case 'platano': P.push(part(cyl(0.18, 0.25, 2.5, 6), 0x7a8a40, 0, 1.25, 0)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; P.push(part(box(0.6, 0.03, 2), lg, Math.sin(a) * 0.9, 2.6, Math.cos(a) * 0.9, 0.6, a, 0)); } break;
    case 'frailejon': P.push(part(cyl(0.22, 0.26, 1.4, 6), 0x5a4a3a, 0, 0.7, 0)); P.push(part(sph(0.6, 0), 0xa0a878, 0, 1.6, 0, 0, 0, 0, 1, 0.7, 1)); P.push(part(cone(0.1, 0.7, 4), 0xe0c030, 0.3, 2.1, 0)); break;
    case 'cactus': P.push(part(cyl(0.25, 0.3, 3.5, 7), 0x4a7a3a, 0, 1.75, 0)); P.push(part(cyl(0.15, 0.15, 1.2, 6), 0x4a7a3a, 0.45, 2.0, 0)); P.push(part(cyl(0.15, 0.15, 0.6, 6), 0x4a7a3a, 0.3, 1.5, 0, 0, 0, 1.2)); P.push(part(cyl(0.14, 0.14, 1, 6), 0x4a7a3a, -0.4, 2.4, 0)); P.push(part(cyl(0.14, 0.14, 0.5, 6), 0x4a7a3a, -0.25, 1.95, 0, 0, 0, -1.2)); break;
    case 'trupillo': P.push(part(cyl(0.12, 0.2, 2, 5), 0x6a5040, 0, 1, 0, 0, 0, 0.2)); P.push(part(sph(1.6, 0), 0x7a8a40, 0.4, 2.4, 0, 0, 0, 0, 1.3, 0.5, 1.3)); break;
    case 'guadua': for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, lx = Math.cos(a) * 0.5, lz = Math.sin(a) * 0.5; P.push(part(cyl(0.06, 0.09, 13, 6), i % 2 ? 0x6a8a2a : 0x7a9a32, lx + Math.cos(a) * 1.2, 6.5, lz + Math.sin(a) * 1.2, Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2)); P.push(part(sph(1.1, 0), 0x5a8a2c, lx + Math.cos(a) * 2.6, 12.5, lz + Math.sin(a) * 2.6, 0, 0, 0, 1.3, 0.5, 1.3)); } break;
    case 'arbol_urbano': P.push(part(cyl(0.15, 0.22, 2.5, 6), trunk, 0, 1.25, 0)); P.push(part(sph(1.6, 0), mg, 0, 3.4, 0)); break;
    case 'arbusto': default: P.push(part(sph(1.0, 0), mg, 0, 0.6, 0, 0, 0, 0, 1.3, 0.8, 1.3)); P.push(part(sph(0.7, 0), lg, 0.5, 0.9, 0.3)); break;
  }
  return merge(P);
}
export const TREE_RADIUS = { ceiba: 0.9, palma: 0.3, coco: 0.3, moriche: 0.3, palma_cera: 0.35, pino: 0.4, cafeto: 0, platano: 0.3, frailejon: 0.3, cactus: 0.35, trupillo: 0.25, arbol_urbano: 0.3, arbusto: 0, guadua: 0.9 };
export const TREE_HEIGHT = { ceiba: 16, palma: 8, coco: 9, moriche: 12, palma_cera: 25, pino: 9, cafeto: 2, platano: 3, frailejon: 2, cactus: 3.5, trupillo: 3, arbol_urbano: 4.5, arbusto: 1.5, guadua: 13 };

// ---------------------------------------------------------------------------
// ESTRUCTURAS Y VEHÍCULOS
// ---------------------------------------------------------------------------
export function makeCow(color = 0xe8e4dc) {
  const P = [part(box(0.75, 0.75, 1.7), color, 0, 1.05, 0), part(box(0.5, 0.35, 0.5), color, 0, 1.55, -0.35), part(box(0.38, 0.4, 0.55), color, 0, 1.25, -1.05, 0.3), part(box(0.28, 0.22, 0.2), 0x2a2a2a, 0, 1.1, -1.38, 0.3), part(box(0.5, 0.35, 0.25), color, 0, 0.8, -0.85), part(box(0.05, 0.25, 0.05), 0xd8d0b8, 0.14, 1.5, -1.05, 0, 0, -0.5), part(box(0.05, 0.25, 0.05), 0xd8d0b8, -0.14, 1.5, -1.05, 0, 0, 0.5), part(box(0.05, 0.5, 0.05), color, 0, 1.0, 0.86, 0.3)];
  for (const sx of [-0.25, 0.25]) for (const sz of [-0.6, 0.6]) P.push(part(box(0.15, 0.75, 0.15), color, sx, 0.38, sz), part(box(0.16, 0.08, 0.16), 0x1a1a1a, sx, 0.04, sz));
  return merge(P);
}
export function rockGeometry(r = 1) { return merge([part(sph(r, 0), 0x6a6660, 0, r * 0.5, 0, 0.3, 0.5, 0, 1.2, 0.8, 1)]); }

export function makeHouse(w, d, h, wall, roof, opts = {}) {
  const P = [];
  P.push(part(box(w, h, d), wall, 0, h / 2, 0));
  // ventanas y puerta
  const winC = opts.lit ? 0xffd890 : 0x2a3440;
  const floors = Math.max(1, Math.round(h / 3));
  for (let f = 0; f < floors; f++) {
    const y = 1.6 + f * 3; if (y > h - 0.6) break;
    for (let x = -w / 2 + 1.2; x < w / 2 - 0.6; x += 2.2) { P.push(part(box(0.9, 1.1, 0.06), winC, x, y, d / 2 + 0.02)); P.push(part(box(0.9, 1.1, 0.06), winC, x, y, -d / 2 - 0.02)); }
  }
  P.push(part(box(1.1, 2.1, 0.08), 0x4a2a18, 0, 1.05, d / 2 + 0.03));
  if (opts.flat) { P.push(part(box(w + 0.3, 0.3, d + 0.3), shade(wall, 0.8), 0, h + 0.15, 0)); }
  else { const rg = new THREE.CylinderGeometry(0.01, Math.max(w, d) * 0.75, 1.6, 4, 1); P.push(part(rg, roof, 0, h + 0.8, 0, 0, Math.PI / 4, 0, w / Math.max(w, d) * 1.05, 1, d / Math.max(w, d) * 1.05)); }
  if (opts.balcony) P.push(part(box(w * 0.6, 0.15, 1), 0x6a3a20, 0, 3.2, d / 2 + 0.5));
  return merge(P);
}
export function makeHut(r = 3, h = 3, color = 0xa08a60, roof = 0xb8a060) { // maloca / choza
  return merge([part(cyl(r, r, h, 10), color, 0, h / 2, 0), part(cone(r * 1.35, h * 1.3, 10), roof, 0, h + h * 0.6, 0), part(box(1, 1.8, 0.2), 0x2a1a10, 0, 0.9, r)]);
}
export function makeTent(color = 0x3a4a2a) {
  return merge([part(cyl(0.01, 2.2, 2.2, 4), color, 0, 1.1, 0, 0, Math.PI / 4, 0, 1.4, 1, 1), part(box(0.1, 2.3, 0.1), 0x5a4030, 0, 1.15, 0)]);
}
export function makeStilt(w = 6, d = 5, color = 0x8a5a3a, roof = 0x8a8a8a) {
  const P = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.push(part(box(0.25, 3, 0.25), 0x4a3020, sx * (w / 2 - 0.3), 1.5, sz * (d / 2 - 0.3)));
  P.push(part(box(w, 0.25, d), 0x6a4a2a, 0, 3, 0));
  P.push(part(box(w, 2.4, d), color, 0, 4.3, 0));
  P.push(part(box(w + 0.8, 0.12, d + 0.8), roof, 0, 5.7, 0, 0, 0, 0.12));
  P.push(part(box(1, 1.8, 0.1), 0x2a1a10, 0, 4, d / 2 + 0.02));
  return merge(P);
}
export function makeCrates() { return merge([part(box(1.2, 1.2, 1.2), 0x7a5a30, 0, 0.6, 0), part(box(1.2, 1.2, 1.2), 0x6a4a28, 1.3, 0.6, 0.1, 0, 0.2, 0), part(box(1.1, 1.1, 1.1), 0x7a5a30, 0.6, 1.75, 0, 0, 0.5, 0)]); }
export function makeSandbags() { const P = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) P.push(part(box(0.7, 0.35, 0.45), 0x9a8a5a, -1.5 + i * 0.72 + j * 0.3, 0.18 + j * 0.36, 0)); return merge(P); }
export function makeBarrel(c = 0x3a5a3a) { return merge([part(cyl(0.35, 0.35, 1, 10), c, 0, 0.5, 0), part(cyl(0.36, 0.36, 0.06, 10), 0x222222, 0, 0.75, 0), part(cyl(0.36, 0.36, 0.06, 10), 0x222222, 0, 0.25, 0)]); }

export function makeJeep(color = 0x3a4a2a) {
  const P = [];
  P.push(part(box(2.0, 0.9, 4.2), color, 0, 1.0, 0));
  P.push(part(box(1.9, 0.7, 1.8), shade(color, 0.9), 0, 1.8, 0.4));
  P.push(part(box(1.8, 0.55, 0.06), 0x88a0b0, 0, 1.85, -0.52));
  for (const sx of [-1, 1]) for (const sz of [-1.3, 1.4]) P.push(part(cyl(0.45, 0.45, 0.35, 10), 0x111111, sx * 1.0, 0.45, sz, 0, 0, Math.PI / 2));
  P.push(part(box(0.3, 0.2, 0.05), 0xffffcc, -0.6, 1.2, -2.12)); P.push(part(box(0.3, 0.2, 0.05), 0xffffcc, 0.6, 1.2, -2.12));
  return merge(P);
}
export function makeTruck(color = 0x6a2a2a) {
  const P = [];
  P.push(part(box(2.4, 1.9, 2.2), color, 0, 1.6, -2.8));
  P.push(part(box(2.2, 0.6, 0.06), 0x88a0b0, 0, 2.1, -3.92));
  P.push(part(box(2.5, 2.2, 5.2), 0x5a5a4a, 0, 1.9, 1.0));
  for (const sx of [-1, 1]) for (const sz of [-2.8, 0, 2.6]) P.push(part(cyl(0.55, 0.55, 0.4, 10), 0x111111, sx * 1.15, 0.55, sz, 0, 0, Math.PI / 2));
  return merge(P);
}
export function makeBoat(color = 0x7a5a3a) {
  return merge([part(box(1.6, 0.6, 7), color, 0, 0.3, 0), part(cone(0.8, 1.6, 4), color, 0, 0.3, -4.2, -Math.PI / 2, Math.PI / 4, 0, 1, 1, 0.4), part(box(0.4, 0.5, 0.5), 0x222222, 0, 0.7, 3.2)]);
}
export function makeHelicopter() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(merge([
    part(sph(1.6, 1), 0x3a3a3a, 0, 0, 0, 0, 0, 0, 1, 0.9, 1.6),
    part(box(0.5, 0.5, 6), 0x3a3a3a, 0, 0.3, 4.5),
    part(box(0.1, 1.4, 0.8), 0x3a3a3a, 0, 1.0, 7.4),
    part(sph(1.0, 1), 0x223344, 0, 0.3, -1.6, 0, 0, 0, 1, 0.8, 0.9),
    part(box(0.1, 0.1, 3), 0x111111, -1, -1.5, 0), part(box(0.1, 0.1, 3), 0x111111, 1, -1.5, 0),
    part(box(0.1, 0.6, 0.1), 0x111111, -1, -1.2, 0), part(box(0.1, 0.6, 0.1), 0x111111, 1, -1.2, 0),
    part(box(0.4, 0.12, 0.7), 0x111111, -1.6, -0.4, -0.5), part(box(0.4, 0.12, 0.7), 0x111111, 1.6, -0.4, -0.5),
  ]), VC_MAT);
  const rotor = new THREE.Mesh(merge([part(box(11, 0.06, 0.35), 0x151515, 0, 0, 0), part(box(0.35, 0.06, 11), 0x151515, 0, 0, 0), part(cyl(0.15, 0.15, 0.5), 0x151515, 0, -0.2, 0)]), VC_MAT);
  rotor.position.y = 1.55;
  const tail = new THREE.Mesh(merge([part(box(0.05, 2, 0.2), 0x151515, 0, 0, 0)]), VC_MAT); tail.position.set(0.3, 1, 7.4);
  g.add(body, rotor, tail); g.userData = { rotor, tail };
  return g;
}

// Retrato (canvas) para los diálogos
export function portraitDataURL(look, name) {
  if (look && REAL.ready && REAL.on !== false) { const u = realPortrait(look, name); if (u) return u; }
  const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
  const hex = (n) => '#' + n.toString(16).padStart(6, '0');
  x.fillStyle = '#1b1b1b'; x.fillRect(0, 0, 96, 96);
  if (!look) { x.fillStyle = '#c8a050'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.fillText((name || '?')[0], 48, 64); return c.toDataURL(); }
  x.fillStyle = hex(look.top ?? 0x4a6a33); x.fillRect(14, 70, 68, 30);
  x.fillStyle = hex(look.skin ?? 0x9a6644); x.fillRect(40, 58, 16, 14); x.fillRect(26, 18, 44, 46);
  x.fillStyle = hex(look.hair ?? 0x111111); x.fillRect(26, 14, 44, 10); if (look.longHair) { x.fillRect(20, 20, 8, 50); x.fillRect(68, 20, 8, 50); }
  x.fillStyle = '#111'; x.fillRect(34, 36, 8, 5); x.fillRect(54, 36, 8, 5);
  if (look.glasses) { x.fillRect(30, 34, 36, 8); }
  if (look.beard) { x.fillStyle = hex(look.hair ?? 0x111111); x.fillRect(26, 52, 44, 12); }
  if (look.mustache) { x.fillStyle = hex(look.hair ?? 0x111111); x.fillRect(38, 50, 20, 4); }
  const hc = hex(look.hatColor ?? 0x333333);
  if (look.hat === 'boina' || look.hat === 'panoleta' || look.hat === 'gorra' || look.hat === 'quepis' || look.hat === 'casco') { x.fillStyle = hc; x.fillRect(22, 8, 52, 14); if (look.hat === 'gorra') x.fillRect(22, 20, 30, 5); }
  if (look.hat === 'aguadeno' || look.hat === 'vueltiao') { x.fillStyle = hc; x.fillRect(8, 16, 80, 6); x.fillRect(28, 2, 40, 16); x.fillStyle = '#111'; x.fillRect(28, 12, 40, 4); }
  if (look.hat === 'corona') { x.fillStyle = hc; x.fillRect(24, 10, 48, 8); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#e0c020' : '#2080d0'; x.fillRect(26 + i * 8, 0, 4, 12); } }
  if (look.hat === 'turbante') { x.fillStyle = hc; x.beginPath(); x.ellipse(48, 14, 28, 14, 0, 0, Math.PI * 2); x.fill(); }
  if (look.extra === 'corbata') { x.fillStyle = '#eee'; x.fillRect(40, 72, 16, 24); x.fillStyle = '#7a1010'; x.fillRect(45, 72, 6, 24); }
  return c.toDataURL();
}
