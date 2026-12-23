import { buildFoliage } from './foliage.js';
// Generador de niveles 3D por departamento: terreno, agua, vegetación, ciudades,
// monumentos (landmarks), objetivos, puestos enemigos, iluminación y clima.
import * as THREE from 'three';
import { BIOMES, MUNICIPIOS } from './data.js';
import { buildSettlements } from './settlements.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { terrainDetail, noiseNormal, repeatTex } from './textures.js';
import {
  VC_MAT, VC_MAT_DS, part, merge, box, cyl, cone, sph, treeGeometry, TREE_RADIUS, TREE_HEIGHT, rockGeometry,
  makeHouse, makeHut, makeTent, makeStilt, makeCrates, makeSandbags, makeBarrel, makeJeep, makeTruck, makeBoat, makeCow,
} from './models.js';

export const HALF = 150;            // el mapa jugable va de -HALF a +HALF
const GRID = 151, CELL = (HALF * 2) / (GRID - 1);

export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

function makeNoise(r) {
  const P = new Float32Array(256 * 256); for (let i = 0; i < P.length; i++) P[i] = r();
  const v = (x, y) => P[((y & 255) << 8) | (x & 255)];
  const sm = (t) => t * t * (3 - 2 * t);
  const n = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const a = v(xi, yi), b = v(xi + 1, yi), c = v(xi, yi + 1), d = v(xi + 1, yi + 1);
    return (a + (b - a) * xf) * (1 - yf) + (c + (d - c) * xf) * yf; };
  return (x, y) => (n(x, y) * 0.55 + n(x * 2.03, y * 2.03) * 0.28 + n(x * 4.1, y * 4.1) * 0.17) * 2 - 1;
}

const TIME_LIGHT = {
  dia:       { sun: 0xfff2dd, sunI: 1.6, hemiTop: 0xdbe8ff, hemiBot: 0x4a5a3a, hemiI: 1.25, tint: null, elev: 0.9 },
  amanecer:  { sun: 0xffc090, sunI: 1.5, hemiTop: 0xf0c8b0, hemiBot: 0x4a4030, hemiI: 1.0, tint: 0xf0b890, elev: 0.25 },
  atardecer: { sun: 0xff9a60, sunI: 1.5, hemiTop: 0xf0b090, hemiBot: 0x403028, hemiI: 0.95, tint: 0xe89a70, elev: 0.22 },
  noche:     { sun: 0x8090c0, sunI: 0.45, hemiTop: 0x334a77, hemiBot: 0x101418, hemiI: 0.55, tint: 0x0c1424, elev: 0.6 },
};

