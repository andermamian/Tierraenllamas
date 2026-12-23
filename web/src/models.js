// Modelos 3D procedurales (low-poly, con colores por vértice para pocas llamadas de dibujo)
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const VC_MAT = new THREE.MeshLambertMaterial({ vertexColors: true });
export const VC_MAT_DS = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

const _c = new THREE.Color();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();

// Pieza: geometría + color + transformación → geometría no indexada con color
export function part(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s); g.applyMatrix4(_m);
  _c.set(color);
  const n = g.attributes.position.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
export function merge(parts) { const g = mergeGeometries(parts, false); g.computeBoundingSphere(); return g; }
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, s = 8) => new THREE.CylinderGeometry(rt, rb, h, s);
export const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
export const sph = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);

function shade(hex, f) { _c.set(hex); _c.multiplyScalar(f); return _c.getHex(); }

// ---------------------------------------------------------------------------
// ARMAS — orientadas apuntando a -Z (hacia delante), empuñadura en el origen
// ---------------------------------------------------------------------------
export function weaponGeometry(id) {
  const P = [], dark = 0x1c1c1c, metal = 0x3a3d40, wood = 0x6a4022;
  switch (id) {
    case 'machete':
      P.push(part(box(0.04, 0.1, 0.14), 0x2a1a10, 0, 0, 0.02));
      P.push(part(box(0.012, 0.08, 0.55), 0xb8bec4, 0, 0.01, -0.33));
      P.push(part(box(0.012, 0.05, 0.12), 0xb8bec4, 0, 0.025, -0.62, 0.3, 0, 0)); break;
    case 'beretta92':
      P.push(part(box(0.04, 0.06, 0.2), dark, 0, 0.05, -0.06));
      P.push(part(box(0.035, 0.12, 0.05), 0x2a2a2a, 0, -0.02, 0.02, 0.25, 0, 0));
      P.push(part(cyl(0.012, 0.012, 0.06), metal, 0, 0.06, -0.18, Math.PI / 2, 0, 0)); break;
    case 'remington870':
      P.push(part(box(0.06, 0.08, 0.5), dark, 0, 0.04, -0.2));
      P.push(part(cyl(0.022, 0.022, 0.55), metal, 0, 0.07, -0.55, Math.PI / 2, 0, 0));
      P.push(part(cyl(0.03, 0.03, 0.25), wood, 0, 0.02, -0.5, Math.PI / 2, 0, 0));
      P.push(part(box(0.05, 0.12, 0.32), wood, 0, -0.02, 0.18, -0.15, 0, 0)); break;
    case 'dragunov':
      P.push(part(box(0.05, 0.08, 0.6), wood, 0, 0.03, -0.2));
      P.push(part(cyl(0.014, 0.014, 0.6), metal, 0, 0.06, -0.75, Math.PI / 2, 0, 0));
      P.push(part(box(0.04, 0.16, 0.06), dark, 0, -0.06, -0.08, 0.2, 0, 0));
      P.push(part(cyl(0.025, 0.025, 0.24), dark, 0, 0.14, -0.15, Math.PI / 2, 0, 0));
      P.push(part(box(0.04, 0.14, 0.3), wood, 0, -0.01, 0.2)); break;
    case 'm60':
      P.push(part(box(0.09, 0.12, 0.6), dark, 0, 0.04, -0.2));
      P.push(part(cyl(0.022, 0.022, 0.55), metal, 0, 0.06, -0.75, Math.PI / 2, 0, 0));
      P.push(part(box(0.12, 0.1, 0.12), 0x4a4a2a, 0.08, -0.04, -0.1));
      P.push(part(box(0.06, 0.12, 0.3), dark, 0, 0, 0.22));
      P.push(part(cyl(0.01, 0.01, 0.3), metal, 0.05, -0.12, -0.6, 0.6, 0, 0)); break;
    case 'rpg7':
      P.push(part(cyl(0.04, 0.04, 1.0), 0x4a5a3a, 0, 0.06, -0.2, Math.PI / 2, 0, 0));
      P.push(part(cone(0.07, 0.25), 0x5a6a3a, 0, 0.06, -0.85, -Math.PI / 2, 0, 0));
      P.push(part(cyl(0.05, 0.08, 0.15), dark, 0, 0.06, 0.35, Math.PI / 2, 0, 0));
      P.push(part(box(0.03, 0.12, 0.04), dark, 0, -0.04, -0.1)); break;
    case 'mini_uzi':
      P.push(part(box(0.05, 0.1, 0.28), dark, 0, 0.04, -0.08));
      P.push(part(box(0.035, 0.2, 0.04), 0x2a2a2a, 0, -0.08, -0.04));
      P.push(part(cyl(0.012, 0.012, 0.08), metal, 0, 0.06, -0.26, Math.PI / 2, 0, 0)); break;
    case 'galil':
    case 'm4a1': {
      const body = id === 'galil' ? 0x2b2b2b : 0x2a2a28;
      P.push(part(box(0.06, 0.1, 0.5), body, 0, 0.04, -0.15));
      P.push(part(cyl(0.015, 0.015, 0.35), metal, 0, 0.06, -0.55, Math.PI / 2, 0, 0));
      P.push(part(box(0.04, 0.16, 0.06), dark, 0, -0.07, -0.18, 0.15, 0, 0));
      P.push(part(box(0.045, 0.12, 0.05), dark, 0, -0.04, 0.02, 0.3, 0, 0));
      P.push(part(box(0.05, 0.1, 0.24), dark, 0, 0.01, 0.22));
      P.push(part(box(0.02, 0.05, 0.12), dark, 0, 0.12, -0.12)); break; }
    case 'ak47':
    default:
      P.push(part(box(0.06, 0.09, 0.42), 0x2e2e2e, 0, 0.04, -0.12));
      P.push(part(box(0.065, 0.06, 0.25), wood, 0, 0.02, -0.4));
      P.push(part(cyl(0.015, 0.015, 0.3), metal, 0, 0.07, -0.6, Math.PI / 2, 0, 0));
      P.push(part(box(0.04, 0.2, 0.06), 0x3a2a1a, 0, -0.1, -0.16, 0.35, 0, 0));
      P.push(part(box(0.04, 0.11, 0.05), wood, 0, -0.05, 0.03, 0.3, 0, 0));
      P.push(part(box(0.05, 0.1, 0.28), wood, 0, 0.0, 0.22, -0.08, 0, 0));
  }
  return merge(P);
}
const WEAPON_GEO_CACHE = {};
export function makeWeapon(id) {
  if (!WEAPON_GEO_CACHE[id]) WEAPON_GEO_CACHE[id] = weaponGeometry(id);
  const m = new THREE.Mesh(WEAPON_GEO_CACHE[id], VC_MAT);
  m.userData.weaponId = id;
  return m;
}
export const MUZZLE_Z = { machete: -0.6, beretta92: -0.2, remington870: -0.82, dragunov: -1.05, m60: -1.02, rpg7: -0.95, mini_uzi: -0.3, galil: -0.72, m4a1: -0.72, ak47: -0.75 };

