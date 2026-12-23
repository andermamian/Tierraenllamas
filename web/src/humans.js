// Humanos realistas: mallas con esqueleto (rig Mixamo / Ready Player Me),
// animaciones de reposo, caminar y correr, uniformes repintados por bando,
// accesorios (cascos, gorras, boinas, pañoletas, chalecos, botas de caucho)
// y brazos con cinemática inversa (IK) para sostener el arma.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { PATTERNS } from './textures.js';

export const REAL = { ready: false, failed: false, camPos: new THREE.Vector3(), frame: 0 };
const TPL = {};
const V = () => new THREE.Vector3();
const tv1 = V(), tv2 = V(), tv3 = V(), tv4 = V(), tv5 = V(), tq1 = new THREE.Quaternion(), tq2 = new THREE.Quaternion(), tq3 = new THREE.Quaternion();

// ------------------------------------------------------------------ carga
export async function loadHumans(base = 'assets/humans/') {
  try {
    const loader = new GLTFLoader();
    const load = (f) => new Promise((res, rej) => loader.load(base + f, res, undefined, rej));
    const [h, s] = await Promise.all([load('hombre.glb'), load('soldado.glb')]);
    const clips = {};
    for (const c of s.animations) clips[c.name] = c;
    // hombre (Ready Player Me): huesos sin prefijo "mixamorig"
    const prep = (gltf, prefix, sceneScaleRef) => {
      const root = gltf.scene; root.updateMatrixWorld(true);
      const bones = {}; root.traverse(o => { if (o.isBone) bones[o.name.replace(/^mixamorig:?/, '')] = o; if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      const box = new THREE.Box3().setFromObject(root); const hgt = box.max.y - box.min.y;
      return { root, bones, prefix, height: hgt };
    };
    TPL.hombre = prep(h, '');
    TPL.soldado = prep(s, 'mixamorig');
    // Los esqueletos tienen distinto marco para la cadera (Mixamo rota el armazón 90°):
    // se convierte la rotación y posición de la cadera al marco del destino.
    const frame = (t) => { const hp = t.bones.Hips.parent; const q = new THREE.Quaternion(), sc = V(); hp.getWorldQuaternion(q); hp.getWorldScale(sc); const hw = t.bones.Hips.getWorldPosition(V()); return { q, s: sc.x, hipY: hw.y }; };
    const FS = frame(TPL.soldado);
    const make = (t) => {
      const out = {}; const FT = frame(t); const ratio = FT.hipY / FS.hipY;
      // corrección de rumbo: alinear el eje de caderas (izq→der) del clip con el del destino en reposo
      const lat = (bones, q) => bones.RightUpLeg.position.clone().sub(bones.LeftUpLeg.position).applyQuaternion(q).setY(0).normalize();
      const hq = clips.Idle.tracks.find(tr => /Hips\.quaternion$/.test(tr.name));
      const qs0 = new THREE.Quaternion().fromArray(hq.values, 0);
      const srcLat = lat(TPL.soldado.bones, FS.q.clone().multiply(qs0));
      const tq = new THREE.Quaternion(); t.bones.Hips.getWorldQuaternion(tq); const dstLat = lat(t.bones, tq);
      const Ryaw = new THREE.Quaternion().setFromUnitVectors(srcLat, dstLat);
      const qConv = FT.q.clone().invert().multiply(Ryaw).multiply(FS.q); const qInvT = FT.q.clone().invert().multiply(Ryaw);
      for (const k of ['Idle', 'Walk', 'Run']) {
        const c = clips[k].clone(); c.name = k;
        c.tracks = c.tracks.filter(tr => !/\.scale$/.test(tr.name) && (!/\.position$/.test(tr.name) || /Hips\.position$/.test(tr.name))).map(tr => {
          const nt = tr.clone(); const bone = tr.name.split('.')[0].replace(/^mixamorig:?/, '');
          nt.name = (t.prefix ? t.prefix + bone : bone) + '.' + tr.name.split('.').slice(1).join('.');
          if (/Hips\.quaternion$/.test(tr.name)) {
            const v = nt.values.slice(); const q = new THREE.Quaternion();
            for (let i = 0; i < v.length; i += 4) { q.fromArray(v, i); q.premultiply(qConv); q.toArray(v, i); }
            nt.values = v;
          }
          if (/Hips\.position$/.test(tr.name)) {
            const v = nt.values.slice(); const p = V(); let x0 = null, z0 = null;
            for (let i = 0; i < v.length; i += 3) {
              p.fromArray(v, i).multiplyScalar(FS.s).applyQuaternion(FS.q); // a mundo (origen)
              if (x0 === null) { x0 = p.x; z0 = p.z; }
              p.set((p.x - x0) * 0.25, p.y, (p.z - z0) * 0.25).multiplyScalar(ratio);
              p.applyQuaternion(qInvT).divideScalar(FT.s); p.toArray(v, i);
            }
            nt.values = v;
          }
          return nt;
        });
        out[k] = c;
      }
      return out;
    };
    // los nombres de nodo de three quitan ":" → "mixamorigHips"
    TPL.hombre.clips = make(TPL.hombre);
    REAL.ready = true;
  } catch (e) { console.warn('Humanos realistas no disponibles:', e); REAL.failed = true; }
  return REAL.ready;
}

// ------------------------------------------------------------------ texturas repintadas
const texCache = new Map();
function imgOf(map) { return map && map.image; }
// Repinta una textura de ropa conservando arrugas y costuras (luminancia) con un patrón de tela
function recolor(map, key, painter, keepSkin = false, skinTint = null, kMin = 0.35) {
  const id = map.uuid + key; if (texCache.has(id)) return texCache.get(id);
  const img = imgOf(map); if (!img || !img.width) return map;
  const W = Math.min(1024, img.width), H = Math.min(1024, img.height);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, W, H); const src = x.getImageData(0, 0, W, H);
  const p = document.createElement('canvas'); p.width = W; p.height = H; const px = p.getContext('2d', { willReadFrequently: true });
  painter(px, 0, 0, W, H); const pat = px.getImageData(0, 0, W, H);
  const s = src.data, d = pat.data;
  let avg = 0, n = 0; for (let i = 0; i < s.length; i += 16) { avg += (s[i] * 0.3 + s[i + 1] * 0.59 + s[i + 2] * 0.11); n++; } avg = Math.max(30, avg / n);
  const st = skinTint ? new THREE.Color(skinTint) : null;
  for (let i = 0; i < s.length; i += 4) {
    const r = s[i], g = s[i + 1], b = s[i + 2], L = (r * 0.3 + g * 0.59 + b * 0.11);
    if (keepSkin) {
      const isSkin = r > 70 && r > g * 1.06 && g > b * 1.02 && (r - b) > 25 && (r - b) < 130 && L > 70;
      if (isSkin) { if (st) { const k = L / 170; s[i] = Math.min(255, st.r * 255 * k * 1.1); s[i + 1] = Math.min(255, st.g * 255 * k * 1.1); s[i + 2] = Math.min(255, st.b * 255 * k * 1.1); } continue; }
      if (L < 28) continue; // pelo, ojos
    }
    const k = Math.min(1.6, Math.max(kMin, L / avg));
    s[i] = Math.min(255, d[i] * k); s[i + 1] = Math.min(255, d[i + 1] * k); s[i + 2] = Math.min(255, d[i + 2] * k);
  }
  x.putImageData(src, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = map.wrapS; t.wrapT = map.wrapT; t.anisotropy = 4;
  texCache.set(id, t); return t;
}
const pat = (name, col) => (ctx, x, y, w, h) => PATTERNS[name](ctx, x, y, w, h, col);

function uniformPatterns(L) {
  const U = L.uniform;
  const top = U === 'ejercito' ? pat('pixelado') : U === 'guerrilla' ? (L.plainTop ? pat('liso', 0x56603a) : pat('selva')) : U === 'paramilitar' ? pat('gris') : U === 'policia' ? pat('policia') : pat(L.topPat || 'liso', L.top ?? 0x4a6a33);
  const pants = U === 'ejercito' ? pat('pixelado') : U === 'guerrilla' ? pat('selva') : U === 'paramilitar' ? pat('gris') : U === 'policia' ? pat('policia') : pat(L.pantsPat || 'jean', L.pants ?? 0x2d3a5a);
  const topKey = U ? U + (L.plainTop ? 'p' : '') : (L.topPat || 'liso') + (L.top ?? 0);
  const pantsKey = U || (L.pantsPat || 'jean') + (L.pants ?? 0);
  return { top, pants, topKey, pantsKey };
}

const matCache = new Map();
function dressMaterials(clone, L, kind) {
  const P = uniformPatterns(L);
  const skin = new THREE.Color(L.skin ?? 0x9a6644), hair = new THREE.Color(L.hair ?? 0x161210);
  const skinRef = new THREE.Color(0xc89a80);
  const skinMul = new THREE.Color(skin.r / skinRef.r, skin.g / skinRef.g, skin.b / skinRef.b);
  const bootsCol = L.boots === 'caucho' ? 0x18181a : (L.bootColor ?? 0x2a2018);
  clone.traverse(o => {
    if (!o.isMesh) return;
    const m0 = o.material; const nm = m0.name || '';
    const key = kind + '|' + nm + '|' + JSON.stringify([P.topKey, P.pantsKey, L.skin, L.hair, bootsCol, L.face ? L.face.length + L.face.slice(-40) : 0]);
    if (matCache.has(key)) { o.material = matCache.get(key); return; }
    const m = m0.clone();
    if (kind === 'hombre') {
      if (/Outfit_Top/.test(nm)) { m.map = recolor(m0.map, 't2' + P.topKey, P.top, false, null, 0.66); m.color.set(0xffffff); } // kMin alto: tapa el corbatín y las solapas del traje original
      else if (/Outfit_Bottom/.test(nm)) { m.map = recolor(m0.map, 'p' + P.pantsKey, P.pants); m.color.set(0xffffff); }
      else if (/Footwear/.test(nm)) { m.map = recolor(m0.map, 'b' + bootsCol, pat(L.boots === 'caucho' ? 'caucho' : 'cuero', bootsCol)); }
      else if (/Skin/.test(nm) && L.face) { m.color.copy(skinMul); m.map = faceTexture(m0.map, L.face, skinMul); }
      else if (/Skin|Body/.test(nm)) { m.color.copy(skinMul); }
      else if (/Beard|Headwear|Hair/.test(nm) || nm === '') { m.color.copy(hair).multiplyScalar(3.2); }
    } else if (kind === 'mujer') {
      m.map = recolor(m0.map, 'f' + P.topKey + P.pantsKey + (L.skin ?? 0), P.top, true, skin);
    } else if (kind === 'soldado') {
      if (/Body/.test(nm)) m.map = recolor(m0.map, 's' + P.topKey, P.top);
    }
    m.roughness = Math.max(0.6, m.roughness ?? 0.8);
    if (/Outfit|Body|Skin/.test(nm)) { m.metalness = 0; m.metalnessMap = null; m.roughnessMap = null; m.roughness = /Skin/.test(nm) ? 0.62 : 0.88; } // tela mate: sin el brillo metálico del corbatín
    matCache.set(key, m); o.material = m;
  });
}

// ------------------------------------------------------------------ accesorios
const accMat = new Map();
function solid(col, pattern) {
  const k = col + '|' + (pattern || ''); if (accMat.has(k)) return accMat.get(k);
  let map = null;
  if (pattern) { const c = document.createElement('canvas'); c.width = c.height = 256; PATTERNS[pattern](c.getContext('2d'), 0, 0, 256, 256, col); map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; }
  const m = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : col, map, roughness: 0.85 }); accMat.set(k, m); return m;
}
// Grupo pegado a un hueso con la escala del hueso compensada (medidas en metros)
function attach(bone, model) {
  model.updateMatrixWorld(true);
  const g = new THREE.Group(); const s = V(); bone.getWorldScale(s); const ms = V(); model.getWorldScale(ms);
  g.scale.set(ms.x / s.x, ms.y / s.y, ms.z / s.z);
  // orientar el grupo con el modelo (no con el hueso): +Y arriba, -Z adelante
  bone.getWorldQuaternion(tq1); model.getWorldQuaternion(tq2); g.quaternion.copy(tq1.invert().multiply(tq2));
  bone.add(g); return g;
}
function hatMesh(L) {
  const hat = L.hat, col = L.hatColor ?? 0x333333; const g = new THREE.Group();
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = false; g.add(m); return m; };
  if (hat === 'casco') {
    const mat = solid(col, L.uniform === 'ejercito' ? 'pixelado' : null);
    add(new THREE.SphereGeometry(0.132, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat, 0, 0.06, 0.005).scale.set(1, 0.95, 1.12);
    add(new THREE.CylinderGeometry(0.138, 0.142, 0.03, 20), mat, 0, 0.055, 0.005).scale.set(1, 1, 1.12);
    add(new THREE.BoxGeometry(0.04, 0.03, 0.03), solid(0x1a1a1a), 0, 0.12, -0.13);
    add(new THREE.TorusGeometry(0.135, 0.008, 6, 24), solid(0x2a2a22), 0, 0.09, 0.005, Math.PI / 2);
  } else if (hat === 'gorra') {
    const mat = solid(col, L.uniform === 'ejercito' ? 'pixelado' : null);
    add(new THREE.SphereGeometry(0.115, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat, 0, 0.07, 0.01).scale.set(1, 0.7, 1.08);
    add(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 16, 1, false, -Math.PI / 2, Math.PI), mat, 0, 0.075, -0.1).scale.set(1, 1, 0.9);
  } else if (hat === 'boina') {
    add(new THREE.SphereGeometry(0.13, 18, 10), solid(col), -0.02, 0.1, 0.0).scale.set(1.05, 0.32, 1.05);
    add(new THREE.TorusGeometry(0.105, 0.012, 6, 20), solid(0x111111), 0, 0.085, 0.0, Math.PI / 2);
    add(new THREE.CircleGeometry(0.018, 8), solid(0xc8a020), 0.08, 0.11, -0.09, 0).rotation.y = 0.6;
  } else if (hat === 'panoleta') {
    add(new THREE.SphereGeometry(0.118, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), solid(col), 0, 0.055, 0.005).scale.set(1.02, 0.9, 1.1);
    add(new THREE.ConeGeometry(0.05, 0.12, 6), solid(col), 0, 0.03, 0.13, -1.9);
  } else if (hat === 'quepis') {
    const mat = solid(col);
    add(new THREE.CylinderGeometry(0.13, 0.11, 0.07, 18), mat, 0, 0.12, 0.0).scale.set(1, 1, 1.1);
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.01, 16, 1, false, -Math.PI / 2, Math.PI), solid(0x111111), 0, 0.08, -0.1);
    add(new THREE.TorusGeometry(0.112, 0.008, 6, 20), solid(0xc8a020), 0, 0.09, 0, Math.PI / 2);
  } else if (hat === 'aguadeno' || hat === 'vueltiao') {
    const mat = solid(col, hat === 'vueltiao' ? 'vueltiao' : null);
    add(new THREE.CylinderGeometry(0.1, 0.12, 0.11, 18), mat, 0, 0.12, 0);
    add(new THREE.CylinderGeometry(0.28, 0.28, 0.012, 24), mat, 0, 0.07, 0);
    add(new THREE.CylinderGeometry(0.122, 0.122, 0.025, 18), solid(0x111111), 0, 0.085, 0);
  } else if (hat === 'turbante') {
    add(new THREE.SphereGeometry(0.14, 16, 10), solid(col), 0, 0.1, 0.0).scale.set(1, 0.65, 1.05);
  } else if (hat === 'corona') {
    add(new THREE.CylinderGeometry(0.13, 0.12, 0.08, 18), solid(col), 0, 0.1, 0);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(new THREE.BoxGeometry(0.025, 0.14, 0.01), solid(i % 2 ? 0xe0c020 : 0x2080d0), Math.sin(a) * 0.13, 0.2, Math.cos(a) * 0.13).rotation.y = a; }
  } else return null;
  return g;
}
function torsoGear(L) {
  const g = new THREE.Group(); const U = L.uniform;
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = false; g.add(m); return m; };
  if (L.vestOn || L.vest !== undefined) {
    const vm = L.vestPat === 'chaleco' ? solid(0xc8e030, 'chaleco') : solid(L.vest ?? 0x3a3a2a, U === 'ejercito' ? 'tactico' : null);
    add(new THREE.CylinderGeometry(0.2, 0.185, 0.42, 16), vm, 0, -0.06, 0.0).scale.set(1.05, 1, 0.8);
    if (U === 'ejercito') for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.07, 0.1, 0.04), solid(0x3a3a2a), -0.08 + i * 0.08, -0.06, -0.14);
  }
  if (L.extra === 'canana') {
    const cm = solid(0x3a2a18, 'cuero'), bm = solid(0xc0a040);
    const belt = add(new THREE.BoxGeometry(0.05, 0.62, 0.02), cm, 0, 0.02, -0.135); belt.rotation.z = 0.75;
    for (let i = 0; i < 8; i++) { const t = -0.22 + i * 0.06; add(new THREE.CylinderGeometry(0.01, 0.01, 0.06, 6), bm, Math.sin(0.75) * -t, Math.cos(0.75) * t + 0.02, -0.15).rotation.z = 0.75; }
  }
  if (U === 'guerrilla' || U === 'ejercito' || L.extra === 'mochila') {
    const pm = solid(U === 'ejercito' ? 0x4a5236 : 0x3e4428, U === 'ejercito' ? 'pixelado' : null);
    add(new THREE.BoxGeometry(0.3, 0.42, 0.16), pm, 0, 0.0, 0.2);
    add(new THREE.BoxGeometry(0.32, 0.12, 0.13), solid(0x2a2a1a), 0, -0.24, 0.2);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 10), solid(0x1e3a1e), 0, 0.25, 0.2).rotation.z = Math.PI / 2;
  }
  if (L.patch) { const f = add(new THREE.PlaneGeometry(0.06, 0.04), flagMat(), 0.2, 0.1, 0.02); f.rotation.y = -Math.PI / 2; }
  if (L.armband) { add(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 10), solid(L.armband), 0.2, 0.08, 0); }
  if (L.extra === 'cruz') { add(new THREE.BoxGeometry(0.09, 0.025, 0.01), solid(0xcc2222), 0.08, 0.08, -0.15); add(new THREE.BoxGeometry(0.025, 0.09, 0.01), solid(0xcc2222), 0.08, 0.08, -0.15); }
  if (L.extra === 'corbata') { add(new THREE.BoxGeometry(0.045, 0.3, 0.012), solid(0x7a1010), 0, 0.02, -0.14); }
  return g;
}
let _flag = null;
function flagMat() { if (_flag) return _flag; const c = document.createElement('canvas'); c.width = 32; c.height = 24; const x = c.getContext('2d'); x.fillStyle = '#f5d000'; x.fillRect(0, 0, 32, 12); x.fillStyle = '#0038a8'; x.fillRect(0, 12, 32, 6); x.fillStyle = '#ce1126'; x.fillRect(0, 18, 32, 6); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; _flag = new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide }); return _flag; }
function bootMesh(L, side) {
  if (L.boots !== 'caucho') return null;
  const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.058, 0.34, 12), solid(0x141416)); m.position.y = -0.2; m.castShadow = true; g.add(m); return g;
}