export function buildLevel(scene, level, quality = 1, renderer = null) {
  const r = rng(hashStr(level.id) + 7);
  const noise = makeNoise(r);
  const B = BIOMES[level.biome];
  const L = level.landmark;
  const urban = !!B.urban;
  const WK = L === 'molinos' ? 'mar' : B.water; // la Guajira tiene mar al oriente
  const W = { level, biome: B, obstacles: [], covers: [], water: -999, waterKind: WK, sites: {}, outposts: [], updaters: [], hazards: [], lights: {} };
  const group = new THREE.Group(); scene.add(group); W.group = group;

  // ------------------------------------------------------------------ alturas
  const flats = []; // {x,z,r,h?}
  const addFlat = (x, z, rad) => flats.push({ x, z, r: rad });
  W.spawn = new THREE.Vector3(0, 0, level.biome === 'isla' ? 76 : 84);
  addFlat(0, W.spawn.z, 12);
  const riverZ = (x) => 30 + Math.sin(x / 27) * 12; // río cruza de este a oeste entre spawn y los puestos
  const lake = { x: -10, z: -30, r: L === 'guatavita' ? 26 : 20 };
  // zonas no aptas para puestos (agua profunda, cañón, mar)
  const unsafe = (x, z, pad = 0) => {
    if ((WK === 'rio' || WK === 'quebrada') && Math.abs(z - riverZ(x)) < 16 + pad) return true;
    if (WK === 'laguna' && Math.hypot(x - lake.x, z - lake.z) < lake.r + 14 + pad) return true;
    if (WK === 'mar' && level.biome !== 'isla' && x > 42 - pad) return true;
    if (level.biome === 'isla' && Math.hypot(x * 0.95, z * 0.9) > 72 - pad) return true;
    if (L === 'chicamocha' && x > 32 - pad) return true;
    return false;
  };
  // Puestos enemigos (outposts)
  const nOut = 4 + Math.floor(r() * 2);
  for (let i = 0; i < nOut; i++) {
    let x, z, ok = false, tries = 0;
    while (!ok && tries++ < 60) {
      x = (r() * 2 - 1) * 70; z = -82 + (i / (nOut - 1)) * 92 + (r() - 0.5) * 10;
      ok = W.outposts.every(o => Math.hypot(o.x - x, o.z - z) > 30) && Math.hypot(x - W.spawn.x, z - W.spawn.z) > 45 && !unsafe(x, z);
    }
    W.outposts.push({ x, z, r: 11 }); addFlat(x, z, 13);
  }
  W.extract = new THREE.Vector3((r() - 0.5) * 60, 0, level.biome === 'isla' ? -78 : -88); addFlat(W.extract.x, W.extract.z, 9);
  W.defend = new THREE.Vector3(0, 0, L === 'pueblo' ? 6 : -10); if (level.obj.type === 'defender') { addFlat(W.defend.x, W.defend.z, 16); W.spawn.set(0, 0, W.defend.z + 20); }

  const hills = B.hills;
  const rawH = (x, z) => {
    let h = noise(x / 55 + 3, z / 55 + 7) * hills + noise(x / 14, z / 14) * Math.min(1.2, hills * 0.08) + 2.0;
    if (urban) h = noise(x / 80, z / 80) * 1.2 + 2;
    // paredes de montaña al borde
    const edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge > 88 && WK !== 'mar') h += (edge - 88) * (hills > 8 ? 2.2 : 0.8);
    // aplanados
    for (const f of flats) { const d = Math.hypot(x - f.x, z - f.z); if (d < f.r + 10) { const t = Math.min(1, Math.max(0, (d - f.r) / 10)); const base = 2 + noise(f.x / 55 + 3, f.z / 55 + 7) * hills * 0.5; h = base + (h - base) * t; } }
    // sin hondonadas inundadas fuera de ríos, lagunas y mar
    if (WK !== 'none' && h < 1.6) h = Math.max(0.6, 1.6 - (1.6 - h) * 0.12);
    // agua
    if (WK === 'rio' || WK === 'quebrada') {
      const wid = WK === 'rio' ? (L === 'rio_amazonas' ? 16 : 9) : 3.5;
      const d = Math.abs(z - riverZ(x));
      if (d < wid + 6) { const t = Math.max(0, (d - wid) / 6); const bed = WK === 'rio' ? -1.05 : -0.6; h = bed + (Math.min(h, 2.4) - bed) * (t * t * (3 - 2 * t)); }
    }
    if (WK === 'laguna') { const d = Math.hypot(x - lake.x, z - lake.z); if (d < lake.r + 8) { const t = Math.max(0, (d - lake.r) / 8); h = -3 + (Math.min(h, 3) + 3) * (t * t); } }
    if (WK === 'mar') {
      if (level.biome === 'isla') { const d = Math.hypot(x * 0.95, z * 0.9); if (d > 84) h = Math.min(h, 2 - (d - 84) * 0.3); }
      else if (x > 55) h = Math.min(h, 2 - (x - 55) * 0.18);
    }
    if (L === 'chicamocha' && x > 45) h -= Math.min(45, (x - 45) * 2.2);
    if (L === 'tatacoa') h += Math.max(0, noise(x / 9, z / 9) - 0.35) * 7;
    return h;
  };
  // zonas planas de monumentos
  const baseC = level.obj.type === 'defender' ? { x: 0, z: -10 } : { x: 0, z: 70 };
  if (L === 'base_militar') addFlat(baseC.x, baseC.z, 22);
  if (L === 'pueblo') addFlat(0, -18, 36);
  ({ finca_quemada: [[-12, 0, 8]], aldea: [[-20, -15, 22]], ciudad_blanca: [[-10, -10, 30]], escuela_palafito: [[0, -26, 8]], hacienda: [[-20, -30, 10]], acordeones: [[20, 0, 9]], campamento: [[0, 80, 14]] }[L] || []).forEach(([x, z, rr]) => addFlat(x, z, rr));
  const Hs = new Float32Array(GRID * GRID);
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) Hs[j * GRID + i] = rawH(-HALF + i * CELL, -HALF + j * CELL);
  W.heightAt = (x, z) => {
    const fx = (x + HALF) / CELL, fz = (z + HALF) / CELL;
    const i = Math.max(0, Math.min(GRID - 2, Math.floor(fx))), j = Math.max(0, Math.min(GRID - 2, Math.floor(fz)));
    const u = Math.min(1, Math.max(0, fx - i)), v = Math.min(1, Math.max(0, fz - j));
    const a = Hs[j * GRID + i], b = Hs[j * GRID + i + 1], c = Hs[(j + 1) * GRID + i], d = Hs[(j + 1) * GRID + i + 1];
    // misma triangulación que PlaneGeometry
    if (u + v <= 1) return a + (b - a) * u + (c - a) * v;
    return d + (c - d) * (1 - u) + (b - d) * (1 - v);
  };
  if (WK !== 'none') W.water = 0;
  W.isDeep = (x, z) => W.heightAt(x, z) < W.water - 1.25 || (L === 'chicamocha' && W.heightAt(x, z) < -6);

  // ------------------------------------------------------------------ terreno
  const tg = new THREE.PlaneGeometry(HALF * 2, HALF * 2, GRID - 1, GRID - 1); tg.rotateX(-Math.PI / 2);
  const pos = tg.attributes.position, cols = new Float32Array(pos.count * 3);
  const g0 = new THREE.Color(B.ground[0]), g1 = new THREE.Color(B.ground[1]), g2 = new THREE.Color(B.ground[2]);
  const sand = new THREE.Color(level.biome === 'pacifico' || level.biome === 'selva' ? 0x6a5a3a : 0xd8c890), tmp = new THREE.Color();
  const redRock = new THREE.Color(L === 'tatacoa' ? 0xb05a30 : L === 'chicamocha' ? 0xb08a50 : 0x8a7a6a);
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k), z = pos.getZ(k); const h = W.heightAt(x, z); pos.setY(k, h);
    const n = noise(x / 9 + 11, z / 9 + 5) * 0.5 + 0.5;
    tmp.copy(g0).lerp(g1, n);
    const slope = Math.abs(W.heightAt(x + 1.5, z) - h) + Math.abs(W.heightAt(x, z + 1.5) - h);
    if (slope > 1.4) tmp.lerp(L === 'tatacoa' || L === 'chicamocha' ? redRock : g2, Math.min(1, (slope - 1.4) * 0.6));
    if (W.water > -100 && h < W.water + 0.8) tmp.lerp(sand, Math.min(1, (W.water + 0.8 - h) * 0.8));
    if ((level.biome === 'paramo' || L === 'nevado') && h > 14) tmp.lerp(new THREE.Color(0xeef2f6), Math.min(1, (h - 14) / 6));
    if (L === 'tatacoa') { tmp.lerp(new THREE.Color(x < 0 ? 0xb8683a : 0x8e8c86), 0.75 + n * 0.2); if (noise(x / 5, z / 5) > 0.2) tmp.lerp(new THREE.Color(x < 0 ? 0xd8a070 : 0xb0aea8), 0.35); }
    if (L === 'chicamocha' && x > 30) tmp.lerp(new THREE.Color(0xb8945a), Math.min(1, (x - 30) / 20));
    if (L === 'cano_cristales' && h < W.water - 0.15) { const q = noise(x / 7, z / 7); tmp.set(q > 0.25 ? 0xc81e3c : q > -0.1 ? 0xe0506a : q > -0.4 ? 0x2a6a30 : 0xd8b040); }
    if (L === 'cocora' || level.biome === 'cafetero') tmp.lerp(new THREE.Color(0x6a9a3c), 0.25);
    cols[k * 3] = tmp.r; cols[k * 3 + 1] = tmp.g; cols[k * 3 + 2] = tmp.b;
  }
  tg.setAttribute('color', new THREE.BufferAttribute(cols, 3)); tg.computeVertexNormals();
  for (let k = 0; k < cols.length; k++) cols[k] = Math.min(1, cols[k] * 1.08); // el detalle oscurece: compensar
  const dKind = level.biome === 'desierto' || level.biome === 'caribe' || level.biome === 'isla' ? 'arena' : urban ? 'asfalto' : level.biome === 'paramo' ? 'roca' : 'pasto';
  const tMat = quality >= 1
    ? new THREE.MeshStandardMaterial({ vertexColors: true, map: repeatTex(terrainDetail(dKind), 55), normalMap: repeatTex(noiseNormal('terreno', 2.2, 6), 40), normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.95, metalness: 0 })
    : new THREE.MeshLambertMaterial({ vertexColors: true, map: repeatTex(terrainDetail(dKind), 55) });
  const terrain = new THREE.Mesh(tg, tMat);
  terrain.receiveShadow = true; group.add(terrain); W.terrain = terrain;
  // anillo exterior (para que no se vea el borde del mundo)
  const ring = new THREE.Mesh(new THREE.RingGeometry(HALF * 1.38, 900, 24, 1), new THREE.MeshLambertMaterial({ color: WK === 'mar' ? 0x2a6a8a : g0.getHex() }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = WK === 'mar' ? -0.2 : 1.5; group.add(ring);
  const ringSq = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2.8, HALF * 2.8), ring.material); ringSq.rotation.x = -Math.PI / 2; ringSq.position.y = WK === 'mar' ? -0.25 : -6; group.add(ringSq);

  // ------------------------------------------------------------------ agua
  if (W.water > -100) {
    let wc = 0x2f6f7a, op = 0.78;
    if (level.biome === 'selva' || level.biome === 'pacifico') wc = 0x5a5a30;
    if (WK === 'mar') wc = level.biome === 'isla' ? 0x22b5c8 : 0x2a8aa8;
    if (L === 'cano_cristales') wc = 0xc0283a;
    if (L === 'guatavita') { wc = 0x10303a; op = 0.9; }
    if (L === 'cano_cristales') { wc = 0x9fd8e8; op = 0.32; }
    if (L === 'cerros_mavecure') { wc = 0x2a1a0a; op = 0.92; }
    if (level.biome === 'pacifico' || L === 'rio_amazonas') { wc = 0x6a5a38; op = 0.9; }
    const wn = repeatTex(noiseNormal('agua', 1.6, 4), 30);
    const wm = quality >= 1 ? new THREE.MeshStandardMaterial({ color: wc, transparent: true, opacity: op, roughness: 0.06, metalness: 0.15, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35) })
      : new THREE.MeshLambertMaterial({ color: wc, transparent: true, opacity: op });
    W.updaters.push((dt, t) => { wn.offset.set(t * 0.012, t * 0.008); });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2.8, HALF * 2.8, 1, 1), wm);
    water.rotation.x = -Math.PI / 2; water.position.y = W.water - 0.15; group.add(water); W.waterMesh = water;
    if (level.biome === 'isla') { // anillos de color del mar de siete colores
      for (const [rad, c] of [[78, 0x5fe0d0], [92, 0x22b5c8], [115, 0x1a7ab0]]) { const m = new THREE.Mesh(new THREE.RingGeometry(rad - 12, rad, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.45 })); m.rotation.x = -Math.PI / 2; m.position.y = W.water - 0.1; group.add(m); }
    }
  }

  // ------------------------------------------------------------------ helpers
  const statics = []; // piezas estáticas combinadas en una sola malla
  const addStatic = (geo, x, z, ry = 0, s = 1, yOff = 0) => { const y = W.heightAt(x, z) + yOff; const g = geo.clone(); const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)); g.applyMatrix4(m); statics.push(g); return y; };
  const addBox = (x, z, hw, hd, h, cover = true) => { const y0 = W.heightAt(x, z); W.obstacles.push({ t: 'b', x, z, hw, hd, h, y0 }); if (cover && h > 0.9) { for (const [dx, dz] of [[hw + 0.7, 0], [-hw - 0.7, 0], [0, hd + 0.7], [0, -hd - 0.7]]) W.covers.push({ x: x + dx, z: z + dz, ox: x, oz: z }); } };
  const addCyl = (x, z, rad, h, cover = false) => { const y0 = W.heightAt(x, z); W.obstacles.push({ t: 'c', x, z, r: rad, h, y0 }); if (cover) for (let a = 0; a < 4; a++) W.covers.push({ x: x + Math.cos(a * 1.57) * (rad + 0.7), z: z + Math.sin(a * 1.57) * (rad + 0.7), ox: x, oz: z }); };
  const blocked = (x, z, rad = 1) => W.obstacles.some(o => o.t === 'c' ? Math.hypot(o.x - x, o.z - z) < o.r + rad : Math.abs(o.x - x) < o.hw + rad && Math.abs(o.z - z) < o.hd + rad);
  const nearFlat = (x, z, pad = 0) => flats.some(f => Math.hypot(f.x - x, f.z - z) < f.r + pad);
  W.blocked = blocked;
  W.freeSpot = (cx, cz, spread, rad = 1) => { for (let t = 0; t < 40; t++) { const x = cx + (r() * 2 - 1) * spread, z = cz + (r() * 2 - 1) * spread; if (Math.abs(x) < HALF - 6 && Math.abs(z) < HALF - 6 && !blocked(x, z, rad) && !W.isDeep(x, z)) return new THREE.Vector3(x, W.heightAt(x, z), z); } return new THREE.Vector3(cx, W.heightAt(cx, cz), cz); };

  // ------------------------------------------------------------------ ciudad
  const wallColors = urban ? (L === 'murallas' || L === 'carnaval' ? [0xe8c040, 0x40a0c0, 0xe07050, 0xf0e0c0, 0x80c070] : L === 'metrocable' ? [0xa05030, 0xb06040, 0xc09070, 0x9a4a30] : [0x8a8a88, 0x9a9690, 0x7a7a80, 0xb0a898, 0x6a7078]) : [];
  const streets = [];
  if (urban) {
    const tall = L === 'monserrate' ? 1.8 : L === 'metrocable' ? 0.5 : 1;
    for (let bx = -84; bx <= 84; bx += 28) for (let bz = -84; bz <= 84; bz += 28) {
      if (Math.hypot(bx - W.spawn.x, bz - W.spawn.z) < 20) continue;
      if (W.outposts.some(o => Math.hypot(o.x - bx, o.z - bz) < 16)) continue;
      if (Math.hypot(bx - W.extract.x, bz - W.extract.z) < 14) continue;
      if (r() < 0.12) continue; // plazas
      const nb = 1 + Math.floor(r() * 3);
      for (let k = 0; k < nb; k++) {
        const w = 7 + r() * 8, d = 7 + r() * 8, h = (4 + r() * (L === 'monserrate' ? 26 : 14)) * tall;
        const x = bx + (r() - 0.5) * (20 - w) , z = bz + (r() - 0.5) * (20 - d);
        if (blocked(x, z, Math.max(w, d) / 2 + 1)) continue;
        const wall = wallColors[Math.floor(r() * wallColors.length)];
        addStatic(makeHouse(w, d, h, wall, 0x7a3a2a, { flat: h > 7 || r() < 0.5, lit: level.time === 'noche', balcony: L === 'murallas' && r() < 0.6 }), x, z, 0);
        addBox(x, z, w / 2, d / 2, h);
      }
    }
    // calles (franjas oscuras)
    const sg = [];
    for (let s = -98; s <= 98; s += 28) { sg.push(part(box(200, 0.05, 6), 0x2e2e30, 0, 0, s + 14)); sg.push(part(box(6, 0.05, 200), 0x2e2e30, s + 14, 0, 0)); }
    const sm = new THREE.Mesh(merge(sg), VC_MAT); sm.position.y = 2.06; group.add(sm); streets.push(sm);
    // carros estacionados como cobertura
    for (let i = 0; i < 18; i++) { const p = W.freeSpot((r() - 0.5) * 170, (r() - 0.5) * 170, 2, 3); if (nearFlat(p.x, p.z, -6)) continue; const ry = r() < 0.5 ? 0 : Math.PI / 2; addStatic(makeJeep([0xb02020, 0x2050a0, 0xe0e0e0, 0x202020, 0xe0c020][i % 5]), p.x, p.z, ry); ry ? addBox(p.x, p.z, 2.1, 1.1, 2.2) : addBox(p.x, p.z, 1.1, 2.1, 2.2); }
    // faroles
    if (level.time === 'noche' || level.time === 'atardecer') for (let i = 0; i < 26; i++) { const x = -84 + (i % 7) * 28 + 4, z = -84 + Math.floor(i / 7) * 28 * 1.6 + 4; addStatic(merge([part(cyl(0.08, 0.1, 5), 0x333333, 0, 2.5, 0), part(sph(0.3, 0), 0xffe0a0, 0, 5.1, 0)]), x, z); }
  }

  // ------------------------------------------------------------------ landmarks
  const lm = (fn) => fn();
  const bigBack = (geo, x, z, s = 1, y = null) => { const g = geo.clone(); g.applyMatrix4(new THREE.Matrix4().makeScale(s, s, s)); g.translate(x, y ?? 0, z); statics.push(g); };
  switch (L) {
    case 'campamento': lm(() => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = Math.cos(a) * 9, z = 80 + Math.sin(a) * 7; addStatic(makeTent(), x, z, a); addBox(x, z, 1.6, 1.6, 2); } addStatic(merge([part(cyl(0.6, 0.8, 0.3), 0x333333, 0, 0.15, 0), part(cone(0.4, 0.9), 0xff7a20, 0, 0.6, 0)]), 0, 78); }); break;
    case 'finca_quemada': lm(() => { const x = -12, z = 0; addFlat(x, z, 6); const P = []; for (const [dx, dz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) P.push(part(box(0.4, 3.5, 0.4), 0x1a1612, dx, 1.75, dz)); P.push(part(box(8.4, 0.4, 0.4), 0x1a1612, 0, 3.4, -3)); P.push(part(box(0.4, 0.4, 6.4), 0x1a1612, -4, 3.4, 0)); P.push(part(box(8, 0.2, 6), 0x2a2420, 0, 0.1, 0)); P.push(part(box(3, 1.2, 0.3), 0x3a3430, 2, 0.6, 3)); addStatic(merge(P), x, z); addBox(x + 2, z + 3, 1.5, 0.3, 1.2); }); break;
    case 'aldea': lm(() => { for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, x = -20 + Math.cos(a) * 16, z = -15 + Math.sin(a) * 16; addStatic(makeHut(3.2, 3, 0xa08a60, 0xc0a870), x, z, -a - Math.PI / 2); addCyl(x, z, 3.2, 5, true); } }); break;
    case 'rio_amazonas': case 'rio_frontera': lm(() => { for (let i = 0; i < 6; i++) { const x = -70 + i * 28; const z = riverZ(x); const g = makeBoat(i % 2 ? 0x7a5a3a : 0x3a5a7a); const m = new THREE.Mesh(g, VC_MAT); m.position.set(x, -0.1, z + (r() - 0.5) * 6); m.rotation.y = Math.PI / 2 + r() * 0.4; group.add(m); } if (L === 'rio_frontera') { const P = [part(box(5, 0.6, 34), 0x8a8a80, 0, 3, 0)]; for (const sz of [-12, 0, 12]) P.push(part(box(1, 4, 1), 0x7a7a70, 0, 1, sz)); P.push(part(box(0.2, 1, 34), 0xc0c0b0, -2.4, 3.8, 0), part(box(0.2, 1, 34), 0xc0c0b0, 2.4, 3.8, 0)); bigBack(merge(P), 20, riverZ(20), 1, 0); } }); break;
    case 'cerros_mavecure': case 'tuparro': lm(() => { const n = L === 'tuparro' ? 6 : 3; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (L === 'tuparro' ? 30 : 55) + (r() - 0.5) * 10, z = L === 'tuparro' ? -40 + r() * 40 : -150 - r() * 20; const s = L === 'tuparro' ? 6 + r() * 5 : 40 + i * 15; bigBack(merge([part(sph(1, 2), 0x3a3634, 0, 0, 0, 0, 0, 0, 1, 1.4, 1)]), x, z, s, W.heightAt(Math.max(-95, Math.min(95, x)), Math.max(-95, Math.min(95, z))) - 1); if (L === 'tuparro') addCyl(x, z, s * 0.95, s * 1.3, true); } }); break;
    case 'volcan': case 'nevado': case 'sierra_nevada': lm(() => { const snowy = L !== 'volcan'; bigBack(merge([part(cone(1, 1, 12), 0x5a5048, 0, 0.5, 0), part(cone(0.42, 0.42, 12), snowy ? 0xf0f4f8 : 0x4a4440, 0, 0.79, 0)]), -60, -260, 180); if (L === 'volcan') { const smoke = new THREE.Mesh(sph(1, 1), new THREE.MeshLambertMaterial({ color: 0x8a8a8a, transparent: true, opacity: 0.5 })); smoke.position.set(-60, 190, -260); smoke.scale.set(30, 18, 30); group.add(smoke); W.updaters.push((dt, t) => { smoke.scale.y = 18 + Math.sin(t * 0.3) * 3; }); } if (L === 'sierra_nevada') { for (let i = 0; i < 5; i++) { const x = -30 + i * 6, z = -40 - i * 5; addStatic(merge([part(cyl(5 - i * 0.5, 5.2 - i * 0.5, 0.8, 14), 0x7a7a6a, 0, 0.4, 0)]), x, z); } } }); break;
    case 'ciudad_blanca': lm(() => { for (let i = 0; i < 10; i++) { const x = -40 + (i % 5) * 20, z = -30 + Math.floor(i / 5) * 26; if (blocked(x, z, 6)) continue; addStatic(makeHouse(10, 8, 6, 0xf4f2ea, 0xa04a30, { balcony: true }), x, z); addBox(x, z, 5, 4, 6); } addStatic(merge([part(box(8, 10, 12), 0xf4f2ea, 0, 5, 0), part(box(4, 18, 4), 0xf4f2ea, 0, 9, -6), part(cone(2.8, 4, 4), 0xa04a30, 0, 20, -6, 0, Math.PI / 4)]), -10, -10); addBox(-10, -10, 4, 6, 10); addBox(-10, -16, 2, 2, 18); }); break;
    case 'bodegas': lm(() => { for (let i = 0; i < 5; i++) { const x = -60 + i * 30, z = -50 + (i % 2) * 30; if (blocked(x, z, 8)) continue; addStatic(makeHouse(16, 12, 7, 0x7a7a70, 0x6a6a6a, { flat: true, lit: true }), x, z); addBox(x, z, 8, 6, 7); } }); break;
    case 'escuela_palafito': lm(() => { for (let i = 0; i < 8; i++) { const x = -50 + i * 14, z = riverZ(-50 + i * 14) + (i % 2 ? 12 : -12); addStatic(makeStilt(7, 6, [0x3a8ac0, 0xe0a030, 0x40a060, 0xc04040][i % 4]), x, z); addBox(x, z, 3.5, 3, 6); } addStatic(makeStilt(10, 8, 0xf0f0f0, 0x6a6a6a), 0, -26); addBox(0, -26, 5, 4, 6); }); break;
    case 'tatacoa': lm(() => { for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 180, z = (r() - 0.5) * 180; if (nearFlat(x, z, 6) || blocked(x, z, 3)) continue; const red = x < 0, hh = 3 + r() * 7, rr = 1.2 + r() * 2.2; const P = []; for (let k = 0; k < 4; k++) P.push(part(cyl(rr * (1 - k * 0.18), rr * (1.05 - k * 0.15), hh / 4, 7), (k % 2 ? (red ? 0xc07848 : 0x9a9894) : (red ? 0xa85a32 : 0x7e7c78)), 0, hh / 8 + k * hh / 4, 0)); P.push(part(cone(rr * 0.5, hh * 0.25, 7), red ? 0xb8683a : 0x8a8884, 0, hh + hh * 0.12, 0)); addStatic(merge(P), x, z, r() * 3); addCyl(x, z, rr, hh, true); } }); break;
    case 'antenas': lm(() => { /* las antenas son objetivos de sabotaje */ }); break;
    case 'cocora': break;
    case 'viaducto': case 'puente_frontera': lm(() => { const P = [part(box(200, 1.2, 10), 0x9a9a98, 0, 18, 0)]; for (const sx of [-40, 40]) { P.push(part(box(2, 44, 2), 0xd0d0d0, sx, 22, -5.5), part(box(2, 44, 2), 0xd0d0d0, sx, 22, 5.5)); for (let k = 0; k < 8; k++) { P.push(part(box(0.12, 26, 0.12), 0xe0e0e0, sx + (k - 3.5) * 5, 30, 0, 0, 0, (k - 3.5) * 0.18)); } } bigBack(merge(P), 0, -40, 1, 0); for (const sx of [-40, 40]) addBox(sx, -40, 1.5, 6.5, 40); }); break;
    case 'metrocable': lm(() => { for (let i = 0; i < 70; i++) { const x = -95 + r() * 190, z = -150 - r() * 40; bigBack(makeHouse(4 + r() * 3, 4, 3 + r() * 3, [0xa05030, 0xb06040, 0xc09070, 0x3a7ac0, 0xe0c040][i % 5], 0x6a3a2a, { flat: true, lit: true }), x, z, 1, 10 + (z + 150) * -0.9 + r() * 4); } const cable = new THREE.Mesh(merge([part(box(0.08, 0.08, 260), 0x111111, 0, 0, 0)]), VC_MAT); cable.position.set(30, 30, -60); cable.rotation.x = -0.18; group.add(cable); const cabins = []; for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(merge([part(box(2, 2, 2), 0xe0e0e0, 0, -1.4, 0), part(box(2.05, 0.8, 1.6), 0x223344, 0, -1.1, 0), part(box(0.1, 1.2, 0.1), 0x111111, 0, -0.2, 0)]), VC_MAT); group.add(c); cabins.push(c); } W.updaters.push((dt, t) => cabins.forEach((c, k) => { const u = ((t * 0.02 + k / 6) % 1) * 2 - 1; c.position.set(30, 30 + Math.sin(0.18) * u * 130, -60 - Math.cos(0.18) * u * 130); })); }); break;
    case 'hacienda': lm(() => { addStatic(makeHouse(16, 10, 5, 0xf0e8d8, 0xa04a30, { balcony: true }), -20, -30); addBox(-20, -30, 8, 5, 5); const P = []; for (let i = 0; i < 20; i++) P.push(part(box(0.15, 1.3, 0.15), 0x5a4030, i * 2, 0.65, 0)); P.push(part(box(40, 0.1, 0.1), 0x5a4030, 19, 1.1, 0), part(box(40, 0.1, 0.1), 0x5a4030, 19, 0.6, 0)); addStatic(merge(P), 5, -50); }); break;
    case 'cano_cristales': lm(() => { for (let i = 0; i < 40; i++) { const x = -90 + i * 4.5 + r() * 2, z = riverZ(x) + (r() - 0.5) * 14; addStatic(merge([part(sph(0.5 + r() * 0.9, 0), 0x4a4a46, 0, 0.1, 0, 0, 0, 0, 1.4, 0.45, 1.1)]), x, z, r() * 3); } }); break;
    case 'pozos': lm(() => { for (let i = 0; i < 4; i++) { const x = -60 + i * 38, z = -60 + (i % 2) * 30; if (blocked(x, z, 4)) continue; const base = new THREE.Mesh(merge([part(box(1, 4, 1), 0x404040, 0, 2, 0), part(box(3, 0.6, 2), 0x404040, 0, 0.3, 1.5)]), VC_MAT); const y0 = W.heightAt(x, z); base.position.set(x, y0, z); group.add(base); const beam = new THREE.Mesh(merge([part(box(0.5, 0.5, 6), 0xd0a020, 0, 0, 0), part(box(1.2, 1.4, 0.6), 0xd0a020, 0, -0.5, -3)]), VC_MAT); beam.position.set(x, y0 + 4.2, z); group.add(beam); W.updaters.push((dt, t) => { beam.rotation.x = Math.sin(t * 1.2 + i) * 0.3; }); addBox(x, z, 1.5, 2, 4); } }); break;
    case 'murallas': lm(() => { const P = []; P.push(part(box(200, 7, 5), 0xc2a26a, 0, 3.5, 0)); for (let i = -40; i <= 40; i++) P.push(part(box(1.4, 1, 5.2), 0xb0905a, i * 2.5, 7.4, 0)); for (let i = -4; i <= 4; i++) P.push(part(box(7, 9, 7), 0xb8985e, i * 22, 4.5, 0), part(cyl(0.6, 0.6, 1.6, 8), 0xb0905a, i * 22 + 3, 9.5, 3)); P.push(part(box(8, 16, 6), 0xe8c040, 0, 8, 4), part(box(4, 6, 0.2), 0x3a2a1a, 0, 3, 7.05), part(cyl(1.4, 1.4, 0.2, 16), 0xf4f4f4, 0, 13, 7.1, Math.PI / 2), part(cone(3.5, 4, 4), 0x9a3a2a, 0, 18, 4, 0, Math.PI / 4)); addBox(0, -92, 4, 3, 16); for (let k = 0; k < 16; k++) { const cx = -80 + k * 10.5, cz = -84 + (k % 2) * 9; const c = [0xe8b040, 0x4aa0c8, 0xe06a50, 0xf2e6c8, 0x8ac070, 0xd85a8a][k % 6]; addBox(cx, cz, 4.5, 3.5, 7); P.push(part(box(9, 7, 7), c, cx, 3.5, cz - (-96)), part(box(6, 0.2, 1.2), 0x5a3218, cx, 4.2, cz - (-96) + 4), part(box(6, 1, 0.1), 0x5a3218, cx, 4.8, cz - (-96) + 4.55), part(sph(0.9, 0), 0xd0307a, cx + 3, 5, cz - (-96) + 4)); } bigBack(merge(P), 0, -96, 1, W.heightAt(0, -95)); W.obstacles.push({ t: 'b', x: 0, z: -96, hw: 100, hd: 2.5, h: 7, y0: W.heightAt(0, -95) }); }); break;
    case 'carnaval': lm(() => { const flags = []; const fc = [0xe02020, 0xe0c020, 0x20a040, 0x2040e0, 0xe020c0, 0xff8020]; for (let s = -84; s <= 84; s += 28) for (let k = 0; k < 40; k++) flags.push(part(cone(0.35, 0.6, 3), fc[k % 6], -90 + k * 4.6, 0, s + 14, Math.PI, 0, 0)); const fm = new THREE.Mesh(merge(flags), VC_MAT_DS); fm.position.y = 9; group.add(fm); }); break;
    case 'acordeones': lm(() => { addStatic(merge([part(box(14, 1.2, 8), 0x6a4a2a, 0, 0.6, 0), part(box(14, 6, 0.3), 0x2a2a2a, 0, 4, -3.8), part(box(0.3, 7, 0.3), 0x333333, -6.8, 3.5, 3.8), part(box(0.3, 7, 0.3), 0x333333, 6.8, 3.5, 3.8), part(box(14, 0.4, 8), 0xe0c020, 0, 7, 0)]), 20, 0); addBox(20, 0, 7, 4, 1.2); }); break;
    case 'molinos': lm(() => { bigBack(merge([part(cone(1, 1, 10), 0xc08048, 0, 0.5, 0), part(cyl(0.02, 0.02, 0.06, 6), 0xf4f4f4, 0, 1.02, 0)]), 85, -60, 30, 0); for (let i = 0; i < 7; i++) { const x = -150 + i * 50, z = -150 + (i % 2) * 20; const tower = new THREE.Mesh(merge([part(cyl(0.8, 1.4, 40, 8), 0xf0f0f0, 0, 20, 0), part(box(2, 2, 4), 0xf0f0f0, 0, 40, 0)]), VC_MAT); tower.position.set(x, 0, z); group.add(tower); const blades = new THREE.Mesh(merge([0, 1, 2].map(k => part(box(1.2, 18, 0.2), 0xf8f8f8, Math.sin(k * 2.094) * 9, Math.cos(k * 2.094) * 9, 0, 0, 0, -k * 2.094))), VC_MAT); blades.position.set(x, 40, z - 2.2); group.add(blades); W.updaters.push((dt) => { blades.rotation.z += dt * 0.9; }); } }); break;
    case 'mar_siete_colores': lm(() => { const y = new THREE.Mesh(merge([part(box(5, 2, 16), 0xf8f8f8, 0, 1, 0), part(box(4, 1.6, 7), 0xf0f0f0, 0, 2.8, 1), part(box(4.1, 0.6, 7.1), 0x223344, 0, 2.9, 1), part(cone(2.5, 4, 4), 0xf8f8f8, 0, 1, -9.5, -Math.PI / 2, Math.PI / 4, 0, 1, 1, 0.6)]), VC_MAT); y.position.set(78, -0.3, -20); y.rotation.y = 0.4; group.add(y); W.updaters.push((dt, t) => { y.position.y = -0.3 + Math.sin(t) * 0.15; }); }); break;
    case 'chicamocha': break;
    case 'puente_boyaca': lm(() => { const P = [part(box(4, 0.6, 12), 0x8a8478, 0, 1.6, 0)]; for (let i = -2; i <= 2; i++) P.push(part(box(0.3, 0.8, 0.3), 0x8a8478, 1.9, 2.3, i * 2.5), part(box(0.3, 0.8, 0.3), 0x8a8478, -1.9, 2.3, i * 2.5)); addStatic(merge(P), 0, riverZ(0)); addStatic(merge([part(box(3, 4, 3), 0xd8d0c0, 0, 2, 0), part(cyl(0.5, 0.6, 8), 0xd8d0c0, 0, 8, 0), part(sph(0.9, 0), 0xc0a030, 0, 12.6, 0)]), 14, riverZ(14) - 14); addBox(14, riverZ(14) - 14, 1.5, 1.5, 12); }); break;
    case 'guatavita': break;
    case 'monserrate': lm(() => { bigBack(merge([part(cone(1, 1, 12), 0x2e4a2a, 0, 0.5, 0)]), 30, -250, 170); bigBack(merge([part(cone(1, 1, 10), 0x34502e, 0, 0.5, 0)]), -120, -260, 140); bigBack(merge([part(box(8, 6, 14), 0xf4f4f4, 0, 3, 0), part(box(3.5, 12, 3.5), 0xf4f4f4, -2.5, 6, -6), part(box(3.5, 12, 3.5), 0xf4f4f4, 2.5, 6, -6), part(cone(2.5, 3, 4), 0x9a3a2a, 0, 7.5, 0, 0, Math.PI / 4)]), 30, -250, 1.4, 168); const cab = new THREE.Mesh(merge([part(box(0.06, 0.06, 190), 0x111111, 0, 0, 0)]), VC_MAT); cab.position.set(30, 85, -160); cab.rotation.x = -0.82; group.add(cab); }); break;
    case 'trocha': lm(() => { const sg = []; for (let z = -90; z < 90; z += 4) { const x = Math.sin(z / 30) * 25; sg.push(part(box(5, 0.05, 4.2), 0x6a5030, x, 0, z)); } const tm = new THREE.Mesh(merge(sg), VC_MAT); group.add(tm); tm.geometry.attributes.position && (() => { const p = tm.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, W.heightAt(p.getX(k), p.getZ(k)) + 0.06); p.needsUpdate = true; })(); addStatic(makeTruck(0x3a4a2a), 25 * Math.sin(-20 / 30), -20, 0); addBox(25 * Math.sin(-20 / 30), -20, 1.3, 4, 3); addStatic(makeJeep(0x3a4a2a), 25 * Math.sin(-35 / 30), -35, 0); addBox(25 * Math.sin(-35 / 30), -35, 1.1, 2.1, 2.2); }); break;
    case 'sabana': break;
    case 'base_militar': lm(() => {
      const bx = baseC.x, bz = baseC.z, R = 17;
      for (let a = 0; a < Math.PI * 2; a += 0.32) { if (Math.abs(Math.sin(a)) > 0.92) continue; const x = bx + Math.cos(a) * R, z = bz + Math.sin(a) * R; addStatic(makeSandbags(), x, z, -a + Math.PI / 2); addCyl(x, z, 1.2, 1.1, true); }
      for (const [dx, dz] of [[-R + 2, -R + 4], [R - 2, R - 4]]) { const P = [part(box(0.3, 6, 0.3), 0x5a4030, -1.2, 3, -1.2), part(box(0.3, 6, 0.3), 0x5a4030, 1.2, 3, -1.2), part(box(0.3, 6, 0.3), 0x5a4030, -1.2, 3, 1.2), part(box(0.3, 6, 0.3), 0x5a4030, 1.2, 3, 1.2), part(box(3, 0.3, 3), 0x6a5030, 0, 6, 0), part(box(3, 1.2, 0.2), 0x8a8a5a, 0, 6.8, 1.4), part(box(3, 1.2, 0.2), 0x8a8a5a, 0, 6.8, -1.4), part(cone(2.4, 1.2, 4), 0x4a4a3a, 0, 8, 0, 0, Math.PI / 4, 0)]; addStatic(merge(P), bx + dx, bz + dz); addBox(bx + dx, bz + dz, 1.4, 1.4, 6); }
      for (const dx of [-7, 7]) { addStatic(makeHouse(9, 5, 3, 0x6a6a52, 0x4a5a3a, { flat: true }), bx + dx, bz + 4); addBox(bx + dx, bz + 4, 4.5, 2.5, 3); }
      addStatic(merge([part(box(0.15, 8, 0.15), 0xaaaaaa, 0, 4, 0), part(box(1.2, 0.8, 0.02), 0xf0d020, 0.6, 7.4, 0), part(box(1.2, 0.4, 0.02), 0x2050c0, 0.6, 6.8, 0), part(box(1.2, 0.4, 0.02), 0xd02020, 0.6, 6.4, 0)]), bx, bz - 6);
      if (level.antenas) for (const dx of [-5, 5]) { addStatic(merge([part(box(1, 16, 1), 0xb0b0b0, 0, 8, 0), part(box(0.2, 3, 0.2), 0xd02020, 0, 17.5, 0), part(cyl(1.2, 1.2, 0.2, 10), 0xd0d0d0, 0.8, 12, 0, 0, 0, Math.PI / 2)]), bx + dx, bz - 12); addBox(bx + dx, bz - 12, 0.7, 0.7, 16); }
    }); break;
    case 'pueblo': lm(() => {
      const stilt = level.biome === 'pacifico';
      const cols = [0x3a8ac0, 0xe0a030, 0x40a060, 0xc04040, 0xf0e0c0, 0x8a5ac0];
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2 + r() * 0.2, d = 14 + (i % 3) * 7, x = Math.cos(a) * d, z = -18 + Math.sin(a) * d;
        if (blocked(x, z, 4) || (level.obj.type === 'defender' && Math.hypot(x - W.defend.x, z - W.defend.z) < 13)) continue;
        if (stilt) { addStatic(makeStilt(6, 5, cols[i % 6]), x, z, -a); addBox(x, z, 3, 3, 6); }
        else { addStatic(makeHouse(6, 5, 3.2, cols[i % 6], 0x8a3a2a, {}), x, z, 0); addBox(x, z, 3, 2.5, 3.2); }
      }
      addStatic(merge([part(box(7, 6, 11), 0xf2f0e8, 0, 3, 0), part(box(3, 13, 3), 0xf2f0e8, 0, 6.5, -6), part(cone(2.2, 3, 4), 0x7a3a2a, 0, 14.5, -6, 0, Math.PI / 4), part(box(0.2, 1.4, 0.2), 0x222222, 0, 16.6, -6), part(box(0.9, 0.2, 0.2), 0x222222, 0, 16.6, -6), part(box(1.6, 2.6, 0.1), 0x5a3a20, 0, 1.3, 5.52)]), 0, -18); addBox(0, -18, 3.5, 5.5, 6); addBox(0, -24, 1.5, 1.5, 13);
      if (level.obj.type === 'defender') { addStatic(makeHouse(9, 7, 4, 0x3d5a3d, 0x2a2a2a, { flat: true }), 0, -2); addBox(0, -2, 4.5, 3.5, 4); for (const dx of [-6, 6]) { addStatic(makeSandbags(), dx, 4, 0); addBox(dx, 4, 1.8, 0.4, 1.1); } }
    }); break;
  }

  // ------------------------------------------------------------------ puestos (cobertura)
  const tentCol = { FuerzaNacional: 0x3a4a3a, Halcones: 0x4a4a4a, CartelDelNorte: 0x6a5a40, FrenteAmazonico: 0x3a4a2a }[(level.e || [])[0]] || 0x4a4a3a;
  for (const o of W.outposts) {
    const k = 3 + Math.floor(r() * 3);
    for (let i = 0; i < k; i++) {
      const a = r() * Math.PI * 2, d = 4 + r() * 6, x = o.x + Math.cos(a) * d, z = o.z + Math.sin(a) * d;
      if (blocked(x, z, 1.8)) continue;
      const t = r();
      if (t < 0.35) { addStatic(makeSandbags(), x, z, a + Math.PI / 2); addBox(x, z, 1.8, 1.8, 1.1); }
      else if (t < 0.6) { addStatic(makeCrates(), x, z, a); addBox(x + 0.6, z, 1.4, 1.0, 2.2); }
      else if (t < 0.8 && !urban) { addStatic(makeTent(tentCol), x, z, a); addBox(x, z, 1.5, 1.5, 2.1); }
      else { addStatic(makeBarrel([0x3a5a3a, 0x8a2a2a, 0x2a4a8a][i % 3]), x, z); addCyl(x, z, 0.4, 1); }
    }
    if (!urban && r() < 0.6) { const x = o.x + 8, z = o.z - 4; if (!blocked(x, z, 3)) { addStatic(makeJeep(tentCol), x, z, r() * 3); addBox(x, z, 1.8, 1.8, 2.2); } }
  }

  // ------------------------------------------------------------------ caseríos, fincas y campamentos
  { const code = (level.id || '').split('_')[0]; const M = MUNICIPIOS[code]; buildSettlements({ W, level, group, r, addStatic, addBox, addCyl, blocked, HALF, municipio: M ? M[0] : null, memoria: M ? M[1] : null, dept: level.dept || '' }); }
  // ------------------------------------------------------------------ vegetación instanciada
  // vegetación realista (selva, Andes, costa): reemplaza a los árboles de bloques
  const FOL = !urban && ['selva', 'pacifico', 'andes', 'cafetero', 'caribe', 'llanos', 'isla'].includes(level.biome);
  const KEEP = new Set(['palma_cera', 'guadua', 'cactus', 'trupillo', 'frailejon', 'arbol_urbano']);
  const kinds = FOL ? B.treeKinds.filter(k => KEEP.has(k)) : B.treeKinds;
  const treeCount = kinds.length ? Math.round(B.trees * (quality >= 1 ? 1 : 0.6) * (FOL ? 0.6 : 1) * (HALF / 100) ** 2) : 0;
  const perKind = {};
  for (let i = 0; i < treeCount; i++) {
    let kind = kinds[Math.floor(r() * kinds.length)];
    if (L === 'cocora' && r() < 0.75) kind = 'palma_cera';
    const x = (r() * 2 - 1) * (HALF + 18), z = (r() * 2 - 1) * (HALF + 18);
    const inside = Math.abs(x) < HALF - 2 && Math.abs(z) < HALF - 2;
    if (inside && (nearFlat(x, z, 2) || blocked(x, z, 1.5))) continue;
    const h = W.heightAt(Math.max(-HALF, Math.min(HALF, x)), Math.max(-HALF, Math.min(HALF, z)));
    if (W.water > -100 && h < W.water + 0.3) continue;
    if (urban && inside && Math.abs(((x + 98) % 28) - 14) > 4 && Math.abs(((z + 98) % 28) - 14) > 4) continue; // árboles solo junto a calles
    const s = 0.7 + r() * 0.6;
    (perKind[kind] ||= []).push({ x, z, y: h, s, ry: r() * Math.PI * 2 });
    const tr = TREE_RADIUS[kind] * s;
    if (inside && tr > 0) addCyl(x, z, tr, TREE_HEIGHT[kind] * s, tr > 0.5);
  }
  // rocas
  const rocks = [];
  for (let i = 0; i < Math.round((level.biome === 'desierto' || level.biome === 'paramo' || level.biome === 'andes' ? 60 : 25) * (HALF / 100) ** 2); i++) {
    const x = (r() * 2 - 1) * (HALF - 5), z = (r() * 2 - 1) * (HALF - 5);
    if (nearFlat(x, z, 3) || blocked(x, z, 2) || W.isDeep(x, z)) continue;
    const s = 0.8 + r() * 1.8; rocks.push({ x, z, y: W.heightAt(x, z) - 0.2, s, ry: r() * 6 }); addCyl(x, z, s * 1.0, s * 1.4, s > 1.4);
  }
  perKind.__rock = rocks;
  if (FOL) { const fol = buildFoliage(group, W, level, quality, { half: HALF, place: (x, z, rad) => !nearFlat(x, z, 1.5) && !blocked(x, z, rad + 0.6) && !W.isDeep(x, z), addCyl }); if (fol) W.updaters.push((dt, t) => { fol.wind.value = t; }); }
  const dummy = new THREE.Object3D();
  for (const [kind, arr] of Object.entries(perKind)) {
    if (!arr.length) continue;
    const geo = kind === '__rock' ? rockGeometry(1) : treeGeometry(kind);
    const im = new THREE.InstancedMesh(geo, VC_MAT, arr.length);
    arr.forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.ry, 0); dummy.scale.setScalar(t.s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.castShadow = quality >= 1; im.receiveShadow = false; group.add(im);
  }

  // pasto con viento (instanciado)
  {
    const dens = { selva: 0.8, pacifico: 0.8, andes: 0.9, cafetero: 1, paramo: 0.8, llanos: 1.2, caribe: 0.45, desierto: 0.2, ciudad: 0.12, isla: 0.35 }[level.biome] ?? 0.6;
    const N = Math.round((quality >= 1 ? 15000 : 4500) * dens * (HALF / 100) ** 1.5);
    const gp = [];
    for (let b = 0; b < 3; b++) { const g = new THREE.PlaneGeometry(0.07, 0.55, 1, 3); g.translate(0, 0.275, 0); const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i); pa.setX(i, pa.getX(i) * (1 - y / 0.6)); pa.setZ(i, (y / 0.55) ** 2 * 0.08); } g.rotateY(b * Math.PI / 3 + 0.3); g.translate((b - 1) * 0.04, 0, (b % 2) * 0.04); gp.push(g); }
    const gg = merge(gp.map(g => { const c = new Float32Array(g.attributes.position.count * 3); const base = new THREE.Color(B.grass).multiplyScalar(0.45), tip = new THREE.Color(B.grass).multiplyScalar(level.biome === 'desierto' || level.biome === 'caribe' ? 1.2 : 1.0); for (let i = 0; i < g.attributes.position.count; i++) { const t = g.attributes.position.getY(i) / 0.55; const cc = base.clone().lerp(tip, t); c.set([cc.r, cc.g, cc.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const uv = new Float32Array(g.attributes.position.count * 2).fill(0.85); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.deleteAttribute('normal'); g.computeVertexNormals(); return g.index ? g.toNonIndexed() : g; }));
    const gMat = quality >= 1 ? new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const gt = { value: 0 };
    gMat.onBeforeCompile = (sh) => { sh.uniforms.uTime = gt; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 wpI = instanceMatrix * vec4(0.0,0.0,0.0,1.0);\n#else\nvec4 wpI = vec4(0.0);\n#endif\nfloat kW = max(0.0, position.y) * 1.6;\ntransformed.x += sin(uTime * 1.8 + wpI.x * 0.35 + wpI.z * 0.21) * 0.07 * kW;\ntransformed.z += cos(uTime * 1.4 + wpI.z * 0.31) * 0.05 * kW;'); };
    const im = new THREE.InstancedMesh(gg, gMat, N); let n = 0; const d = new THREE.Object3D(); const tc = new THREE.Color();
    for (let i = 0; i < N * 2 && n < N; i++) {
      const x = (r() * 2 - 1) * (HALF - 2), z = (r() * 2 - 1) * (HALF - 2); const h = W.heightAt(x, z);
      if (W.water > -100 && h < W.water + 0.15) continue;
      if (Math.abs(W.heightAt(x + 1, z) - h) + Math.abs(W.heightAt(x, z + 1) - h) > 1.3) continue;
      if (urban && Math.abs(((x + 98) % 28) - 14) > 4 && Math.abs(((z + 98) % 28) - 14) > 4 && r() < 0.8) continue;
      if (blocked(x, z, 0.2)) continue;
      d.position.set(x, h - 0.02, z); d.rotation.set(0, r() * 6.28, 0); const sc = (0.6 + r() * 0.8) * (level.biome === 'llanos' ? 1.5 : level.biome === 'selva' || level.biome === 'pacifico' ? 1.25 : 1); d.scale.set(sc, sc * (0.8 + r() * 0.6), sc); d.updateMatrix(); im.setMatrixAt(n, d.matrix);
      tc.setHSL(0, 0, 0.82 + r() * 0.36); im.setColorAt(n, tc); n++;
    }
    im.count = n; im.receiveShadow = quality >= 1; group.add(im);
    W.updaters.push((dt, t) => { gt.value = t; });
  }
  // ganado cebú en llanos y sabanas
  if (level.biome === 'llanos' || L === 'sabana' || L === 'hacienda') {
    for (let i = 0; i < 16; i++) { const p = W.freeSpot((r() - 0.5) * 160, (r() - 0.5) * 120, 4, 1.5); if (nearFlat(p.x, p.z, 4) || (W.water > -100 && p.y < W.water + 0.3)) continue; addStatic(makeCow(r() < 0.6 ? 0xe8e4dc : r() < 0.5 ? 0x9a9a94 : 0x5a3a24), p.x, p.z, r() * 6.28); addCyl(p.x, p.z, 0.9, 1.5); }
  }
  // montañas de fondo (anillo)
  // cordilleras de fondo: relieve con ruido, color por altura (bosque, roca, nieve)
  if (level.biome !== 'isla') {
    const amp = { llanos: 12, caribe: 18, desierto: 30, ciudad: 70, paramo: 90, andes: 110, cafetero: 90, selva: 45, pacifico: 60 }[level.biome] ?? 50;
    const mg = new THREE.PlaneGeometry(1400, 1400, 90, 90); mg.rotateX(-Math.PI / 2);
    const mp = mg.attributes.position, mcols = new Float32Array(mp.count * 3);
    const cLow = new THREE.Color(level.biome === 'desierto' ? 0xb07a48 : level.biome === 'llanos' ? 0x6a7a3a : level.biome === 'caribe' ? 0x7a8a40 : 0x2c4424), cMid = new THREE.Color(level.biome === 'desierto' ? 0x9a6a3e : 0x5a5a4a), cTop = new THREE.Color(0xf0f2f4);
    for (let k = 0; k < mp.count; k++) {
      const x = mp.getX(k), z = mp.getZ(k), d = Math.hypot(x, z);
      if (WK === 'mar' && (level.biome !== 'isla') && x > 120) { mp.setY(k, -30); continue; }
      const t = Math.min(1, Math.max(0, (d - HALF * 1.5) / 160));
      const ridge = 1 - Math.abs(noise(x / 160 + 9, z / 160 + 4));
      const hgt = (ridge * ridge * 0.8 + (noise(x / 45, z / 45) * 0.5 + 0.5) * 0.35) * amp * t - 6 + t * 4;
      mp.setY(k, hgt);
      const c = cLow.clone(); if (hgt > amp * 0.45) c.lerp(cMid, Math.min(1, (hgt - amp * 0.45) / (amp * 0.25))); if ((level.biome === 'andes' || level.biome === 'paramo' || L === 'nevado' || L === 'sierra_nevada' || L === 'volcan') && hgt > amp * 0.78) c.lerp(cTop, Math.min(1, (hgt - amp * 0.78) / (amp * 0.12)));
      mcols[k * 3] = c.r; mcols[k * 3 + 1] = c.g; mcols[k * 3 + 2] = c.b;
    }
    mg.setAttribute('color', new THREE.BufferAttribute(mcols, 3)); mg.computeVertexNormals();
    group.add(new THREE.Mesh(mg, quality >= 1 ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }) : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })));
  }

  // combinar estáticos
  if (statics.length) { const sm = new THREE.Mesh(merge(statics), VC_MAT); sm.castShadow = quality >= 1; sm.receiveShadow = true; group.add(sm); }

  // ------------------------------------------------------------------ objetivos
  const o = level.obj; W.sites.type = o.type;
  const outs = [...W.outposts].sort((a, b) => a.z - b.z); // más al norte primero
  const pickOut = (i) => outs[i % outs.length];
  if (o.type === 'recuperar') {
    W.sites.intel = [];
    for (let i = 0; i < o.n; i++) { const ou = pickOut(i); const p = W.freeSpot(ou.x, ou.z, 6, 1); const m = new THREE.Mesh(merge([part(box(0.9, 0.8, 0.6), 0x5a4030, 0, 0.4, 0), part(box(0.5, 0.05, 0.35), 0xf0d040, 0, 0.83, 0)]), VC_MAT); m.position.copy(p); group.add(m); W.sites.intel.push({ pos: p, mesh: m, done: false }); }
  }
  if (o.type === 'sabotaje') {
    W.sites.targets = [];
    for (let i = 0; i < o.n; i++) {
      const ou = pickOut(i); const p = W.freeSpot(ou.x, ou.z, 5, 3);
      let g;
      if (level.landmark === 'antenas') g = merge([part(box(1.4, 18, 1.4), 0xb0b0b0, 0, 9, 0), part(box(0.2, 4, 0.2), 0xd02020, 0, 19.5, 0), part(box(2, 2, 2), 0x3a3a3a, 1.8, 1, 0)]);
      else if (level.landmark === 'cerros_mavecure') g = merge([part(box(4, 1.2, 7), 0x6a6a5a, 0, 0.6, 0), part(box(3, 3, 3), 0x8a6a30, 0, 2.4, 1), part(cyl(0.3, 0.3, 4), 0x333333, 0, 3, -2, 0.8, 0, 0)]);
      else if (level.landmark === 'pozos') g = merge([part(cyl(0.5, 0.5, 6), 0x5a5a5a, 0, 0.6, 0, 0, 0, Math.PI / 2), part(cyl(0.6, 0.6, 1.4, 10), 0xd02020, 0, 1.4, 0), part(cyl(0.9, 0.9, 0.1, 10), 0xd02020, 0, 2.2, 0)]);
      else if (level.mines) g = merge([part(cyl(0.35, 0.42, 0.16, 10), 0x4a5a3a, 0, 0.06, 0), part(box(0.12, 0.08, 0.12), 0x222222, 0, 0.17, 0), part(box(0.06, 1.1, 0.06), 0x6a5030, 0.9, 0.55, 0.6), part(box(0.6, 0.45, 0.03), 0xd02020, 0.9, 1.0, 0.62), part(box(0.5, 0.06, 0.04), 0xf0f0f0, 0.9, 1.0, 0.64)]);
      else g = makeTruck(0x5a5a4a);
      const m = new THREE.Mesh(g, VC_MAT); m.position.copy(p); m.rotation.y = r() * Math.PI; group.add(m);
      if (!level.mines) addBox(p.x, p.z, 1.6, 1.6, 2.5);
      W.sites.targets.push({ pos: p, mesh: m, done: false, armed: false, timer: 0 });
    }
  }
  if (o.type === 'rescatar') {
    W.sites.hostages = [];
    for (let i = 0; i < o.n; i++) { const ou = pickOut(i); const p = W.freeSpot(ou.x, ou.z, 4, 1); W.sites.hostages.push(p); }
  }
  if (o.type === 'defender') W.sites.defend = W.defend.clone().setY(W.heightAt(W.defend.x, W.defend.z));
  W.extract.y = W.heightAt(W.extract.x, W.extract.z);
  W.spawn.y = W.heightAt(W.spawn.x, W.spawn.z);

  // marcadores (anillos)
  const mkRing = (p, color, rad) => { const m = new THREE.Mesh(new THREE.RingGeometry(rad - 0.4, rad, 32), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(p.x, p.y + 0.25, p.z); group.add(m); const beam = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.15, rad * 0.15, 60, 8, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, depthWrite: false })); beam.position.set(p.x, p.y + 30, p.z); group.add(beam); return { ring: m, beam }; };
  W.extractMarker = mkRing(W.extract, 0x40ff80, 5);
  W.extractMarker.ring.visible = W.extractMarker.beam.visible = false;
  if (W.sites.defend) W.defendMarker = mkRing(W.sites.defend, 0x40a0ff, 14);

  // ------------------------------------------------------------------ cielo, luz, niebla, clima
  const T = TIME_LIGHT[level.time] || TIME_LIGHT.dia;
  const skyCol = new THREE.Color(B.sky), fogCol = new THREE.Color(B.fog);
  if (T.tint) { skyCol.lerp(new THREE.Color(T.tint), level.time === 'noche' ? 0.88 : 0.45); fogCol.lerp(new THREE.Color(T.tint), level.time === 'noche' ? 0.85 : 0.4); }
  if (level.weather === 'lluvia' || level.weather === 'tormenta') { skyCol.lerp(new THREE.Color(0x6a7078), 0.45); fogCol.lerp(new THREE.Color(0x6a7078), 0.45); }
  let dens = B.fogDensity; if (level.weather === 'niebla') dens *= 2.0; if (level.weather === 'lluvia') dens *= 1.3; if (level.weather === 'tormenta') dens *= 1.6; if (level.time === 'noche') dens *= 1.3;
  scene.background = skyCol; scene.fog = new THREE.FogExp2(fogCol, dens);
  W.fogDensity = dens;
  const overcast = level.weather === 'lluvia' || level.weather === 'tormenta' || level.time === 'noche';
  const ELEV = { dia: 58, amanecer: 7, atardecer: 6, noche: -10 }[level.time] ?? 50;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - ELEV), THREE.MathUtils.degToRad(level.time === 'atardecer' ? -120 : 60));
  let sky;
  if (!overcast) {
    sky = new Sky(); sky.scale.setScalar(1000);
    const u = sky.material.uniforms;
    u.turbidity.value = level.weather === 'niebla' ? 12 : (level.biome === 'desierto' || level.biome === 'caribe' ? 4 : 7);
    u.rayleigh.value = level.time === 'dia' ? 1.6 : 2.8; u.mieCoefficient.value = 0.006; u.mieDirectionalG.value = 0.8;
    u.sunPosition.value.copy(sunDir);
    if (level.time === 'dia') fogCol.lerp(new THREE.Color(0xb8c8d8), 0.2);
  } else {
    const skyGeo = new THREE.SphereGeometry(700, 16, 10); const sc = new Float32Array(skyGeo.attributes.position.count * 3);
    const top = skyCol.clone().multiplyScalar(level.time === 'noche' ? 0.55 : 0.85); const hor = fogCol.clone();
    for (let k = 0; k < skyGeo.attributes.position.count; k++) { const yv = Math.max(0, skyGeo.attributes.position.getY(k) / 700); const c = hor.clone().lerp(top, Math.pow(yv, 0.6)); sc[k * 3] = c.r; sc[k * 3 + 1] = c.g; sc[k * 3 + 2] = c.b; }
    skyGeo.setAttribute('color', new THREE.BufferAttribute(sc, 3));
    sky = new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  }
  scene.fog.color.copy(fogCol);
  // iluminación ambiental (reflejos) a partir del cielo
  if (renderer && quality >= 1) {
    try { const pm = new THREE.PMREMGenerator(renderer); const es = new THREE.Scene(); es.add(sky); const rt = pm.fromScene(es, 0, 0.1, 2000); scene.environment = rt.texture; scene.environmentIntensity = overcast ? 0.25 : (level.time === 'dia' ? 0.18 : 0.3); pm.dispose(); W.envRT = rt; } catch (e) { /* sin PMREM */ }
  }
  group.add(sky); W.sky = sky;
  const hemi = new THREE.HemisphereLight(T.hemiTop, T.hemiBot, T.hemiI * (quality >= 1 ? 0.6 : 1)); group.add(hemi);
  const sun = new THREE.DirectionalLight(T.sun, (level.weather === 'claro' ? T.sunI : T.sunI * 0.55) * (quality >= 1 ? 1.1 : 1));
  if (level.time === 'noche') sun.position.set(60, 140 * T.elev + 20, 40); else sun.position.copy(sunDir).multiplyScalar(160).setY(Math.max(25, sunDir.y * 160));
  group.add(sun); group.add(sun.target);
  if (quality >= 1) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const sc2 = sun.shadow.camera; sc2.left = sc2.bottom = -45; sc2.right = sc2.top = 45; sc2.near = 1; sc2.far = 400; sun.shadow.bias = -0.0008; }
  W.lights = { hemi, sun, baseSun: sun.intensity, baseHemi: hemi.intensity };
  W.sunOffset = sun.position.clone();

  // lluvia
  if (level.weather === 'lluvia' || level.weather === 'tormenta') {
    const N = quality >= 1 ? 2200 : 1200; const rp = new Float32Array(N * 6);
    for (let i = 0; i < N; i++) { const x = (r() - 0.5) * 60, y = r() * 30, z = (r() - 0.5) * 60; rp.set([x, y, z, x + 0.05, y - 0.9, z], i * 6); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xaabbcc, transparent: true, opacity: 0.45 })); rain.frustumCulled = false; group.add(rain);
    W.rain = rain;
  }
  return W;
}

