// Núcleo jugable: jugador en tercera persona, armas, IA táctica, civiles, rehenes,
// aliados, objetivos, efectos, HUD dinámico.
import * as THREE from 'three';
import { WEAPONS, ENEMY_TYPES, FACTIONS, DIFFICULTIES, CHARACTERS, FACTION_RIFLE, OBJECTIVE_TEXT, GRENADES, OP_FACTIONS } from './data.js';
import { makeHuman, setHumanWeapon, animateHuman, makeHelicopter, MUZZLE_Z, VC_MAT, part, merge, box, REAL, realHit, makeWeapon } from './models.js';
import * as GORE from './gore.js';
import { ViewModel } from './fps.js';
import { spawnVehicles, VTYPES } from './vehicles.js';
import { buildLevel, raycastWorld, lineOfSight, collideCircle, HALF } from './world.js';
import * as SFX from './audio.js';
import { playerLook } from './ui.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const tmpV = V(), tmpV2 = V(), tmpV3 = V();
const fwd = (yaw, out = V()) => out.set(-Math.sin(yaw), 0, -Math.cos(yaw));
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
const charLook = (id) => CHARACTERS.find(c => c.id === id)?.look;

function labelSprite(text, color) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  x.font = 'bold 52px sans-serif'; x.textAlign = 'center'; x.lineWidth = 6; x.strokeStyle = '#000'; x.strokeText(text, 32, 50); x.fillStyle = color; x.fillText(text, 32, 50);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
  s.scale.set(0.7, 0.7, 0.7); s.renderOrder = 10; return s;
}

// Uniformes: cada bando se distingue a simple vista
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const SKINS = [0x8d5a3b, 0x6a4028, 0xb5845e, 0x9a6644, 0x4a2c1c, 0xc99b76, 0x7a4b30];
export function factionLook(faction, kind, type, boss) {
  const skin = pick(SKINS), hair = pick([0x111111, 0x1a1410, 0x2a1a10, 0x3a3a3a]);
  const heavy = boss || type === 'ametrallador';
  const F = OP_FACTIONS[{ FrenteAmazonico: 'Guerrilla', FuerzaNacional: 'Ejercito', Halcones: 'Paramilitares' }[faction] || faction];
  if (F && (kind === 'enemy' || kind === 'ally' || kind === 'neutral')) {
    const l = { ...F.look, skin, hair, heavy };
    if (l.uniform === 'guerrilla') { l.hat = pick(['boina', 'panoleta', 'gorra', 'none']); l.hatColor = l.hat === 'panoleta' ? pick([0x7a1f1f, 0x1d1d1d]) : l.hat === 'gorra' ? 0x3a4428 : 0x1d1d1d; l.plainTop = Math.random() < 0.35; l.top = 0x4e5a34; l.beard = Math.random() < 0.35; l.female = Math.random() < 0.3; l.longHair = l.female; l.extra = Math.random() < 0.6 ? 'canana' : undefined; }
    if (l.uniform === 'policia' && Math.random() < 0.5) { delete l.vestPat; delete l.vest; }
    if (l.uniform === 'ejercito' && type === 'francotirador') l.hat = 'gorra';
    if (l.uniform === 'paramilitar') l.beard = Math.random() < 0.4;
    return l;
  }
  if (faction === 'CartelDelNorte') return { skin, hair, heavy, top: pick([0xe0e0e0, 0x2a2a2a, 0x7a1a1a, 0x3a5aa0, 0xd0a040]), topPat: pick(['liso', 'rayas', 'cuadros']), pants: pick([0x2a3a5a, 0x1a2a4a, 0x3a3a3a]), pantsPat: 'jean', hat: pick(['gorra', 'none', 'aguadeno']), hatColor: pick([0x111111, 0xd02020, 0xe8dcc0]), boots: 'cuero', bootColor: pick([0xf0f0f0, 0x222222]), extra: Math.random() < 0.3 ? 'cadena' : undefined, sleeves: Math.random() < 0.5 ? false : undefined, vest: type === 'ametrallador' ? 0x1a1a1a : undefined };
  // población civil: campesinos, indígenas, maestras, periodistas, médicos, vendedores
  const roles = [
    { top: 0xd0c0a0, pants: 0x3a3a50, hat: 'vueltiao' }, { top: 0xf0f0f0, pants: 0x5a5a5a, hat: 'aguadeno', hatColor: 0xe8dcc0 },
    { top: 0x3a6ab0, topPat: 'cuadros', pants: 0x2a2a40 }, { top: 0xc04040, pants: 0x3a3a50, longHair: true, female: true },
    { top: 0xe0d040, pants: 0x3a4a6a, hat: 'turbante', hatColor: 0xd06030, longHair: true, female: true }, { top: 0xd8c08a, pants: 0x8a6a3a, hat: 'corona', hatColor: 0xd04020, longHair: true },
    { top: 0x2a3a5a, pants: 0x2a2a2a, hat: 'gorra', hatColor: 0x1a1a1a, vest: 0x203a6a }, { top: 0xf2f2f2, pants: 0x4a5a7a, extra: 'cruz' },
    { top: 0x40a070, topPat: 'rayas', pants: 0x3a3a50, hat: 'gorra', hatColor: 0xd02020 }];
  return { skin, hair, sleeves: false, boots: 'cuero', bootColor: pick([0x3a2a1a, 0x111111, 0xf0f0f0]), ...pick(roles) };
}

// ===========================================================================
class Agent {
  constructor(game, o) {
    this.g = game; this.kind = o.kind; this.faction = o.faction; this.team = o.team; this.type = o.type || 'fusilero';
    const T = ENEMY_TYPES[this.type] || ENEMY_TYPES.fusilero;
    this.T = T; this.boss = !!o.boss; this.name = o.name || T.name;
    this.maxHp = o.hp || T.hp; this.hp = this.maxHp; this.alive = true;
    this.pos = o.pos.clone(); this.home = o.pos.clone(); this.yaw = rand(0, Math.PI * 2);
    this.state = o.state || (this.kind === 'enemy' ? 'patrol' : this.kind === 'ally' ? 'follow' : this.kind === 'hostage' ? 'captive' : 'wander');
    this.goal = null; this.target = null; this.lastSeen = null; this.lastSeenT = -99; this.suspicion = 0;
    this.fireCd = rand(0.5, 1.5); this.burst = 0; this.decideT = 0; this.perceiveT = rand(0, 0.25); this.stuckT = 0; this.lastPos = this.pos.clone();
    this.weapon = o.weapon || (this.kind === 'enemy' || this.kind === 'ally' || this.kind === 'neutral' ? (this.type === 'fusilero' ? (FACTION_RIFLE[this.faction] || OP_FACTIONS[this.faction]?.weapon || T.weapon) : T.weapon) : null);
    this.speedNow = 0; this.crouch = false; this.downT = 0; this.surrendered = false; this.spared = false; this.triedSurrender = false; this.fleeT = 0; this.deadT = 0; this.grenadeT = rand(12, 25);
    this.aimPitch = 0; this.moveSpeed = (T.speed || 3) * (this.kind === 'civil' ? 0.6 : 1);
    let look = o.look;
    if (!look) look = factionLook(this.faction, this.kind, this.type, this.boss);
    this.model = makeHuman(look); if (this.boss) this.model.scale.setScalar(1.12);
    if (this.weapon) setHumanWeapon(this.model, this.weapon);
    this.model.position.copy(this.pos); this.model.traverse(m => { if (m.isMesh) m.castShadow = game.quality >= 1; });
    game.scene.add(this.model);
    this.icon = null;
  }
  get vgroup() {
    if (this.kind === 'civil' || this.kind === 'hostage') return 'civil';
    if (this.team === 'N' || this.faction === 'Policia') return 'policia';
    const f = this.faction || '';
    if (/Frente|Guerrilla|ELN|M19|FARC/i.test(f)) return 'guerrilla';
    if (/Halcones|Paramil/i.test(f)) return 'paramilitar';
    if (/Cartel|Sicari/i.test(f)) return 'sicario';
    return 'ejercito';
  }
  bark(cat) { if (this.alive || cat === 'baja') SFX.playBark(this.vgroup, cat, this.pos, this.uid || (this.uid = (Math.random() * 1e6) | 0)); }
  get eye() { return tmpV3.set(this.pos.x, this.pos.y + (this.state === 'wounded' || this.state === 'down' ? 0.65 : this.crouch || this.state === 'captive' ? 1.0 : 1.55), this.pos.z); }
  setIcon(t) {
    if (this.iconT === t) return; this.iconT = t;
    if (this.icon) { this.model.remove(this.icon); this.icon = null; }
    if (t) { this.icon = this.g.icons[t].clone(); this.icon.position.y = 2.3; this.model.add(this.icon); }
  }
  hostileTo(o) { if (!o.alive || o.surrendered) return false; if (this.team === 'C' || o.team === 'C' || this.team === 'N' || o.team === 'N') return false; if (o.isPlayer && this.g.disguised) return false; return this.team !== o.team; }