// ------------------------------------------------------------------ construcción
export function makeRealHuman(look = {}) {
  const L = look;
  const kind = 'hombre';
  const T = TPL[kind];
  const model = SkeletonUtils.clone(T.root);
  const root = new THREE.Group(); const fall = new THREE.Group(); root.add(fall); fall.add(model);
  const sc = (L.heavy ? 1.03 : L.slim ? 0.98 : 1) * (L.female ? 1.66 / T.height : 1.78 / T.height);
  model.scale.setScalar(sc); if (L.heavy) model.scale.x *= 1.12, model.scale.z *= 1.12; if (L.female) model.scale.x *= 0.9, model.scale.z *= 0.92;
  model.rotation.y = Math.PI; // los modelos miran a +Z; el juego usa -Z como frente
  dressMaterials(model, L, kind);
  const bones = {}; model.traverse(o => { if (o.isBone) bones[o.name.replace(/^mixamorig:?/, '')] = o; });
  model.traverse(o => { if (!o.isMesh) return; if (/Beard/.test(o.name) && (!L.beard || L.female)) o.visible = false; if (/Headwear/.test(o.material?.name || '') && (L.hat && L.hat !== 'none' || L.uniform || L.female)) o.visible = false; if (/Teeth/.test(o.name)) o.visible = false; o.castShadow = /Body|Outfit/.test(o.name); });
  root.updateMatrixWorld(true);
  const mixer = new THREE.AnimationMixer(model);
  const actions = {}; for (const k in T.clips) { actions[k] = mixer.clipAction(T.clips[k]); actions[k].play(); actions[k].setEffectiveWeight(k === 'Idle' ? 1 : 0); }
  const u = root.userData;
  Object.assign(u, { real: true, mixer, actions, bones, model, fall, anim: 0, weights: { Idle: 1, Walk: 0, Run: 0 }, phase: Math.random() });
  // accesorios
  if (bones.Head) {
    const g = attach(bones.Head, root); u.hat = g;
    const top = bones.HeadTop_End ? bones.HeadTop_End.getWorldPosition(V()).sub(bones.Head.getWorldPosition(V())).length() / root.scale.y : 0.2;
    const lift = top - 0.135;
    const hm = hatMesh(L); if (hm) { hm.position.y = lift; g.add(hm); }
    const hasHat = hm && L.hat !== 'panoleta';
    // pelo propio: gorro de pelo corto, o pelo largo con cola para mujeres
    const hairM = solid(L.hair ?? 0x161210);
    if (!hasHat || L.female) { const cap = new THREE.Mesh(new THREE.SphereGeometry(0.112, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM); cap.position.set(0, lift + 0.035, 0.012); cap.scale.set(1.02, 0.95, 1.1); g.add(cap); }
    if (L.female || L.longHair) {
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.2, 4, 8), hairM); tail.position.set(0, lift - 0.12, 0.12); tail.rotation.x = 0.35; g.add(tail);
      const back = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 10), hairM); back.position.set(0, lift - 0.03, 0.04); back.scale.set(1.05, 1.1, 1); g.add(back);
    }
  }
  if (bones.Spine2) { const g = attach(bones.Spine2, root); g.add(torsoGear(L)); }
  for (const side of ['Left', 'Right']) { const b = bones[side + 'Leg']; const bm = bootMesh(L, side); if (b && bm) { const g = attach(b, root); g.add(bm); g.position.y = 0; } }
  if (L.glasses && bones.Head) { const g = attach(bones.Head, root); const gl = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.01), solid(0x111111)); gl.position.set(0, 0.07, -0.1); g.add(gl); }
  // soporte del arma: a la altura del pecho, gira con la inclinación de la mira
  const mount = new THREE.Group(); mount.position.set(0.09, 1.38 * (sc * T.height / 1.78), -0.12); root.add(mount); u.mount = mount;
  u.chestY = mount.position.y;
  return root;
}