// ---------------------------------------------------------------------------
// Consultas de colisión / línea de vista
// ---------------------------------------------------------------------------
// Intersección rayo 3D (origen o, dirección d normalizada) contra obstáculos y terreno.
export function raycastWorld(W, o, d, maxDist) {
  let best = maxDist, hit = null;
  for (const ob of W.obstacles) {
    let t0, t1;
    if (ob.t === 'c') {
      const fx = o.x - ob.x, fz = o.z - ob.z; const a = d.x * d.x + d.z * d.z; if (a < 1e-8) continue;
      const b = 2 * (fx * d.x + fz * d.z), c = fx * fx + fz * fz - ob.r * ob.r; const disc = b * b - 4 * a * c; if (disc < 0) continue;
      const sq = Math.sqrt(disc); t0 = (-b - sq) / (2 * a); t1 = (-b + sq) / (2 * a);
    } else {
      let tmin = -Infinity, tmax = Infinity;
      for (const [oc, dc, lo, hi] of [[o.x, d.x, ob.x - ob.hw, ob.x + ob.hw], [o.z, d.z, ob.z - ob.hd, ob.z + ob.hd]]) {
        if (Math.abs(dc) < 1e-8) { if (oc < lo || oc > hi) { tmin = Infinity; break; } continue; }
        let ta = (lo - oc) / dc, tb = (hi - oc) / dc; if (ta > tb) [ta, tb] = [tb, ta]; tmin = Math.max(tmin, ta); tmax = Math.min(tmax, tb);
      }
      if (tmin > tmax) continue; t0 = tmin; t1 = tmax;
    }
    if (t1 < 0 || t0 > best) continue;
    const tt = Math.max(0, t0);
    // verificar altura en la entrada y en la salida
    const yb = ob.y0 - 0.5, yt = ob.y0 + ob.h;
    const yIn = o.y + d.y * tt, yOut = o.y + d.y * Math.min(t1, best);
    if ((yIn >= yb && yIn <= yt)) { if (tt < best) { best = tt; hit = ob; } }
    else if ((yIn > yt && yOut < yt) || (yIn < yb && yOut > yb)) { const ty = (yIn > yt ? yt : yb); const tt2 = d.y !== 0 ? (ty - o.y) / d.y : tt; if (tt2 >= 0 && tt2 < best) { best = tt2; hit = ob; } }
  }
  // terreno: marcha
  const step = 1.2; let prevAbove = true;
  for (let t = 0.5; t < best; t += step) {
    const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
    if (Math.abs(x) > 140 || Math.abs(z) > 140) break;
    const h = W.heightAt(x, z);
    if (y < h) { // refinar
      let lo = t - step, hi = t; for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; const ym = o.y + d.y * m; if (ym < W.heightAt(o.x + d.x * m, o.z + d.z * m)) hi = m; else lo = m; }
      if (hi < best) { best = hi; hit = 'terrain'; } break;
    }
  }
  return { dist: best, hit };
}

