// Vegetación realista para selva, bosque andino y costa: árboles emergentes (ceibas) con raíces de tabla,
// árboles medianos, palmas, helechos, heliconias/plátano, arbustos y lianas. Hojas con textura y
// transparencia (pintadas por código), sombras con la forma de las hojas y viento en el sombreador.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

let rs = 1234; const R = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
const T = {}; // texturas en caché
function canvas(n, draw) { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
// Racimo de hojas anchas tropicales con nervaduras
function leafCluster(hue = 105) {
  return canvas(512, (x, n) => {
    for (let i = 0; i < 34; i++) {
      const cx = n * (0.15 + R() * 0.7), cy = n * (0.15 + R() * 0.7), L = n * (0.09 + R() * 0.12), W = L * (0.35 + R() * 0.2), a = R() * Math.PI * 2;
      const l = 18 + R() * 22, s = 45 + R() * 25, h = hue + (R() - 0.5) * 24;
      x.save(); x.translate(cx, cy); x.rotate(a);
      const g = x.createLinearGradient(-L, 0, L, 0); g.addColorStop(0, hsl(h, s, l * 0.8)); g.addColorStop(0.6, hsl(h, s, l * 1.15)); g.addColorStop(1, hsl(h + 8, s, l * 1.3));
      x.fillStyle = g; x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -W, L, 0); x.quadraticCurveTo(0, W, -L, 0); x.fill();
      x.strokeStyle = hsl(h, s - 10, l * 1.6, 0.5); x.lineWidth = 1.5; x.beginPath(); x.moveTo(-L, 0); x.lineTo(L, 0); x.stroke();
      x.lineWidth = 0.8; for (let k = -3; k <= 3; k++) { if (!k) continue; const px = k / 4 * L; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + L * 0.18, Math.sign(k) * W * 0.55); x.stroke(); x.beginPath(); x.moveTo(px, 0); x.lineTo(px + L * 0.18, -Math.sign(k) * W * 0.55); x.stroke(); }
      x.restore();
    }
  });
}
// Hoja de palma (fronda con folíolos)
function frondTex() {
  return canvas(512, (x, n) => {
    x.strokeStyle = '#4a5a2a'; x.lineWidth = 6; x.beginPath(); x.moveTo(n / 2, n); x.quadraticCurveTo(n / 2 + 10, n / 2, n / 2, 8); x.stroke();
    for (let i = 0; i < 46; i++) {
      const t = i / 46, y = n - t * (n - 16), len = n * 0.42 * Math.sin(Math.PI * (0.12 + t * 0.85)), h = 95 + R() * 20, l = 22 + R() * 14;
      for (const s of [-1, 1]) { x.strokeStyle = hsl(h, 50, l); x.lineWidth = 7 - t * 4; x.beginPath(); x.moveTo(n / 2, y); x.quadraticCurveTo(n / 2 + s * len * 0.6, y - 18, n / 2 + s * len, y + 26); x.stroke(); }
    }
  });
}
// Helecho
function fernTex() {
  return canvas(256, (x, n) => {
    x.strokeStyle = '#3a5a22'; x.lineWidth = 3; x.beginPath(); x.moveTo(n / 2, n); x.lineTo(n / 2, 6); x.stroke();
    for (let i = 0; i < 26; i++) { const t = i / 26, y = n - t * (n - 10), len = n * 0.36 * (1 - t * 0.85); for (const s of [-1, 1]) { x.fillStyle = hsl(100 + R() * 15, 55, 22 + R() * 14); x.beginPath(); x.ellipse(n / 2 + s * len / 2, y - 3, len / 2, 3.5, s * -0.35, 0, Math.PI * 2); x.fill(); } }
  });
}
// Hoja grande de plátano/heliconia (rasgada)
function bananaTex() {
  return canvas(256, (x, n) => {
    const g = x.createLinearGradient(0, 0, n, 0); g.addColorStop(0, '#2e5a1e'); g.addColorStop(0.5, '#4f8a2e'); g.addColorStop(1, '#3a6a22');
    x.fillStyle = g; x.beginPath(); x.moveTo(n / 2, n); x.bezierCurveTo(n * 0.02, n * 0.7, n * 0.08, n * 0.15, n / 2, 0); x.bezierCurveTo(n * 0.92, n * 0.15, n * 0.98, n * 0.7, n / 2, n); x.fill();
    x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9; i++) { const y = n * (0.15 + R() * 0.7), s = R() < 0.5 ? -1 : 1; x.fillRect(s < 0 ? 0 : n / 2 + 4, y, n / 2 - 4, 2); }
    x.globalCompositeOperation = 'source-over'; x.strokeStyle = '#a8c070'; x.lineWidth = 3; x.beginPath(); x.moveTo(n / 2, n); x.lineTo(n / 2, 2); x.stroke();
  });
}
function barkTex() {
  return canvas(256, (x, n) => {
    x.fillStyle = '#5a4a3a'; x.fillRect(0, 0, n, n);
    for (let i = 0; i < 260; i++) { const px = R() * n; x.strokeStyle = `rgba(${30 + R() * 50},${25 + R() * 40},${18 + R() * 30},${0.4 + R() * 0.4})`; x.lineWidth = 1 + R() * 3; x.beginPath(); x.moveTo(px, R() * n); x.lineTo(px + (R() - 0.5) * 6, R() * n); x.stroke(); }
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${70 + R() * 30},${110 + R() * 40},${40},${0.25 + R() * 0.3})`; x.beginPath(); x.arc(R() * n, R() * n, 4 + R() * 14, 0, Math.PI * 2); x.fill(); } // musgo
  });
}
function vineTex() {
  return canvas(128, (x, n) => { x.strokeStyle = '#3a3020'; x.lineWidth = 3; x.beginPath(); x.moveTo(n / 2, 0); for (let y = 0; y <= n; y += 8) x.lineTo(n / 2 + Math.sin(y / 12) * 6, y); x.stroke(); for (let i = 0; i < 30; i++) { x.fillStyle = hsl(100 + R() * 20, 50, 22 + R() * 12); x.beginPath(); x.ellipse(n / 2 + (R() - 0.5) * 26, R() * n, 6, 3.5, R() * 3, 0, Math.PI * 2); x.fill(); } });
}

// ------------------------------------------------------------------ geometrías
// Tarjeta de hojas (dos planos cruzados) orientada en el espacio
function card(w, h, x, y, z, ry, tilt, uvs = [0, 0, 1, 1]) {
  const g1 = new THREE.PlaneGeometry(w, h), g2 = new THREE.PlaneGeometry(w, h); g2.rotateY(Math.PI / 2);
  const g = mergeGeometries([g1, g2]); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uvs[0] + uv.getX(i) * (uvs[2] - uvs[0]), uvs[1] + uv.getY(i) * (uvs[3] - uvs[1]));
  g.rotateX(tilt); g.rotateY(ry); g.translate(x, y, z); return g;
}
function frond(len, x, y, z, ry, droop) { // fronda curvada (tira de 4 segmentos)
  const g = new THREE.PlaneGeometry(len * 0.55, len, 1, 4); g.translate(0, len / 2, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = p.getY(i) / len; p.setZ(i, -Math.sin(t * Math.PI * 0.5) * len * droop); p.setY(i, p.getY(i) * (1 - droop * 0.5 * t)); }
  g.rotateX(-Math.PI / 2 + 0.9); g.rotateY(ry); g.translate(x, y, z); g.computeVertexNormals(); return g;
}
function trunk(r0, r1, h, segs = 8, bend = 0) {
  const g = new THREE.CylinderGeometry(r1, r0, h, segs, 6, true); g.translate(0, h / 2, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + Math.sin(y / h * 2.2) * bend * y / h); }
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * h / 3); g.computeVertexNormals(); return g;
}
// Ceiba / árbol emergente: tronco alto con raíces de tabla, ramas y copa ancha
function ceiba() {
  const H = 20 + R() * 8, W = [], L = [];
  W.push(trunk(1.0, 0.55, H, 10, 1.2));
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + R(); const f = new THREE.BoxGeometry(0.18, 2.6, 2.2); const p = f.attributes.position; for (let k = 0; k < p.count; k++) { const yy = p.getY(k), zz = p.getZ(k); if (yy > 0) p.setZ(k, zz * 0.2); } f.translate(0, 1.3, 1.3); f.rotateY(a); W.push(f); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + R(), len = 4 + R() * 3; const b = trunk(0.28, 0.12, len, 6); b.rotateZ(-1.0 - R() * 0.3); b.rotateY(a); b.translate(0, H * (0.82 + R() * 0.12), 0); W.push(b); }
  for (let i = 0; i < 34; i++) { const a = R() * Math.PI * 2, d = R() * 6.5, y = H * 0.9 + R() * 4 - d * 0.25; L.push(card(5 + R() * 2.5, 3 + R() * 1.8, Math.cos(a) * d, y, Math.sin(a) * d, R() * 3, (R() - 0.5) * 0.6)); }
  // lianas colgando
  const V = []; for (let i = 0; i < 4; i++) { const a = R() * Math.PI * 2, d = 2 + R() * 4, len = 6 + R() * 8; const g = new THREE.PlaneGeometry(0.7, len); g.translate(Math.cos(a) * d, H * 0.86 - len / 2, Math.sin(a) * d); g.rotateY(R() * 3); V.push(g); }
  return { wood: mergeGeometries(W), leaves: mergeGeometries(L), vines: mergeGeometries(V), r: 1.0, h: H };
}
function midTree() {
  const H = 9 + R() * 5, W = [], L = [];
  W.push(trunk(0.32, 0.18, H, 7, 0.6));
  for (let i = 0; i < 4; i++) { const b = trunk(0.12, 0.05, 2.5, 5); b.rotateZ(-0.9); b.rotateY(R() * 6); b.translate(0, H * (0.6 + R() * 0.3), 0); W.push(b); }
  for (let i = 0; i < 16; i++) { const a = R() * Math.PI * 2, d = R() * 2.8, y = H * 0.7 + R() * 3.5; L.push(card(3 + R() * 1.5, 2.2 + R(), Math.cos(a) * d, y, Math.sin(a) * d, R() * 3, (R() - 0.5) * 0.6)); }
  return { wood: mergeGeometries(W), leaves: mergeGeometries(L), r: 0.35, h: H };
}
function palm(kind) {
  const H = kind === 'moriche' ? 14 + R() * 6 : 8 + R() * 6, W = [trunk(0.22, 0.17, H, 7, 0.9)], L = [];
  const n = kind === 'moriche' ? 14 : 11;
  for (let i = 0; i < n; i++) L.push(frond(kind === 'moriche' ? 4.5 : 4, 0.9 * 0.3, H, 0, i / n * Math.PI * 2 + R() * 0.3, 0.35 + R() * 0.3));
  return { wood: mergeGeometries(W), leaves: mergeGeometries(L), r: 0.25, h: H, frond: true };
}
function fern() { const L = []; for (let i = 0; i < 9; i++) L.push(frond(1.3 + R() * 0.5, 0, 0.05, 0, i / 9 * Math.PI * 2, 0.5 + R() * 0.3)); return { leaves: mergeGeometries(L) }; }
function banana() {
  const H = 2.2 + R() * 1.2, W = [trunk(0.14, 0.11, H, 6)], L = [];
  for (let i = 0; i < 7; i++) { const g = new THREE.PlaneGeometry(0.9, 2.4, 1, 3); g.translate(0, 1.2, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getY(k) / 2.4; p.setZ(k, -t * t * 1.1); } g.rotateX(-0.7 - R() * 0.4); g.rotateY(i / 7 * Math.PI * 2 + R() * 0.4); g.translate(0, H, 0); g.computeVertexNormals(); L.push(g); }
  return { wood: mergeGeometries(W), leaves: mergeGeometries(L), r: 0.15, h: H };
}
function bush() { const L = []; for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = R() * 0.8; L.push(card(1.4 + R(), 1.1 + R() * 0.6, Math.cos(a) * d, 0.5 + R() * 0.8, Math.sin(a) * d, R() * 3, (R() - 0.5) * 0.5)); } return { leaves: mergeGeometries(L) }; }

// ------------------------------------------------------------------ materiales con viento
function leafMat(map, quality, wind, strength) {
  const m = quality >= 1 ? new THREE.MeshStandardMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.75, metalness: 0 }) : new THREE.MeshLambertMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = wind;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec4 wpF = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
      #else
      vec4 wpF = vec4(0.0);
      #endif
      float hF = max(0.0, position.y);
      float sw = sin(uTime * 1.3 + wpF.x * 0.13 + wpF.z * 0.11) * 0.6 + sin(uTime * 3.1 + position.x * 0.7 + wpF.z) * 0.25;
      transformed.x += sw * ${strength.toFixed(3)} * hF; transformed.z += cos(uTime * 1.1 + wpF.z * 0.1) * ${(strength * 0.6).toFixed(3)} * hF;`);
    // translucidez: la luz atraviesa un poco las hojas
    sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.rgb += vec3(0.02,0.035,0.0) * (1.0 - gl_FragColor.g);');
  };
  return m;
}
function depthMat(map) { return new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.42 }); }