// ------------------------------------------------------------------ IK de dos huesos
function solveIK(upper, lower, end, target, pole) {
  const a = upper.getWorldPosition(tv1), b = lower.getWorldPosition(tv2), c = end.getWorldPosition(tv3);
  const la = a.distanceTo(b), lb = b.distanceTo(c);
  const t = tv4.copy(target); const at = t.clone().sub(a); let d = at.length(); d = Math.min(Math.max(d, Math.abs(la - lb) + 1e-3), la + lb - 1e-3); at.setLength(d);
  const cosA = (la * la + d * d - lb * lb) / (2 * la * d); const ang = Math.acos(Math.min(1, Math.max(-1, cosA)));
  const dir = at.clone().normalize(); const pn = pole.clone().sub(a); pn.sub(dir.clone().multiplyScalar(pn.dot(dir))).normalize();
  const elbow = a.clone().add(dir.clone().multiplyScalar(Math.cos(ang) * la)).add(pn.multiplyScalar(Math.sin(ang) * la));
  rotateTo(upper, b.clone().sub(a), elbow.clone().sub(a));
  upper.updateMatrixWorld(true);
  const b2 = lower.getWorldPosition(V()), c2 = end.getWorldPosition(V());
  rotateTo(lower, c2.sub(b2), a.clone().add(at).sub(b2));
  lower.updateMatrixWorld(true);
}
function rotateTo(bone, from, to) {
  tq1.setFromUnitVectors(from.normalize(), to.normalize());
  bone.parent.getWorldQuaternion(tq2); bone.getWorldQuaternion(tq3);
  tq3.premultiply(tq1); bone.quaternion.copy(tq2.invert().multiply(tq3));
}
function rotWorld(bone, axis, ang) {
  tq1.setFromAxisAngle(axis, ang); bone.parent.getWorldQuaternion(tq2); bone.getWorldQuaternion(tq3);
  tq3.premultiply(tq1); bone.quaternion.copy(tq2.invert().multiply(tq3)); bone.updateMatrixWorld(true);
}

