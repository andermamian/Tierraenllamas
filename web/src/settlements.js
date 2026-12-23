// Asentamientos del campo colombiano: caseríos con plaza, iglesia, escuela, tienda, puesto de salud y cancha;
// casas campesinas (tapia, bahareque, madera, palafitos), chozas de palma y malocas; campamentos guerrilleros
// (cambuches con plástico, rancha, hamacas, trincheras); fincas con platanera y corral; letrero del municipio.
import * as THREE from 'three';
import { part, merge, box, cyl, cone, makeStilt } from './models.js';

const shade = (c, f) => { const k = new THREE.Color(c); k.multiplyScalar(f); return k.getHex(); };
// ------------------------------------------------------------------ piezas
export function casaCampesina(style, wall, roof, r) {
  const P = [], w = 6 + r() * 2.5, d = 5 + r() * 1.5, h = style === 'andina' ? 3.4 : 3;
  P.push(part(box(w, h, d), wall, 0, h / 2, 0));
  P.push(part(box(w + 0.05, 0.6, d + 0.05), shade(wall, 0.7), 0, 0.3, 0));                   // zócalo
  const door = [0x2a5a8a, 0x8a2a2a, 0x2a7a4a, 0x6a3a1a][Math.floor(r() * 4)];
  P.push(part(box(1.0, 2.1, 0.08), door, -w * 0.18, 1.05, d / 2 + 0.03));
  for (const x of [w * 0.15, w * 0.35]) P.push(part(box(0.9, 1.0, 0.08), door, x, 1.7, d / 2 + 0.03));
  if (style === 'andina') { // teja de barro a dos aguas y corredor con pilares
    const rg = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); P.push(part(rg, roof, 0, h + 0.9, 0.3, 0, Math.PI / 4, 0, (w + 1.6) * 0.72, 1.8, (d + 2.6) * 0.72));
    P.push(part(box(w + 0.8, 0.12, 2), roof, 0, h - 0.1, d / 2 + 1.0));
    for (const x of [-w / 2, 0, w / 2]) P.push(part(cyl(0.1, 0.1, h - 0.2, 6), 0x5a3a20, x, (h - 0.2) / 2, d / 2 + 1.8));
    if (r() < 0.6) for (let i = 0; i < 3; i++) P.push(part(cyl(0.18, 0.13, 0.35, 8), [0xc04020, 0xd0a020, 0xc02060][i], -w / 2 + 0.6 + i * 0.5, h - 0.45, d / 2 + 1.7)); // materas
  } else if (style === 'zinc') {
    P.push(part(box(w + 0.8, 0.08, d + 1.2), 0x9a9c98, 0, h + 0.35, 0, 0.12, 0, 0)); // techo de zinc
    for (let x = -w / 2; x < w / 2; x += 0.35) P.push(part(box(0.04, 0.03, d + 1.2), 0x7a7c78, x, h + 0.4, 0, 0.12, 0, 0));
  } else { // palma
    const rg = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); P.push(part(rg, 0xa08a50, 0, h + 1.1, 0, 0, Math.PI / 4, 0, (w + 1.4) * 0.72, 2.2, (d + 1.4) * 0.72));
  }
  if (r() < 0.5) { P.push(part(box(0.04, 0.04, 6), 0x222222, w / 2 + 1, 1.9, 0)); for (let i = 0; i < 4; i++) P.push(part(box(0.5, 0.7, 0.02), [0xc03030, 0xf0f0f0, 0x3050c0, 0xe0c020][i], w / 2 + 1, 1.5, -2 + i * 1.3)); } // ropa colgada
  return { geo: merge(P), hw: w / 2, hd: d / 2, h };
}
export function choza(r, palafito = false) {
  const P = [], w = 4 + r() * 1.5, d = 3.5 + r(), h = 2.4, lift = palafito ? 1.6 : 0;
  if (palafito) for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2], [0, 0]]) P.push(part(cyl(0.12, 0.12, lift + 0.2, 6), 0x4a3420, x, (lift + 0.2) / 2, z));
  for (let i = 0; i < Math.round(w / 0.25); i++) P.push(part(box(0.24, h, 0.06), shade(0x7a5a3a, 0.8 + r() * 0.4), -w / 2 + 0.12 + i * 0.25, lift + h / 2, d / 2)); // tablas
  P.push(part(box(w, h, d - 0.1), 0x6a4a2a, 0, lift + h / 2, -0.04));
  P.push(part(box(0.9, 1.9, 0.05), 0x2a1a10, 0.6, lift + 0.95, d / 2 + 0.04));
  const rg = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); P.push(part(rg, 0x9a8448, 0, lift + h + 1.0, 0, 0, Math.PI / 4, 0, (w + 1.8) * 0.72, 2.2, (d + 1.8) * 0.72)); // techo de palma
  if (palafito) P.push(part(box(w + 1, 0.12, 1.2), 0x5a4028, 0, lift, d / 2 + 0.6));
  return { geo: merge(P), hw: w / 2, hd: d / 2, h: lift + h + 2 };
}
export function maloca(r) { // casa comunal indígena (Amazonía/Vaupés)
  const P = [], R = 6 + r() * 2;
  P.push(part(cyl(R, R, 2.2, 16), 0x6a5034, 0, 1.1, 0));
  P.push(part(cone(R * 1.25, 7.5, 16), 0xa08a50, 0, 2.2 + 3.75, 0));
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; P.push(part(box(0.08, 3, 0.08), 0x3a2a18, Math.cos(a) * R * 0.9, 1.5, Math.sin(a) * R * 0.9)); }
  P.push(part(box(1.6, 2, 0.1), 0x2a1a10, 0, 1, R + 0.02));
  return { geo: merge(P), r: R };
}
export function iglesia(wall = 0xf2efe6) {
  const P = [part(box(8, 7, 14), wall, 0, 3.5, 0), part(box(8.4, 0.5, 14.4), shade(wall, 0.8), 0, 0.25, 0)];
  const rg = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); P.push(part(rg, 0x9a4a2a, 0, 8.3, 0, 0, Math.PI / 4, 0, 6.5, 2.6, 10.8));
  P.push(part(box(3.4, 14, 3.4), wall, 0, 7, -7.6), part(cone(2.5, 3.6, 4), 0x9a4a2a, 0, 15.8, -7.6, 0, Math.PI / 4), part(box(0.2, 1.6, 0.2), 0x222222, 0, 18.3, -7.6), part(box(1, 0.2, 0.2), 0x222222, 0, 18.3, -7.6));
  P.push(part(box(1.2, 1.4, 0.1), 0x222222, 0, 11.5, -5.85)); // campanario
  P.push(part(box(2, 3.4, 0.12), 0x5a3a20, 0, 1.7, 7.02), part(cyl(0.9, 0.9, 0.08, 16), 0x6a90c0, 0, 5, 7.04, Math.PI / 2));
  return merge(P);
}
export function edificioSimple(w, d, h, wall, trim) { // escuela, puesto de salud, tienda
  const P = [part(box(w, h, d), wall, 0, h / 2, 0), part(box(w + 0.1, 0.5, d + 0.1), trim, 0, 0.25, 0), part(box(w + 0.6, 0.15, d + 0.6), 0x9a9c98, 0, h + 0.1, 0)];
  for (let x = -w / 2 + 1.4; x < w / 2 - 1; x += 2.2) P.push(part(box(1.2, 1.1, 0.08), 0x2a3a48, x, 1.8, d / 2 + 0.03));
  P.push(part(box(1.2, 2.2, 0.08), trim, 0, 1.1, d / 2 + 0.04));
  return merge(P);
}
export function cambuche(r) { // refugio guerrillero: palos, plástico negro o verde y camastro de varas
  const P = [], c = r() < 0.5 ? 0x1a1e1a : 0x2a3a22, w = 2.2, d = 3;
  for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) P.push(part(cyl(0.05, 0.05, 1.9, 5), 0x4a3a22, x, 0.95, z));
  P.push(part(box(0.06, 0.06, d + 0.6), 0x4a3a22, 0, 2.05, 0));
  P.push(part(box(w * 0.62, 0.03, d + 0.8), c, -w * 0.28, 1.75, 0, 0, 0, 0.55), part(box(w * 0.62, 0.03, d + 0.8), c, w * 0.28, 1.75, 0, 0, 0, -0.55)); // plástico a dos aguas
  P.push(part(box(1.0, 0.08, 2.0), 0x6a5030, 0, 0.55, 0)); for (const z of [-0.9, 0.9]) for (const x of [-0.45, 0.45]) P.push(part(cyl(0.04, 0.04, 0.55, 5), 0x4a3a22, x, 0.27, z));
  P.push(part(box(0.9, 0.12, 1.6), 0x2a4a2a, 0, 0.65, 0.1)); // toldillo/cobija
  if (r() < 0.6) P.push(part(box(0.4, 0.5, 0.25), 0x3a4428, 0.6, 0.25, -1.2)); // equipo
  return merge(P);
}
export function rancha() { // cocina del campamento
  const P = [part(box(3, 0.08, 3), 0x3a2a18, 0, 2.2, 0)];
  for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) P.push(part(cyl(0.06, 0.06, 2.2, 5), 0x4a3a22, x, 1.1, z));
  P.push(part(box(1.6, 0.7, 0.9), 0x6a5a48, 0, 0.35, 0), part(cyl(0.3, 0.26, 0.4, 10), 0x222222, -0.35, 0.9, 0), part(cyl(0.22, 0.2, 0.3, 10), 0x3a3a3a, 0.4, 0.85, 0));
  for (let i = 0; i < 5; i++) P.push(part(cyl(0.06, 0.06, 0.8, 5), 0x3a2414, 0, 0.75, 0, 0, i * 1.2, Math.PI / 2 * 0.9)); // leña
  P.push(part(box(2.2, 0.06, 0.6), 0x6a4a2a, 0, 0.8, 1.6), part(box(2.2, 0.06, 0.25), 0x6a4a2a, 0, 0.45, 2.1));      // mesa y banca
  return merge(P);
}
export function hamaca(color) { const P = []; for (let i = 0; i < 9; i++) { const t = i / 8, y = 1.2 - Math.sin(t * Math.PI) * 0.45; P.push(part(box(0.9, 0.04, 0.36), color, 0, y, -1.6 + t * 3.2, (t - 0.5) * 0.9)); } P.push(part(cyl(0.08, 0.08, 1.8, 6), 0x4a3a22, 0, 0.9, -2), part(cyl(0.08, 0.08, 1.8, 6), 0x4a3a22, 0, 0.9, 2)); return merge(P); }
export function trinchera() { const P = []; for (let i = 0; i < 8; i++) P.push(part(cyl(0.14, 0.14, 2.4, 6), 0x4a3420, -2.8 + i * 0.8, 0.3, 0, 0, 0, Math.PI / 2)); for (let i = 0; i < 6; i++) P.push(part(cyl(0.14, 0.14, 2.4, 6), 0x5a4428, -2 + i * 0.8, 0.58, 0.05, 0, 0, Math.PI / 2)); return merge(P); }
export function antena() { return merge([part(cyl(0.04, 0.04, 9, 5), 0x8a8a8a, 0, 4.5, 0), part(box(1.4, 0.03, 0.03), 0x8a8a8a, 0, 8.5, 0), part(box(0.5, 0.4, 0.3), 0x2a2a2a, 0, 0.2, 0.4)]); }
export function cancha() { const P = [part(box(26, 0.04, 16), 0x7a6a48, 0, 0.02, 0)]; for (const x of [-13, 13]) { P.push(part(cyl(0.06, 0.06, 2.2, 5), 0xf0f0f0, x, 1.1, -3), part(cyl(0.06, 0.06, 2.2, 5), 0xf0f0f0, x, 1.1, 3), part(box(0.1, 0.1, 6.1), 0xf0f0f0, x, 2.2, 0)); } P.push(part(box(0.15, 0.03, 16), 0xe8e8e8, 0, 0.05, 0)); return merge(P); }
export function platanera(r) { const P = []; for (let i = 0; i < 12; i++) { const x = (r() - 0.5) * 8, z = (r() - 0.5) * 8, h = 2 + r(); P.push(part(cyl(0.12, 0.1, h, 6), 0x5a7a3a, x, h / 2, z)); for (let k = 0; k < 5; k++) P.push(part(box(0.5, 0.03, 1.8), 0x4a8a2e, x, h, z, -0.6, k * 1.25, 0)); } return merge(P); }
export function corral() { const P = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.push(part(cyl(0.07, 0.07, 1.3, 5), 0x5a4428, Math.cos(a) * 5, 0.65, Math.sin(a) * 5)); } for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2; P.push(part(box(2.6, 0.08, 0.06), 0x6a5030, Math.cos(a) * 4.85, 0.9, Math.sin(a) * 4.85, 0, -a + Math.PI / 2, 0)); P.push(part(box(2.6, 0.08, 0.06), 0x6a5030, Math.cos(a) * 4.85, 0.45, Math.sin(a) * 4.85, 0, -a + Math.PI / 2, 0)); } return merge(P); }
export function chiva(r) { // bus escalera
  const cols = [0xe02020, 0xf0c020, 0x2060d0, 0x20a050]; const P = [part(box(2.4, 1.2, 7), 0x6a4a2a, 0, 1.3, 0), part(box(2.4, 1.5, 5.2), 0xf0e8d0, 0, 2.6, 0.7), part(box(2.6, 0.2, 5.6), 0x6a4a2a, 0, 3.45, 0.7), part(box(2.2, 1.0, 1.6), cols[0], 0, 1.4, -3.4)];
  for (let i = 0; i < 6; i++) P.push(part(box(2.42, 0.18, 0.6), cols[i % 4], 0, 2.1 + (i % 2) * 0.6, -1.5 + i * 0.9));
  for (const [x, z] of [[1.1, -2.5], [-1.1, -2.5], [1.1, 2.4], [-1.1, 2.4]]) P.push(part(cyl(0.5, 0.5, 0.3, 12), 0x161616, x, 0.5, z, 0, 0, Math.PI / 2));
  for (let i = 0; i < 4; i++) P.push(part(box(0.5, 0.4, 0.5), [0x6a4a2a, 0x3a6a2a, 0xc0a040, 0x8a2a2a][i], -0.7 + i * 0.5, 3.75, i * 0.8)); // carga en el techo
  return merge(P);
}
// Letrero con el nombre del municipio (textura de texto)
export function letrero(name, sub, w = 4) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 192; const x = c.getContext('2d');
  x.fillStyle = '#f4efe2'; x.fillRect(0, 0, 512, 192); x.strokeStyle = '#2a5a3a'; x.lineWidth = 10; x.strokeRect(5, 5, 502, 182);
  x.fillStyle = '#2a5a3a'; x.textAlign = 'center'; x.font = 'bold 30px sans-serif'; x.fillText('Bienvenidos a', 256, 52);
  x.font = 'bold 56px sans-serif'; x.fillText(name, 256, 116, 480); x.font = '24px sans-serif'; x.fillStyle = '#5a4a3a'; x.fillText(sub, 256, 160, 480);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  const board = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.375), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); board.position.y = 2.2; g.add(board);
  const back = board.clone(); back.material = new THREE.MeshStandardMaterial({ color: 0x5a4a3a }); back.rotation.y = Math.PI; back.position.z = -0.02; g.add(back);
  for (const sx of [-w / 2 + 0.2, w / 2 - 0.2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), new THREE.MeshStandardMaterial({ color: 0x5a4a3a })); p.position.set(sx, 1.3, -0.05); g.add(p); }
  return g;
}
export function placaMemoria(text) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, 384, 256); x.fillStyle = '#e8e0c8'; x.textAlign = 'center'; x.font = 'bold 26px serif'; x.fillText('EN MEMORIA', 192, 50);
  x.font = '20px serif'; const words = text.split(' '); let line = '', y = 92; for (const w of words) { if ((line + w).length > 30) { x.fillText(line, 192, y); line = ''; y += 28; } line += w + ' '; } x.fillText(line, 192, y);
  x.font = 'italic 18px serif'; x.fillText('Nunca más', 192, 232);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group(); const stone = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 0.3), new THREE.MeshStandardMaterial({ color: 0x5a5a5a, roughness: 0.9 })); stone.position.y = 0.6; g.add(stone);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.93), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 })); plate.position.set(0, 0.62, 0.16); g.add(plate); return g;
}

