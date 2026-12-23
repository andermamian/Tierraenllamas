// Vista en primera persona estilo Call of Duty: brazos con la manga del uniforme, arma en mano,
// apuntar con la mira (ADS), balanceo al caminar, inercia al mirar, retroceso, recarga y cambio de arma.
// Se dibuja en una segunda pasada para que el arma nunca atraviese paredes.
import * as THREE from 'three';
import { makeWeapon } from './models.js';
import { PATTERNS } from './textures.js';

const lerp = (a, b, t) => a + (b - a) * t;
function tex(painter, col, n = 128) { const c = document.createElement('canvas'); c.width = c.height = n; painter(c.getContext('2d'), 0, 0, n, n, col); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function sleevePattern(U) { return U === 'ejercito' ? 'pixelado' : U === 'guerrilla' ? 'selva' : U === 'paramilitar' ? 'gris' : U === 'policia' ? 'policia' : 'liso'; }

export class ViewModel {
  constructor(look, role) {
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(60, 1, 0.01, 10);
    this.scene.add(this.cam);
    this.hemi = new THREE.HemisphereLight(0xdfe8ff, 0x6a5a40, 1.6); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff2dd, 1.6); this.scene.add(this.sun); this.scene.add(this.sun.target);
    this.root = new THREE.Group(); this.cam.add(this.root);
    this.gun = new THREE.Group(); this.root.add(this.gun);
    const L = look || {}; const U = L.uniform;
    const sleeve = new THREE.MeshStandardMaterial({ map: tex(PATTERNS[sleevePattern(U)], L.top ?? 0x56603a), roughness: 0.9 });
    const gloves = role === 'soldado' || U === 'ejercito' || U === 'policia';
    const hand = new THREE.MeshStandardMaterial({ color: gloves ? 0x1c1c1c : (L.skin ?? 0x9a6644), roughness: gloves ? 0.7 : 0.6 });
    this.mats = { sleeve, hand };
    this.arms = { r: this.makeArm(true), l: this.makeArm(false) };
    this.root.add(this.arms.r.g, this.arms.l.g);
    this.t = 0; this.kick = 0; this.kickR = 0; this.swayX = 0; this.swayY = 0; this.ads = 0; this.sw = 0; this.sprint = 0; this.id = null;
    this.muzzle = new THREE.Object3D();
  }
  // Brazo: manga (antebrazo y parte del brazo) + mano con dedos simplificados
  makeArm(right) {
    const g = new THREE.Group();
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 1, 12, 1, true), this.mats.sleeve); g.add(fore);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.03, 12), this.mats.sleeve); g.add(cuff);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.03, 0.09), this.mats.hand); g.add(palm);
    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.026, 0.05), this.mats.hand); g.add(fingers);
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.05), this.mats.hand); g.add(thumb);
    return { g, fore, cuff, palm, fingers, thumb, right };
  }
  setWeapon(id) {
    if (this.id === id) return; this.id = id;
    while (this.gun.children.length) this.gun.remove(this.gun.children[0]);
    if (!id) return;
    const w = makeWeapon(id); this.gun.add(w); w.traverse(o => { if (o.isMesh) o.castShadow = false; });
    const box = new THREE.Box3().setFromObject(w);
    this.sightY = id === 'machete' ? 0 : box.max.y - (id === 'rpg7' ? 0.04 : 0.012);
    this.len = box.min.z;
    this.muzzle.position.set(0, 0.0, box.min.z); w.add(this.muzzle);
    this.grip = { r: new THREE.Vector3(0, -0.07, id === 'beretta92' ? 0.03 : 0.1), l: new THREE.Vector3(id === 'beretta92' ? 0.01 : 0, -0.05, id === 'beretta92' ? 0.04 : Math.max(box.min.z * 0.55, -0.34)) };
    if (id === 'rpg7') { this.grip.r.set(0, -0.12, 0.05); this.grip.l.set(0, -0.1, -0.3); }
    if (id === 'machete') { this.grip.r.set(0, 0, 0.0); this.grip.l = null; w.rotation.set(-1.2, 0, 0); }
    this.sw = 1; // animación de sacar el arma
  }
  placeArm(arm, handPos, elbowOff, shoulderOff) {
    const hand = handPos, elbow = hand.clone().add(elbowOff), sh = elbow.clone().add(shoulderOff);
    const seg = (mesh, a, b) => { const d = b.clone().sub(a); const len = d.length(); mesh.position.copy(a).addScaledVector(d, 0.5); mesh.scale.set(1, len, 1); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
    seg(arm.fore, hand.clone().add(elbow.clone().sub(hand).multiplyScalar(0.12)), elbow.clone().add(sh.clone().sub(elbow).multiplyScalar(0.9)));
    const dir = elbow.clone().sub(hand).normalize();
    arm.cuff.position.copy(hand).addScaledVector(dir, 0.08); arm.cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    // la mano envuelve la empuñadura
    const q = this.gun.quaternion;
    arm.palm.position.copy(hand).add(new THREE.Vector3(arm.right ? 0.035 : -0.03, 0, 0).applyQuaternion(q)); arm.palm.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, arm.right ? 1.3 : -1.3)));
    arm.fingers.position.copy(hand).add(new THREE.Vector3(arm.right ? -0.03 : 0.035, -0.005, -0.01).applyQuaternion(q)); arm.fingers.quaternion.copy(arm.palm.quaternion);
    arm.thumb.position.copy(hand).add(new THREE.Vector3(arm.right ? -0.02 : 0.02, 0.035, -0.02).applyQuaternion(q)); arm.thumb.quaternion.copy(q);
  }
  // Disparo: patada hacia atrás y arriba
  shot(power = 1, aiming = false) { this.kick = Math.min(1.6, this.kick + power * (aiming ? 0.55 : 1)); this.kickR = (Math.random() - 0.5) * power * 0.6; }
  update(dt, cam, sunDir, sunI, hemiI, st, env = null) {
    if (env && this.scene.environment !== env) { this.scene.environment = env; this.scene.environmentIntensity = 0.6; }
    this.cam.fov = Math.min(62, cam.fov * 0.85); this.cam.aspect = cam.aspect; this.cam.updateProjectionMatrix();
    this.cam.quaternion.copy(cam.quaternion);
    if (sunDir) { this.sun.position.copy(sunDir).multiplyScalar(5); this.sun.intensity = sunI * 1.1; this.hemi.intensity = Math.max(0.9, hemiI * 1.6); }
    const k = Math.min(1, dt * 12);
    this.ads = lerp(this.ads, st.aiming && this.id !== 'machete' ? 1 : 0, Math.min(1, dt * 14));
    this.sprint = lerp(this.sprint, st.sprinting && !st.aiming ? 1 : 0, k);
    this.t += dt * (st.moving ? (st.sprinting ? 13 : 8.5) * (st.crouch ? 0.7 : 1) : 1.2);
    const bobA = (st.moving ? (st.sprinting ? 0.028 : 0.014) : 0.003) * (1 - this.ads * 0.85) * (st.limp ? 1.8 : 1);
    this.swayX = lerp(this.swayX, -st.lookDX * 2.2, k); this.swayY = lerp(this.swayY, -st.lookDY * 2.2, k);
    this.kick *= Math.exp(-dt * 13); this.kickR *= Math.exp(-dt * 10); this.sw = Math.max(0, this.sw - dt * 3.5);
    // posición base: cadera ↔ mira
    const hip = new THREE.Vector3(0.13, -0.15, -0.42), adsP = new THREE.Vector3(0, -this.sightY - 0.004, -0.42 - (this.id === 'beretta92' ? 0.04 : 0));
    const p = hip.clone().lerp(adsP, this.ads);
    p.x += Math.sin(this.t) * bobA + this.swayX * 0.03 * (1 - this.ads * 0.7); p.y += -Math.abs(Math.cos(this.t)) * bobA + this.swayY * 0.03 * (1 - this.ads * 0.7);
    p.z += this.kick * 0.05; p.y -= this.sw * 0.25;
    let rx = this.kick * 0.09 + this.swayY * 0.12, ry = this.swayX * 0.15 + this.kickR * 0.05, rz = -this.swayX * 0.1;
    // correr: arma abajo y de lado
    p.x = lerp(p.x, 0.1, this.sprint); p.y = lerp(p.y, -0.25, this.sprint); rx = lerp(rx, -0.35, this.sprint); ry = lerp(ry, 0.7, this.sprint); rz = lerp(rz, 0.35, this.sprint);
    // recarga: el arma gira y baja, la mano izquierda va al proveedor
    let lOff = new THREE.Vector3();
    if (st.reloadP > 0 && st.reloadP < 1) { const r = Math.sin(st.reloadP * Math.PI); rz += r * 0.7; rx -= r * 0.35; p.y -= r * 0.07; p.x -= r * 0.03; lOff.set(0, -0.12 * Math.sin(st.reloadP * Math.PI * 2) * (st.reloadP < 0.5 ? 1 : 0), 0.05 * r); }
    // machete: golpe en arco
    if (this.id === 'machete') { const s = st.swing || 0; rx += s * 0.9; ry -= s * 0.6; p.x -= s * 0.1; }
    this.gun.position.copy(p); this.gun.rotation.set(rx, ry, rz);
    this.gun.updateMatrix();
    // brazos
    if (this.grip) {
      const gr = this.grip.r.clone().applyMatrix4(this.gun.matrix);
      this.placeArm(this.arms.r, gr, new THREE.Vector3(0.1, -0.2, 0.28), new THREE.Vector3(0.12, -0.15, 0.35));
      this.arms.l.g.visible = !!this.grip.l;
      if (this.grip.l) { const gl = this.grip.l.clone().add(lOff).applyMatrix4(this.gun.matrix); this.placeArm(this.arms.l, gl, new THREE.Vector3(-0.2, -0.22, 0.25), new THREE.Vector3(-0.1, -0.15, 0.35)); }
    }
  }
  muzzleWorld(cam) { this.cam.updateMatrixWorld(true); const v = this.muzzle.getWorldPosition(new THREE.Vector3()); return v.add(cam.position); }
  render(renderer) { renderer.clearDepth(); renderer.render(this.scene, this.cam); }
}
