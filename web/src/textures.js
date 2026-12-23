// Texturas procedurales (sin archivos externos): camuflajes por facción, telas,
// metal, madera, polímero, detalle y relieve de terreno, normales de agua.
import * as THREE from 'three';

const hex = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);
const rnd = (() => { let a = 12345; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();
function shade(c, f) { const col = new THREE.Color(c); col.multiplyScalar(f); return '#' + col.getHexString(); }

// ---------------------------------------------------------------- patrones de tela
// Cada patrón pinta un rectángulo (x, y, w, h) del lienzo.
export const PATTERNS = {
  liso(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c); ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.07); weave(ctx, x, y, w, h); },
  // Camuflaje pixelado (digital) del Ejército: verdes, café y negro en bloques
  pixelado(ctx, x, y, w, h) {
    const cols = ['#5b6b45', '#7a7a52', '#3e4a30', '#2a2c22', '#8a845e'];
    ctx.fillStyle = cols[0]; ctx.fillRect(x, y, w, h);
    const s = Math.max(3, Math.round(w / 32));
    for (let k = 0; k < 3; k++) for (let i = 0; i < (w * h) / (s * s) * 0.45; i++) {
      const bx = x + Math.floor(rnd() * w / s) * s, by = y + Math.floor(rnd() * h / s) * s;
      ctx.fillStyle = cols[1 + Math.floor(rnd() * 4)];
      const cw = s * (1 + Math.floor(rnd() * 3)), ch = s * (1 + Math.floor(rnd() * 2));
      ctx.fillRect(bx, by, Math.min(cw, x + w - bx), Math.min(ch, y + h - by));
    }
    weave(ctx, x, y, w, h);
  },
  // Camuflaje de selva de la guerrilla: manchas orgánicas verde oliva, café y negro
  selva(ctx, x, y, w, h) {
    ctx.fillStyle = '#56603a'; ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (const [c, n, r] of [['#6e6a40', 14, 0.16], ['#3a3a24', 12, 0.12], ['#2a2418', 10, 0.08], ['#7a8a50', 6, 0.1]]) {
      ctx.fillStyle = c;
      for (let i = 0; i < n; i++) { blob(ctx, x + rnd() * w, y + rnd() * h, w * r * (0.6 + rnd()), h * r * (0.4 + rnd() * 0.7)); }
    }
    ctx.restore(); weave(ctx, x, y, w, h);
  },
  // Camuflaje gris urbano (Los Halcones / paramilitares)
  gris(ctx, x, y, w, h) {
    ctx.fillStyle = '#6c6c68'; ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (const [c, n] of [['#4a4a48', 16], ['#8a8a84', 12], ['#2c2c2c', 10]]) { ctx.fillStyle = c; for (let i = 0; i < n; i++) { const bx = x + rnd() * w, by = y + rnd() * h; ctx.save(); ctx.translate(bx, by); ctx.rotate(rnd() * 3); ctx.fillRect(-w * 0.12, -h * 0.03, w * (0.1 + rnd() * 0.2), h * (0.04 + rnd() * 0.05)); ctx.restore(); } }
    ctx.restore(); weave(ctx, x, y, w, h);
  },
  // Uniforme de la Policía: verde con costuras
  policia(ctx, x, y, w, h) { ctx.fillStyle = '#3e5a3c'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.06); weave(ctx, x, y, w, h); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + w * 0.48, y, w * 0.04, h); },
  // Chaleco reflectivo de la Policía con letrero
  chaleco(ctx, x, y, w, h) {
    ctx.fillStyle = '#c8e030'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.05);
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(x, y + h * 0.55, w, h * 0.08); ctx.fillRect(x, y + h * 0.72, w, h * 0.08);
    ctx.fillStyle = '#1a3a1a'; ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('POLICÍA', x + w * 0.25, y + h * 0.4); ctx.fillText('POLICÍA', x + w * 0.75, y + h * 0.4);
  },
  // Chaleco táctico (Ejército)
  tactico(ctx, x, y, w, h) { PATTERNS.pixelado(ctx, x, y, w, h); ctx.fillStyle = 'rgba(30,30,20,.55)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + w * (0.08 + i * 0.23), y + h * 0.55, w * 0.18, h * 0.3); ctx.fillStyle = '#f0d020'; ctx.fillRect(x + w * 0.6, y + h * 0.08, w * 0.12, h * 0.05); ctx.fillStyle = '#2050c0'; ctx.fillRect(x + w * 0.6, y + h * 0.13, w * 0.12, h * 0.025); ctx.fillStyle = '#d02020'; ctx.fillRect(x + w * 0.6, y + h * 0.155, w * 0.12, h * 0.025); },
  jean(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c || 0x2a3a5a); ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.12); ctx.strokeStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < w; i += 2) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h * 0.3, y + h); ctx.stroke(); } },
  rayas(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c); ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < h; i += h / 10) ctx.fillRect(x, y + i, w, h / 30); grain(ctx, x, y, w, h, 0.05); },
  cuadros(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c); ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < w; i += w / 6) ctx.fillRect(x + i, y, w / 14, h); for (let i = 0; i < h; i += h / 6) ctx.fillRect(x, y + i, w, h / 14); grain(ctx, x, y, w, h, 0.05); },
  vueltiao(ctx, x, y, w, h) { ctx.fillStyle = '#e8dcc0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#1a1a1a'; for (let r = 0; r < 6; r++) { const yy = y + h * (0.12 + r * 0.15); for (let i = 0; i < w; i += 8) ctx.fillRect(x + i, yy + ((i / 8) % 2) * 3, 5, 3); } grain(ctx, x, y, w, h, 0.06); },
  caucho(ctx, x, y, w, h) { const g = ctx.createLinearGradient(x, y, x + w, y); g.addColorStop(0, '#0c0c0c'); g.addColorStop(0.5, '#2a2a2a'); g.addColorStop(1, '#0c0c0c'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); },
  cuero(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c || 0x2a2018); ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.15); },
  piel(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c); ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.035); },
  pelo(ctx, x, y, w, h, c) { ctx.fillStyle = hex(c); ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < w * 1.5; i++) { const px = x + rnd() * w; ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + (rnd() - 0.5) * 6, y + h); ctx.stroke(); } },
  // armas
  metal(ctx, x, y, w, h) { ctx.fillStyle = '#26282a'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.18); ctx.strokeStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < h; i += 2) { ctx.beginPath(); ctx.moveTo(x, y + i); ctx.lineTo(x + w, y + i); ctx.stroke(); } },
  madera(ctx, x, y, w, h) { ctx.fillStyle = '#6a3c1c'; ctx.fillRect(x, y, w, h); for (let i = 0; i < h; i++) { ctx.fillStyle = `rgba(${40 + rnd() * 30},${15 + rnd() * 15},5,${0.15 + rnd() * 0.25})`; ctx.fillRect(x, y + i, w, 1); } for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(30,10,0,.35)'; ctx.beginPath(); ctx.ellipse(x + rnd() * w, y + rnd() * h, w * 0.2, h * 0.05, 0, 0, 6.3); ctx.stroke(); } },
  polimero(ctx, x, y, w, h) { ctx.fillStyle = '#1a1b1c'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.1); },
  oliva(ctx, x, y, w, h) { ctx.fillStyle = '#4a5636'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.1); },
  laton(ctx, x, y, w, h) { ctx.fillStyle = '#b08a3a'; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.1); },
  acero(ctx, x, y, w, h) { const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#d8dde2'); g.addColorStop(0.5, '#9aa2a8'); g.addColorStop(1, '#c8ced4'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); grain(ctx, x, y, w, h, 0.08); },
};
function grain(ctx, x, y, w, h, a) { const n = Math.floor(w * h / 6); for (let i = 0; i < n; i++) { const v = rnd() < 0.5 ? 0 : 255; ctx.fillStyle = `rgba(${v},${v},${v},${a * rnd()})`; ctx.fillRect(x + rnd() * w, y + rnd() * h, 1, 1); } }
function weave(ctx, x, y, w, h) { ctx.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < h; i += 2) ctx.fillRect(x, y + i, w, 1); }
function blob(ctx, cx, cy, rx, ry) { ctx.beginPath(); const n = 9; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, k = 0.65 + rnd() * 0.5; const px = cx + Math.cos(a) * rx * k, py = cy + Math.sin(a) * ry * k; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fill(); }