  hurt(dmg, src, head = false) {
    if (!this.alive) return;
    const g = this.g;
    g.bloodHit(this, src, head, dmg); realHit(this.model);
    if (g.free && src && src.isPlayer) { if (this.kind === 'civil') g.crime(this.hp - dmg <= 0 ? 2 : 1, 'Atacaste a un civil'); else if (this.team === 'N' || this.responder) g.crime(this.hp - dmg <= 0 ? 2 : 1, 'Atacaste a la autoridad'); }
    if (this.kind === 'ally') { this.hp -= dmg; if (this.hp <= 0) { this.hp = 0; this.downT = 10; this.state = 'down'; g.msg(`${this.name} está herido. Se recupera en unos segundos.`); } return; }
    this.hp -= dmg;
    if (this.hp > 0 && Math.random() < 0.5) this.bark('herido');
    if (src && src.team && this.kind === 'enemy') { this.alertTo(src.pos, src); }
    if (this.kind === 'neutral') {
      if (src && src.isPlayer && this.team === 'N') { this.team = 'E3'; g.karma({ hum: -4, honor: -3 }, 'Atacar a un uniformado que no te atacaba'); }
      if (src && src.isPlayer) { this.target = src; this.lastSeen = src.pos.clone(); this.lastSeenT = g.time; this.state = 'combat'; }
      if (this.hp <= 0) this.die(src);
      return;
    }
    if (this.kind === 'civil' || this.kind === 'hostage') {
      if (src && src.isPlayer) { this.die(src); g.karma({ hum: -8, fac: { Civiles: -10 } }, 'Herir a un civil inocente'); g.stats.civHurt++; }
      else if (this.hp <= 0) this.die(src);
      if (!this.alive && this.kind === 'hostage') { g.msg(`${this.name} ha muerto.`, 3); g.checkObjectives(); }
      else { this.state = 'flee'; this.fleeFrom = src ? src.pos.clone() : this.pos.clone(); this.fleeT = 6; this.bark('miedo'); }
      return;
    }
    if (this.surrendered) { if (src && src.isPlayer && !this.stabilizedOK) { g.karma({ hum: -7, honor: -3 }, this.wounded ? 'Rematar a un herido' : 'Ejecutar a alguien que se rindió'); g.stats.execs++; } this.die(src, head); return; }
    if (this.hp <= 0) { this.die(src, head); return; }
    if (!this.boss && !this.triedSurrender && this.hp < this.maxHp * 0.3 && this.kind === 'enemy') {
      this.triedSurrender = true;
      const r = Math.random();
      if (r < 0.2) { this.surrender(); } else if (r < 0.55) this.goWounded();
    }
  }
  // Herido grave: cae al suelo, suelta el arma, pide ayuda y se desangra si nadie lo auxilia
  goWounded() {
    const g = this.g; this.wounded = true; this.surrendered = true; this.state = 'wounded'; this.target = null; this.setIcon(null);
    this.bleedT = rand(40, 70); this.dripT = 0; this.helpT = rand(1, 3);
    if (this.model.userData.weapon) this.model.userData.weapon.visible = false;
    g.dropWeapon(this); g.onNeutralized(this); this.bark('herido');
    if (!g.woundTip) { g.woundTip = true; g.msg('Un enemigo herido quedó en el suelo. Acércate y pulsa USAR para auxiliarlo, o déjalo.', 3.5); }
  }
  surrender() {
    this.surrendered = true; this.state = 'surrender'; this.target = null; this.setIcon('flag'); this.bark('rendirse');
    if (this.model.userData.weapon) this.model.userData.weapon.visible = false;
    this.g.msg('Un enemigo se rinde. Acércate y pulsa USAR (E) para perdonarlo.');
    this.g.onNeutralized(this);
  }
  spare() { this.spared = true; this.state = 'fleeing'; this.fleeT = 20; this.g.karma({ hum: 4, honor: 1 }, 'Perdonar a un enemigo rendido'); this.g.stats.spared++; this.setIcon(null); }
  die(src, head) {
    if (!this.alive) return; this.alive = false; this.state = 'dead'; this.deadT = 0; this.setIcon(null);
    const g = this.g;
    { // cómo cae: según de dónde vino el golpe
      const u = this.model.userData; let kind = 'back';
      if (this.wounded) kind = 'back';
      else if (head && Math.random() < 0.6) kind = Math.random() < 0.5 ? 'knees' : 'drop';
      else if (src && src.pos) { const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw); const dx = src.pos.x - this.pos.x, dz = src.pos.z - this.pos.z; const dl = Math.hypot(dx, dz) || 1; const dot = (fx * dx + fz * dz) / dl; kind = dot > 0.4 ? (Math.random() < 0.75 ? 'back' : 'knees') : dot < -0.4 ? 'front' : 'side'; }
      u.deathKind = kind; this.poolT = this.wounded ? 0.2 : 1.4;
      if (!this.wounded && this.weapon) g.dropWeapon(this);
    }
    if (this.kind === 'enemy' || this.kind === 'ally') { const buddy = g.agents.find(a => a !== this && a.alive && a.team === this.team && (a.kind === 'enemy' || a.kind === 'ally') && a.pos.distanceTo(this.pos) < 25); if (buddy && Math.random() < 0.6) setTimeout(() => buddy.bark('baja'), 500); }
    if (this.kind === 'enemy') {
      if (src && src.isPlayer) { g.stats.kills++; if (head) g.stats.heads++; }
      if (!this.surrendered) g.onNeutralized(this);
      if (Math.random() < 0.4 * g.diff.res + (this.boss ? 1 : 0)) g.spawnPickup(this.pos.clone(), Math.random() < 0.7 ? 'ammo' : (Math.random() < 0.6 ? 'med' : 'gren'));
      if (this.boss) { g.bossDead = true; g.msg(`${this.name} ha caído.`); g.checkObjectives(); }
    }
  }
  alertTo(p, who) {
    if (!this.alive || this.surrendered || this.kind !== 'enemy') return;
    this.lastSeen = p.clone(); this.lastSeenT = this.g.time;
    if (who && this.hostileTo(who)) this.target = who;
    if (this.state === 'patrol' || this.state === 'search' || this.state === 'investigate') this.state = 'combat';
    this.suspicion = 1;
  }

  update(dt) {
    const g = this.g, W = g.W;
    if (!this.alive) {
      if (this.laser) this.laser.visible = false;
      this.deadT += dt;
      if (this.model.userData.real) { if (this.deadT < 2.5) animateHuman(this.model, dt, 0, 'dead', 0); }
      else { const k = Math.min(1, this.deadT * 3); this.model.rotation.x = -k * Math.PI / 2 * 0.98; this.model.position.y = this.pos.y + k * 0.15; }
      if (this.poolT !== undefined && this.deadT > this.poolT) { this.poolT = undefined; const hb = this.model.userData.bones?.Spine; const at = hb ? hb.getWorldPosition(V()) : this.pos.clone(); GORE.bloodPool(g.scene, at, g.W.heightAt(at.x, at.z), this.kind === 'civil' ? 1.2 : 1.5); }
      if (this.deadT > 90) { this.model.visible = false; }
      return;
    }
    let moveTarget = null, speed = 0, pose = 'idle', faceYaw = null;
    // ---------------------------------------------------------------- percepción
    this.perceiveT -= dt;
    if (this.perceiveT <= 0 && (this.kind === 'enemy' || this.kind === 'ally' || this.kind === 'neutral') && this.state !== 'surrender' && this.state !== 'fleeing' && this.state !== 'down' && this.state !== 'wounded') {
      this.perceiveT = 0.25;
      this.perceive();
    }
    switch (this.state) {
      case 'patrol': {
        if (!this.goal || this.pos.distanceTo(this.goal) < 1.5) { this.waitT = (this.waitT ?? rand(1, 4)) - dt; if (this.waitT <= 0) { this.goal = W.freeSpot(this.home.x, this.home.z, 12); this.waitT = rand(2, 6); } }
        else { moveTarget = this.goal; speed = this.moveSpeed * 0.45; }
        break;
      }
      case 'investigate': case 'search': {
        if (this.lastSeen && this.pos.distanceTo(this.lastSeen) > 2) { moveTarget = this.lastSeen; speed = this.moveSpeed * 0.8; }
        else { this.searchT = (this.searchT ?? 6) - dt; if (this.searchT <= 0) { this.state = 'patrol'; this.searchT = 6; this.home.copy(this.pos); this.setIcon(null); } else this.yaw += dt * 1.2; }
        break;
      }
      case 'combat': {
        const t = this.target;
        const vis = t && t.alive && this.canSeeT > 0;
        this.decideT -= dt;
        const dist = t ? this.pos.distanceTo(t.pos) : 99;
        if (t && (vis || g.time - this.lastSeenT < 1.5)) {
          faceYaw = Math.atan2(-(t.pos.x - this.pos.x), -(t.pos.z - this.pos.z));
          if (this.decideT <= 0) {
            this.decideT = rand(0.8, 2.0);
            const R = this.T.range;
            if (dist > R * 0.85) { this.goal = t.pos.clone(); this.mode = 'approach'; }
            else if (Math.random() < 0.55 && this.type !== 'francotirador') { this.goal = this.findCover(t) || this.strafePoint(t); this.mode = 'cover'; }
            else if (this.type === 'escopetero' || this.type === 'sicario') { this.goal = t.pos.clone(); this.mode = 'rush'; }
            else { this.goal = Math.random() < 0.5 ? this.strafePoint(t) : null; this.mode = 'hold'; }
          }
          if (this.goal && this.pos.distanceTo(this.goal) > 1.0) { moveTarget = this.goal; speed = this.moveSpeed * (this.mode === 'approach' || this.mode === 'rush' ? 0.95 : 0.75); }
          else { this.crouch = this.mode === 'cover' || this.type === 'francotirador'; }
          // láser del francotirador (aviso justo antes de disparar)
          if (this.type === 'francotirador' && vis) {
            if (!this.laser) { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); this.laser = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.6 })); this.laser.frustumCulled = false; g.scene.add(this.laser); }
            const on = this.fireCd < 1.3; this.laser.visible = on;
            if (on) { const m = this.muzzlePos(), lp = this.laser.geometry.attributes.position; lp.setXYZ(0, m.x, m.y, m.z); lp.setXYZ(1, t.pos.x, t.pos.y + 1.3, t.pos.z); lp.needsUpdate = true; }
          } else if (this.laser) this.laser.visible = false;
          // disparar
          this.fireCd -= dt;
          if (vis && this.fireCd <= 0 && dist < this.T.range * 1.25) {
            if (this.burst <= 0) this.burst = this.T.burst + (this.boss ? 3 : 0);
            this.shootAt(t, dist);
            this.burst--; const w = WEAPONS[this.weapon] || WEAPONS.ak47;
            this.fireCd = this.burst > 0 ? 60 / w.rpm * 1.15 : this.T.cd * rand(0.8, 1.4) * (this.boss ? 0.7 : 1);
          }
          // granada si no hay visión
          this.grenadeT -= dt;
          if (!vis && this.kind === 'enemy' && this.grenadeT <= 0 && dist < 28 && dist > 8 && (this.type === 'fusilero' || this.boss)) { this.grenadeT = rand(18, 30); this.bark('granada'); g.throwGrenade(this, t.pos.clone()); }
        } else {
          this.state = this.kind === 'ally' ? (this.mode0 || 'follow') : 'search'; this.searchT = 8; this.target = null; this.crouch = false; if (this.laser) this.laser.visible = false;
          if (this.kind === 'enemy') this.setIcon('q');
        }
        break;
      }
      case 'advance': { // aliado de escuadra: avanza hacia el enemigo más cercano
        if (!this.goal || this.pos.distanceTo(this.goal) < 3 || (this.advT = (this.advT || 0) - dt) <= 0) {
          this.advT = 5; let best = null, bd = 1e9;
          for (const a of g.agents) if (a.kind === 'enemy' && a.alive && !a.surrendered) { const d = a.pos.distanceTo(this.pos); if (d < bd) { bd = d; best = a; } }
          this.goal = best ? W.freeSpot(best.pos.x, best.pos.z, 8) : W.freeSpot(g.player.pos.x, g.player.pos.z, 6);
        }
        moveTarget = this.goal; speed = this.moveSpeed * 0.7;
        break;
      }
      case 'hold': { // aliado defensor
        if (!this.goal) this.goal = W.freeSpot(this.home.x, this.home.z, 9);
        if (this.pos.distanceTo(this.goal) > 1.2) { moveTarget = this.goal; speed = this.moveSpeed * 0.8; } else this.crouch = true;
        break;
      }
      case 'follow': { // aliado
        const P = g.player; const d = this.pos.distanceTo(P.pos);
        if (d > 7) { moveTarget = tmpV.copy(P.pos).addScaledVector(fwd(P.yaw + (this.slot || 0), tmpV2), -3.5).clone(); speed = d > 14 ? this.moveSpeed * 1.15 : this.moveSpeed * 0.8; }
        else if (d < 2.5) { moveTarget = tmpV.copy(this.pos).add(tmpV2.copy(this.pos).sub(P.pos).setY(0).normalize().multiplyScalar(2)).clone(); speed = 1.5; }
        if (d > 45) { this.pos.copy(W.freeSpot(P.pos.x, P.pos.z, 4)); }
        break;
      }
      case 'wounded': {
        pose = 'wounded'; const P = g.player; const dp = this.pos.distanceTo(P.pos);
        if (!this.stabilized) {
          this.bleedT -= dt; this.dripT -= dt; this.helpT -= dt;
          if (this.dripT <= 0) { this.dripT = rand(2.5, 4); GORE.bloodSplat(g.scene, this.pos, W.heightAt(this.pos.x, this.pos.z), 0.6); }
          if (this.helpT <= 0) { this.helpT = rand(6, 11); this.bark('ayuda'); }
          if (dp < 9 && dp > 1.6) { const d = tmpV.copy(this.pos).sub(P.pos).setY(0).normalize(); const nx = this.pos.x + d.x * 0.35 * dt, nz = this.pos.z + d.z * 0.35 * dt; if (!W.isDeep(nx, nz)) { this.pos.x = nx; this.pos.z = nz; } faceYaw = Math.atan2(d.x, d.z); this.speedNow = 0.35; }
          if (this.bleedT <= 0) { this.die(null, false); g.msg('Un herido murió desangrado.', 2); return; }
        }
        break;
      }
      case 'down': { this.downT -= dt; pose = 'wounded'; if (this.downT <= 0) { this.hp = this.maxHp * 0.6; this.state = this.mode0 || 'follow'; } break; }
      case 'surrender': { pose = 'surrender'; break; }
      case 'fleeing': case 'flee': {
        this.fleeT -= dt; const from = this.fleeFrom || g.player.pos;
        const dir = tmpV.copy(this.pos).sub(from).setY(0); if (dir.lengthSq() < 0.01) dir.set(1, 0, 0); dir.normalize();
        moveTarget = this.pos.clone().addScaledVector(dir, 6); speed = this.moveSpeed * 1.2;
        if (this.fleeT <= 0) { if (this.state === 'fleeing') { this.alive = false; this.model.visible = false; } else this.state = 'cower'; }
        break;
      }
      case 'cower': { pose = 'cower'; this.cowerT = (this.cowerT ?? 8) - dt; if (this.cowerT <= 0) { this.cowerT = 8; this.state = 'wander'; } break; }
      case 'wander': {
        if (!this.goal || this.pos.distanceTo(this.goal) < 1.2) { this.waitT = (this.waitT ?? 2) - dt; if (this.waitT <= 0) { this.goal = W.freeSpot(this.home.x, this.home.z, 10); this.waitT = rand(3, 8); } }
        else { moveTarget = this.goal; speed = 1.3; }
        break;
      }
      case 'captive': { pose = 'kneel'; break; }
      case 'escort': {
        const P = g.player; const d = this.pos.distanceTo(P.pos);
        if (d > 3) { moveTarget = P.pos; speed = d > 8 ? 5.5 : 3.5; }
        if (d > 40) this.pos.copy(W.freeSpot(P.pos.x, P.pos.z, 3));
        if (this.pos.distanceTo(W.extract) < 5.5) { this.state = 'saved'; this.model.visible = false; this.alive = false; g.onHostageSaved(this); }
        break;
      }
    }
    // ---------------------------------------------------------------- movimiento
    if (moveTarget) {
      const dx = moveTarget.x - this.pos.x, dz = moveTarget.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d > 0.3) {
        const sp = speed * (this.crouch ? 0.5 : 1) * (W.water > -100 && this.pos.y < W.water - 0.3 ? 0.6 : 1);
        const nx = this.pos.x + dx / d * sp * dt, nz = this.pos.z + dz / d * sp * dt;
        if (!W.isDeep(nx, nz)) { this.pos.x = nx; this.pos.z = nz; } else { this.goal = null; }
        if (faceYaw === null) faceYaw = Math.atan2(-dx, -dz);
        this.speedNow = sp;
        if (speed > 0.1 && pose === 'idle') pose = speed > 4 ? 'run' : 'walk';
      }
      this.stuckT += dt;
      if (this.stuckT > 1.2) { if (this.pos.distanceTo(this.lastPos) < 0.4) { this.goal = W.freeSpot(this.pos.x, this.pos.z, 8); this.decideT = 0; } this.stuckT = 0; this.lastPos.copy(this.pos); }
    } else this.speedNow = 0;
    if (this.state !== 'captive' && this.state !== 'surrender') collideCircle(W, this.pos, 0.38);
    this.pos.y = W.heightAt(this.pos.x, this.pos.z);
    if (faceYaw !== null) this.yaw += angDiff(faceYaw, this.yaw) * Math.min(1, dt * 8);
    if (this.crouch && pose === 'idle') pose = 'crouch';
    if (pose === 'idle' && this.state === 'combat' && !moveTarget) pose = this.crouch ? 'crouch' : 'aim';
    this.model.position.copy(this.pos); this.model.rotation.y = this.yaw;
    animateHuman(this.model, dt, this.speedNow, pose, this.aimPitch);
  }

  perceive() {
    const g = this.g, W = g.W;
    const cands = [g.player, ...g.agents.filter(a => a !== this && (a.kind === 'enemy' || a.kind === 'ally' || a.kind === 'neutral'))];
    let best = null, bd = 1e9;
    const night = g.level.time === 'noche' ? 0.6 : 1, fog = g.level.weather === 'niebla' ? 0.65 : g.level.weather === 'tormenta' ? 0.75 : 1;
    const sight = (this.kind === 'ally' ? 45 : this.type === 'francotirador' ? 110 : 60) * night * fog;
    const eye = this.eye.clone();
    this.canSeeT = 0;
    for (const c of cands) {
      if (!this.hostileTo(c)) continue;
      const d = this.pos.distanceTo(c.pos);
      let range = sight * (c.isPlayer && g.player.crouch ? 0.6 : 1) * (c.isPlayer && g.player.inBush ? 0.7 : 1);
      if (this.state === 'combat') range *= 1.4;
      if (d > range) continue;
      const ang = Math.abs(angDiff(Math.atan2(-(c.pos.x - this.pos.x), -(c.pos.z - this.pos.z)), this.yaw));
      if (ang > 1.1 && d > 10 && this.state !== 'combat' && this.kind !== 'ally') continue;
      const ce = V(c.pos.x, c.pos.y + (c.crouch ? 0.9 : 1.4), c.pos.z);
      if (!lineOfSight(W, eye, ce)) continue;
      if (d < bd) { bd = d; best = c; }
    }
    if (best) {
      if (this.kind === 'enemy' && this.state !== 'combat') {
        // sigilo: la sospecha crece antes de alertarse
        const rate = best.isPlayer ? (1.4 - bd / (sight * 1.1)) * (g.player.crouch ? 0.6 : 1.2) * (g.player.firing ? 3 : 1) : 2;
        this.suspicion += Math.max(0.15, rate) * 0.25 * 2.2;
        this.setIcon('q');
        if (this.suspicion < 1) { this.lastSeen = best.pos.clone(); this.state = 'investigate'; this.searchT = 6; return; }
        // alertar al grupo
        g.agents.forEach(a => { if (a !== this && a.kind === 'enemy' && a.team === this.team && a.pos.distanceTo(this.pos) < 30) a.alertTo(best.pos, best); });
      }
      this.target = best; this.lastSeen = best.pos.clone(); this.lastSeenT = g.time; this.canSeeT = 1;
      if (this.state !== 'combat') { this.state = 'combat'; this.decideT = 0; this.fireCd = Math.max(this.fireCd, rand(0.6, 1.3)); if (this.kind === 'enemy' || this.kind === 'ally' || this.kind === 'neutral') this.bark('contacto'); }
      if (this.kind === 'enemy') this.setIcon('ex');
    } else {
      this.suspicion = Math.max(0, this.suspicion - 0.05);
      if (this.kind === 'enemy' && this.state === 'patrol') this.setIcon(null);
    }
  }
  findCover(t) {
    const W = this.g.W; let best = null, bs = -1e9;
    for (const c of W.covers) {
      const d = Math.hypot(c.x - this.pos.x, c.z - this.pos.z); if (d > 16 || d < 1) continue;
      // el obstáculo debe estar entre la cobertura y el objetivo
      const ax = c.ox - c.x, az = c.oz - c.z, bx = t.pos.x - c.x, bz = t.pos.z - c.z;
      const dot = (ax * bx + az * bz) / (Math.hypot(ax, az) * Math.hypot(bx, bz) + 1e-6);
      const dt = Math.hypot(bx, bz); if (dt < 6 || dt > this.T.range) continue;
      const s = dot * 3 - d * 0.15 + Math.random() * 0.5; if (s > bs) { bs = s; best = c; }
    }
    return best && bs > 1 ? V(best.x, 0, best.z) : null;
  }
  strafePoint(t) {
    const dir = tmpV.copy(t.pos).sub(this.pos).setY(0).normalize(); const side = V(-dir.z, 0, dir.x).multiplyScalar(rand(-6, 6));
    return this.g.W.freeSpot(this.pos.x + side.x, this.pos.z + side.z, 1.5);
  }
  shootAt(t, dist) {
    const g = this.g; const w = WEAPONS[this.weapon] || WEAPONS.ak47;
    const isE = this.kind !== 'ally';
    let acc = isE ? g.diff.enemyAcc : 0.55;
    if (this.boss) acc = Math.min(0.95, acc + 0.15);
    let p = acc * 0.8 * clamp(1.15 - dist / (this.T.range * 1.5), 0.15, 1);
    if (t.isPlayer) { if (g.player.crouch) p *= 0.75; if (g.player.moving) p *= g.player.sprinting ? 0.6 : 0.82; if (g.player.inWater) p *= 0.9; }
    if (this.speedNow > 0.5) p *= 0.7;
    if (this.type === 'francotirador') p = Math.min(0.85, p * 1.25);
    const pellets = w.pellets || 1;
    const muzzle = this.muzzlePos();
    let anyHit = false;
    for (let i = 0; i < Math.min(pellets, 3); i++) {
      const hit = Math.random() < p;
      const aimP = V(t.pos.x, t.pos.y + (t.crouch ? 0.8 : 1.2), t.pos.z);
      if (!hit) aimP.add(V(rand(-1.5, 1.5), rand(-0.5, 1.5), rand(-1.5, 1.5)));
      g.tracer(muzzle, aimP, isE ? 0xffb060 : 0xa0ff90);
      if (hit) anyHit = true;
    }
    const sniper = this.type === 'francotirador';
    if (anyHit) {
      let dmg = w.damage * (pellets > 1 ? 2.2 : 1) * (isE ? g.diff.enemyDmg * 0.24 : 0.9);
      if (sniper) dmg *= 0.75;
      if (t.isPlayer) g.damagePlayer(dmg, this.pos); else t.hurt(dmg, this);
    }
    const dP = this.pos.distanceTo(g.player.pos);
    SFX.sfxShot(this.weapon, dP, this.pos);
    if (t.isPlayer && !anyHit && dist > 6 && Math.random() < 0.7) SFX.sfxWhiz(Math.random() * 2 - 1);
    if (!t.isPlayer && dP < 60) SFX.sfxImpact(anyHit ? 'cuerpo' : 'tierra', t.pos);
    if (Math.random() < 0.06 && this.kind !== 'civil') this.bark('recarga');
    g.flash(muzzle);
    if (sniper && t.isPlayer && dist > 25) g.msg('¡Francotirador! Busca cobertura.', 1.2);
  }
  muzzlePos() {
    const u = this.model.userData; const out = V(0, 0, MUZZLE_Z[this.weapon] || -0.7);
    if (u.weapon) { this.model.updateMatrixWorld(true); u.weapon.localToWorld(out); } else out.copy(this.pos).setY(this.pos.y + 1.4);
    return out;
  }
}