// ------------------------------------------------------------------ animación
const GRIP = { // puntos de agarre en el sistema del arma (-Z adelante)
  default: { r: [0, -0.05, 0.08], l: [0, -0.05, -0.3] },
  ak47: { r: [0, -0.06, 0.1], l: [0, -0.04, -0.28] }, galil: { r: [0, -0.06, 0.1], l: [0, -0.04, -0.3] }, m4a1: { r: [0, -0.06, 0.1], l: [0, -0.04, -0.28] },
  dragunov: { r: [0, -0.06, 0.12], l: [0, -0.04, -0.34] }, m60: { r: [0, -0.06, 0.1], l: [0, -0.06, -0.32] }, remington870: { r: [0, -0.05, 0.1], l: [0, -0.05, -0.32] },
  mini_uzi: { r: [0, -0.08, 0.02], l: [0, -0.06, -0.1] }, beretta92: { r: [0, -0.06, 0.06], l: [0.02, -0.07, 0.07] }, rpg7: { r: [0, -0.1, 0.0], l: [0, -0.1, -0.35] },
};
export function realSetWeapon(h, id, makeWeapon) {
  const u = h.userData;
  if (u.weapon) { u.weapon.parent && u.weapon.parent.remove(u.weapon); u.weapon = null; }
  u.weaponId = id || null;
  if (!id) return;
  u.weapon = makeWeapon(id);
  if (id === 'machete') { const g = attach(u.bones.RightHand, h); g.add(u.weapon); u.weapon.position.set(0, -0.06, -0.02); u.weapon.rotation.x = Math.PI / 2; }
  else if (id === 'rpg7') { u.weapon.position.set(0.02, 0.12, 0); u.mount.add(u.weapon); }
  else { u.weapon.position.set(id === 'beretta92' ? -0.1 : 0, id === 'beretta92' ? -0.02 : 0, id === 'beretta92' ? -0.28 : 0); u.mount.add(u.weapon); }
}
const AX = V(), UP = new THREE.Vector3(0, 1, 0);
export function realAnimate(h, dt, speed, pose, aimPitch = 0) {
  const u = h.userData, B = u.bones;
  if (pose === 'dead') return realDeath(h, dt);
  if (u.death) { u.death = null; u.fall.rotation.set(0, 0, 0); u.fall.position.set(0, 0, 0); }
  if (pose === 'wounded' || pose === 'crawl') return realWounded(h, dt, speed, pose);
  if (u.woundBase) { u.woundBase = null; u.model.position.y = 0; if (u.weapon) u.weapon.visible = true; }
  const run = pose === 'run', crouch = pose === 'crouch' || pose === 'kneel' || pose === 'cower';
  // mezcla de clips
  const want = { Idle: 0, Walk: 0, Run: 0 };
  if (speed > 0.25) { if (run || speed > 5) want.Run = 1; else want.Walk = 1; } else want.Idle = 1;
  for (const k in want) { u.weights[k] += (want[k] - u.weights[k]) * Math.min(1, dt * 8); u.actions[k].setEffectiveWeight(u.weights[k]); }
  u.actions.Walk.timeScale = Math.max(0.5, Math.min(2.2, speed / 1.6));
  u.actions.Run.timeScale = Math.max(0.6, Math.min(1.6, speed / 5.5));
  // lejos de la cámara: animar a menor frecuencia y sin IK (no se nota)
  const far = !!REAL.scene && h.parent === REAL.scene && REAL.camPos.distanceToSquared(h.position) > 40 * 40;
  if (far) { u.acc = (u.acc || 0) + dt; if (((REAL.frame + u.phase * 7) | 0) % 4) return; u.mixer.update(u.acc); u.acc = 0; }
  else u.mixer.update(dt);
  h.updateMatrixWorld(true);
  const right = AX.set(1, 0, 0).applyQuaternion(h.getWorldQuaternion(tq1)); // eje lateral del personaje
  // agachado / de rodillas: caderas abajo y piernas flexionadas
  const mdl = u.model;
  if (crouch) {
    mdl.position.y = pose === 'kneel' ? -0.45 : -0.38;
    if (B.LeftUpLeg) {
      rotWorld(B.LeftUpLeg, right, pose === 'kneel' ? 1.5 : 1.25); rotWorld(B.LeftLeg, right, pose === 'kneel' ? -1.5 : -1.95);
      rotWorld(B.RightUpLeg, right, pose === 'kneel' ? -0.1 : 1.0); rotWorld(B.RightLeg, right, pose === 'kneel' ? -1.5 : -1.75);
      if (B.Spine) rotWorld(B.Spine, right, -0.2);
    }
  } else mdl.position.y = 0;
  if (u.flinch > 0) { u.flinch = Math.max(0, u.flinch - dt * 4); if (B.Spine1) rotWorld(B.Spine1, right, -u.flinch * 0.45); if (B.Head) rotWorld(B.Head, right, -u.flinch * 0.5); }
  const w = u.weaponId;
  if (u.weapon) u.weapon.visible = pose !== 'surrender';
  if (far) { if (u.weapon && w !== 'machete') { u.mount.position.y = u.chestY - 0.1; u.mount.rotation.set(-0.5, 0.5, 0); } return; }
  if (pose === 'surrender' || pose === 'cower') {
    const up = pose === 'surrender';
    for (const s of ['Left', 'Right']) {
      const sh = B[s + 'Arm'], fa = B[s + 'ForeArm'], hd = B[s + 'Hand']; if (!sh) continue;
      const sg = s === 'Left' ? -1 : 1;
      const tgt = h.localToWorld(V().set(sg * 0.25, up ? 2.0 : 1.45 + mdl.position.y, up ? -0.05 : -0.18));
      solveIK(sh, fa, hd, tgt, h.localToWorld(V().set(sg * 0.6, 1.2, 0.3)));
    }
    return;
  }
  if (!w || w === 'machete') {
    if (w === 'machete' && u.swing && B.RightArm) rotWorld(B.RightArm, right, -u.swing * 0.9);
    return;
  }
  // arma en el pecho; inclinada según la mira; brazos con IK al arma
  const m = u.mount; const lowered = run && pose !== 'aim';
  m.position.y = u.chestY + mdl.position.y - (lowered ? 0.12 : 0);
  m.rotation.x = lowered ? -0.55 : aimPitch; m.rotation.y = lowered ? 0.5 : 0;
  if (B.Spine1 && !lowered) rotWorld(B.Spine1, right, aimPitch * 0.35);
  h.updateMatrixWorld(true);
  const G = GRIP[w] || GRIP.default;
  const wp = u.weapon;
  const tr = wp.localToWorld(V().fromArray(G.r)), tl = wp.localToWorld(V().fromArray(G.l));
  if (B.RightArm) solveIK(B.RightArm, B.RightForeArm, B.RightHand, tr, h.localToWorld(V().set(0.6, 0.9 + mdl.position.y, 0.4)));
  if (B.LeftArm) solveIK(B.LeftArm, B.LeftForeArm, B.LeftHand, tl, h.localToWorld(V().set(-0.5, 0.8 + mdl.position.y, -0.1)));
  // manos alineadas con el arma
  wp.getWorldQuaternion(tq1);
  if (B.RightHand) { B.RightHand.parent.getWorldQuaternion(tq2); B.RightHand.quaternion.copy(tq2.invert().multiply(tq1.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, Math.PI / 2))))); }
}

