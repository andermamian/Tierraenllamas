// Guardado de partida (localStorage, con respaldo en memoria si no está disponible)
import { LEVELS, START_FACTIONS, START_WEAPONS, WEAPONS, CHARACTERS } from './data.js';

const KEY = 'tierra_en_llamas_v1';
const clamp = (v) => Math.max(0, Math.min(100, v));

export class Save {
  constructor() { this.reset(); this.settings = { sens: 1, vol: 0.8, music: 0.5, quality: (/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent) ? 0 : 1), invertY: false }; this.load(); }
  reset(keepSettings = true) {
    const s = this.settings;
    Object.assign(this, { started: false, name: 'Ceniza', look: { ...CHARACTERS[0].look }, difficulty: 1, honor: 50, hum: 50, fac: { ...START_FACTIONS }, completed: {}, journal: [], choices: {}, endings: [], opsDone: {} });
    if (keepSettings && s) this.settings = s;
  }
  load() {
    try { const raw = localStorage.getItem(KEY); if (!raw) return; const d = JSON.parse(raw); Object.assign(this, d); this.settings = { ...this.settings, ...(d.settings || {}) }; this.fac = { ...START_FACTIONS, ...(d.fac || {}) }; this.opsDone = d.opsDone || {}; } catch (e) { /* sin almacenamiento */ }
  }
  persist() {
    try { const { started, name, look, difficulty, honor, hum, fac, completed, journal, choices, endings, settings, opsDone } = this; localStorage.setItem(KEY, JSON.stringify({ started, name, look, difficulty, honor, hum, fac, completed, journal, choices, endings, settings, opsDone })); } catch (e) {}
  }
  applyKarma(ch = {}) {
    if (ch.honor) this.honor = clamp(this.honor + ch.honor);
    if (ch.hum) this.hum = clamp(this.hum + ch.hum);
    if (ch.fac) for (const [k, v] of Object.entries(ch.fac)) this.fac[k] = clamp((this.fac[k] ?? 0) + v);
  }
  unlockedWeapons() {
    const list = [...START_WEAPONS];
    for (const L of LEVELS) if (L.unlock && this.completed[L.id] && !list.includes(L.unlock)) list.push(L.unlock);
    return list.sort((a, b) => WEAPONS[a].slot - WEAPONS[b].slot);
  }
  levelIndexAvailable(i) { return i === 0 || !!this.completed[LEVELS[i - 1].id]; }
  nextLevelIndex() { const i = LEVELS.findIndex(L => !this.completed[L.id]); return i < 0 ? LEVELS.length - 1 : i; }
  get progress() { return Object.keys(this.completed).length; }
}
