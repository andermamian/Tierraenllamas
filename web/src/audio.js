// Audio sintetizado con WebAudio (sin archivos): disparos, explosiones, ambiente y música.
let ctx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
let ambientNodes = [], musicTimer = null;
export const audioSettings = { vol: 0.8, music: 0.5 };

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = audioSettings.vol; master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = audioSettings.music * 0.5; musicBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ctx = null; }
}
export function setVolumes(v, m) { audioSettings.vol = v; audioSettings.music = m; if (master) master.gain.value = v; if (musicBus) musicBus.gain.value = m * 0.5; }

function noise(dur, filterType, freq, q, gainV, attack = 0.001, bus = sfxBus, when = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gainV, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(bus); src.start(t, Math.random()); src.stop(t + dur + 0.05);
  return { f, g, t };
}
function tone(freq, dur, type = 'sine', gainV = 0.2, slideTo = null, bus = sfxBus, when = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gainV, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
}

const SHOT = {
  beretta92: [0.16, 2200, 0.5], ak47: [0.22, 1500, 0.7], galil: [0.2, 1700, 0.65], m4a1: [0.18, 1900, 0.6], mini_uzi: [0.12, 2400, 0.45],
  remington870: [0.35, 900, 0.9], dragunov: [0.45, 1100, 0.9], m60: [0.24, 1200, 0.75], rpg7: [0.6, 500, 0.9],
};
export function sfxShot(id, dist = 0) {
  if (!ctx) return; const s = SHOT[id] || SHOT.ak47; const att = Math.max(0.05, 1 - dist / 160);
  const lp = Math.max(500, s[1] * (1 - dist / 220));
  noise(s[0], 'lowpass', lp, 0.8, s[2] * att);
  tone(140 - Math.random() * 30, s[0] * 0.8, 'triangle', 0.35 * att, 50);
  if (id === 'remington870') noise(0.12, 'bandpass', 1800, 2, 0.15 * att, 0.001, sfxBus, 0.35);
}
export function sfxSwing() { noise(0.18, 'bandpass', 2500, 1.5, 0.25, 0.04); }
export function sfxHit(head = false) { tone(head ? 1400 : 900, 0.07, 'square', 0.08); }
export function sfxHurt() { noise(0.2, 'lowpass', 600, 1, 0.4); tone(90, 0.2, 'sine', 0.3, 50); }
export function sfxReload() { noise(0.05, 'highpass', 3000, 1, 0.25); noise(0.05, 'highpass', 2500, 1, 0.25, 0.001, sfxBus, 0.35); noise(0.07, 'bandpass', 1500, 2, 0.3, 0.001, sfxBus, 0.7); }
export function sfxEmpty() { tone(2000, 0.03, 'square', 0.06); }
export function sfxExplosion(dist = 0) { if (!ctx) return; const att = Math.max(0.08, 1 - dist / 200); noise(1.6, 'lowpass', 700, 0.7, 1.0 * att, 0.005); tone(70, 1.0, 'sine', 0.8 * att, 25); noise(0.4, 'highpass', 2000, 0.5, 0.3 * att); }
export function sfxPickup() { tone(660, 0.08, 'triangle', 0.15); tone(990, 0.12, 'triangle', 0.15, null, sfxBus, 0.07); }
export function sfxClick() { tone(520, 0.05, 'triangle', 0.08); }
export function sfxObjective() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'triangle', 0.15, null, sfxBus, i * 0.09)); }
export function sfxKarma(good) { good ? [660, 880].forEach((f, i) => tone(f, 0.2, 'sine', 0.12, null, sfxBus, i * 0.1)) : [330, 247].forEach((f, i) => tone(f, 0.25, 'sawtooth', 0.06, null, sfxBus, i * 0.12)); }
export function sfxThunder() { if (!ctx) return; noise(3.0, 'lowpass', 250, 0.6, 0.7, 0.3); }
export function sfxStep(water) { noise(0.06, water ? 'bandpass' : 'lowpass', water ? 900 : 350, 1, 0.06); }
export function sfxBeep() { tone(1200, 0.06, 'square', 0.05); }

// --------------------------------------------------------------- ambiente
export function startAmbient(level) {
  stopAmbient(); if (!ctx) return;
  const b = level.biome, wet = level.weather === 'lluvia' || level.weather === 'tormenta';
  const bed = (freq, type, gainV) => { const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; const g = ctx.createGain(); g.gain.value = gainV; src.connect(f); f.connect(g); g.connect(master); src.start(); ambientNodes.push(src); };
  if (wet) bed(2500, 'bandpass', 0.12);
  if (b === 'desierto' || b === 'paramo' || b === 'llanos') bed(400, 'lowpass', 0.08);
  if (b === 'caribe' || b === 'isla') bed(500, 'lowpass', 0.07);
  if (b === 'ciudad') bed(180, 'lowpass', 0.1);
  if (b === 'selva' || b === 'pacifico' || b === 'cafetero') bed(4200, 'highpass', 0.02);
  // fauna: cantos aleatorios
  const id = setInterval(() => {
    if (!ctx || Math.random() < 0.4) return;
    if (b === 'selva' || b === 'pacifico' || b === 'cafetero' || b === 'llanos') {
      const f = 1400 + Math.random() * 1800; const n = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) tone(f * (1 + (Math.random() - 0.5) * 0.2), 0.09, 'sine', 0.03, f * 1.3, master, i * 0.13);
      if (Math.random() < 0.12 && b === 'selva') noise(1.4, 'bandpass', 380, 4, 0.08, 0.3, master); // mono aullador
    } else if (b === 'ciudad' && Math.random() < 0.3) { tone(600, 0.4, 'square', 0.015, 900, master); }
    else if (b === 'caribe' || b === 'isla') { noise(2.5, 'lowpass', 700, 0.5, 0.1, 1.0, master); }
  }, 2200);
  ambientNodes.push({ stop: () => clearInterval(id) });
}
export function stopAmbient() { ambientNodes.forEach(n => { try { n.stop(); } catch (e) {} }); ambientNodes = []; }

// --------------------------------------------------------------- música (cumbia de tensión)
export function startMusic(mode = 'menu') {
  stopMusic(); if (!ctx) return;
  const bpm = mode === 'combat' ? 112 : 96, beat = 60 / bpm; let step = 0;
  const bass = mode === 'menu' ? [55, 55, 82.4, 73.4, 55, 55, 65.4, 61.7] : [49, 49, 58.3, 55, 49, 49, 65.4, 61.7];
  musicTimer = setInterval(() => {
    if (!ctx) return; const s = step++ % 16;
    if (s % 4 === 0) tone(60, 0.18, 'sine', 0.5, 40, musicBus);               // bombo
    if (s % 2 === 1) noise(0.06, 'highpass', 5000, 1, 0.18, 0.002, musicBus);  // guacharaca
    if (s % 4 === 2) noise(0.12, 'bandpass', 900, 1.5, 0.15, 0.002, musicBus); // llamador
    if (s % 2 === 0) tone(bass[(s / 2) % 8], beat * 0.9, 'triangle', 0.22, null, musicBus);
    if (mode === 'menu' && s % 8 === 4) tone([330, 392, 440, 494][Math.floor(Math.random() * 4)], beat * 1.5, 'sine', 0.05, null, musicBus);
  }, beat * 500);
}
export function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; }