// ---------------------------------------------------------------------------
// HUMANOS — piezas animables: torso(+cabeza), brazos, piernas
// look: { skin, top, pants, hat, hatColor, hair, beard, female, longHair, camo, ... }
// ---------------------------------------------------------------------------
export function makeHuman(look = {}) {
  const skin = look.skin ?? 0x9a6644, top = look.top ?? 0x4a6a33, pants = look.pants ?? 0x2d3a22;
  const hair = look.hair ?? 0x161210, hatColor = look.hatColor ?? 0x333333;
  const w = look.heavy ? 1.18 : look.slim ? 0.88 : 1.0;
  const boots = 0x1a1612;
  const root = new THREE.Group();

  // Torso + cabeza (una sola malla)
  const T = [];
  T.push(part(box(0.46 * w, 0.58, 0.26 * w), top, 0, 0.29, 0));
  if (look.camo) { T.push(part(box(0.2, 0.14, 0.02), shade(top, 0.75), -0.1, 0.4, 0.135)); T.push(part(box(0.16, 0.12, 0.02), shade(top, 1.25), 0.12, 0.18, 0.135)); }
  T.push(part(box(0.48 * w, 0.1, 0.28 * w), shade(pants, 0.8), 0, 0.02, 0)); // cinturón
  T.push(part(box(0.12, 0.08, 0.12), skin, 0, 0.62, 0)); // cuello
  T.push(part(box(0.24, 0.27, 0.25), skin, 0, 0.8, 0)); // cabeza
  T.push(part(box(0.05, 0.03, 0.02), 0x111111, -0.06, 0.83, -0.126)); T.push(part(box(0.05, 0.03, 0.02), 0x111111, 0.06, 0.83, -0.126)); // ojos (cara hacia -Z)
  T.push(part(box(0.04, 0.06, 0.04), shade(skin, 0.9), 0, 0.77, -0.135)); // nariz
  if (look.glasses) T.push(part(box(0.2, 0.05, 0.02), 0x050505, 0, 0.83, -0.135));
  if (look.mustache) T.push(part(box(0.12, 0.03, 0.02), hair, 0, 0.73, -0.13));
  if (look.beard) T.push(part(box(0.25, 0.1, 0.06), hair, 0, 0.7, -0.11));
  // cabello
  T.push(part(box(0.26, 0.08, 0.27), hair, 0, 0.95, 0.005));
  T.push(part(box(0.26, 0.2, 0.05), hair, 0, 0.84, 0.12));
  if (look.longHair) T.push(part(box(0.27, 0.36, 0.08), hair, 0, 0.72, 0.14));
  // sombreros
  switch (look.hat) {
    case 'boina': T.push(part(cyl(0.15, 0.16, 0.06, 10), hatColor, 0.02, 1.0, 0, 0, 0, -0.15)); break;
    case 'gorra': T.push(part(box(0.27, 0.08, 0.27), hatColor, 0, 0.99, 0)); T.push(part(box(0.22, 0.02, 0.12), hatColor, 0, 0.96, -0.18)); break;
    case 'casco': T.push(part(sph(0.17, 1), hatColor, 0, 0.97, 0, 0, 0, 0, 1, 0.75, 1.05)); break;
    case 'quepis': T.push(part(cyl(0.14, 0.13, 0.1, 10), hatColor, 0, 1.01, 0)); T.push(part(box(0.2, 0.02, 0.1), 0x111111, 0, 0.97, -0.15)); break;
    case 'panoleta': T.push(part(box(0.27, 0.07, 0.27), hatColor, 0, 0.98, 0)); T.push(part(box(0.06, 0.16, 0.04), hatColor, 0.05, 0.88, 0.15, 0.3)); break;
    case 'aguadeno': case 'vueltiao':
      T.push(part(cyl(0.3, 0.3, 0.02, 14), hatColor, 0, 0.98, 0)); T.push(part(cyl(0.13, 0.15, 0.14, 10), hatColor, 0, 1.05, 0));
      T.push(part(cyl(0.155, 0.155, 0.03, 10), 0x1a1a1a, 0, 1.0, 0)); break;
    case 'corona': T.push(part(cyl(0.16, 0.14, 0.08, 10), hatColor, 0, 1.0, 0)); for (let i = 0; i < 6; i++) T.push(part(box(0.03, 0.18, 0.01), i % 2 ? 0xe0c020 : 0x2080d0, Math.sin(i) * 0.12, 1.1, Math.cos(i) * 0.12 - 0.02, 0, i, 0)); break;
    case 'turbante': T.push(part(sph(0.16, 1), hatColor, 0, 1.0, 0.02, 0, 0, 0, 1.05, 0.8, 1.05)); break;
  }
  // accesorios
  if (look.extra === 'canana') T.push(part(box(0.06, 0.7, 0.29 * w), 0x6a5a2a, 0, 0.32, 0, 0, 0, 0.7));
  if (look.extra === 'mochila') T.push(part(box(0.34, 0.4, 0.16), 0x4a3a22, 0, 0.32, 0.2));
  if (look.extra === 'cruz') { T.push(part(box(0.1, 0.03, 0.01), 0xcc2222, 0.12, 0.45, -0.135)); T.push(part(box(0.03, 0.1, 0.01), 0xcc2222, 0.12, 0.45, -0.135)); }
  if (look.extra === 'corbata') { T.push(part(box(0.18, 0.5, 0.01), 0xf0f0f0, 0, 0.32, -0.133)); T.push(part(box(0.05, 0.4, 0.01), 0x7a1010, 0, 0.36, -0.14)); }
  if (look.extra === 'cadena') T.push(part(box(0.18, 0.02, 0.01), 0xd8b030, 0, 0.5, -0.135));
  if (look.vest) T.push(part(box(0.48 * w, 0.4, 0.3 * w), look.vest, 0, 0.32, 0));
  const torso = new THREE.Mesh(merge(T), VC_MAT);
  torso.position.y = 0.95;
  root.add(torso);

  // Brazos (pivote en el hombro)
  const mkArm = (side) => {
    const g = merge([part(box(0.13, 0.32, 0.13), top, 0, -0.16, 0), part(box(0.12, 0.28, 0.12), look.sleeves === false ? skin : shade(top, 0.92), 0, -0.44, 0), part(box(0.1, 0.1, 0.1), skin, 0, -0.62, 0)]);
    const m = new THREE.Mesh(g, VC_MAT); m.position.set(side * (0.3 * w), 0.52, 0); torso.add(m); return m;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  // Piernas (pivote en la cadera)
  const mkLeg = (side) => {
    const g = merge([part(box(0.17, 0.46, 0.18), pants, 0, -0.23, 0), part(box(0.15, 0.4, 0.16), shade(pants, 0.92), 0, -0.66, 0), part(box(0.16, 0.1, 0.26), boots, 0, -0.9, -0.04)]);
    const m = new THREE.Mesh(g, VC_MAT); m.position.set(side * 0.12 * w, 0.95, 0); root.add(m); return m;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  if (look.female && !look.longHair) { /* nada */ }
  // Montaje del arma (en el torso, al frente-derecha)
  const mount = new THREE.Group(); mount.position.set(0.1, 0.46, -0.32); torso.add(mount);
  root.userData = { torso, armL, armR, legL, legR, mount, weapon: null, anim: 0 };
  root.rotation.order = 'YXZ';
  return root;
}

export function setHumanWeapon(h, id) {
  const u = h.userData;
  if (u.weapon) { if (u.weapon.parent) u.weapon.parent.remove(u.weapon); u.weapon = null; }
  if (id) { u.weapon = makeWeapon(id); u.weaponId = id;
    if (id === 'machete') { u.weapon.position.set(0, -0.64, -0.04); u.armR.add(u.weapon); } else { u.weapon.position.set(0, 0, 0); u.mount.add(u.weapon); } }
  else u.weaponId = null;
}

// Animación procedural. pose: 'idle'|'walk'|'run'|'aim'|'crouch'|'dead'|'surrender'|'kneel'|'cower'
export function animateHuman(h, dt, speed, pose, aimPitch = 0) {
  const u = h.userData; u.anim += dt * (speed * 2.2 + 0.001);
  const s = Math.sin(u.anim), amp = Math.min(1, speed / 4) * 0.7;
  const { torso, armL, armR, legL, legR, mount } = u;
  let crouch = pose === 'crouch' || pose === 'kneel' || pose === 'cower';
  legL.rotation.x = s * amp; legR.rotation.x = -s * amp;
  torso.position.y = crouch ? 0.62 : 0.95 + Math.abs(Math.cos(u.anim)) * 0.03 * amp;
  legL.position.y = legR.position.y = crouch ? 0.62 : 0.95;
  if (crouch) { legL.rotation.x = -1.3; legR.rotation.x = pose === 'kneel' ? 0.2 : -1.1; }
  torso.rotation.x = crouch ? 0.15 : 0;
  const armed = !!u.weapon && u.weaponId !== 'machete';
  if (pose === 'surrender') { armL.rotation.set(Math.PI, 0, -0.25); armR.rotation.set(Math.PI, 0, 0.25); if (u.weapon) u.weapon.visible = false; return; }
  if (pose === 'kneel' || pose === 'cower') { armL.rotation.set(0.4, 0, 0.3); armR.rotation.set(0.4, 0, -0.3); if (pose === 'cower') { armL.rotation.set(2.6, 0, 0.4); armR.rotation.set(2.6, 0, -0.4); } return; }
  if (u.weapon) u.weapon.visible = true;
  if (armed) {
    const ap = Math.PI / 2 + aimPitch;
    armR.rotation.set(ap - 0.12, 0, -0.18); armL.rotation.set(ap - 0.05, 0, 0.62);
    mount.rotation.x = aimPitch;
  } else {
    armL.rotation.set(-s * amp * 0.8, 0, 0.05); armR.rotation.set(s * amp * 0.8 - (u.swing || 0), 0, -0.05);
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
    case 'arbol_urbano': P.push(part(cyl(0.15, 0.22, 2.5, 6), trunk, 0, 1.25, 0)); P.push(part(sph(1.6, 0), mg, 0, 3.4, 0)); break;
    case 'arbusto': default: P.push(part(sph(1.0, 0), mg, 0, 0.6, 0, 0, 0, 0, 1.3, 0.8, 1.3)); P.push(part(sph(0.7, 0), lg, 0.5, 0.9, 0.3)); break;
  }
  return merge(P);
}
export const TREE_RADIUS = { ceiba: 0.9, palma: 0.3, coco: 0.3, moriche: 0.3, palma_cera: 0.35, pino: 0.4, cafeto: 0, platano: 0.3, frailejon: 0.3, cactus: 0.35, trupillo: 0.25, arbol_urbano: 0.3, arbusto: 0 };
export const TREE_HEIGHT = { ceiba: 16, palma: 8, coco: 9, moriche: 12, palma_cera: 25, pino: 9, cafeto: 2, platano: 3, frailejon: 2, cactus: 3.5, trupillo: 3, arbol_urbano: 4.5, arbusto: 1.5 };

// ---------------------------------------------------------------------------
// ESTRUCTURAS Y VEHÍCULOS
// ---------------------------------------------------------------------------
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
