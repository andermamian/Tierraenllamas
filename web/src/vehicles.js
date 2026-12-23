// Vehículos estilo GTA: camioneta 4x4, moto y lancha. Física arcade sobre el terreno (inclinación con
// el relieve, derrape, choques), daño, explosión y cámara de persecución.
import * as THREE from 'three';
import { collideCircle } from './world.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const std = (c, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = { tire: std(0x161616, 0.95), rim: std(0x9a9a9a, 0.35, 0.8), glass: std(0x1a2228, 0.08, 0.3), chrome: std(0xcfcfcf, 0.2, 0.9), black: std(0x111111, 0.7), light: new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xfff0c0, emissiveIntensity: 0.6 }), red: new THREE.MeshStandardMaterial({ color: 0x8a0a0a, emissive: 0x500000, emissiveIntensity: 0.4 }), seat: std(0x2a1e16, 0.8) };
function box(w, h, d, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function wheel(r, w, x, y, z, parent) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), M.tire); t.rotation.z = Math.PI / 2; t.castShadow = true; g.add(t);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 10), M.rim); h.rotation.z = Math.PI / 2; g.add(h);
  return g;
}
// Camioneta tipo pick-up 4x4 (las de la ruralidad colombiana, de la tropa o de la guerrilla)
function makePickup(color) {
  const g = new THREE.Group(); const paint = std(color, 0.45, 0.35);
  box(1.86, 0.55, 4.7, paint, 0, 0.85, 0, g);              // chasis/carrocería baja
  box(1.8, 0.7, 2.0, paint, 0, 1.45, 0.55 - 1.2, g);       // cabina
  box(1.66, 0.5, 0.05, M.glass, 0, 1.52, -0.42 - 1.2, g).rotation.x = -0.35; // parabrisas
  box(0.05, 0.42, 1.5, M.glass, 0.91, 1.5, 0.55 - 1.2, g); box(0.05, 0.42, 1.5, M.glass, -0.91, 1.5, 0.55 - 1.2, g);
  box(1.66, 0.4, 0.05, M.glass, 0, 1.52, 1.55 - 1.2, g);
  box(1.86, 0.4, 0.08, paint, 0, 1.3, 2.32, g); box(0.08, 0.4, 2.2, paint, 0.89, 1.3, 1.25, g); box(0.08, 0.4, 2.2, paint, -0.89, 1.3, 1.25, g); // platón
  box(1.9, 0.22, 0.2, M.black, 0, 0.62, -2.4, g); box(1.9, 0.22, 0.2, M.black, 0, 0.62, 2.4, g);   // bómperes
  box(1.2, 0.3, 0.06, M.chrome, 0, 0.98, -2.36, g);          // parrilla
  box(0.32, 0.16, 0.05, M.light, 0.68, 1.0, -2.36, g); box(0.32, 0.16, 0.05, M.light, -0.68, 1.0, -2.36, g);
  box(0.2, 0.2, 0.05, M.red, 0.8, 1.0, 2.37, g); box(0.2, 0.2, 0.05, M.red, -0.8, 1.0, 2.37, g);
  box(1.5, 0.08, 0.4, M.black, 0, 1.82, -0.6 - 1.2 + 0.5, g); // barra de techo
  const wheels = [wheel(0.43, 0.3, 0.88, 0.43, -1.5, g), wheel(0.43, 0.3, -0.88, 0.43, -1.5, g), wheel(0.43, 0.3, 0.88, 0.43, 1.45, g), wheel(0.43, 0.3, -0.88, 0.43, 1.45, g)];
  return { g, wheels, front: [wheels[0], wheels[1]] };
}
function makeMoto(color) {
  const g = new THREE.Group(); const paint = std(color, 0.4, 0.4);
  box(0.12, 0.3, 1.1, M.black, 0, 0.6, 0, g);               // chasis
  box(0.32, 0.24, 0.5, paint, 0, 0.92, -0.18, g);           // tanque
  box(0.28, 0.1, 0.6, M.seat, 0, 0.92, 0.32, g);            // sillín
  box(0.3, 0.22, 0.32, M.chrome, 0, 0.55, -0.05, g);        // motor
  box(0.6, 0.04, 0.04, M.black, 0, 1.12, -0.62, g);         // manubrio
  box(0.05, 0.5, 0.05, M.chrome, 0, 0.85, -0.6, g).rotation.x = 0.35; // horquilla
  box(0.14, 0.12, 0.06, M.light, 0, 1.0, -0.7, g); box(0.12, 0.06, 0.05, M.red, 0, 0.8, 0.75, g);
  const wheels = [wheel(0.33, 0.12, 0, 0.33, -0.72, g), wheel(0.33, 0.14, 0, 0.33, 0.68, g)];
  return { g, wheels, front: [wheels[0]] };
}
function makeBoat(color) {
  const g = new THREE.Group(); const paint = std(color, 0.5, 0.1);
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.7, 5.2, 10, 1, false, 0, Math.PI), paint); hull.rotation.set(Math.PI / 2, 0, Math.PI / 2); hull.scale.set(1, 1, 0.55); hull.position.y = 0.35; hull.castShadow = true; g.add(hull);
  box(1.9, 0.08, 4.6, std(0xd8d0c0, 0.7), 0, 0.42, 0.1, g);  // cubierta
  box(0.5, 0.8, 0.4, M.black, 0, 0.6, 2.55, g);              // motor fuera de borda
  box(1.4, 0.25, 0.5, M.seat, 0, 0.6, 0.6, g); box(1.4, 0.25, 0.5, M.seat, 0, 0.6, -0.8, g);
  return { g, wheels: [], front: [] };
}
export const VTYPES = {
  camioneta: { name: 'camioneta', make: makePickup, maxV: 24, acc: 9, brake: 16, wheelbase: 2.9, radius: 2.2, hp: 420, seatY: 0.75, hide: true, colors: [0xe8e8e8, 0x8a1c1c, 0x4a5236, 0x2a4a7a, 0x1a1a1a] },
  moto: { name: 'moto', make: makeMoto, maxV: 28, acc: 11, brake: 15, wheelbase: 1.4, radius: 0.9, hp: 160, seatY: 0.0, hide: false, colors: [0xc81e1e, 0x1a1a1a, 0x1a50a0, 0xe0a020] },
  lancha: { name: 'lancha', make: makeBoat, maxV: 18, acc: 6, brake: 8, wheelbase: 3.5, radius: 2.4, hp: 300, seatY: 0.2, hide: false, water: true, colors: [0xf0f0f0, 0x2a6a9a, 0xc8a020] },
};
export class Vehicle {
  constructor(game, type, pos, yaw = 0, color) {
    const T = VTYPES[type]; this.T = T; this.type = type; this.game = game;
    const built = T.make(color ?? T.colors[Math.floor(Math.random() * T.colors.length)]);
    this.model = built.g; this.wheels = built.wheels; this.front = built.front;
    this.pos = pos.clone(); this.yaw = yaw; this.v = 0; this.steer = 0; this.vy = 0; this.hp = T.hp; this.alive = true; this.pitch = 0; this.roll = 0; this.spin = 0;
    game.scene.add(this.model); this.place(0);
  }
  ground(x, z) { const W = this.game.W; return this.T.water ? Math.max(W.water, W.heightAt(x, z)) : W.heightAt(x, z); }
  place(dt) {
    const W = this.game.W, f = V(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)), r = V(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const L = this.T.wheelbase / 2, hw = this.type === 'moto' ? 0.3 : 0.9;
    const hF = this.ground(this.pos.x + f.x * L, this.pos.z + f.z * L), hB = this.ground(this.pos.x - f.x * L, this.pos.z - f.z * L);
    const hR = this.ground(this.pos.x + r.x * hw, this.pos.z + r.z * hw), hL = this.ground(this.pos.x - r.x * hw, this.pos.z - r.z * hw);
    const g = (hF + hB + hR + hL) / 4;
    const tp = Math.atan2(hF - hB, L * 2), tr = this.type === 'moto' ? -this.steer * Math.min(1, Math.abs(this.v) / 10) * 0.5 : Math.atan2(hL - hR, hw * 2);
    const k = dt ? Math.min(1, dt * 10) : 1; this.pitch += (tp - this.pitch) * k; this.roll += (tr - this.roll) * k;
    if (this.T.water) { this.pitch += Math.sin(performance.now() / 400) * 0.01 + this.v * 0.002; }
    // gravedad: si salta una loma, cae
    if (this.pos.y > g + 0.05 && dt) { this.vy -= 20 * dt; this.pos.y = Math.max(g, this.pos.y + this.vy * dt); } else { this.pos.y = g; this.vy = 0; }
    this.model.position.copy(this.pos); this.model.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
    this.spin += this.v * dt / 0.4; for (const w of this.wheels) w.rotation.x = -this.spin;
    for (const w of this.front) w.rotation.y = this.steer * 0.55;
  }
  // Conducción: acelerar, frenar/reversa, dirección según la velocidad, freno de mano
  drive(dt, throttle, steerIn, handbrake) {
    const T = this.T, W = this.game.W;
    this.steer += (steerIn - this.steer) * Math.min(1, dt * 6);
    if (throttle > 0.05) this.v += (this.v < 0 ? T.brake : T.acc) * throttle * dt;
    else if (throttle < -0.05) this.v -= (this.v > 0 ? T.brake : T.acc * 0.5) * -throttle * dt;
    else this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), 3 * dt);
    if (handbrake) this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), 14 * dt);
    this.v = Math.max(-T.maxV * 0.35, Math.min(T.maxV, this.v));
    // en subida pierde fuerza
    if (!T.water) this.v -= Math.sin(this.pitch) * 9 * dt * Math.sign(this.v || 1) * 0;
    const turn = this.v / T.wheelbase * Math.tan(this.steer * 0.55) * (handbrake ? 1.6 : 1);
    this.yaw += turn * dt;
    const ox = this.pos.x, oz = this.pos.z;
    this.pos.x += -Math.sin(this.yaw) * this.v * dt; this.pos.z += -Math.cos(this.yaw) * this.v * dt;
    // agua / tierra según el vehículo
    const deep = W.isDeep(this.pos.x, this.pos.z);
    if ((T.water && !(W.heightAt(this.pos.x, this.pos.z) < W.water - 0.4)) || (!T.water && deep)) { this.pos.x = ox; this.pos.z = oz; this.v *= -0.25; }
    // choques con edificios, árboles y rocas
    const before = V(this.pos.x, this.pos.y, this.pos.z); const p = V(this.pos.x, this.pos.y + 0.5, this.pos.z);
    collideCircle(W, p, T.radius * 0.6);
    const push = Math.hypot(p.x - before.x, p.z - before.z);
    if (push > 0.02) { this.pos.x = p.x; this.pos.z = p.z; const hit = Math.abs(this.v); if (hit > 6) { this.damage(hit * 3); this.game.crash(this, hit); } this.v *= -0.3; }
    this.place(dt);
  }
  damage(d) { if (!this.alive) return; this.hp -= d; if (this.hp <= 0) { this.alive = false; this.game.vehicleDestroyed(this); } }
  burn() { // carcasa quemada
    this.model.traverse(o => { if (o.isMesh) o.material = std(0x1a1614, 0.95); });
  }
  speedKmh() { return Math.round(Math.abs(this.v) * 3.6); }
}
// Busca dónde poner vehículos: junto al punto de inicio, en las bases enemigas y en la orilla
export function spawnVehicles(game, free = false) {
  const W = game.W, out = [], lv = game.level, P = game.player;
  const add = (type, x, z, yaw, color) => { const p = W.freeSpot(x, z, 6, 2.5); if (!p) return; if (type !== 'lancha' && W.isDeep(p.x, p.z)) return; p.y = W.heightAt(p.x, p.z); out.push(new Vehicle(game, type, p, yaw, color)); };
  const roleColor = game.role === 'soldado' ? 0x4a5236 : 0xe8e8e8;
  add('camioneta', P.pos.x + 6, P.pos.z + 4, Math.random() * 6, roleColor);
  if (lv.biome !== 'selva' || free) add('moto', P.pos.x - 5, P.pos.z + 5, Math.random() * 6);
  W.outposts.slice(0, free ? 4 : 2).forEach((o, i) => add(i % 2 ? 'moto' : 'camioneta', o.x + 10, o.z + 6, Math.random() * 6));
  if (free) for (let i = 0; i < 3; i++) add(i % 2 ? 'moto' : 'camioneta', (Math.random() - 0.5) * 160, (Math.random() - 0.5) * 160, Math.random() * 6);
  // lancha: buscar agua profunda cerca del inicio
  if (W.water > -100) {
    let best = null, bd = 1e9;
    for (let x = -180; x <= 180; x += 12) for (let z = -180; z <= 180; z += 12) { if (W.heightAt(x, z) < W.water - 1.0) { const d = Math.hypot(x - P.pos.x, z - P.pos.z); if (d < bd) { bd = d; best = V(x, W.water, z); } } }
    if (best && bd < 160) out.push(new Vehicle(game, 'lancha', best, Math.random() * 6));
  }
  return out;
}