// ===========================================================================
export class Game {
  constructor(renderer, ui, input, save) {
    this.renderer = renderer; this.ui = ui; this.input = input; this.save = save;
    this.camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 1200); this.camera.rotation.order = 'YXZ';
    this.icons = { q: labelSprite('?', '#ffd23a'), ex: labelSprite('!', '#ff3a3a'), flag: labelSprite('⚑', '#ffffff') };
    this.running = false; this.paused = false;
  }
  get quality() { return this.save.settings.quality ?? 1; }

  // ------------------------------------------------------------------ carga
  start(level, mods = [], op = null) {
    this.dispose();
    this.level = level; this.mods = mods; this.op = op; this.disguised = !!op?.stealth;
    this.diff = DIFFICULTIES[this.save.difficulty ?? 1];
    this.role = this.save.role || 'guerrillero'; this.infAmmo = this.save.settings.infAmmo !== false && !DIFFICULTIES[this.save.difficulty ?? 1].noHud;
    const scene = this.scene = new THREE.Scene();
    this.W = buildLevel(scene, level, this.quality, this.renderer);
    this.time = 0; this.agents = []; this.projectiles = []; this.effects = []; this.pickups = []; this.fires = [];
    this.stats = { kills: 0, heads: 0, shots: 0, hits: 0, civHurt: 0, execs: 0, spared: 0, time: 0, karma: [] };
    this.bossDead = !level.boss; this.heliDead = !level.heli; this.neutralized = 0; this.saved = 0; this.collected = 0; this.sabotaged = 0;
    this.objDone = false; this.needExtract = false; this.ended = false; this.defT = level.obj.t || 0;
    // jugador
    const res = this.diff.res;
    const P = this.player = { isPlayer: true, team: 'P', alive: true, pos: this.W.spawn.clone(), vy: 0, onGround: true, yaw: 0, pitch: -0.05, hp: 100, maxHp: 100, stamina: 100,
      crouch: false, aiming: false, moving: false, sprinting: false, lastHurt: -99, fireCd: 0, reloadT: 0, recoil: 0, swingT: 0, interactT: 0, shoulder: 1, firing: false,
      weapons: op ? [...op.game.loadout] : this.save.unlockedWeapons(), cur: 2, ammo: {}, grenades: op?.stealth ? 0 : Math.round(3 * res), medkits: Math.max(1, Math.round(2 * res)) };
    P.cur = op ? P.weapons.length - 1 : Math.min(2, P.weapons.length - 1);
    for (const id of P.weapons) { const w = WEAPONS[id]; P.ammo[id] = { mag: w.mag, res: Math.round(w.reserve * res) }; }
    if (mods.includes('municion')) for (const id of P.weapons) P.ammo[id].res = Math.round(P.ammo[id].res * 1.6);
    if (mods.includes('botiquin')) P.medkits += 2;
    if (mods.includes('granadas')) P.grenades += 2;
    const sideLook = op ? OP_FACTIONS[op.game.side].look : null;
    const base = playerLook(this.save);
    P.model = makeHuman(sideLook ? { ...sideLook, skin: base.skin, hair: base.hair, beard: base.beard, female: base.female, longHair: base.female } : base); P.model.traverse(m => { if (m.isMesh) m.castShadow = this.quality >= 1; });
    scene.add(P.model); setHumanWeapon(P.model, P.weapons[P.cur]);
    this.view = this.save.settings.view || 'fps';
    this.vm = new ViewModel(sideLook || base, this.role); this.vm.setWeapon(P.weapons[P.cur]);
    // enemigos
    const lv = level; const countMul = this.diff.count * (mods.includes('menos') ? 0.75 : 1);
    const spawnGroup = (spec, team) => {
      if (!spec) return;
      const [fac, n, types] = spec; const N = Math.max(2, Math.round(n * countMul));
      for (let i = 0; i < N; i++) {
        const out = this.W.outposts[i % this.W.outposts.length];
        const pos = this.W.freeSpot(out.x, out.z, 10);
        const a = new Agent(this, { kind: 'enemy', faction: fac, team, type: types[i % types.length], pos });
        if (mods.includes('alerta')) { a.state = 'search'; a.lastSeen = this.W.spawn.clone().add(V(rand(-20, 20), 0, rand(-30, -10))); }
        this.agents.push(a);
      }
    };
    if (lv.obj.type === 'defender') { this.reserve = []; const [fac, n, types] = lv.e; const N = Math.round(n * countMul); const first = Math.ceil(N * 0.35); spawnGroup([fac, first, types], 'E1'); for (let i = first; i < N; i++) this.reserve.push({ fac, type: types[i % types.length] }); this.waveT = 8; }
    else spawnGroup(lv.e, 'E1');
    spawnGroup(lv.e2, 'E2');
    if (lv.boss) {
      const far = [...this.W.outposts].sort((a, b) => a.z - b.z)[0];
      const b = new Agent(this, { kind: 'enemy', faction: lv.e[0], team: 'E1', type: lv.boss.type, pos: this.W.freeSpot(far.x, far.z, 4), boss: true, hp: lv.boss.hp * (0.7 + this.diff.id * 0.15), name: lv.boss.name, look: lv.boss.char ? charLook(lv.boss.char) : undefined });
      this.agents.push(b); this.boss = b;
    }
    this.enemyTotal = this.agents.filter(a => a.kind === 'enemy').length + (this.reserve?.length || 0);
    // aliados
    const nAllies = (lv.allies || 0) + (mods.includes('aliado') ? 1 : 0);
    const fnAllies = ['MET', 'BOY', 'SAN', 'ATL', 'QUI', 'VID'].includes(lv.id);
    if (op) {
      const af = op.game.allyFaction || op.game.side; const nm = { Ejercito: 'Soldado', Policia: 'Policía', Rescate: 'Rescatista' }[af] || 'Aliado';
      const def = lv.obj.type === 'defender';
      for (let i = 0; i < nAllies; i++) {
        const home = def ? this.W.sites.defend : P.pos;
        const a = new Agent(this, { kind: 'ally', faction: af, team: 'P', type: i % 4 === 3 ? 'ametrallador' : 'fusilero', pos: this.W.freeSpot(home.x + (i % 2 ? 6 : -6) + rand(-3, 3), home.z + (def ? 0 : 7) + rand(-3, 3), 4), hp: 180, name: `${nm} ${i + 1}`, weapon: i % 4 === 3 ? 'm60' : OP_FACTIONS[af].weapon });
        a.mode0 = def ? 'hold' : (i % 2 === 0 ? 'advance' : 'follow'); a.state = a.mode0; a.home = home.clone(); a.slot = (i % 2 ? 0.8 : -0.8);
        this.agents.push(a);
      }
    }
    if (!op && this.role === 'soldado') {
      for (let i = 0; i < nAllies; i++) {
        const ch = lv.chapter; const named = i === 0 ? (ch === 1 || ch === 5 ? 'sargento_ortega' : 'capitana_restrepo') : i === 1 ? 'soldado_rojas' : null;
        const nm = named ? CHARACTERS.find(c => c.id === named).name.replace(/ “.*”/, '') : `Soldado ${i + 1}`;
        const a = new Agent(this, { kind: 'ally', faction: 'FuerzaNacional', team: 'P', type: 'fusilero', pos: this.W.freeSpot(P.pos.x + (i % 2 ? 4 : -4), P.pos.z + 3, 3), hp: 220, name: named === 'soldado_rojas' ? 'Pecas Rojas' : nm, look: named ? charLook(named) : undefined, weapon: i === 0 && ch >= 3 ? 'm4a1' : 'galil' });
        a.slot = (i % 2 ? 0.8 : -0.8); this.agents.push(a);
      }
    }
    for (let i = 0; i < (op || this.role === 'soldado' ? 0 : nAllies); i++) {
      const isMarcos = i === 0 && !fnAllies && lv.chapter !== 2;
      const isRest = i === 0 && fnAllies;
      const a = new Agent(this, { kind: 'ally', faction: fnAllies ? 'FuerzaNacional' : 'FrenteAmazonico', team: 'P', type: 'fusilero', pos: this.W.freeSpot(P.pos.x + (i ? 3 : -3), P.pos.z + 2, 2), hp: 220, name: isMarcos ? 'Marcos' : isRest ? 'Capitana Restrepo' : 'Aliado', look: isMarcos ? charLook('marcos') : isRest ? charLook('capitana_restrepo') : undefined, weapon: fnAllies ? 'galil' : 'ak47' });
      a.slot = (i % 2 ? 0.8 : -0.8); this.agents.push(a);
    }
    // civiles
    const nCiv = op ? (lv.civ || 0) : (lv.civ || 0) + 3;
    for (let i = 0; i < nCiv; i++) {
      const out = this.W.outposts[(i + 1) % this.W.outposts.length];
      const base = i % 2 ? this.W.spawn.clone().add(V(rand(-25, 25), 0, -20)) : V(out.x + rand(-15, 15), 0, out.z + 18);
      this.agents.push(new Agent(this, { kind: 'civil', faction: 'Civiles', team: 'C', type: 'fusilero', pos: this.W.freeSpot(base.x, base.z, 6), hp: 40 }));
    }
    // habitantes de los caseríos
    for (const v of this.W.villages || []) for (let i = 0; i < (op ? 3 : 6); i++) this.agents.push(new Agent(this, { kind: 'civil', faction: 'Civiles', team: 'C', type: 'fusilero', pos: this.W.freeSpot(v.x, v.z, 20), hp: 40 }));
    // patrullas neutrales de la Policía en las ciudades (no atacan si no las atacas)
    if (!op && lv.biome === 'ciudad') for (let i = 0; i < 4; i++) {
      const pos = this.W.freeSpot(rand(-60, 60), rand(-60, 40), 10);
      const a = new Agent(this, { kind: 'neutral', faction: 'Policia', team: 'N', type: 'fusilero', pos, hp: 100, name: 'Policía', state: 'patrol' });
      this.agents.push(a);
    }
    // rehenes
    if (this.W.sites.hostages) this.W.sites.hostages.forEach((p, i) => {
      const hf = lv.obj.hostageFaction || (op?.stealth && i % 2 ? 'Policia' : null);
      const hLook = lv.rescueLucia ? charLook('lucia') : hf ? { ...OP_FACTIONS[hf].look, skin: 0x9a6644, hair: 0x111111, hat: 'none', vest: undefined } : undefined;
      const a = new Agent(this, { kind: 'hostage', faction: 'Civiles', team: 'C', pos: p, hp: 60, state: 'captive', name: lv.rescueLucia ? 'Lucía' : (lv.obj.who || 'Rehén'), look: hLook });
      this.agents.push(a);
    });
    // helicóptero
    if (lv.heli) { this.heli = { model: makeHelicopter(), hp: 900, maxHp: 900, alive: true, t: 0, fireCd: 3, active: false, pos: V(0, 40, -120) }; scene.add(this.heli.model); this.heli.model.position.copy(this.heli.pos); }
    // botiquines y munición en el mapa
    for (const o of this.W.outposts) { if (Math.random() < 0.8) this.spawnPickup(this.W.freeSpot(o.x, o.z, 8), 'ammo'); if (Math.random() < 0.4) this.spawnPickup(this.W.freeSpot(o.x, o.z, 8), 'med'); }
    this.spawnPickup(this.W.freeSpot(P.pos.x + 4, P.pos.z - 4, 2), 'ammo');
    // modo libre (estilo GTA): más civiles y patrullas, sin enemigos; la ley responde a los delitos
    this.free = lv.obj.type === 'libre'; this.wanted = 0; this.wantedT = 0; this.respT = 0; this.wantedShown = -1;
    if (this.free) {
      for (let i = 0; i < 12; i++) { const p = this.W.freeSpot(rand(-120, 120), rand(-120, 120), 10); this.agents.push(new Agent(this, { kind: 'civil', faction: 'Civiles', team: 'C', type: 'fusilero', pos: p, hp: 40 })); }
      const patrol = lv.biome === 'ciudad' ? 'Policia' : (this.role === 'soldado' ? 'Policia' : 'Ejercito');
      for (let i = 0; i < (lv.biome === 'ciudad' ? 3 : 4); i++) { const p = this.W.freeSpot(rand(-100, 100), rand(-100, 100), 12); this.agents.push(new Agent(this, { kind: 'neutral', faction: patrol, team: 'N', type: 'fusilero', pos: p, hp: 100, name: patrol === 'Policia' ? 'Policía' : 'Soldado', state: 'patrol' })); }
    }
    if (this.free && this.role === 'soldado' && lv.biome !== 'ciudad') { spawnGroup(['FrenteAmazonico', 4, ['fusilero', 'fusilero', 'ametrallador']], 'E1'); setTimeout(() => this.running && this.msg('📻 Base: hay reportes de presencia guerrillera en el sector. Patrulle con cuidado.', 4), 6000); }
    this.vehicles = spawnVehicles(this, this.free); this.vehicle = null;
    // efectos compartidos
    this.tracerPool = [];
    this.flashMesh = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffd080, transparent: true, opacity: 0.9 })); this.flashMesh.visible = false; scene.add(this.flashMesh);
    this.muzzleLight = new THREE.PointLight(0xffb060, 0, 12); scene.add(this.muzzleLight);
    if (lv.time === 'noche') { this.flashlight = new THREE.SpotLight(0xfff0d0, 40, 45, 0.45, 0.5, 1.2); scene.add(this.flashlight); scene.add(this.flashlight.target); }
    this.partGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);
    this.airstrikes = [];
    if (op?.airstrike) this.W.outposts.forEach((o, i) => { for (let k = 0; k < 3; k++) this.airstrikes.push({ t: 2.5 + i * 1.3 + k * 0.4, pos: V(o.x + rand(-9, 9), 0, o.z + rand(-9, 9)) }); });
    this.ambientHelis = [];
    if (op?.helis) for (let i = 0; i < 2; i++) { const h = makeHelicopter(); h.position.set(-10 + i * 20, 30, 120); h.rotation.y = 0; scene.add(h); this.ambientHelis.push(h); }
    if (op?.game.heliExtract) { const h = makeHelicopter(); h.position.copy(this.W.extract).add(V(7, 1.6, 0)); h.rotation.y = 1.2; scene.add(h); this.parkedHeli = h; this.W.extractMarker.ring.visible = this.W.extractMarker.beam.visible = true; }
    scene.add(this.camera);
    this.camDist = 3; this.shake = 0;
    this.lightningT = rand(6, 14);
    this.running = true; this.paused = false;
    this.updateObjectiveText();
    this.msg(OBJECTIVE_TEXT[lv.obj.type](lv.obj), 5);
    if (lv.tutorial) setTimeout(() => this.msg(this.input.isTouch ? 'Joystick izquierdo: moverte · Arrastra a la derecha: mirar · Botón 🔥: disparar' : 'WASD: moverte · Ratón: apuntar · Clic: disparar · Clic derecho: mira · R: recargar · E: usar · G: granada', 7), 1200);
    SFX.startAmbient(lv);
  }

  dispose() {
    if (!this.scene) return;
    this.scene.traverse(o => { if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose?.(); });
    this.scene = null; this.running = false; SFX.stopAmbient(); SFX.engineLoop(null, 0, 0, false); GORE.clearGore(); this.vehicle = null; const wd = document.getElementById('wanted'); if (wd) wd.style.display = 'none';
  }

  // ------------------------------------------------------------------ mensajes / karma
  msg(t, dur = 3) { this.ui.toast(t, dur); }
  karma(ch, reason) {
    this.save.applyKarma(ch); this.stats.karma.push({ ch, reason });
    const parts = []; if (ch.hum) parts.push(`Humanidad ${ch.hum > 0 ? '+' : ''}${ch.hum}`); if (ch.honor) parts.push(`Honor ${ch.honor > 0 ? '+' : ''}${ch.honor}`);
    this.ui.karmaToast(parts.join(' · '), reason, (ch.hum || 0) + (ch.honor || 0) >= 0);
    SFX.sfxKarma((ch.hum || 0) + (ch.honor || 0) >= 0);
  }

  // ------------------------------------------------------------------ bucle
  update(dt) {
    if (!this.running || this.paused) return;
    this.time += dt; this.stats.time += dt;
    const I = this.input, P = this.player, W = this.W;
    if (I.consume('pause') || I.consume('lockLost')) { this.ui.pause(); return; }
    this.updatePlayer(dt);
    SFX.setListener(this.camera.position, P.yaw);
    if (P.hp < 30 && P.alive) SFX.sfxHeart(P.hp);
    for (const a of this.agents) a.update(dt);
    this.updateWanted(dt); this.updateFreeLife(dt);
    if (this.heli) { this.updateHeli(dt); SFX.heliLoop(this.heli.pos, this.heli.alive && this.heli.active); }
    this.updateProjectiles(dt);
    this.updateEffects(dt); GORE.updateGore(dt);
    this.updatePickups(dt);
    this.updateObjectives(dt);
    for (const u of W.updaters) u(dt, this.time);
    for (const a of this.airstrikes) if (!a.done && this.time >= a.t) { a.done = true; a.pos.y = W.heightAt(a.pos.x, a.pos.z) + 0.5; this.explode(a.pos, 10, 260, null); if (!this.airMsg) { this.airMsg = true; this.msg('¡Bombardeo sobre el campamento! Avanza cuando termine.', 3); } }
    this.ambientHelis.forEach((h, i) => { h.position.z -= dt * 22; h.position.y = 26 + Math.sin(this.time + i) * 2; h.rotation.y = Math.PI; h.userData.rotor.rotation.y += dt * 30; if (h.position.z < -300) h.visible = false; });
    if (this.parkedHeli) this.parkedHeli.userData.rotor.rotation.y += dt * 12;
    // clima
    if (W.rain) { W.rain.position.set(this.camera.position.x, this.camera.position.y - 12, this.camera.position.z); const p = W.rain.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { let y = p.getY(i) - dt * 26; if (y < 0) y += 30; p.setY(i, y); p.setY(i + 1, y - 0.9); } p.needsUpdate = true; }
    if (this.level.weather === 'tormenta') { this.lightningT -= dt; if (this.lightningT <= 0) { this.lightningT = rand(7, 16); this.lightning = 0.25; setTimeout(() => SFX.sfxThunder(), 600); } }
    if (this.lightning > 0) { this.lightning -= dt; W.lights.hemi.intensity = W.lights.baseHemi * (this.lightning > 0 ? 3 : 1); }
    W.lights.sun.position.copy(P.pos).add(W.sunOffset); W.lights.sun.target.position.copy(P.pos);
    if (W.sky) W.sky.position.copy(this.camera.position);
    if (W.stars) W.stars.position.copy(this.camera.position);
    if (this.flashlight) { this.flashlight.position.copy(P.pos).add(V(0, 1.5, 0)).addScaledVector(fwd(P.yaw, tmpV2), 0.5); fwd(P.yaw, tmpV); tmpV.y = Math.sin(P.pitch); this.flashlight.target.position.copy(this.camera.position).addScaledVector(tmpV, 10); }
    this.ui.updateHUD(this);
  }

  updatePlayer(dt) {
    const I = this.input, P = this.player, W = this.W;
    if (this.vehicle) return this.updateDriving(dt);
    // mirar
    const [dx, dy] = I.takeLook(); P.lookDX = dx; P.lookDY = dy;
    const scope = P.aiming && WEAPONS[P.weapons[P.cur]].scope;
    const lookMul = scope ? 0.3 : P.aiming ? 0.6 : 1;
    P.yaw -= dx * lookMul; P.pitch = clamp(P.pitch - dy * lookMul, -1.2, 1.0);
    // asistencia de apuntado (táctil/Explorador): girar suavemente hacia el enemigo cercano al centro
    const assist = this.diff.aimAssist * (I.usingTouch ? 1 : 0.35);
    if (assist > 0 && (P.aiming || I.fire)) {
      const t = this.assistTarget(0.12 + assist * 0.1);
      if (t) { const e = t.eye; const ty = Math.atan2(-(e.x - this.camera.position.x), -(e.z - this.camera.position.z)); const tp = Math.atan2(e.y - 0.2 - this.camera.position.y, Math.hypot(e.x - this.camera.position.x, e.z - this.camera.position.z)); P.yaw += angDiff(ty, P.yaw) * Math.min(1, dt * 4 * assist); P.pitch += (tp - P.pitch) * Math.min(1, dt * 3 * assist); }
    }
    // acciones
    if (I.consume('crouch')) P.crouch = !P.crouch;
    if (I.consume('shoulder')) P.shoulder *= -1;
    if (I.consume('view')) { this.view = this.view === 'fps' ? 'tps' : 'fps'; this.save.settings.view = this.view; this.save.persist(); this.msg(this.view === 'fps' ? 'Primera persona' : 'Tercera persona', 1); }
    P.aiming = (I.aim || I.aimToggle) && P.swingT <= 0;
    const wid = P.weapons[P.cur]; const w = WEAPONS[wid];
    for (let s = 1; s <= 10; s++) if (I.consume('slot' + s) && s <= P.weapons.length) this.switchWeapon(s - 1);
    if (I.consume('next')) this.switchWeapon((P.cur + 1) % P.weapons.length);
    if (I.consume('prev')) this.switchWeapon((P.cur - 1 + P.weapons.length) % P.weapons.length);
    if (I.consume('melee') && wid !== 'machete' && P.weapons.includes('machete')) { const prev = P.cur; this.switchWeapon(P.weapons.indexOf('machete')); this.fireWeapon(); P.backTo = prev; }
    if (I.consume('reload')) this.reload();
    if (I.consume('medkit')) this.useMedkit();
    if (I.consume('grenade')) { if (P.grenades > 0) { P.grenades--; const dir = this.camDir(); SFX.sfxGrenadePin(); if (Math.random() < 0.6) SFX.playBark(this.role === 'soldado' ? 'jugador_s' : 'jugador_g', 'granada'); this.throwGrenade(P, null, dir); } else this.msg('Sin granadas'); }
    if (I.consume('map')) this.ui.toggleObjectives(this);
    // movimiento
    const mx = I.move.x, mz = I.move.y; const ml = Math.hypot(mx, mz);
    P.moving = ml > 0.1;
    P.sprinting = I.sprint && P.moving && mz > 0.2 && !P.aiming && P.stamina > 5 && !P.crouch && !(P.limpT > 0);
    if (P.sprinting) P.stamina = Math.max(0, P.stamina - dt * 18); else P.stamina = Math.min(100, P.stamina + dt * 14);
    P.inWater = W.water > -100 && P.pos.y < W.water - 0.25;
    // disparo automático (táctil, como CoD Mobile): dispara solo cuando la mira está sobre un enemigo visible
    P.autoFire = I.usingTouch && this.save.settings.autoFire !== false && !!this.assistTarget(0.035) && lineOfSight(this.W, this.camera.position, this.assistTarget(0.035).eye);
    if ((I.fire || P.autoFire) && P.sprinting) P.sprinting = false; // disparar mientras corres: pasa a caminar apuntando
    let speed = P.sprinting ? 7.2 : P.crouch ? 2.6 : P.aiming ? 3.9 : 4.6;
    if (P.inWater) speed *= 0.6;
    if (P.limpT > 0) speed *= 0.68;
    const f = fwd(P.yaw, tmpV), r = tmpV2.set(-f.z, 0, f.x);
    const ox = P.pos.x, oz = P.pos.z, oy = W.heightAt(ox, oz);
    if (P.moving) {
      const k = speed * Math.min(1, ml);
      P.pos.x += (f.x * mz + r.x * mx) / Math.max(1, ml) * k * dt;
      P.pos.z += (f.z * mz + r.z * mx) / Math.max(1, ml) * k * dt;
    }
    collideCircle(W, P.pos, 0.42);
    const ny = W.heightAt(P.pos.x, P.pos.z);
    if (W.isDeep(P.pos.x, P.pos.z) || (ny - oy > 0.8 * Math.max(1, speed * dt * 4) && ny > P.pos.y + 0.6)) { P.pos.x = ox; P.pos.z = oz; }
    // salto/gravedad
    if (I.consume('jump') && P.onGround) { P.vy = 6.5; P.onGround = false; P.crouch = false; }
    P.vy -= 20 * dt; P.pos.y += P.vy * dt;
    const g = W.heightAt(P.pos.x, P.pos.z);
    if (P.pos.y <= g) { P.pos.y = g; P.vy = 0; P.onGround = true; } else if (P.pos.y - g > 0.25) P.onGround = false;
    if (P.onGround && P.pos.y < g + 0.3) P.pos.y = g;
    // pasos
    if (P.moving && P.onGround) { P.stepT = (P.stepT || 0) - dt * speed; if (P.stepT <= 0) { P.stepT = 1.7; SFX.sfxStep(P.inWater, this.surface(), P.sprinting); } }
    // regeneración
    if (!P.bleed && !this.diff.noHud && this.time - P.lastHurt > 5 && P.hp < 70) P.hp = Math.min(70, P.hp + dt * 6);
    if (P.bleed) { // la herida sangra hasta vendarla (o hasta que coagula sola, más lento)
      P.bleedT += dt; P.hp -= dt * 1.1; P.dripT = (P.dripT || 0) - dt;
      if (P.dripT <= 0) { P.dripT = rand(1.2, 2.2); GORE.bloodSplat(this.scene, P.pos, W.heightAt(P.pos.x, P.pos.z), 0.35); }
      if (P.bleedT > 28) { P.bleed = 0; this.msg('La herida dejó de sangrar.', 2); }
      if (P.hp <= 0) { P.hp = 0; P.alive = false; this.fail('Te desangraste.'); return; }
    }
    if (P.limpT > 0) P.limpT -= dt;
    // arma
    P.fireCd -= dt; P.swingT -= dt; P.recoil = Math.max(0, P.recoil - dt * 2.5);
    if (P.reloadT > 0) { P.reloadT -= dt; if (P.reloadT <= 0) this.finishReload(); }
    else if (w.mag && P.ammo[wid].mag === 0 && (P.ammo[wid].res > 0 || this.infAmmo) && P.fireCd <= 0.05) this.reload(); // recarga automática
    P.firing = false;
    if ((I.fire || P.autoFire) && this.free && this.wanted === 0 && !this.vehicle && this.agents.some(a => a.alive && a.team === 'N' && a.pos.distanceTo(P.pos) < 35)) this.crime(1, 'Disparos cerca de la autoridad');
    if (I.fire || P.autoFire) {
      if (w.auto || !P.fireLatch || P.autoFire) this.fireWeapon();
      P.fireLatch = true;
    } else P.fireLatch = false;
    if (P.backTo !== undefined && P.swingT <= 0) { this.switchWeapon(P.backTo); P.backTo = undefined; }
    // interacción
    this.updateInteract(dt);
    // modelo
    P.model.position.copy(P.pos); P.model.rotation.y = P.yaw;
    const pose = P.swingT > 0 ? 'walk' : P.crouch ? 'crouch' : (P.aiming || this.time - P.lastShot < 0.6) ? (P.moving ? 'walk' : 'aim') : P.moving ? (P.sprinting ? 'run' : 'walk') : 'idle';
    P.model.userData.swing = P.swingT > 0 ? Math.sin((0.35 - P.swingT) / 0.35 * Math.PI) * 2.2 : 0;
    animateHuman(P.model, dt, P.moving ? speed : 0, pose, P.pitch * 0.8);
    P.inBush = false;
    this.updateCamera(dt);
  }
  updateCamera(dt) {
    const P = this.player, W = this.W, cam = this.camera;
    const scope = P.aiming && WEAPONS[P.weapons[P.cur]].scope;
    if (this.vehicle) return this.updateChaseCamera(dt);
    if (this.view === 'fps') return this.updateFPSCamera(dt, scope);
    const tDist = scope ? 0.01 : P.aiming ? 1.9 : 3.6;
    this.camDist += (tDist - this.camDist) * Math.min(1, dt * 12);
    const eyeH = P.crouch ? 1.15 : 1.6;
    const target = V(P.pos.x, P.pos.y + eyeH, P.pos.z);
    const pitch = P.pitch + P.recoil * 0.4;
    const dir = V(-Math.sin(P.yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(P.yaw) * Math.cos(pitch));
    const right = V(Math.cos(P.yaw), 0, -Math.sin(P.yaw));
    const sh = scope ? 0 : (P.aiming ? 0.72 : 0.85) * P.shoulder;
    const base = target.clone().addScaledVector(right, sh).add(V(0, scope ? 0 : (P.aiming ? 0.22 : 0.38), 0));
    let want = base.clone().addScaledVector(dir, -this.camDist);
    // colisión de cámara
    const back = want.clone().sub(base); const bl = back.length();
    if (bl > 0.05) { const res = raycastWorld(W, base, back.clone().divideScalar(bl), bl); if (res.hit) want = base.clone().addScaledVector(back, Math.max(0.05, (res.dist - 0.25) / bl)); }
    want.y = Math.max(want.y, W.heightAt(want.x, want.z) + 0.3);
    if (this.shake > 0) { this.shake -= dt; want.add(V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(this.shake * 0.4)); }
    cam.position.copy(want);
    cam.rotation.set(pitch, P.yaw, 0);
    const fov = scope ? 18 : P.aiming ? 50 : 65;
    if (Math.abs(cam.fov - fov) > 0.1) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 14); cam.updateProjectionMatrix(); }
    P.model.visible = !scope && this.camDist > 0.6;
    this.ui.scope(scope); const cross = document.getElementById('cross'); if (cross) cross.style.opacity = 1;
  }
  camDir() { const P = this.player; const pitch = P.pitch + P.recoil * 0.4; return V(-Math.sin(P.yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(P.yaw) * Math.cos(pitch)); }
  assistTarget(maxAng) {
    const cam = this.camera.position, d = this.camDir(); let best = null, ba = maxAng;
    for (const a of this.agents) { if (!a.alive || a.kind !== 'enemy' || a.surrendered) continue; const e = a.eye; const v = tmpV.copy(e).sub(cam); const dist = v.length(); if (dist > 70) continue; v.divideScalar(dist); const ang = Math.acos(clamp(v.dot(d), -1, 1)); if (ang < ba && lineOfSight(this.W, cam, e)) { ba = ang; best = a; } }
    return best;
  }

  // ------------------------------------------------------------------ armas
  switchWeapon(i) {
    const P = this.player; if (i === P.cur || i < 0 || i >= P.weapons.length) return;
    P.cur = i; P.reloadT = 0; P.fireCd = 0.35; setHumanWeapon(P.model, P.weapons[i]); if (this.vm) this.vm.setWeapon(P.weapons[i]); SFX.sfxClick();
  }
  reload() {
    const P = this.player, id = P.weapons[P.cur], w = WEAPONS[id], a = P.ammo[id];
    if (this.infAmmo && a.res < w.mag) a.res = w.reserve || w.mag;
    if (!w.mag || P.reloadT > 0 || a.mag >= w.mag || a.res <= 0) return;
    P.reloadT = w.reload; SFX.sfxReload(id, w.reload); if (Math.random() < 0.35) SFX.playBark(this.role === 'soldado' ? 'jugador_s' : 'jugador_g', 'recarga');
  }
  finishReload() { const P = this.player, id = P.weapons[P.cur], w = WEAPONS[id], a = P.ammo[id]; const n = Math.min(w.mag - a.mag, a.res); a.mag += n; if (!this.infAmmo) a.res -= n; }
  useMedkit() { const P = this.player; if (P.medkits <= 0) { this.msg('Sin botiquines'); return; } if (P.hp >= P.maxHp && !P.bleed && !(P.limpT > 0)) return; P.medkits--; P.hp = Math.min(P.maxHp, P.hp + 55); const was = P.bleed || P.limpT > 0; P.bleed = 0; P.limpT = 0; SFX.sfxPickup(); this.msg(was ? 'Te vendaste: la herida dejó de sangrar (+55)' : 'Botiquín usado (+55)'); }

  fireWeapon() {
    const P = this.player; const id = P.weapons[P.cur]; const w = WEAPONS[id];
    if (P.fireCd > 0 || P.reloadT > 0) return;
    if (this.disguised) { this.disguised = false; this.fail('Disparaste y el engaño se descubrió. La Operación Jaque real terminó sin un solo disparo.'); return; }
    if (w.type === 'Melee') { this.melee(); return; }
    const a = P.ammo[id];
    if (a.mag <= 0) { SFX.sfxEmpty(); P.fireCd = 0.3; if (a.res > 0 || this.infAmmo) this.reload(); else this.msg('Sin munición. Cambia de arma (Q) o recoge cajas de munición.', 1.5); return; }
    a.mag--; P.fireCd = 60 / w.rpm; P.lastShot = this.time; P.firing = true; this.stats.shots++;
    const cam = this.camera.position.clone(), base = this.camDir();
    const muzzle = this.playerMuzzle();
    SFX.sfxShot(id, 0); this.flash(muzzle, true);
    if (w.type !== 'Launcher' && w.type !== 'Shotgun' && Math.random() < 0.6) SFX.sfxShell(this.surface());
    if (w.type !== 'Shotgun' && w.type !== 'Launcher') { const r = V(Math.cos(P.yaw), 0.6, -Math.sin(P.yaw)); this.particles(muzzle.clone().addScaledVector(fwd(P.yaw, V()), 0.45), 0xc8a040, 1, 0.35); this.effects[this.effects.length - 1] && (this.effects[this.effects.length - 1].v.copy(r).multiplyScalar(2.5)); }
    // ruido → alerta
    const loud = id === 'beretta92' ? 30 : 60;
    for (const ag of this.agents) if (ag.kind === 'enemy' && ag.alive && ag.pos.distanceTo(P.pos) < loud) ag.alertTo(P.pos, P);
    for (const ag of this.agents) if (ag.kind === 'civil' && ag.alive && ag.state !== 'flee' && ag.pos.distanceTo(P.pos) < 35) { ag.state = 'flee'; ag.fleeFrom = P.pos.clone(); ag.fleeT = 6; }
    if (w.projectile) { this.spawnRocket(muzzle, base.clone(), P); P.recoil += w.recoil; if (this.vm) this.vm.shot(1.6, P.aiming); return; }
    const spreadBase = w.spread * (P.aiming ? 0.4 : 1) * (P.crouch ? 0.75 : 1) * (P.moving ? 1.6 : 1) * (1 + P.recoil * 6) * (w.scope && P.aiming ? 0.2 : 1);
    let hitAny = false;
    for (let k = 0; k < (w.pellets || 1); k++) {
      const d = base.clone(); d.x += rand(-1, 1) * spreadBase; d.y += rand(-1, 1) * spreadBase; d.z += rand(-1, 1) * spreadBase; d.normalize();
      const start = cam.clone().addScaledVector(d, Math.max(0, this.camDist - 0.2));
      const res = this.traceShot(start, d, w.range * 1.6);
      const end = start.clone().addScaledVector(d, res.dist);
      this.tracer(muzzle, end, 0xffe0a0);
      if (res.agent) {
        const falloff = res.dist > w.range ? 0.5 : 1;
        let dmg = w.damage * this.diff.playerDmg * falloff * (res.head ? 2.3 : 1);
        if (res.agent.state === 'patrol' && res.agent.kind === 'enemy' && w.type === 'SniperRifle') dmg *= 1.5;
        res.agent.hurt(dmg, P, res.head); hitAny = true; this.particles(end, res.agent.kind === 'enemy' || res.agent.kind === 'ally' ? 0x7a1010 : 0x8a1a1a, 5);
        this.stats.hits++;
        this.ui.hitmarker(res.head, !res.agent.alive);
        if (res.agent.alive || res.head) SFX.sfxHit(res.head);
        SFX.sfxImpact('cuerpo', end);
      } else if (res.heli) { SFX.sfxImpact('metal', end); this.stats.heliHits = (this.stats.heliHits || 0) + 1; this.heli.hp -= w.damage * this.diff.playerDmg * 0.6; this.particles(end, 0xffd080, 4); this.ui.hitmarker(false, false); if (this.heli.hp <= 0) this.killHeli(); }
      else if (res.hit) { this.particles(end, res.hit === 'terrain' ? 0x6a5a40 : 0x9a9a9a, 4); SFX.sfxImpact(res.hit === 'terrain' ? (this.W.isDeep && this.W.isDeep(end.x, end.z) ? 'agua' : 'tierra') : (this.level.biome === 'ciudad' ? 'concreto' : Math.random() < 0.5 ? 'madera' : 'concreto'), end); }
    }
    P.recoil += w.recoil * (P.aiming ? 0.6 : 1) * (P.crouch ? 0.7 : 1);
    if (this.vm) this.vm.shot(Math.min(1.4, 0.4 + w.recoil * 6), P.aiming);
    P.pitch += w.recoil * 0.35 * (P.aiming ? 0.6 : 1);
    P.yaw += rand(-1, 1) * w.recoil * 0.12;

  }
  traceShot(o, d, maxD) {
    const wr = raycastWorld(this.W, o, d, maxD);
    let best = wr.dist, agent = null, head = false, heli = false;
    for (const a of this.agents) {
      if (!a.alive || a.kind === 'ally' || a.state === 'saved') continue;
      // segmento vertical del agente
      const crouch = a.crouch || a.state === 'captive' || a.state === 'cower' || a.state === 'down' || a.state === 'wounded';
      const y0 = a.pos.y + 0.05, y1 = a.pos.y + (crouch ? 1.2 : 1.8) * (a.boss ? 1.12 : 1);
      const wx = o.x - a.pos.x, wz = o.z - a.pos.z;
      const A = d.x * d.x + d.z * d.z; if (A < 1e-6) continue;
      const t = -(wx * d.x + wz * d.z) / A; if (t < 0 || t > best) continue;
      const cx = wx + d.x * t, cz = wz + d.z * t; const r2 = cx * cx + cz * cz; const rad = a.boss ? 0.45 : 0.38;
      if (r2 > rad * rad) continue;
      const y = o.y + d.y * t; if (y < y0 || y > y1) continue;
      best = t; agent = a; head = y > y1 - 0.3;
    }
    if (this.heli && this.heli.alive) { const c = this.heli.pos; const oc = tmpV.copy(o).sub(c); const b = oc.dot(d), cc = oc.lengthSq() - 9; const disc = b * b - cc; if (disc > 0) { const t = -b - Math.sqrt(disc); if (t > 0 && t < best) { best = t; agent = null; heli = true; } } }
    return { dist: best, agent, head, heli, hit: agent || heli ? null : wr.hit };
  }
  melee() {
    const P = this.player; P.fireCd = 0.55; P.swingT = 0.35; SFX.sfxSwing();
    const f = fwd(P.yaw, V());
    for (const a of this.agents) {
      if (!a.alive || a.kind === 'ally' || a.state === 'saved') continue;
      const v = tmpV.copy(a.pos).sub(P.pos); const d = v.length(); if (d > 2.6) continue;
      v.y = 0; v.normalize(); if (v.dot(f) < 0.55) continue;
      const stealth = a.kind === 'enemy' && a.state !== 'combat' && !a.surrendered;
      a.hurt(WEAPONS.machete.damage * this.diff.playerDmg * (stealth ? 6 : 1), P, false);
      this.particles(a.eye.clone(), 0x7a1010, 6); SFX.sfxHit(stealth); this.ui.hitmarker(stealth, !a.alive);
      if (stealth && !a.alive) this.msg('Eliminación silenciosa', 1.2);
      break;
    }
  }
  playerMuzzle() {
    const P = this.player, u = P.model.userData, id = P.weapons[P.cur];
    if (this.view === 'fps' && this.vm && this.vm.id === id) return this.vm.muzzleWorld(this.camera);
    if (!u.weapon || !P.model.visible) return this.camera.position.clone().addScaledVector(this.camDir(), 0.8).add(V(0, -0.15, 0));
    P.model.updateMatrixWorld(true); return u.weapon.localToWorld(V(0, 0.05, MUZZLE_Z[id] || -0.7));
  }

  // ------------------------------------------------------------------ granadas y cohetes
  throwGrenade(from, targetPos, dir) {
    const start = from.isPlayer ? this.camera.position.clone().addScaledVector(this.camDir(), 1.2) : V(from.pos.x, from.pos.y + 1.6, from.pos.z);
    let vel;
    if (dir) vel = dir.clone().multiplyScalar(17).add(V(0, 4.5, 0));
    else { const d = targetPos.clone().sub(start); const flat = Math.hypot(d.x, d.z); const tt = clamp(flat / 13, 0.6, 2.2); vel = V(d.x / tt, (d.y + 0.5 * 20 * tt * tt) / tt, d.z / tt); }
    const m = new THREE.Mesh(merge([part(new THREE.SphereGeometry(0.11, 6, 4), 0x2a3a22, 0, 0, 0)]), VC_MAT); m.position.copy(start); this.scene.add(m);
    this.projectiles.push({ kind: 'grenade', mesh: m, pos: start, vel, fuse: GRENADES.frag.fuse, owner: from });
    if (!from.isPlayer && from.kind === 'enemy') this.msg('¡Granada!', 1.2);
  }
  spawnRocket(start, dir, owner) {
    const m = new THREE.Mesh(merge([part(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 6), 0x4a5a3a, 0, 0, 0, Math.PI / 2, 0, 0), part(new THREE.ConeGeometry(0.09, 0.25, 6), 0x5a6a3a, 0, 0, -0.4, -Math.PI / 2, 0, 0)]), VC_MAT);
    m.position.copy(start); m.lookAt(start.clone().add(dir)); m.rotateY(Math.PI); this.scene.add(m);
    this.projectiles.push({ kind: 'rocket', mesh: m, pos: start.clone(), vel: dir.clone().multiplyScalar(60), owner, life: 4 });
  }
  updateProjectiles(dt) {
    const W = this.W;
    for (const p of this.projectiles) {
      if (p.dead) continue;
      if (p.kind === 'grenade') {
        p.vel.y -= 20 * dt; const np = p.pos.clone().addScaledVector(p.vel, dt);
        const h = W.heightAt(np.x, np.z);
        if (np.y < h + 0.1) { np.y = h + 0.1; p.vel.y = Math.abs(p.vel.y) * 0.35; p.vel.x *= 0.55; p.vel.z *= 0.55; }
        const before = np.clone(); collideCircle(W, np, 0.15); if (before.x !== np.x) p.vel.x *= -0.4; if (before.z !== np.z) p.vel.z *= -0.4;
        p.pos.copy(np); p.mesh.position.copy(np); p.fuse -= dt;
        if (p.fuse <= 0) { this.explode(p.pos, GRENADES.frag.radius, GRENADES.frag.damage, p.owner); p.dead = true; }
      } else if (p.kind === 'rocket') {
        const step = p.vel.length() * dt; const d = p.vel.clone().normalize();
        const res = this.traceShot(p.pos, d, step);
        p.life -= dt;
        if (res.dist < step || p.life <= 0) { const at = p.pos.clone().addScaledVector(d, Math.min(res.dist, step)); if (res.heli) { this.heli.hp -= 520; if (this.heli.hp <= 0) this.killHeli(); } this.explode(at, WEAPONS.rpg7.splash, WEAPONS.rpg7.damage, p.owner); p.dead = true; }
        else { p.pos.addScaledVector(d, step); p.mesh.position.copy(p.pos); if (Math.random() < 0.7) this.particles(p.pos.clone(), 0x9a9a9a, 1, 0.3); }
      }
      if (p.dead) this.scene.remove(p.mesh);
    }
    this.projectiles = this.projectiles.filter(p => !p.dead);
  }
  // Sangre al impacto: rocío, gotas y salpicaduras en el suelo detrás de la víctima
  bloodHit(a, src, head, dmg) {
    const at = a.eye.clone(); at.y -= head ? 0.05 : 0.45;
    this.particles(at, 0x5a0606, head ? 7 : 4, 0.25);
    if (dmg > 5 && Math.random() < 0.8) {
      const d = src && src.pos ? tmpV.copy(a.pos).sub(src.pos).setY(0).normalize() : tmpV.set(rand(-1, 1), 0, rand(-1, 1)).normalize();
      const p = a.pos.clone().addScaledVector(d, rand(0.6, 1.6)); GORE.bloodSplat(this.scene, p, this.W.heightAt(p.x, p.z), head ? 0.8 : 0.55);
    }
  }
  // El arma cae al suelo junto al cuerpo
  dropWeapon(a) {
    if (!a.weapon || a.weapon === 'machete' || a.droppedW) return; a.droppedW = true;
    const m = makeWeapon(a.weapon); const side = rand(-1, 1) < 0 ? -1 : 1; const p = a.pos.clone().add(V(Math.cos(a.yaw) * 0.6 * side + rand(-0.3, 0.3), 0, -Math.sin(a.yaw) * 0.6 * side + rand(-0.3, 0.3)));
    m.position.set(p.x, this.W.heightAt(p.x, p.z) + 0.04, p.z); m.rotation.set(0, rand(0, 6.28), Math.PI / 2); this.scene.add(m);
    if (Math.random() < 0.5) this.spawnPickup(p.clone(), 'ammo');
  }
  // ------------------------------------------------------------------ vehículos (estilo GTA)
  enterVehicle(v) {
    const P = this.player; this.vehicle = v; P.crouch = false; P.aiming = false; P.reloadT = 0; SFX.sfxDoor();
    this.chaseYaw = 0; this.msg(this.input.usingTouch ? 'Joystick: acelerar, frenar y girar · ✋ para bajarte' : 'W/S: acelerar y frenar · A/D: girar · Espacio: freno de mano · E: bajarte', 3);
    if (v.T.hide) P.model.visible = false;
  }
  exitVehicle(force = false) {
    const v = this.vehicle; if (!v) return; const P = this.player; this.vehicle = null; SFX.engineLoop(null, 0, 0, false); SFX.sfxDoor();
    const side = V(Math.cos(v.yaw), 0, -Math.sin(v.yaw)).multiplyScalar(v.type === 'moto' ? 1.2 : 2.2);
    let p = v.pos.clone().add(side); if (this.W.isDeep(p.x, p.z)) p = this.W.freeSpot(v.pos.x, v.pos.z, 8); p.y = this.W.heightAt(p.x, p.z);
    P.pos.copy(p); P.yaw = v.yaw; P.vy = 0; P.model.position.copy(P.pos); setHumanWeapon(P.model, P.weapons[P.cur]);
    if (force && Math.abs(v.v) > 8) this.damagePlayer(Math.abs(v.v) * 1.5, null);
  }
  updateDriving(dt) {
    const I = this.input, P = this.player, v = this.vehicle;
    const [dx, dy] = I.takeLook(); this.chaseYaw = (this.chaseYaw || 0) - dx; this.chaseYaw *= Math.exp(-dt * (Math.abs(dx) > 0 ? 0 : 1.5)); this.chasePitch = Math.max(-0.5, Math.min(0.5, (this.chasePitch || 0) - dy));
    if (I.consume('pause') || I.consume('lockLost')) { this.ui.pause(); return; }
    const handbrake = this.input.keys.has('Space') || I.consume('jump');
    v.drive(dt, I.move.y, -I.move.x, handbrake);
    if (!v.alive || !this.vehicle) return;
    P.pos.copy(v.pos); P.yaw = v.yaw; P.moving = Math.abs(v.v) > 0.5;
    SFX.engineLoop(v.type, Math.abs(v.v), I.move.y, true);
    // atropellos
    if (Math.abs(v.v) > 4) for (const a of this.agents) {
      if (!a.alive || a.state === 'dead') continue; const d = Math.hypot(a.pos.x - v.pos.x, a.pos.z - v.pos.z);
      if (d < v.T.radius * 0.75) { const push = V(a.pos.x - v.pos.x, 0, a.pos.z - v.pos.z).normalize(); a.pos.addScaledVector(push, 1.2); a.hurt(Math.abs(v.v) * 9, P, false); SFX.sfxImpact('cuerpo', a.pos); v.v *= 0.85; if (a.kind === 'civil' || a.team === 'N') this.crime(2, 'Atropellaste a alguien'); }
    }
    // el modelo del jugador va sentado en la moto o la lancha
    if (!v.T.hide) { P.model.visible = true; P.model.position.copy(v.pos).add(V(0, v.type === 'moto' ? 0.32 : 0.15, 0)); P.model.position.addScaledVector(V(-Math.sin(v.yaw), 0, -Math.cos(v.yaw)), v.type === 'moto' ? 0.15 : 0.3); P.model.rotation.y = v.yaw; setHumanWeapon(P.model, null); animateHuman(P.model, dt, 0, 'crouch', 0); }
    else P.model.visible = false;
    this.updateInteract(dt);
    this.updateCamera(dt);
  }
  updateChaseCamera(dt) {
    const v = this.vehicle, cam = this.camera, W = this.W;
    const dist = v.type === 'moto' ? 4.2 : v.type === 'lancha' ? 7.5 : 7, h = v.type === 'moto' ? 1.8 : 2.8;
    const yaw = v.yaw + (this.chaseYaw || 0); const pitch = -0.18 + (this.chasePitch || 0) * 0.5;
    const want = V(v.pos.x + Math.sin(yaw) * dist, v.pos.y + h - pitch * 4, v.pos.z + Math.cos(yaw) * dist);
    want.y = Math.max(want.y, W.heightAt(want.x, want.z) + 0.6);
    this.chasePos = this.chasePos ? this.chasePos.lerp(want, Math.min(1, dt * 6)) : want;
    cam.position.copy(this.chasePos); if (this.shake > 0) { this.shake -= dt; cam.position.add(V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(this.shake * 0.4)); }
    cam.lookAt(v.pos.x, v.pos.y + 1.2, v.pos.z);
    const fov = 66 + Math.min(14, Math.abs(v.v) * 0.5); if (Math.abs(cam.fov - fov) > 0.1) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix(); }
    this.ui.scope(false); const cross = document.getElementById('cross'); if (cross) cross.style.opacity = 0;
  }
  crash(v, hit) { SFX.sfxCrash(hit); if (v === this.vehicle) { this.shake = Math.max(this.shake, Math.min(0.6, hit / 30)); if (hit > 15) this.damagePlayer((hit - 15) * 2.2, null); } }
  vehicleDestroyed(v) {
    const was = this.vehicle === v; if (was) this.exitVehicle(true);
    this.explode(v.pos.clone().add(V(0, 1, 0)), 6, 140, null); v.burn();
    const fire = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 7), new THREE.MeshBasicMaterial({ color: 0xff7020, transparent: true, opacity: 0.8 })); fire.position.copy(v.pos).add(V(0, 1.8, 0)); this.scene.add(fire); this.fires.push(fire);
    if (was) this.damagePlayer(30, null);
  }
  // ------------------------------------------------------------------ nivel de búsqueda (modo libre)
  crime(n, why) {
    if (!this.free) return; const before = this.wanted; this.wanted = Math.min(5, this.wanted + n); this.wantedT = 0;
    if (this.wanted > before) { this.msg(`${'★'.repeat(this.wanted)} ${why}: la ${this.wanted >= 3 ? 'fuerza pública' : 'Policía'} te busca`, 2.5); SFX.sfxBeep(); }
    for (const a of this.agents) if (a.alive && a.team === 'N') { a.team = 'E3'; a.kind = 'enemy'; a.responder = true; a.alertTo(this.player.pos, this.player); }
  }
  // Vida del modo libre: la gente y las patrullas te hablan distinto según seas guerrillero o soldado
  updateFreeLife(dt) {
    if (!this.free) return; const P = this.player, sol = this.role === 'soldado';
    this.talkT = (this.talkT || 0) - dt; this.radioT = (this.radioT ?? rand(18, 30)) - dt;
    if (this.radioT <= 0) { this.radioT = rand(45, 75); const t = SFX.playBark(sol ? 'radio_s' : 'radio_g', 'radio', null, 0, true); if (t) this.msg('📻 ' + t.replace(/^\(radio\)\s*/, ''), 4); }
    if (!sol) for (const a of this.agents) if (a.checking && a.alive && this.time > a.checkT) {
      a.checking = false; const armed = P.weapons[P.cur] !== 'machete';
      if (armed && a.team === 'N' && a.pos.distanceTo(P.pos) < 20) this.crime(2, 'Te reconocieron como guerrillero');
      else if (a.team === 'N') this.msg(`${a.name}: «Siga. Pero que no lo vuelva a ver por aquí.»`, 3);
    }
    if (this.talkT > 0 || this.vehicle) return; this.talkT = 0.5;
    for (const a of this.agents) {
      if (!a.alive) continue; const d = a.pos.distanceTo(P.pos); if (d > 6) continue;
      if (a.kind === 'civil' && a.state !== 'flee' && !(a.saidT > this.time - 45)) { a.saidT = this.time; const t = SFX.playBark(sol ? 'civil_s' : 'civil_g', 'saludo', a.pos, a.uid || (a.uid = (Math.random() * 1e6) | 0), true); if (t) this.msg(`Campesino: «${t}»`, 3.5); break; }
      if (a.team === 'N' && !(a.saidT > this.time - 30)) {
        a.saidT = this.time;
        if (sol) { const t = SFX.playBark('patrulla_s', 'saludo', a.pos, 1, true); if (t) this.msg(`${a.name}: «${t}»`, 3); }
        else if (P.weapons[P.cur] !== 'machete' && !this.wanted) { const t = SFX.playBark('patrulla_g', 'alto', a.pos, 1, true); if (t) this.msg(`${a.name}: «${t}» (guarda el fusil: cambia al machete, o aléjate)`, 4.5); a.checking = true; a.checkT = this.time + 4.5; }
        break;
      }
    }
  }
  updateWanted(dt) {
    if (!this.free) return;
    if (this.wantedShown !== this.wanted) { this.wantedShown = this.wanted; this.ui.wanted(this.wanted); }
    if (this.wanted <= 0) return;
    const P = this.player, resp = this.agents.filter(a => a.alive && a.responder && !a.surrendered);
    const seen = resp.some(a => a.target === P && this.time - a.lastSeenT < 1.5);
    this.wantedT = seen ? 0 : this.wantedT + dt;
    if (this.wantedT > 16) { this.wantedT = 0; this.wanted--; this.msg(this.wanted ? `${'★'.repeat(this.wanted)} Les perdiste el rastro… por ahora` : 'Ya no te buscan.', 2); if (!this.wanted) for (const a of resp) { a.team = 'N'; a.kind = 'neutral'; a.state = 'patrol'; a.target = null; } }
    this.respT -= dt;
    if (this.respT <= 0 && resp.length < this.wanted * 2 + 1) {
      this.respT = Math.max(3, 9 - this.wanted);
      const ang = rand(0, Math.PI * 2), d = rand(60, 85); const p = this.W.freeSpot(P.pos.x + Math.cos(ang) * d, P.pos.z + Math.sin(ang) * d, 10);
      const fac = this.wanted >= 3 ? 'Ejercito' : 'Policia';
      const a = new Agent(this, { kind: 'enemy', faction: fac, team: 'E3', type: this.wanted >= 4 && Math.random() < 0.4 ? 'ametrallador' : 'fusilero', pos: p, hp: 110, name: fac === 'Policia' ? 'Policía' : 'Soldado' });
      a.responder = true; a.state = 'search'; a.lastSeen = P.pos.clone(); a.lastSeenT = this.time; this.agents.push(a);
    }
  }
  surface() { const b = this.level.biome; return this.player.inWater ? 'agua' : b === 'ciudad' ? 'concreto' : b === 'desierto' || b === 'caribe' || b === 'isla' ? 'arena' : b === 'selva' || b === 'llanos' || b === 'cafetero' || b === 'paramo' || b === 'pacifico' ? 'pasto' : 'tierra'; }
  explode(at, radius, dmg, owner) {
    const P = this.player;
    const dP = at.distanceTo(P.pos);
    SFX.sfxExplosion(dP, at);
    this.shake = Math.max(this.shake, clamp(1 - dP / 40, 0, 0.8));
    // bola de fuego
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 0.95 }));
    m.position.copy(at); this.scene.add(m); this.effects.push({ mesh: m, t: 0, life: 0.5, kind: 'fireball', r: radius * 0.6 });
    this.particles(at, 0x3a3a3a, 14, 1.6); this.particles(at, 0xff8020, 8, 1.2);
    this.muzzleLight.position.copy(at); this.muzzleLight.intensity = 60; this.muzzleLight.distance = 40;
    for (const a of this.agents) {
      if (!a.alive) continue; const d = a.pos.distanceTo(at); if (d > radius) continue;
      const k = 1 - d / radius; a.hurt(dmg * k * (owner?.isPlayer ? this.diff.playerDmg : 0.8), owner || null, false);
    }
    if (dP < radius && !(owner && owner.team === 'P' && !owner.isPlayer)) this.damagePlayer(dmg * (1 - dP / radius) * (owner?.isPlayer ? 0.5 : this.diff.enemyDmg * 0.6), at);
    if (owner?.isPlayer) for (const ag of this.agents) if (ag.kind === 'enemy' && ag.alive && ag.pos.distanceTo(at) < 50) ag.alertTo(P.pos, P);
    if (this.W.sites.targets) for (const t of this.W.sites.targets) if (!t.done && t.pos.distanceTo(at) < 3 && owner?.isPlayer && t.armed) this.destroyTarget(t);
  }

  // ------------------------------------------------------------------ helicóptero
  updateHeli(dt) {
    const H = this.heli; const P = this.player;
    if (!H.alive) { H.fallV = (H.fallV || 0) + 12 * dt; H.pos.y -= H.fallV * dt; H.model.rotation.y += dt * 3; H.model.position.copy(H.pos); if (H.pos.y < this.W.heightAt(H.pos.x, H.pos.z) && !H.crashed) { H.crashed = true; this.explode(H.pos.clone(), 10, 120, null); H.model.visible = false; } return; }
    if (!H.active) { if (this.time > 25 || (this.boss && this.boss.hp < this.boss.maxHp * 0.6)) { H.active = true; this.msg('¡Helicóptero de Los Halcones! Usa el RPG-7 o fuego sostenido.', 4); } else return; }
    H.t += dt * 0.25;
    const target = V(P.pos.x + Math.cos(H.t) * 38, P.pos.y + 24 + Math.sin(H.t * 2) * 4, P.pos.z + Math.sin(H.t) * 38);
    H.pos.lerp(target, Math.min(1, dt * 0.8));
    H.model.position.copy(H.pos);
    H.model.lookAt(P.pos.x, H.pos.y, P.pos.z); H.model.rotateY(Math.PI); H.model.rotation.z = Math.sin(H.t) * 0.12;
    H.model.userData.rotor.rotation.y += dt * 30; H.model.userData.tail.rotation.x += dt * 40;
    H.fireCd -= dt;
    if (H.fireCd <= 0) {
      H.fireCd = rand(2.5, 4); const vis = lineOfSight(this.W, H.pos, V(P.pos.x, P.pos.y + 1.4, P.pos.z));
      if (vis) for (let i = 0; i < 6; i++) setTimeout(() => { if (!this.running || !H.alive) return; const hit = Math.random() < 0.28 * this.diff.enemyAcc / 0.6 * (P.moving ? 0.7 : 1); const aim = V(P.pos.x + (hit ? 0 : rand(-3, 3)), P.pos.y + 1.2, P.pos.z + (hit ? 0 : rand(-3, 3))); this.tracer(H.pos.clone().add(V(0, -1, 0)), aim, 0xffb060); SFX.sfxShot('m60', H.pos.distanceTo(P.pos)); if (hit) this.damagePlayer(9 * this.diff.enemyDmg, H.pos); }, i * 90);
    }
    if (!this.heliSoundT || this.time > this.heliSoundT) { this.heliSoundT = this.time + 0.12; }
  }
  killHeli() { const H = this.heli; if (!H.alive) return; H.alive = false; this.heliDead = true; this.msg('¡Helicóptero derribado!', 3); this.explode(H.pos.clone(), 6, 0, this.player); this.checkObjectives(); }

  // ------------------------------------------------------------------ daño al jugador
  damagePlayer(d, from) {
    const P = this.player; if (!P.alive || this.ended) return;
    if (this.vehicle) { this.vehicle.damage(d * 1.6); d *= this.vehicle.type === 'moto' ? 0.8 : 0.3; }
    P.hp -= d; P.lastHurt = this.time; SFX.sfxHurt();
    if (d >= 7 && Math.random() < 0.3 && !P.bleed) { P.bleed = 1; P.bleedT = 0; this.msg(this.input.usingTouch ? 'Estás sangrando: toca 🩹 para vendarte.' : 'Estás sangrando: pulsa H para vendarte.', 3); }
    if (d >= 7 && Math.random() < 0.12 && !(P.limpT > 0)) { P.limpT = 35; this.msg('Te dieron en la pierna: cojeas.', 2.5); } if (P.hp < 35 && Math.random() < 0.3) SFX.playBark(this.role === 'soldado' ? 'jugador_s' : 'jugador_g', 'herido');
    let ang = 0; if (from) ang = angDiff(Math.atan2(-(from.x - P.pos.x), -(from.z - P.pos.z)), P.yaw);
    this.ui.damage(clamp(d / 30, 0.2, 1), ang);
    if (P.hp <= 0) { P.hp = 0; P.alive = false; this.fail('Has caído en combate.'); }
  }

  // ------------------------------------------------------------------ efectos
  flash(pos, player = false) {
    this.flashMesh.position.copy(pos); this.flashMesh.visible = true; this.flashT = 0.05;
    if (player || Math.random() < 0.3) { this.muzzleLight.position.copy(pos); this.muzzleLight.intensity = player ? 8 : 4; this.muzzleLight.distance = 12; }
  }
  tracer(a, b, color) {
    let t = this.tracerPool.find(t => !t.active);
    if (!t) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 })); l.frustumCulled = false; this.scene.add(l); t = { line: l }; this.tracerPool.push(t); }
    t.active = true; t.life = 0.07; t.line.visible = true; t.line.material.color.set(color);
    const p = t.line.geometry.attributes.position; const dir = b.clone().sub(a); const len = dir.length();
    const s = a.clone().addScaledVector(dir, Math.random() * 0.3); const e = a.clone().addScaledVector(dir, Math.min(1, 0.35 + Math.random() * 0.65));
    p.setXYZ(0, s.x, s.y, s.z); p.setXYZ(1, len > 0 ? e.x : b.x, e.y, e.z); p.needsUpdate = true;
  }
  particles(at, color, n, spread = 0.6) {
    for (let i = 0; i < n; i++) {
      if (this.effects.length > 220) break;
      const m = new THREE.Mesh(this.partGeo, new THREE.MeshBasicMaterial({ color, transparent: true }));
      m.position.copy(at); this.scene.add(m);
      this.effects.push({ mesh: m, t: 0, life: rand(0.35, 0.9) * (spread > 1 ? 2 : 1), kind: 'part', v: V(rand(-1, 1), rand(0.2, 1.6), rand(-1, 1)).multiplyScalar(spread * 4), s: spread > 1 ? 4 : 1 });
    }
  }
  updateEffects(dt) {
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this.flashMesh.visible = false; }
    this.muzzleLight.intensity *= Math.max(0, 1 - dt * 18);
    for (const t of this.tracerPool) if (t.active) { t.life -= dt; if (t.life <= 0) { t.active = false; t.line.visible = false; } }
    for (const e of this.effects) {
      e.t += dt; const k = e.t / e.life;
      if (e.kind === 'part') { e.v.y -= 6 * dt * (e.s > 1 ? 0.1 : 1); e.mesh.position.addScaledVector(e.v, dt); e.mesh.material.opacity = 1 - k; e.mesh.scale.setScalar(1 + k * e.s); }
      else if (e.kind === 'fireball') { e.mesh.scale.setScalar(0.5 + k * e.r); e.mesh.material.opacity = 1 - k; }
      else if (e.kind === 'fire') { e.mesh.scale.y = 1 + Math.sin(this.time * 20 + e.t) * 0.25; if (e.life < 900) {} }
      if (k >= 1 && e.kind !== 'fire') { this.scene.remove(e.mesh); e.mesh.material.dispose(); e.dead = true; }
    }
    this.effects = this.effects.filter(e => !e.dead);
  }

  // ------------------------------------------------------------------ recogibles
  spawnPickup(pos, kind) {
    const col = kind === 'ammo' ? 0xc0a020 : kind === 'med' ? 0xf0f0f0 : 0x3a5a2a;
    const parts = [part(box(0.6, 0.35, 0.4), col, 0, 0.2, 0)];
    if (kind === 'med') parts.push(part(box(0.3, 0.08, 0.02), 0xd02020, 0, 0.22, 0.21), part(box(0.08, 0.3, 0.02), 0xd02020, 0, 0.22, 0.21));
    if (kind === 'ammo') parts.push(part(box(0.62, 0.06, 0.42), 0x4a4a2a, 0, 0.3, 0));
    const m = new THREE.Mesh(merge(parts), VC_MAT); m.position.copy(pos); m.position.y = this.W.heightAt(pos.x, pos.z); this.scene.add(m);
    this.pickups.push({ kind, mesh: m, pos: m.position });
  }
  updatePickups(dt) {
    const P = this.player;
    for (const p of this.pickups) {
      if (p.taken) continue; p.mesh.rotation.y += dt * 1.5;
      if (p.pos.distanceTo(P.pos) < 1.6) {
        p.taken = true; this.scene.remove(p.mesh); SFX.sfxPickup();
        if (p.kind === 'ammo') { for (const id of P.weapons) { const w = WEAPONS[id]; if (w.reserve) P.ammo[id].res = Math.min(w.reserve * 2, P.ammo[id].res + Math.ceil(w.mag * (id === 'rpg7' ? 1 : 1.2))); } this.msg('+ Munición', 1.2); }
        if (p.kind === 'med') { P.medkits++; this.msg('+ Botiquín', 1.2); }
        if (p.kind === 'gren') { P.grenades++; this.msg('+ Granada', 1.2); }
      }
    }
    this.pickups = this.pickups.filter(p => !p.taken);
  }

  // ------------------------------------------------------------------ interacción
  updateInteract(dt) {
    const P = this.player, I = this.input, S = this.W.sites;
    let prompt = null, act = null, hold = 0;
    for (const a of this.agents) {
      if (!a.alive || a.pos.distanceTo(P.pos) > 2.6) continue;
      if (a.state === 'captive') { prompt = this.level.obj.evac ? `Guiar a ${a.name} a un lugar seguro` : `Liberar a ${a.name}`; act = () => { a.bark('rescate'); a.state = 'escort'; this.W.extractMarker.ring.visible = this.W.extractMarker.beam.visible = true; this.msg(`${a.name} te sigue. Llévalo a la extracción (verde).`); SFX.sfxObjective(); this.updateObjectiveText(); }; break; }
      if (a.state === 'surrender' && !a.spared) { prompt = 'Perdonar y dejar ir'; act = () => a.spare(); break; }
      if (a.state === 'wounded' && !a.stabilized) { prompt = 'Auxiliar al herido (torniquete)'; act = () => { a.stabilized = true; a.stabilizedOK = false; a.helpT = 999; this.karma({ hum: 5, honor: 1 }, 'Auxiliar a un enemigo herido'); this.stats.spared++; a.bark('gracias'); this.msg(`Le pusiste un torniquete. Vivirá.`, 2.5); }; break; }
    }
    if (!act && this.vehicle) { prompt = `Bajarse de la ${this.vehicle.type}`; act = () => this.exitVehicle(); }
    if (!act && !this.vehicle && this.vehicles) for (const v of this.vehicles) if (v.alive && v.pos.distanceTo(P.pos) < (v.type === 'moto' ? 2.2 : 3.4)) { prompt = `Manejar ${v.type === 'moto' ? 'la moto' : v.type === 'lancha' ? 'la lancha' : 'la camioneta'}`; act = () => this.enterVehicle(v); break; }
    if (!act && S.intel) for (const it of S.intel) if (!it.done && it.pos.distanceTo(P.pos) < 2.4) { prompt = 'Recoger documentos'; act = () => { it.done = true; this.scene.remove(it.mesh); this.collected++; SFX.sfxObjective(); this.msg(`Documentos ${this.collected}/${this.level.obj.n}`); this.checkObjectives(); }; break; }
    if (!act && S.targets) for (const t of S.targets) if (!t.done && !t.armed && t.pos.distanceTo(P.pos) < 3.6) { prompt = this.level.obj.label || 'Colocar carga explosiva (mantén)'; hold = this.op?.defuse ? 3 : 1.8; act = () => { if (this.op?.defuse) { t.done = true; t.mesh.scale.setScalar(0.4); this.sabotaged++; SFX.sfxObjective(); this.msg(`Mina desactivada ${this.sabotaged}/${this.level.obj.n}`); this.checkObjectives(); return; } t.armed = true; t.timer = 4; this.msg('¡Carga colocada! Aléjate.', 2); SFX.sfxBeep(); }; break; }
    if (act) {
      if (hold > 0) {
        if (I.interact) { P.interactT += dt; if (P.interactT >= hold) { P.interactT = 0; act(); I.interact = false; } }
        else P.interactT = 0;
      } else if (I.interact) { act(); I.interact = false; }
    } else P.interactT = 0;
    this.ui.prompt(prompt, hold ? P.interactT / hold : 0);
    if (S.targets) for (const t of S.targets) if (t.armed && !t.done) { t.timer -= dt; if (Math.floor(t.timer * 2) !== Math.floor((t.timer + dt) * 2)) SFX.sfxBeep(); if (t.timer <= 0) this.destroyTarget(t); }
  }
  destroyTarget(t) {
    if (t.done) return; t.done = true; this.explode(t.pos.clone().add(V(0, 1, 0)), 7, 160, this.player);
    t.mesh.traverse(m => { if (m.isMesh) { m.material = new THREE.MeshLambertMaterial({ color: 0x1a1612 }); } }); t.mesh.scale.y = 0.6;
    const fire = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3, 7), new THREE.MeshBasicMaterial({ color: 0xff7020, transparent: true, opacity: 0.8 })); fire.position.copy(t.pos).add(V(0, 1.8, 0)); this.scene.add(fire); this.effects.push({ mesh: fire, t: 0, life: 1e9, kind: 'fire' });
    this.sabotaged++; SFX.sfxObjective(); this.msg(`Objetivo saboteado ${this.sabotaged}/${this.level.obj.n}`); this.checkObjectives();
  }

  // ------------------------------------------------------------------ objetivos
  onNeutralized(a) { if (a.kind !== 'enemy' || a._counted) return; a._counted = true; this.neutralized++; this.checkObjectives(); }
  onHostageSaved(a) { this.saved++; SFX.sfxObjective(); this.msg(`${a.name} a salvo (${this.saved}/${this.level.obj.n})`); this.checkObjectives(); }
  remainingEnemies() { return this.agents.filter(a => a.kind === 'enemy' && a.alive && !a.surrendered).length + (this.reserve?.length || 0); }
  checkObjectives() {
    if (this.ended || this.objDone) return;
    const o = this.level.obj; let done = false;
    switch (o.type) {
      case 'eliminar': done = this.remainingEnemies() === 0; break;
      case 'jefe': done = this.bossDead && this.heliDead; break;
      case 'recuperar': if (this.collected >= o.n && !this.needExtract) { this.needExtract = true; this.showExtract('Inteligencia asegurada. Ve a la extracción.'); } break;
      case 'sabotaje': if (this.sabotaged >= o.n && !this.needExtract) { this.needExtract = true; this.showExtract('Objetivos destruidos. Ve a la extracción.'); } break;
      case 'rescatar': {
        const dead = this.agents.filter(a => a.kind === 'hostage' && !a.alive && a.state === 'dead').length;
        if (dead && (this.level.rescueLucia || this.saved + dead >= o.n && this.saved === 0)) { this.fail(this.level.rescueLucia ? 'Lucía no sobrevivió.' : 'Ningún rehén sobrevivió.'); return; }
        done = this.saved > 0 && this.saved + dead >= o.n; break; }
      case 'defender': done = this.defT <= 0; break;
      case 'extraccion': break;
      case 'libre': break;
    }
    this.updateObjectiveText();
    if (done) this.complete();
  }
  showExtract(t) { this.W.extractMarker.ring.visible = this.W.extractMarker.beam.visible = true; this.msg(t, 4); SFX.sfxObjective(); this.updateObjectiveText(); }
  updateObjectives(dt) {
    const o = this.level.obj, P = this.player;
    if (o.type === 'extraccion') { this.W.extractMarker.ring.visible = this.W.extractMarker.beam.visible = true; if (P.pos.distanceTo(this.W.extract) < 5.5) this.complete(); }
    if (this.needExtract && P.pos.distanceTo(this.W.extract) < 5.5) this.complete();
    if (o.type === 'defender' && !this.objDone) {
      const inZone = P.pos.distanceTo(this.W.sites.defend) < 16;
      if (inZone) this.defT -= dt; else if (Math.floor(this.time) % 4 === 0 && Math.floor(this.time - dt) % 4 !== 0) this.msg('¡Vuelve a la zona de defensa (azul)!', 1.5);
      this.waveT -= dt;
      if (this.waveT <= 0 && this.reserve.length) {
        this.waveT = 10; const n = Math.min(4, this.reserve.length);
        const ang = rand(0, Math.PI * 2);
        for (let i = 0; i < n; i++) { const r = this.reserve.shift(); const pos = this.W.freeSpot(Math.cos(ang) * 75, Math.sin(ang) * 75 - 10, 10); const a = new Agent(this, { kind: 'enemy', faction: r.fac, team: 'E1', type: r.type, pos }); a.state = 'search'; a.lastSeen = this.W.sites.defend.clone(); this.agents.push(a); }
        this.msg('¡Llegan refuerzos enemigos!', 2);
      }
      if (this.defT <= 0) this.checkObjectives();
    }
    this.updateObjectiveText(true);
  }
  updateObjectiveText(light = false) {
    const o = this.level.obj; let main = OBJECTIVE_TEXT[o.type](o), prog = '';
    switch (o.type) {
      case 'eliminar': prog = `${this.enemyTotal - this.remainingEnemies()}/${this.enemyTotal}`; break;
      case 'recuperar': prog = `${this.collected}/${o.n}`; break;
      case 'sabotaje': prog = `${this.sabotaged}/${o.n}`; break;
      case 'rescatar': prog = `${this.saved}/${o.n}`; break;
      case 'defender': prog = `${Math.max(0, Math.ceil(this.defT))} s`; break;
      case 'jefe': prog = this.bossDead ? (this.heliDead ? '✔' : 'Derriba el helicóptero') : ''; break;
    }
    if (this.needExtract) { main = 'Llega al punto de extracción (verde)'; prog = ''; }
    this.ui.objective(main, prog);
  }
  nextObjectivePos() {
    const P = this.player, S = this.W.sites, o = this.level.obj;
    if (o.type === 'libre') return null;
    if (this.needExtract || o.type === 'extraccion') return this.W.extract;
    const near = (arr) => arr.reduce((b, x) => (!b || x.distanceTo(P.pos) < b.distanceTo(P.pos)) ? x : b, null);
    if (o.type === 'recuperar') return near(S.intel.filter(i => !i.done).map(i => i.pos));
    if (o.type === 'sabotaje') return near(S.targets.filter(t => !t.done && !t.armed).map(t => t.pos));
    if (o.type === 'rescatar') { if (this.agents.some(a => a.state === 'escort')) return this.W.extract; return near(this.agents.filter(a => a.state === 'captive').map(a => a.pos)); }
    if (o.type === 'defender') return S.defend;
    if (o.type === 'jefe' && this.boss && this.boss.alive) return this.boss.lastSeenT > -99 || this.boss.pos.distanceTo(P.pos) < 60 ? this.boss.pos : null;
    if (o.type === 'jefe' && this.heli && this.heli.alive && this.heli.active) return this.heli.pos;
    if (o.type === 'eliminar' && this.remainingEnemies() <= 3) return near(this.agents.filter(a => a.kind === 'enemy' && a.alive && !a.surrendered).map(a => a.pos));
    return null;
  }
  complete() {
    if (this.ended) return; this.objDone = true; this.ended = true; SFX.sfxObjective();
    this.input.exitPointer();
    setTimeout(() => { this.running = false; this.ui.levelComplete(this); }, 1200);
  }
  fail(reason) {
    if (this.ended) return; this.ended = true; this.input.exitPointer();
    setTimeout(() => { this.running = false; this.ui.levelFailed(this, reason); }, 1500);
  }
  // Cámara en primera persona (estilo Call of Duty): ojos del soldado, balanceo leve, retroceso y arma en pantalla
  updateFPSCamera(dt, scope) {
    const P = this.player, W = this.W, cam = this.camera, id = P.weapons[P.cur], w = WEAPONS[id];
    this.eyeH = (this.eyeH ?? 1.62) + ((P.crouch ? 1.12 : 1.62) - (this.eyeH ?? 1.62)) * Math.min(1, dt * 10);
    this.fpsT = (this.fpsT || 0) + dt * (P.moving ? (P.sprinting ? 12 : 8) : 0);
    const bob = P.moving && P.onGround ? (P.sprinting ? 0.05 : 0.028) * (P.aiming ? 0.3 : 1) * (P.limpT > 0 ? 1.7 : 1) : 0;
    const limp = P.limpT > 0 && P.moving ? Math.max(0, Math.sin(this.fpsT)) * 0.05 : 0;
    cam.position.set(P.pos.x, P.pos.y + this.eyeH + Math.abs(Math.sin(this.fpsT)) * bob - limp, P.pos.z);
    if (this.shake > 0) { this.shake -= dt; cam.position.add(V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(this.shake * 0.25)); }
    const pitch = P.pitch + P.recoil * 0.4;
    cam.rotation.set(pitch, P.yaw, Math.sin(this.fpsT * 0.5) * bob * 0.15, 'YXZ');
    const fov = scope ? 18 : P.aiming ? (w.scope ? 40 : 54) : 72;
    if (Math.abs(cam.fov - fov) > 0.1) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 14); cam.updateProjectionMatrix(); }
    P.model.visible = false; this.camDist = 0.6;
    this.ui.scope(scope);
    const cross = document.getElementById('cross'); if (cross && !scope) cross.style.opacity = P.aiming ? 0 : 1;
    const L = W.lights; const sd = L ? L.sun.position.clone().normalize() : null;
    this.vm.update(dt, cam, sd, L ? L.sun.intensity : 1.5, L ? L.hemi.intensity * 1.3 : 1, { aiming: P.aiming, moving: P.moving, sprinting: P.sprinting, crouch: P.crouch, limp: P.limpT > 0, lookDX: P.lookDX || 0, lookDY: P.lookDY || 0, reloadP: P.reloadT > 0 ? 1 - P.reloadT / w.reload : 0, swing: P.model.userData.swing || 0 }, this.scene.environment);
  }
  render() { if (this.scene) { REAL.camPos.copy(this.camera.position); REAL.scene = this.scene; REAL.frame++; this.renderer.render(this.scene, this.camera);
    if (this.view === 'fps' && this.vm && this.player.alive && !(this.player.aiming && WEAPONS[this.player.weapons[this.player.cur]].scope) && !this.vehicle) { const ac = this.renderer.autoClear; this.renderer.autoClear = false; this.vm.render(this.renderer); this.renderer.autoClear = ac; } } }
  resize() { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
}