export function lineOfSight(W, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z; const len = Math.hypot(dx, dy, dz); if (len < 0.01) return true;
  const d = { x: dx / len, y: dy / len, z: dz / len };
  const res = raycastWorld(W, a, d, len - 0.3);
  return res.hit === null;
}

export function collideCircle(W, p, rad) {
  for (const ob of W.obstacles) {
    if (p.y > ob.y0 + ob.h - 0.3) continue; // por encima del obstáculo
    if (ob.t === 'c') {
      const dx = p.x - ob.x, dz = p.z - ob.z, d = Math.hypot(dx, dz), m = ob.r + rad;
      if (d < m && d > 1e-4) { p.x = ob.x + dx / d * m; p.z = ob.z + dz / d * m; }
    } else {
      const cx = Math.max(ob.x - ob.hw, Math.min(p.x, ob.x + ob.hw)), cz = Math.max(ob.z - ob.hd, Math.min(p.z, ob.z + ob.hd));
      const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
      if (d < rad) {
        if (d > 1e-4) { p.x = cx + dx / d * rad; p.z = cz + dz / d * rad; }
        else { // dentro: empujar por el eje más cercano
          const px = ob.hw - Math.abs(p.x - ob.x), pz = ob.hd - Math.abs(p.z - ob.z);
          if (px < pz) p.x = ob.x + Math.sign(p.x - ob.x || 1) * (ob.hw + rad); else p.z = ob.z + Math.sign(p.z - ob.z || 1) * (ob.hd + rad);
        }
      }
    }
  }
  const lim = HALF - 3; p.x = Math.max(-lim, Math.min(lim, p.x)); p.z = Math.max(-lim, Math.min(lim, p.z));
}