// ------------------------------------------------------------------ retratos 3D
let pr = null;
export function realPortrait(look, name) {
  try {
    if (!pr) { const c = document.createElement('canvas'); c.width = c.height = 128; pr = { r: new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: false, preserveDrawingBuffer: true }), cache: new Map(), scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(24, 1, 0.05, 10) }; pr.r.outputColorSpace = THREE.SRGBColorSpace; pr.r.toneMapping = THREE.ACESFilmicToneMapping; pr.r.toneMappingExposure = 1.0; pr.scene.background = new THREE.Color(0x1b1b1b); pr.scene.add(new THREE.HemisphereLight(0xffffff, 0x404040, 1.6)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(0.6, 2.4, -2); pr.scene.add(d); }
    const key = JSON.stringify(look); if (pr.cache.has(key)) return pr.cache.get(key);
    const h = makeRealHuman(look); pr.scene.add(h); realAnimate(h, 0.01, 0, 'idle', 0);
    h.updateMatrixWorld(true); const head = h.userData.bones.Head.getWorldPosition(V());
    pr.cam.position.set(head.x + 0.12, head.y + 0.05, head.z - 0.75); pr.cam.lookAt(head.x, head.y + 0.02, head.z);
    pr.r.render(pr.scene, pr.cam); const url = pr.r.domElement.toDataURL('image/jpeg', 0.85); pr.scene.remove(h);
    pr.cache.set(key, url); return url;
  } catch (e) { return null; }
}

