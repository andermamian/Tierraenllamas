// Tierra en Llamas — punto de entrada: renderizador, estados de la aplicación y bucle principal.
import * as THREE from 'three';
import { LEVELS, ENDINGS, ENDING_ORDER, DIFFICULTIES, OPERATIONS, levelsFor, endingsFor, ENDING_ORDER_SOLDADO } from './data.js';
import { Save } from './save.js';
import { Input } from './input.js';
import { UI } from './ui.js';
import { Game } from './game.js';
import { CampaignMap } from './map3d.js';
import { lineOfSight } from './world.js';
import { setQuality, REAL, makeHuman, setHumanWeapon, animateHuman } from './models.js';
import { loadHumans } from './humans.js';
import * as SFX from './audio.js';

class App {
  constructor() {
    const canvas = document.getElementById('c');
    this.save = new Save();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.save.settings.quality >= 1, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 0.78;
    this.input = new Input(canvas);
    this.map = new CampaignMap(this.renderer);
    this.game = new Game(this.renderer, null, this.input, this.save);
    this.ui = new UI(this); this.game.ui = this.ui;
    this.map.bind(canvas, (code) => { if (this.mode === 'map') { this.map.select(code); this.ui.showDept(code); } });
    this.applySettings();
    this.mode = 'title';
    this.openTitle();
    addEventListener('resize', () => this.resize()); this.resize();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.mode === 'play') this.pause(); });
    this.last = performance.now();
    this.renderer.setAnimationLoop((t) => this.frame(t));
    window.__TEL = this; this.__ops = OPERATIONS; // gancho para pruebas
    window.__los = (a, b) => lineOfSight(this.game.W, a, b);
    window.__H = { makeHuman, setHumanWeapon, animateHuman, REAL, THREE }; window.__SFX = SFX;
  }
  applySettings() {
    const s = this.save.settings;
    setQuality(s.quality ?? 1); REAL.on = s.realHumans !== false;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, s.quality >= 1 ? 2 : 1.25));
    this.renderer.shadowMap.enabled = s.quality >= 1; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.input.sens = s.sens; this.input.invertY = !!s.invertY;
    SFX.setVolumes(s.vol, s.music, s.voice ?? 1);
    this.resize();
  }
  resize() { this.renderer.setSize(innerWidth, innerHeight, false); this.map.resize(); this.game.resize(); }

  // ------------------------------------------------------------------ estados
  openTitle() {
    this.stopGame(); this.mode = 'title'; this.ui.refreshTitle(); this.ui.show('title'); this.map.active = false; this.map.selected = null;
    this.map.refresh(this.save); SFX.startMusic('menu');
  }
  openMap(first = false) {
    for (const L of this.save.levels) if (this.map.depts[L.id]) this.map.depts[L.id].level = L; // campaña según el rol
    this.stopGame(); this.mode = 'map'; this.map.active = true; this.map.refresh(this.save); this.ui.refreshMap(); this.ui.show('mapui');
    document.getElementById('deptCard').classList.remove('on');
    const next = this.save.levels[this.save.nextLevelIndex()]; this.map.select(next.id); this.ui.showDept(next.id);
    SFX.startMusic('menu');
    if (first) this.ui.toast('Tu historia empieza en el Putumayo. Toca “Jugar”.', 4);
  }
  stopGame() { if (this.game.scene) this.game.dispose(); this.ui.showHUD(false); this.input.enabled = false; this.input.showTouch(false); this.input.exitPointer(); }

  async playLevel(L) {
    SFX.initAudio();
    this.map.active = false; this.mode = 'dialog'; SFX.stopMusic();
    const replay = !!this.save.completed[L.id] || this.save.choices[L.id] !== undefined;
    const idx = await this.ui.dialogue(L, L.brief, L.choice);
    const opt = L.choice.opts[idx];
    if (!replay) {
      this.save.applyKarma(opt);
      this.save.journal.push({ dept: L.dept, note: opt.note });
    }
    this.save.choices[L.id] = idx; this.save.persist();
    this.ui.toast(opt.note, 3);
    this.currentLevel = L; this.currentMods = opt.mod ? [opt.mod] : []; this.currentOp = null;
    this.startGame();
  }
  // Modo libre (estilo GTA): el mismo departamento, sin misión, con vehículos y la ley que responde a tus delitos
  playFree(L) {
    SFX.initAudio(); this.ui.hide('deptCard');
    const free = { ...L, id: L.id + '_libre', title: 'Modo libre', obj: { type: 'libre' }, e: null, e2: null, boss: null, heli: false, rescueLucia: false, allies: 0, civ: 4, tutorial: false, final: false, unlock: null };
    this.currentLevel = free; this.currentMods = []; this.currentOp = null; this.startGame();
  }
  opLevel(op) {
    const base = this.save.levels.find(l => l.id === op.dept), G = op.game;
    return { id: op.dept + '_' + op.id, dept: base.dept, capital: base.capital, chapter: base.chapter, biome: G.biome, time: G.time, weather: G.weather, landmark: G.landmark, skull: G.skull, title: op.name, obj: G.obj, e: G.enemies, e2: G.e2, civ: G.civ, allies: G.allies, boss: G.boss, mines: !!op.defuse, antenas: !!G.antenas, brief: G.intro, outro: [], isOp: true };
  }
  async playOperation(op) {
    SFX.initAudio(); this.map.active = false; this.mode = 'dialog'; SFX.stopMusic();
    const L = this.opLevel(op);
    await this.ui.dialogue(L, op.game.intro, null, true);
    this.currentLevel = L; this.currentMods = []; this.currentOp = op;
    this.startGame();
  }
  startGame() {
    // en el celular: pantalla completa y horizontal, como un juego nativo
    if (this.input.isTouch && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => {});
    this.ui.loading(true); this.ui.show('loading', true); this.mode = 'loading';
    setTimeout(() => {
      try { this.game.start(this.currentLevel, this.currentMods, this.currentOp || null); }
      catch (e) { console.error(e); this.ui.loading(false); this.openMap(); this.ui.toast('Error al cargar el nivel: ' + e.message, 6); return; }
      document.querySelectorAll('.screen.on').forEach(s => s.classList.remove('on'));
      this.ui.loading(false); this.ui.showHUD(true); this.ui.hudCache = {};
      this.input.reset(); this.input.enabled = true; this.input.showTouch(true);
      this.mode = 'play'; SFX.startMusic('combat');
      if (!this.input.isTouch) this.ui.toast('Haz clic para controlar la cámara', 2.5);
    }, 60);
  }
  restartLevel() { this.ui.hide('pause'); this.ui.hide('results'); this.startGame(); }
  pause() { if (this.mode !== 'play') return; this.mode = 'paused'; this.game.paused = true; this.input.enabled = false; this.input.exitPointer(); this.input.reset(); this.input.showTouch(false); this.ui.showPause(this.game); }
  resume() { this.ui.hide('pause'); this.ui.hide('settings'); this.ui.hide('controls'); this.mode = 'play'; this.game.paused = false; this.input.reset(); this.input.enabled = true; this.input.showTouch(true); }

  async onLevelComplete(g) {
    const L = g.level, s = this.save; this.mode = 'results';
    this.ui.showHUD(false); this.input.enabled = false; this.input.showTouch(false); SFX.stopMusic(); this.ui.clearToasts();
    if (g.op) {
      const op = g.op; let st = 1; if (!g.stats.civHurt && !g.stats.execs) st++; if (g.stats.time < 420 || s.difficulty >= 2 || op.stealth) st++;
      s.opsDone[op.id] = Math.max(st, s.opsDone[op.id] || 0); s.persist();
      await new Promise(r => this.ui.showResults(g, st, null, r));
      await new Promise(r => this.ui.showOpCard(op, r, true));
      this.openMap(); this.map.select(op.dept); this.ui.showDept(op.dept); return;
    }
    const par = 360 + L.skull * 60;
    let stars = 1; if (!g.stats.civHurt && !g.stats.execs) stars++; if (g.stats.time < par || s.difficulty >= 2) stars++;
    const prev = s.completed[L.id];
    const unlocked = L.unlock && !prev ? L.unlock : null;
    s.completed[L.id] = { stars: Math.max(stars, prev?.stars || 0), time: Math.round(g.stats.time) };
    s.persist();
    await new Promise(r => this.ui.showResults(g, stars, unlocked, r));
    this.mode = 'dialog';
    await this.ui.dialogue(L, L.outro, null, false);
    if (L.final) { this.finishCampaign(); return; }
    this.openMap();
    const lv = this.save.levels; const next = lv[lv.findIndex(x => x.id === L.id) + 1]; if (next) { this.map.select(next.id); this.ui.showDept(next.id); }
  }
  finishCampaign() {
    const s = this.save; const E = endingsFor(s.role), ORD = s.role === 'soldado' ? ENDING_ORDER_SOLDADO : ENDING_ORDER;
    const fin = s.levels.find(l => l.final); const idx = s.choices[fin.id]; const pref = fin.choice.opts[idx]?.final;
    const st = { hum: s.hum, honor: s.honor, fac: s.fac };
    let end = pref && E[pref].test(st) ? pref : ORD[ORD.length - 1];
    if (!pref) end = ORD.find(e => E[e].test(st));
    if (!s.endings.includes(end)) s.endings.push(end); s.persist();
    this.mode = 'ending'; this.stopGame(); SFX.startMusic('menu');
    this.ui.showEnding(end);
  }

  // ------------------------------------------------------------------ bucle
  frame(t) {
    const dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
    if (this.mode === 'play') { this.game.update(dt); this.game.render(); }
    else if (this.mode === 'paused' || this.mode === 'results') { this.game.render(); }
    else if (this.mode === 'loading') { /* nada */ }
    else if (this.mode === 'ending') { this.renderer.clear(); }
    else { this.map.update(dt); this.map.render(); }
    this.ui.renderPreviews(dt);
  }
}

// App instalable (PWA): funciona sin internet y se instala en Android como una app
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; const b = document.getElementById('btnInstall'); if (b) b.style.display = ''; });
window.addEventListener('DOMContentLoaded', async () => {
  const ib = document.getElementById('btnInstall'); if (ib) ib.onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; ib.style.display = 'none'; };
  const ld = document.getElementById('bootMsg'); if (ld) ld.textContent = 'Cargando personajes realistas…';
  await loadHumans(); if (ld) ld.remove();
  try { new App(); }
  catch (e) { document.body.innerHTML = `<div style="padding:24px;color:#fff;font-family:sans-serif"><h2>No se pudo iniciar el juego</h2><p>Tu navegador necesita WebGL. Prueba con Chrome actualizado.</p><pre>${e.message}</pre></div>`; console.error(e); }
});