// ------------------------------------------------------------------ colocación en el nivel
export function buildSettlements(api) {
  const { W, level, group, r, addStatic, addBox, addCyl, blocked, HALF, municipio, dept } = api;
  const b = level.biome, lm = level.landmark;
  if (b === 'ciudad' || b === 'isla') return;
  const amaz = b === 'selva' && /VAU|AMA|GUA|GUV|CAQ|PUT|VID/.test(level.id || '');
  const style = b === 'andes' || b === 'cafetero' ? 'andina' : b === 'pacifico' ? 'palafito' : b === 'caribe' || b === 'llanos' ? 'zinc' : amaz ? 'palma' : 'zinc';
  const walls = style === 'andina' ? [0xf2efe6, 0xf0e6d0, 0xe8dcc0, 0xf4f0f0] : [0x3a8ac0, 0xe0a030, 0x40a060, 0xc04040, 0xf0e0c0, 0x8a5ac0, 0xf0f0f0];
  const sp = W.spawn || new THREE.Vector3(0, 0, HALF * 0.8);
  const keep = [W.extract, W.sites.defend, ...(W.sites.intel || []).map(i => i.pos), ...(W.sites.targets || []).map(t => t.pos), ...(W.sites.hostages || [])].filter(Boolean);
  const okSpot = (x, z, rad) => !keep.some(k => Math.hypot(k.x - x, k.z - z) < rad + 12) && Math.abs(x) < HALF - rad - 4 && Math.abs(z) < HALF - rad - 4 && !blocked(x, z, rad) && !W.isDeep(x, z) && (W.water < -100 || W.heightAt(x, z) > W.water + 0.6) && Math.hypot(x - sp.x, z - sp.z) > 35 && !W.outposts.some(o => Math.hypot(o.x - x, o.z - z) < rad + 18);
  const flatEnough = (x, z, rad) => { const h0 = W.heightAt(x, z); let m = 0; for (let a = 0; a < 6; a++) m = Math.max(m, Math.abs(W.heightAt(x + Math.cos(a) * rad, z + Math.sin(a) * rad) - h0)); return m < rad * 0.18; };
  const find = (rad, tries = 80) => { for (let t = 0; t < tries; t++) { const a = r() * Math.PI * 2, d = HALF * (0.35 + r() * 0.5); const x = Math.cos(a) * d, z = Math.sin(a) * d; if (okSpot(x, z, rad) && flatEnough(x, z, rad)) return { x, z }; } return null; };
  W.villages = [];
  // --- caserío principal con el nombre del municipio
  const C = find(24);
  if (C) {
    const name = municipio || 'La Esperanza';
    W.villages.push({ x: C.x, z: C.z, name, r: 24 });
    addStatic(merge([part(box(16, 0.05, 16), 0x8a7a5a, 0, 0.03, 0)]), C.x, C.z); // plaza de tierra
    addStatic(merge([part(cyl(0.6, 0.6, 1.0, 10), 0x9a9a9a, 0, 0.5, 0), part(cyl(1.6, 1.6, 0.4, 14), 0xb0b0b0, 0, 0.2, 0)]), C.x, C.z); addCyl(C.x, C.z, 1.7, 1, true); // pila
    if (style !== 'palafito' && !amaz) { addStatic(iglesia(), C.x, C.z - 16); addBox(C.x, C.z - 16, 4.2, 7.2, 7); addBox(C.x, C.z - 23.6, 1.8, 1.8, 14); }
    else { const m = maloca(r); addStatic(m.geo, C.x, C.z - 17); addCyl(C.x, C.z - 17, m.r, 3, true); }
    addStatic(edificioSimple(10, 6, 3.2, 0xf0f0f0, 0x2a6a9a), C.x + 17, C.z - 2, -Math.PI / 2); addBox(C.x + 17, C.z - 2, 3.1, 5.1, 3.2); // escuela
    addStatic(edificioSimple(6, 5, 3, 0xf4f4f4, 0x3aa060), C.x - 16, C.z - 4, Math.PI / 2); addBox(C.x - 16, C.z - 4, 2.6, 3.1, 3); // puesto de salud
    addStatic(edificioSimple(5, 5, 3, 0xe0c040, 0x9a3a2a), C.x - 15, C.z + 9, Math.PI / 2); addBox(C.x - 15, C.z + 9, 2.6, 2.6, 3); // tienda
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2 + r() * 0.2, d = 25 + (i % 3) * 7 + r() * 3, x = C.x + Math.cos(a) * d, z = C.z + Math.sin(a) * d;
      if (!okSpot(x, z, 4)) continue;
      if (style === 'palafito') { addStatic(makeStilt(6, 5, walls[i % walls.length]), x, z, -a); addBox(x, z, 3, 2.5, 6); }
      else if (style === 'palma' && r() < 0.6) { const ch = choza(r); addStatic(ch.geo, x, z, -a + Math.PI / 2); addBox(x, z, ch.hw, ch.hd, ch.h); }
      else { const ca = casaCampesina(style === 'palma' ? 'palma' : style, walls[i % walls.length], 0x9a4a2a, r); addStatic(ca.geo, x, z, -a - Math.PI / 2); addBox(x, z, Math.max(ca.hw, ca.hd), Math.max(ca.hw, ca.hd), ca.h); }
    }
    const cx = C.x + 34, cz = C.z + 18; if (okSpot(cx, cz, 14)) addStatic(cancha(), cx, cz);
    if (style !== 'palma') { const bx = C.x + 8, bz = C.z + 13; if (okSpot(bx, bz, 4)) { addStatic(chiva(r), bx, bz, 1.2); addBox(bx, bz, 1.6, 3.8, 3.5); } }
    const sg = letrero(name, dept); const ex = C.x + Math.cos(0.4) * 44, ez = C.z + Math.sin(0.4) * 44; sg.position.set(ex, W.heightAt(ex, ez), ez); sg.rotation.y = Math.atan2(C.x - ex, C.z - ez) + Math.PI; group.add(sg);
    if (api.memoria) { const pm = placaMemoria(api.memoria); pm.position.set(C.x + 3.5, W.heightAt(C.x + 3.5, C.z + 3.5), C.z + 3.5); pm.rotation.y = 0.6; group.add(pm); addBox(C.x + 3.5, C.z + 3.5, 0.8, 0.3, 1.2, false); }
  }
  // --- casas y fincas dispersas
  for (let k = 0; k < 7; k++) {
    const F = find(9, 30); if (!F) break;
    if (style === 'palafito' || (style === 'palma' && r() < 0.5)) { const ch = choza(r, style === 'palafito'); addStatic(ch.geo, F.x, F.z, r() * 6); addBox(F.x, F.z, ch.hw, ch.hd, ch.h); }
    else { const ca = casaCampesina(style, walls[k % walls.length], 0x9a4a2a, r); addStatic(ca.geo, F.x, F.z, r() * 6); addBox(F.x, F.z, Math.max(ca.hw, ca.hd), Math.max(ca.hw, ca.hd), ca.h); }
    if (r() < 0.6 && okSpot(F.x + 9, F.z + 4, 4)) addStatic(platanera(r), F.x + 9, F.z + 4);
    if ((b === 'llanos' || b === 'caribe' || b === 'andes' || b === 'cafetero') && r() < 0.5 && okSpot(F.x - 10, F.z - 3, 6)) addStatic(corral(), F.x - 10, F.z - 3);
  }
  // --- campamentos guerrilleros en el monte (junto a los puestos enemigos en zonas rurales)
  if (b === 'selva' || b === 'pacifico' || b === 'andes' || b === 'cafetero' || b === 'llanos') {
    const camps = W.outposts.slice(0, 2);
    for (const o of camps) {
      const ox = o.x + 14, oz = o.z - 10; if (blocked(ox, oz, 6) || W.isDeep(ox, oz)) continue;
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, x = ox + Math.cos(a) * 7, z = oz + Math.sin(a) * 7; if (blocked(x, z, 1.6) || W.isDeep(x, z)) continue; addStatic(cambuche(r), x, z, -a); addBox(x, z, 1.2, 1.6, 2, true); }
      addStatic(rancha(), ox, oz); addBox(ox, oz, 1.5, 1.5, 2.2, true);
      for (let i = 0; i < 2; i++) { const x = ox - 10 + i * 3, z = oz + 6; if (!blocked(x, z, 2)) addStatic(hamaca([0x2a6a9a, 0xc03030][i]), x, z, 0.3); }
      if (!blocked(ox + 9, oz - 7, 3)) { addStatic(trinchera(), ox + 9, oz - 7, 0.4); addBox(ox + 9, oz - 7, 3, 0.5, 0.8, true); }
      addStatic(antena(), ox - 6, oz - 8);
    }
  }
}