// ------------------------------------------------------------------ heridas y muertes
// Pose base congelada (reposo) para construir encima las poses procedurales
function freezeBase(h) {
  const u = h.userData;
  for (const k in u.actions) u.actions[k].setEffectiveWeight(k === 'Idle' ? 1 : 0);
  u.weights = { Idle: 1, Walk: 0, Run: 0 };
  u.mixer.update(0.0001); u.model.position.y = 0;
  const base = new Map(); u.model.traverse(o => { if (o.isBone) base.set(o, o.quaternion.clone()); }); return base;
}
function restore(base) { for (const [b, q] of base) b.quaternion.copy(q); }
const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x; // caída con aceleración (gravedad)
const smooth = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const AXR = V(), AXF = V(), AXU = new THREE.Vector3(0, 1, 0);
export function realHit(h, dir) { const u = h.userData; if (!u || !u.real) return; u.flinch = Math.min(1, (u.flinch || 0) + 0.7); }
// Muerte: el cuerpo se desploma según de dónde vino el disparo (atrás, adelante, de rodillas, de lado)
function realDeath(h, dt) {
  const u = h.userData, B = u.bones, F = u.fall;
  if (!u.death) {
    const kinds = ['back', 'front', 'knees', 'side'];
    u.death = { t: 0, kind: u.deathKind || kinds[Math.floor(Math.random() * kinds.length)], side: Math.random() < 0.5 ? -1 : 1, base: freezeBase(h), arm: Math.random(), head: (Math.random() - 0.5) * 1.2, legL: Math.random(), legR: Math.random() };
    if (u.weapon && u.weaponId !== 'machete') u.weapon.visible = false;
    u.flinch = 0;
  }
  const D = u.death; D.t += dt; const t = D.t;
  if (t > 4 && D.settled) return; // ya está en el suelo
  restore(D.base);
  const kneel = D.kind === 'knees' ? smooth(t / 0.45) : 0;
  const tf = D.kind === 'knees' ? t - 0.4 : D.kind === 'drop' ? t - 0.05 : t;
  const dur = D.kind === 'front' || D.kind === 'knees' ? 0.85 : 0.8;
  let th = (Math.PI / 2) * ease(tf / dur);
  if (tf > dur) th = Math.PI / 2 - 0.06 * Math.exp(-(tf - dur) * 6) * Math.abs(Math.sin((tf - dur) * 18)); // rebote al tocar el suelo
  const lay = Math.min(1, th / (Math.PI / 2));
  // rodillas que ceden al inicio de la caída
  const buckle = Math.sin(Math.min(1, tf / dur) * Math.PI) * 0.9 + kneel * 1.2;
  F.rotation.set(0, 0, 0); F.position.set(0, 0, 0);
  if (D.kind === 'back') { F.rotation.x = th; F.position.z = 0.25 * lay; }
  else if (D.kind === 'front' || D.kind === 'knees' || D.kind === 'drop') { F.rotation.x = -th * (D.kind === 'drop' ? 0.95 : 1); F.position.z = -0.2 * lay - kneel * 0.15; }
  else { F.rotation.z = th * D.side; F.position.x = 0.2 * lay * D.side; }
  F.position.y = 0.11 * lay - kneel * 0.48 * (1 - lay);
  h.updateMatrixWorld(true);
  const q = h.getWorldQuaternion(tq1).clone().multiply(F.quaternion);
  AXR.set(1, 0, 0).applyQuaternion(q); AXF.set(0, 0, 1).applyQuaternion(q); const up = V().set(0, 1, 0).applyQuaternion(q);
  // piernas: se doblan mientras cae y quedan algo flexionadas
  if (B.LeftUpLeg) {
    const settleL = 0.25 + D.legL * 0.45, settleR = 0.15 + D.legR * 0.5;
    const bl = Math.max(buckle, lay * settleL), br = Math.max(buckle * 0.8, lay * settleR);
    rotWorld(B.LeftUpLeg, AXR, bl * 0.9); rotWorld(B.LeftLeg, AXR, -bl * 1.4);
    rotWorld(B.RightUpLeg, AXR, br * 0.9); rotWorld(B.RightLeg, AXR, -br * 1.4);
  }
  // torso y cabeza flojos
  if (B.Spine1) rotWorld(B.Spine1, AXR, (D.kind === 'back' ? 0.25 : -0.3) * lay);
  if (B.Neck) rotWorld(B.Neck, up, D.head * lay);
  if (B.Head) rotWorld(B.Head, AXR, (D.kind === 'back' ? 0.35 : -0.2) * lay);
  // brazos abiertos al caer
  for (const [s, sg] of [['Left', -1], ['Right', 1]]) {
    const a = B[s + 'Arm'], fa = B[s + 'ForeArm']; if (!a) continue;
    const spread = (0.6 + (s === 'Left' ? D.arm : 1 - D.arm) * 0.9) * lay;
    rotWorld(a, AXF, sg * spread * (D.kind === 'front' ? 0.6 : 1));
    if (D.kind === 'front' || D.kind === 'knees') rotWorld(a, AXR, -0.9 * lay);
    rotWorld(fa, up, sg * 0.5 * lay);
  }
  if (t > 1.6) D.settled = true;
}
// Herido en el suelo: sentado, una mano en la herida y la otra apoyada; se arrastra hacia atrás
function realWounded(h, dt, speed, pose) {
  const u = h.userData, B = u.bones;
  if (!u.woundBase) { u.woundBase = freezeBase(h); if (u.weapon) u.weapon.visible = false; }
  u.wt = (u.wt || 0) + dt * (speed > 0.05 ? 6 : 1.2);
  restore(u.woundBase);
  const mdl = u.model; mdl.position.y = -0.8 + Math.sin(u.wt) * (speed > 0.05 ? 0.03 : 0.005);
  h.updateMatrixWorld(true);
  const right = AXR.set(1, 0, 0).applyQuaternion(h.getWorldQuaternion(tq1));
  if (B.LeftUpLeg) {
    const k = speed > 0.05 ? Math.sin(u.wt) * 0.35 : 0;
    rotWorld(B.LeftUpLeg, right, 1.45 + k); rotWorld(B.LeftLeg, right, -0.35 - k * 0.8);
    rotWorld(B.RightUpLeg, right, 1.3 - k); rotWorld(B.RightLeg, right, -0.9 + k * 0.8);
  }
  if (B.Spine) rotWorld(B.Spine, right, 0.4 + Math.sin(u.wt * 0.7) * 0.03);
  if (B.Head) rotWorld(B.Head, right, -0.35);
  h.updateMatrixWorld(true);
  const belly = B.Spine ? B.Spine.getWorldPosition(V()).add(V().set(0, 0, -0.16).applyQuaternion(tq1)) : null;
  if (belly && B.RightArm) solveIK(B.RightArm, B.RightForeArm, B.RightHand, belly, h.localToWorld(V().set(0.6, 0.4, -0.2)));
  if (B.LeftArm) solveIK(B.LeftArm, B.LeftForeArm, B.LeftHand, h.localToWorld(V().set(-0.32, 0.05, 0.38)), h.localToWorld(V().set(-0.6, 0.6, 0.6)));
}