// ---------------------------------------------------------------- atlas
// Regiones en coordenadas UV [u0, v0, u1, v1] (v=0 abajo). La región "blanco"
// recibe el color por vértice; el resto se pinta con su patrón.
const S = 512;
export const REG = {
  top: [0, 0.5, 0.5, 1], pants: [0.5, 0.5, 1, 1], vest: [0, 0.25, 0.5, 0.5], hat: [0.5, 0.25, 0.75, 0.5],
  boots: [0.75, 0.25, 1, 0.5], skin: [0, 0, 0.25, 0.25], hair: [0.25, 0, 0.5, 0.25], extra: [0.5, 0, 0.75, 0.25], white: [0.78, 0.03, 0.97, 0.22],
};
export const WREG = {
  metal: [0, 0.5, 0.5, 1], madera: [0.5, 0.5, 1, 1], polimero: [0, 0, 0.5, 0.5], oliva: [0.5, 0.25, 0.75, 0.5], laton: [0.75, 0.25, 1, 0.5], acero: [0.5, 0, 0.75, 0.25], white: [0.78, 0.03, 0.97, 0.22],
};
function paint(ctx, reg, fn, ...a) { const [u0, v0, u1, v1] = reg; fn(ctx, u0 * S, (1 - v1) * S, (u1 - u0) * S, (v1 - v0) * S, ...a); }
const texCache = new Map();
function canvasTexture(draw, key, srgb = true) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = c.height = S; const ctx = c.getContext('2d');
  draw(ctx); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t); return t;
}
// Material de personaje según su "look"
const matCache = new Map();
export function humanMaterial(look, quality = 1) {
  const key = JSON.stringify([look.uniform, look.top, look.pants, look.topPat, look.pantsPat, look.vestPat, look.vest, look.boots, look.bootColor, look.skin, look.hair, look.hat, look.hatColor, look.hatPat, look.plainTop, quality]);
  if (matCache.has(key)) return matCache.get(key);
  const tex = canvasTexture((ctx) => {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, S, S);
    const U = look.uniform;
    const topPat = U === 'ejercito' ? 'pixelado' : U === 'guerrilla' ? (look.plainTop ? 'liso' : 'selva') : U === 'paramilitar' ? 'gris' : U === 'policia' ? 'policia' : (look.topPat || 'liso');
    paint(ctx, REG.top, PATTERNS[topPat], look.top ?? 0x4a6a33);
    const pantsPat = U === 'ejercito' ? 'pixelado' : U === 'guerrilla' ? 'selva' : U === 'paramilitar' ? 'gris' : U === 'policia' ? 'policia' : (look.pantsPat || 'jean');
    paint(ctx, REG.pants, PATTERNS[pantsPat], look.pants ?? 0x2d3a22);
    paint(ctx, REG.vest, PATTERNS[look.vestPat || (U === 'ejercito' ? 'tactico' : U === 'policia' ? 'chaleco' : 'liso')], look.vest ?? 0x3a3a2a);
    paint(ctx, REG.hat, PATTERNS[look.hatPat || (U === 'ejercito' && look.hat === 'casco' ? 'pixelado' : look.hat === 'vueltiao' ? 'vueltiao' : 'liso')], look.hatColor ?? 0x333333);
    paint(ctx, REG.boots, PATTERNS[look.boots === 'caucho' ? 'caucho' : 'cuero'], look.bootColor);
    paint(ctx, REG.skin, PATTERNS.piel, look.skin ?? 0x9a6644);
    paint(ctx, REG.hair, PATTERNS.pelo, look.hair ?? 0x161210);
    paint(ctx, REG.extra, PATTERNS.cuero, 0x3a2a18);
  }, 'h' + key);
  const m = quality >= 1 ? new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.85, metalness: 0 }) : new THREE.MeshLambertMaterial({ map: tex, vertexColors: true });
  matCache.set(key, m); return m;
}
let weaponMat = null;
export function weaponMaterial(quality = 1) {
  if (weaponMat && weaponMat.userData.q === quality) return weaponMat;
  const tex = canvasTexture((ctx) => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, S, S); for (const k of ['metal', 'madera', 'polimero', 'oliva', 'laton', 'acero']) paint(ctx, WREG[k], PATTERNS[k]); }, 'weapons');
  weaponMat = quality >= 1 ? new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.45, metalness: 0.55 }) : new THREE.MeshLambertMaterial({ map: tex, vertexColors: true });
  weaponMat.userData.q = quality; return weaponMat;
}

