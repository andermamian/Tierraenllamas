// Sangre: charcos que crecen bajo los cuerpos, salpicaduras en el suelo y rocío al impacto.
import * as THREE from 'three';
let poolTex = null, splatTex = [];
function canvasTex(draw, n = 128) { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function poolTexture() {
  if (poolTex) return poolTex;
  poolTex = canvasTex((x, n) => {
    const c = n / 2;
    for (let i = 0; i < 9; i++) { // borde irregular: varios lóbulos
      const a = Math.random() * Math.PI * 2, r = n * (0.16 + Math.random() * 0.14), d = n * Math.random() * 0.18;
      const g = x.createRadialGradient(c + Math.cos(a) * d, c + Math.sin(a) * d, 0, c + Math.cos(a) * d, c + Math.sin(a) * d, r);
      g.addColorStop(0, 'rgba(70,4,6,0.96)'); g.addColorStop(0.8, 'rgba(85,6,8,0.9)'); g.addColorStop(1, 'rgba(90,8,8,0)');
      x.fillStyle = g; x.beginPath(); x.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, r, 0, Math.PI * 2); x.fill();
    }
  }, 256);
  return poolTex;
}
function splatTexture() {
  if (splatTex.length < 4) splatTex.push(canvasTex((x, n) => {
    const c = n / 2; x.fillStyle = 'rgba(110,8,10,0.9)';
    x.beginPath(); x.arc(c, c, n * 0.12, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 18; i++) { const a = Math.random() * Math.PI * 2, d = n * (0.1 + Math.random() * 0.35), r = n * (0.01 + Math.random() * 0.04); x.beginPath(); x.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, r, 0, Math.PI * 2); x.fill(); }
  }));
  return splatTex[Math.floor(Math.random() * splatTex.length)];
}
const decals = [];
function decal(scene, tex, pos, size, groundY) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.25, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = Math.random() * Math.PI * 2; m.position.set(pos.x, groundY + 0.03, pos.z); m.scale.setScalar(size); m.renderOrder = 1;
  scene.add(m); decals.push(m); if (decals.length > 70) { const o = decals.shift(); o.parent && o.parent.remove(o); }
  return m;
}
export function clearGore() { decals.length = 0; pools.length = 0; }
// Charco que crece despacio bajo un cuerpo
const pools = [];
export function bloodPool(scene, pos, groundY, maxSize = 1.4) { const m = decal(scene, poolTexture(), pos, 0.05, groundY); pools.push({ m, t: 0, max: maxSize * (0.8 + Math.random() * 0.4) }); }
export function bloodSplat(scene, pos, groundY, size = 0.5) { decal(scene, splatTexture(), pos, size * (0.6 + Math.random() * 0.8), groundY); }
export function updateGore(dt) { for (let i = pools.length - 1; i >= 0; i--) { const p = pools[i]; p.t += dt; const k = 1 - Math.exp(-p.t / 6); p.m.scale.setScalar(0.05 + p.max * k); if (p.t > 30) pools.splice(i, 1); } }
// Superposición de sangre en pantalla (al recibir daño)
let overlay = null;
export function screenBlood() {
  if (overlay) return overlay;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 576; const x = c.getContext('2d');
  const g = x.createRadialGradient(512, 288, 180, 512, 288, 620); g.addColorStop(0, 'rgba(120,0,0,0)'); g.addColorStop(1, 'rgba(110,0,0,0.85)'); x.fillStyle = g; x.fillRect(0, 0, 1024, 576);
  for (let i = 0; i < 26; i++) { const ed = Math.random() < 0.5; const px = ed ? (Math.random() < 0.5 ? Math.random() * 160 : 864 + Math.random() * 160) : Math.random() * 1024; const py = ed ? Math.random() * 576 : (Math.random() < 0.5 ? Math.random() * 110 : 466 + Math.random() * 110); x.fillStyle = `rgba(${90 + Math.random() * 40},0,0,${0.35 + Math.random() * 0.4})`; x.beginPath(); x.arc(px, py, 8 + Math.random() * 40, 0, Math.PI * 2); x.fill(); for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(px + (Math.random() - 0.5) * 120, py + (Math.random() - 0.5) * 120, 2 + Math.random() * 7, 0, Math.PI * 2); x.fill(); } }
  overlay = c.toDataURL('image/png'); return overlay;
}