// Siembra la vegetación. place(x,z) debe decir si se puede poner una planta ahí.
export function buildFoliage(group, W, level, quality, opts) {
  const { half, place, addCyl, densityMul = 1 } = opts;
  const b = level.biome, lm = level.landmark;
  const wet = b === 'selva' || b === 'pacifico';
  const andes = b === 'andes' || b === 'cafetero';
  const hot = b === 'caribe' || b === 'llanos' || b === 'isla';
  if (!(wet || andes || hot)) return null;
  rs = 777 + (level.id || '').length * 31;
  const wind = { value: 0 };
  if (!T.leaf) { T.leaf = leafCluster(105); T.leafA = leafCluster(92); T.frond = frondTex(); T.fern = fernTex(); T.banana = bananaTex(); T.bark = barkTex(); T.vine = vineTex(); T.bark.wrapS = T.bark.wrapT = THREE.RepeatWrapping; }
  const bark = quality >= 1 ? new THREE.MeshStandardMaterial({ map: T.bark, roughness: 0.95 }) : new THREE.MeshLambertMaterial({ map: T.bark });
  const M = { leaf: leafMat(wet ? T.leaf : T.leafA, quality, wind, 0.012), frond: leafMat(T.frond, quality, wind, 0.03), fern: leafMat(T.fern, quality, wind, 0.06), banana: leafMat(T.banana, quality, wind, 0.04), vine: leafMat(T.vine, quality, wind, 0.004) };
  const q = quality >= 1 ? 1 : 0.55, area = (half * 2 / 200) ** 2;
  const S = wet ? { ceiba: 34, mid: 170, palm: 110, banana: 220, fern: 1300, bush: 500 }
    : andes ? { ceiba: 6, mid: 150, palm: lm === 'cocora' ? 10 : 25, banana: b === 'cafetero' ? 260 : 60, fern: 600, bush: 500 }
    : { ceiba: 4, mid: 40, palm: 140, banana: 70, fern: 120, bush: 260 };
  const species = { ceiba, mid: midTree, palm: () => palm(b === 'llanos' || b === 'selva' ? 'moriche' : 'coco'), banana, fern, bush };
  const dummy = new THREE.Object3D(), out = [];
  for (const [name, n0] of Object.entries(S)) {
    const n = Math.round(n0 * q * area * densityMul); if (!n) continue;
    const variants = name === 'fern' || name === 'bush' ? 2 : 3;
    for (let v = 0; v < variants; v++) {
      const sp = species[name]();
      const pos = [];
      for (let i = 0; i < n / variants * 2 && pos.length < n / variants; i++) {
        const x = (R() * 2 - 1) * (half + (name === 'ceiba' || name === 'mid' ? 25 : 0)), z = (R() * 2 - 1) * (half + (name === 'ceiba' || name === 'mid' ? 25 : 0));
        const inside = Math.abs(x) < half - 2 && Math.abs(z) < half - 2;
        if (inside && !place(x, z, sp.r || 0.3)) continue;
        const y = W.heightAt(Math.max(-half, Math.min(half, x)), Math.max(-half, Math.min(half, z)));
        if (W.water > -100 && y < W.water + 0.2) continue;
        const s = 0.75 + R() * 0.5; pos.push([x, y, z, s, R() * 6.28]);
        if (inside && sp.r && sp.r > 0.12) addCyl(x, z, sp.r * s + 0.1, sp.h * s, sp.r > 0.3);
      }
      if (!pos.length) continue;
      const mk = (geo, mat, shadow) => {
        const im = new THREE.InstancedMesh(geo, mat, pos.length);
        pos.forEach(([x, y, z, s, ry], i) => { dummy.position.set(x, y - 0.05, z); dummy.rotation.set(0, ry, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
        im.castShadow = shadow && quality >= 1; im.receiveShadow = true; if (im.castShadow && mat.map && mat.alphaTest) im.customDepthMaterial = depthMat(mat.map);
        group.add(im); out.push(im); return im;
      };
      if (sp.wood) mk(sp.wood, bark, name === 'ceiba' || name === 'mid' || name === 'palm');
      if (sp.leaves) mk(sp.leaves, name === 'palm' ? M.frond : name === 'fern' ? M.fern : name === 'banana' ? M.banana : M.leaf, name === 'ceiba' || name === 'mid' || name === 'palm');
      if (sp.vines) mk(sp.vines, M.vine, false);
    }
  }
  return { wind, meshes: out };
}