// ---------------------------------------------------------------- terreno
// Textura de detalle en escala de grises (multiplica el color por vértice) y su mapa de normales.
export function terrainDetail(kind = 'pasto') {
  return canvasTexture((ctx) => {
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, S, S);
    const img = ctx.getImageData(0, 0, S, S), d = img.data;
    // ruido de valor multi-octava + motas
    const N = (x, y, s) => { const xi = Math.floor(x / s), yi = Math.floor(y / s); const f = (a, b) => { const h = Math.sin((a * 127.1 + b * 311.7) % 1000) * 43758.5453; return h - Math.floor(h); }; const xf = x / s - xi, yf = y / s - yi; const sm = (t) => t * t * (3 - 2 * t); const w = S / s; const a = f(xi % w, yi % w), b = f((xi + 1) % w, yi % w), c = f(xi % w, (yi + 1) % w), e = f((xi + 1) % w, (yi + 1) % w); return (a + (b - a) * sm(xf)) * (1 - sm(yf)) + (c + (e - c) * sm(xf)) * sm(yf); };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let v = N(x, y, 64) * 0.4 + N(x, y, 16) * 0.35 + N(x, y, 4) * 0.25;
      if (kind === 'pasto') v = v * 0.7 + (rnd() < 0.18 ? rnd() * 0.5 : 0.15);
      if (kind === 'roca') v = 0.5 + (N(x, y, 32) - 0.5) * 0.8 + (rnd() - 0.5) * 0.15;
      if (kind === 'arena') v = 0.75 + (N(x, y, 8) - 0.5) * 0.3 + (rnd() - 0.5) * 0.1;
      if (kind === 'asfalto') v = 0.5 + (rnd() - 0.5) * 0.3;
      const g = Math.max(0, Math.min(255, 135 + v * 120));
      const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = g;
    }
    ctx.putImageData(img, 0, 0);
    if (kind === 'pasto') { for (let i = 0; i < 2200; i++) { ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.08 + rnd() * 0.12})`; const x = rnd() * S, y = rnd() * S; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 4, y - 3 - rnd() * 6); ctx.stroke(); } }
  }, 'td_' + kind, false);
}
export function noiseNormal(key = 'n', strength = 2.5, scale = 6) {
  return canvasTexture((ctx) => {
    const H = new Float32Array(S * S);
    for (let k = 0; k < 4; k++) { const s = scale * (1 << k); for (let i = 0; i < 260 * (k + 1); i++) { const cx = rnd() * S, cy = rnd() * S, r = S / s * (0.5 + rnd()); for (let y = -r; y < r; y++) for (let x = -r; x < r; x++) { const dd = (x * x + y * y) / (r * r); if (dd > 1) continue; const px = ((Math.floor(cx + x) % S) + S) % S, py = ((Math.floor(cy + y) % S) + S) % S; H[py * S + px] += (1 - dd) * (rnd() < 0.5 ? 1 : -1) / (k + 1); } } }
    const img = ctx.createImageData(S, S), d = img.data;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const hL = H[y * S + (x - 1 + S) % S], hR = H[y * S + (x + 1) % S], hD = H[((y + 1) % S) * S + x], hU = H[((y - 1 + S) % S) * S + x];
      let nx = (hL - hR) * strength, ny = (hD - hU) * strength, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      const i = (y * S + x) * 4; d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, 'nn_' + key, false);
}
export function repeatTex(t, r) { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(r, r); c.needsUpdate = true; return c; }