// ------------------------------------------------------------------ cara desde la foto del jugador
// La foto recortada (256×320, ojos y boca alineados con la guía) se pinta sobre la zona de la cara
// de la textura de la cabeza, con bordes difuminados. Se divide por el tinte de piel del material
// para que, al multiplicarse, la foto conserve sus colores reales.
const faceCache = new Map();
function faceTexture(map, faceURL, mul) {
  const id = map.uuid + faceURL.length + faceURL.slice(-60); if (faceCache.has(id)) return faceCache.get(id);
  const img0 = map.image; const S = 1024; const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  if (img0 && img0.width) x.drawImage(img0, 0, 0, S, S); else { x.fillStyle = '#c89a80'; x.fillRect(0, 0, S, S); }
  const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const im = new Image();
  im.onload = () => {
    const sx = 200 / 87, sy = 180 / 82; const dx = 410 - 84.5 * sx, dy = 314 - 121 * sy, dw = 256 * sx, dh = 320 * sy;
    const f = document.createElement('canvas'); f.width = f.height = S; const fx = f.getContext('2d', { willReadFrequently: true });
    fx.drawImage(im, dx, dy, dw, dh);
    // máscara elíptica con borde suave
    fx.globalCompositeOperation = 'destination-in'; fx.save(); fx.translate(510, 425); fx.scale(1, 1.38);
    const g = fx.createRadialGradient(0, 0, 120, 0, 0, 220); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    fx.fillStyle = g; fx.fillRect(-300, -300, 600, 600); fx.restore(); fx.globalCompositeOperation = 'source-over';
    const d = fx.getImageData(0, 0, S, S), p = d.data; const mr = Math.max(0.2, mul.r), mg = Math.max(0.2, mul.g), mb = Math.max(0.2, mul.b);
    for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; p[i] = Math.min(255, p[i] / mr); p[i + 1] = Math.min(255, p[i + 1] / mg); p[i + 2] = Math.min(255, p[i + 2] / mb); }
    fx.putImageData(d, 0, 0); x.drawImage(f, 0, 0); t.needsUpdate = true; if (pr) pr.cache.clear();
  };
  im.src = faceURL; faceCache.set(id, t); return t;
}
