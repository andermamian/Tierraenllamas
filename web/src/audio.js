// Audio con WebAudio: disparos por capas con eco del entorno, sonido 3D (posición y distancia),
// balas que zumban cerca, impactos, recargas mecánicas, casquillos, pasos según el suelo,
// ambientes por región, helicóptero, latido con poca vida, música y VOCES (diálogos y gritos).
import { voiceKey, BARKS } from './voices.js';

let ctx = null, master = null, sfxBus = null, musicBus = null, voiceBus = null, ambBus = null, noiseBuf = null, verb = null, verbSend = null;
let ambientNodes = [], musicTimer = null;
export const audioSettings = { vol: 0.8, music: 0.5, voice: 1.0 };
const L = { x: 0, y: 0, z: 0, yaw: 0 }; // oyente
const rnd = (a, b) => a + Math.random() * (b - a);

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = audioSettings.vol;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; master.connect(comp); comp.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.connect(master);
    ambBus = ctx.createGain(); ambBus.gain.value = 0.9; ambBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = audioSettings.music * 0.5; musicBus.connect(master);
    voiceBus = ctx.createGain(); voiceBus.gain.value = audioSettings.voice; voiceBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    verb = ctx.createConvolver(); setReverb(1.4, 2.6); verbSend = ctx.createGain(); verbSend.gain.value = 0.5; verbSend.connect(verb); verb.connect(sfxBus);
    loadVoiceIndex();
  } catch (e) { ctx = null; }
}
// Eco del entorno: respuesta al impulso generada (valle abierto, cañón, ciudad)
function setReverb(sec, decay) {
  if (!ctx) return; const n = Math.floor(ctx.sampleRate * sec); const b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (i < ctx.sampleRate * 0.03 ? 0.2 : 1); } }
  verb.buffer = b;
}
export function setVolumes(v, m, vz = audioSettings.voice) { audioSettings.vol = v; audioSettings.music = m; audioSettings.voice = vz; if (master) master.gain.value = v; if (musicBus) musicBus.gain.value = m * 0.5; if (voiceBus) voiceBus.gain.value = vz; }
export function setListener(pos, yaw) { L.x = pos.x; L.y = pos.y; L.z = pos.z; L.yaw = yaw; }

// Nodo de salida 3D sencillo: volumen por distancia y paneo estéreo según el ángulo respecto al oyente
function spatial(pos, bus = sfxBus, maxD = 160) {
  if (!pos) return { node: bus, att: 1, dist: 0, lp: 20000 };
  const dx = pos.x - L.x, dz = pos.z - L.z, dist = Math.hypot(dx, dz, (pos.y || 0) - L.y);
  const att = Math.max(0, 1 - dist / maxD) ** 1.4;
  const ang = Math.atan2(dx, -dz) + L.yaw; const pan = Math.max(-1, Math.min(1, Math.sin(ang) * Math.min(1, dist / 4)));
  const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = pan;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.max(700, 16000 * Math.exp(-dist / 70)); // el aire come los agudos
  f.connect(p); p.connect(bus);
  return { node: f, att, dist, lp: f.frequency.value };
}
function noise(dur, filterType, freq, q, gainV, attack = 0.001, bus = sfxBus, when = 0, rate = null) {
  if (!ctx || gainV <= 0.0002) return;
  const t = ctx.currentTime + when;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.playbackRate.value = rate ?? (0.8 + Math.random() * 0.4);
  const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gainV, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(bus); src.start(t, Math.random()); src.stop(t + dur + 0.05);
  return { f, g, t, src };
}
function tone(freq, dur, type = 'sine', gainV = 0.2, slideTo = null, bus = sfxBus, when = 0) {
  if (!ctx || gainV <= 0.0002) return;
  const t = ctx.currentTime + when;
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gainV, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
}

// ------------------------------------------------------------------ armas
// [duración del cuerpo, brillo, potencia, grave (Hz), cola de eco]
const SHOT = {
  beretta92: [0.12, 2600, 0.55, 160, 0.35], mini_uzi: [0.09, 2800, 0.45, 170, 0.3],
  ak47: [0.18, 1900, 0.8, 115, 0.6], galil: [0.17, 2100, 0.75, 120, 0.55], m4a1: [0.15, 2400, 0.7, 130, 0.5],
  m60: [0.2, 1600, 0.85, 100, 0.7], dragunov: [0.3, 1500, 0.95, 90, 0.9], remington870: [0.3, 1100, 0.95, 80, 0.8], rpg7: [0.55, 600, 1.0, 60, 1.0],
};
export function sfxShot(id, dist = 0, pos = null) {
  if (!ctx) return; const s = SHOT[id] || SHOT.ak47;
  const sp = pos ? spatial(pos, sfxBus, 260) : { node: sfxBus, att: Math.max(0.05, 1 - dist / 220) ** 1.2, dist };
  const a = sp.att; if (a <= 0.001) return;
  const out = sp.node; const near = sp.dist < 25;
  // 1) chasquido supersónico (solo cerca)
  if (near) noise(0.012, 'highpass', 4500, 0.7, s[2] * 0.9 * a, 0.0005, out);
  // 2) cuerpo del disparo
  noise(s[0], 'lowpass', s[1], 0.9, s[2] * a, 0.001, out);
  noise(s[0] * 0.6, 'bandpass', s[1] * 0.6, 1.2, s[2] * 0.5 * a, 0.001, out);
  // 3) golpe grave
  tone(s[3] * rnd(0.9, 1.1), s[0] * 1.4, 'sine', 0.55 * a * (near ? 1 : 0.6), s[3] * 0.4, out);
  // 4) eco del entorno (más fuerte cuando está lejos)
  const send = ctx.createGain(); send.gain.value = s[4] * (0.35 + Math.min(0.65, sp.dist / 120)); send.connect(verbSend);
  noise(s[0] * 1.2, 'lowpass', 1200, 0.7, s[2] * 0.6 * Math.max(a, 0.15), 0.002, send);
  if (id === 'remington870') { noise(0.06, 'bandpass', 1900, 3, 0.18 * a, 0.001, out, 0.38); noise(0.06, 'bandpass', 1500, 3, 0.18 * a, 0.001, out, 0.55); }
  if (id === 'dragunov' || id === 'beretta92' || id === 'galil' || id === 'ak47' || id === 'm4a1') { if (!pos) noise(0.03, 'bandpass', 3500, 4, 0.06, 0.001, sfxBus, 0.07); }
}
// Casquillos que caen al suelo
export function sfxShell(surface = 'tierra') {
  if (!ctx) return; const w = rnd(0.35, 0.55);
  if (surface === 'agua') { noise(0.05, 'bandpass', 1400, 2, 0.03, 0.002, sfxBus, w); return; }
  const f = surface === 'concreto' ? rnd(3800, 5200) : rnd(3000, 4200);
  tone(f, 0.05, 'sine', surface === 'concreto' ? 0.05 : 0.025, null, sfxBus, w);
  tone(f * 1.08, 0.04, 'sine', surface === 'concreto' ? 0.035 : 0.015, null, sfxBus, w + rnd(0.06, 0.1));
}
// Zumbido de bala que pasa cerca del jugador
export function sfxWhiz(side = 0) {
  if (!ctx) return; const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = side; p.connect(sfxBus);
  const n = noise(0.16, 'bandpass', 2400, 6, 0.22, 0.01, p); if (n) n.f.frequency.exponentialRampToValueAtTime(900, n.t + 0.16);
  noise(0.012, 'highpass', 5000, 0.7, 0.25, 0.0005, p); // chasquido
}
// Impacto de bala: tierra, roca/concreto, metal, madera, agua o cuerpo
export function sfxImpact(kind = 'tierra', pos = null) {
  if (!ctx) return; const sp = spatial(pos, sfxBus, 90); const a = sp.att; if (a < 0.01) return; const o = sp.node;
  if (kind === 'cuerpo') { noise(0.07, 'lowpass', 700, 1, 0.35 * a, 0.002, o); tone(110, 0.08, 'sine', 0.2 * a, 70, o); return; }
  if (kind === 'metal') { tone(rnd(1800, 2600), 0.25, 'triangle', 0.1 * a, null, o); noise(0.03, 'highpass', 3000, 1, 0.15 * a, 0.001, o); return; }
  if (kind === 'agua') { noise(0.18, 'bandpass', 1000, 1.5, 0.2 * a, 0.004, o); return; }
  if (kind === 'concreto') { noise(0.06, 'bandpass', 2600, 1.4, 0.3 * a, 0.001, o); noise(0.25, 'highpass', 3000, 0.7, 0.06 * a, 0.02, o, 0.03); return; }
  if (kind === 'madera') { noise(0.06, 'bandpass', 900, 2, 0.3 * a, 0.001, o); return; }
  noise(0.08, 'lowpass', 900, 0.8, 0.3 * a, 0.001, o); noise(0.3, 'bandpass', 1800, 0.7, 0.05 * a, 0.03, o, 0.02); // tierra que salta
}
export function sfxSwing() { noise(0.18, 'bandpass', 2500, 1.5, 0.25, 0.04); }
export function sfxHit(head = false) { tone(head ? 1400 : 900, 0.07, 'square', 0.06); if (head) tone(2100, 0.05, 'sine', 0.05, null, sfxBus, 0.03); }
export function sfxHurt() { noise(0.2, 'lowpass', 600, 1, 0.45); tone(90, 0.2, 'sine', 0.35, 50); }
// Recarga mecánica: soltar el proveedor, insertarlo y montar el arma
export function sfxReload(id = 'ak47', dur = 2) {
  if (!ctx) return;
  if (id === 'remington870') { const n = Math.max(2, Math.round(dur / 0.5)); for (let i = 0; i < n; i++) { noise(0.04, 'bandpass', 2200, 3, 0.2, 0.001, sfxBus, 0.2 + i * (dur - 0.6) / n); noise(0.05, 'lowpass', 900, 1, 0.15, 0.001, sfxBus, 0.25 + i * (dur - 0.6) / n); } noise(0.06, 'bandpass', 1700, 3, 0.3, 0.001, sfxBus, dur - 0.35); noise(0.06, 'bandpass', 1300, 3, 0.3, 0.001, sfxBus, dur - 0.2); return; }
  if (id === 'rpg7') { noise(0.2, 'lowpass', 500, 0.8, 0.25, 0.02, sfxBus, 0.3); noise(0.08, 'bandpass', 1200, 2, 0.3, 0.001, sfxBus, dur * 0.7); return; }
  const k = dur;
  noise(0.04, 'highpass', 3200, 1, 0.22, 0.001, sfxBus, 0.12);                 // botón del retén
  noise(0.08, 'bandpass', 1100, 2, 0.25, 0.002, sfxBus, 0.18);                  // sale el proveedor
  noise(0.06, 'lowpass', 500, 1, 0.12, 0.002, sfxBus, 0.45);                    // cae al suelo
  noise(0.05, 'bandpass', 1500, 2.5, 0.3, 0.001, sfxBus, k * 0.55);             // entra el nuevo
  tone(320, 0.05, 'triangle', 0.08, null, sfxBus, k * 0.55 + 0.01);
  if (id !== 'beretta92' && id !== 'mini_uzi') { noise(0.05, 'bandpass', 2400, 3, 0.25, 0.001, sfxBus, k * 0.8); noise(0.06, 'bandpass', 1700, 3, 0.3, 0.001, sfxBus, k * 0.8 + 0.12); } // cerrojo
  else noise(0.05, 'bandpass', 2800, 3, 0.28, 0.001, sfxBus, k * 0.85); // corredera
}
export function sfxEmpty() { tone(2000, 0.03, 'square', 0.06); noise(0.02, 'highpass', 4000, 1, 0.1); }
export function sfxGrenadePin() { tone(3200, 0.04, 'triangle', 0.08); noise(0.03, 'highpass', 4000, 1, 0.1, 0.001, sfxBus, 0.12); }
export function sfxExplosion(dist = 0, pos = null) {
  if (!ctx) return; const sp = pos ? spatial(pos, sfxBus, 320) : { node: sfxBus, att: Math.max(0.08, 1 - dist / 260), dist };
  const a = Math.max(0.06, sp.att), o = sp.node;
  noise(1.8, 'lowpass', 600, 0.7, 1.0 * a, 0.004, o); tone(60, 1.2, 'sine', 0.9 * a, 22, o); noise(0.5, 'highpass', 1800, 0.5, 0.35 * a, 0.002, o);
  const send = ctx.createGain(); send.gain.value = 0.9; send.connect(verbSend); noise(2.2, 'lowpass', 400, 0.7, 0.8 * a, 0.01, send);
  for (let i = 0; i < 6; i++) noise(0.05, 'bandpass', rnd(1500, 4000), 2, 0.05 * a, 0.001, o, rnd(0.5, 1.6)); // escombros
}
export function sfxPickup() { tone(660, 0.08, 'triangle', 0.15); tone(990, 0.12, 'triangle', 0.15, null, sfxBus, 0.07); }
export function sfxClick() { tone(520, 0.05, 'triangle', 0.08); }
export function sfxObjective() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'triangle', 0.15, null, sfxBus, i * 0.09)); }
export function sfxKarma(good) { good ? [660, 880].forEach((f, i) => tone(f, 0.2, 'sine', 0.12, null, sfxBus, i * 0.1)) : [330, 247].forEach((f, i) => tone(f, 0.25, 'sawtooth', 0.06, null, sfxBus, i * 0.12)); }
export function sfxThunder() { if (!ctx) return; noise(0.3, 'highpass', 2000, 0.5, 0.3, 0.005); noise(3.5, 'lowpass', 220, 0.6, 0.9, 0.25); tone(45, 2.5, 'sine', 0.4, 30, sfxBus, 0.1); }
// Pasos según el suelo: pasto, tierra, arena, agua, concreto (ciudad), barro
export function sfxStep(water, surface = 'tierra', run = false) {
  if (!ctx) return; const g = run ? 1.4 : 1;
  if (water) { noise(0.14, 'bandpass', 900, 1.2, 0.09 * g, 0.01); noise(0.1, 'highpass', 2500, 0.7, 0.03 * g, 0.02, sfxBus, 0.04); return; }
  if (surface === 'concreto') { noise(0.03, 'bandpass', 2200, 2, 0.07 * g, 0.001); noise(0.05, 'lowpass', 300, 1, 0.06 * g, 0.002); return; }
  if (surface === 'pasto') { noise(0.12, 'highpass', 3500, 0.6, 0.035 * g, 0.01); noise(0.05, 'lowpass', 300, 1, 0.05 * g, 0.003); return; }
  if (surface === 'arena') { noise(0.1, 'bandpass', 2600, 0.8, 0.04 * g, 0.008); return; }
  noise(0.06, 'lowpass', 380, 1, 0.07 * g); noise(0.05, 'bandpass', 1500, 1, 0.02 * g, 0.004);
}
export function sfxBeep() { tone(1200, 0.06, 'square', 0.05); }
export function sfxRadio() { if (!ctx) return; noise(0.12, 'bandpass', 2000, 0.8, 0.12, 0.002, voiceBus); tone(1600, 0.06, 'square', 0.03, null, voiceBus, 0.02); }
let heartT = 0;
export function sfxHeart(hp) { if (!ctx) return; const t = performance.now(); const gap = 380 + hp * 14; if (t - heartT < gap) return; heartT = t; tone(55, 0.12, 'sine', 0.35, 40); tone(50, 0.12, 'sine', 0.28, 38, sfxBus, 0.16); }

// ------------------------------------------------------------------ helicóptero (bucle 3D)
let heli = null;
export function heliLoop(pos, on = true) {
  if (!ctx) return;
  if (!on) { if (heli) { heli.g.gain.setTargetAtTime(0, ctx.currentTime, 0.4); const h = heli; setTimeout(() => { try { h.src.stop(); h.lfo.stop(); } catch (e) {} }, 1500); heli = null; } return; }
  if (!heli) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
    const am = ctx.createGain(); am.gain.value = 0.5; const lfo = ctx.createOscillator(); lfo.frequency.value = 11; const lg = ctx.createGain(); lg.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); const g = ctx.createGain(); g.gain.value = 0;
    src.connect(f); f.connect(am); am.connect(p); p.connect(g); g.connect(sfxBus); src.start(); lfo.start();
    heli = { src, lfo, g, p, f };
  }
  const dx = pos.x - L.x, dz = pos.z - L.z, d = Math.hypot(dx, dz, pos.y - L.y);
  heli.g.gain.setTargetAtTime(Math.max(0, 1.1 * (1 - d / 300)) ** 1.3, ctx.currentTime, 0.1);
  heli.f.frequency.setTargetAtTime(Math.max(160, 900 * Math.exp(-d / 80)), ctx.currentTime, 0.1);
  if (heli.p.pan) heli.p.pan.setTargetAtTime(Math.max(-1, Math.min(1, Math.sin(Math.atan2(dx, -dz) + L.yaw))), ctx.currentTime, 0.1);
}

// ------------------------------------------------------------------ ambientes por región
export function startAmbient(level) {
  stopAmbient(); if (!ctx) return;
  const b = level.biome, wet = level.weather === 'lluvia' || level.weather === 'tormenta', night = level.time === 'noche', lm = level.landmark || '';
  setReverb(b === 'ciudad' || lm === 'murallas' ? 1.8 : lm === 'chicamocha' || b === 'andes' || b === 'paramo' ? 2.6 : b === 'selva' || b === 'pacifico' ? 1.1 : 1.5, b === 'ciudad' ? 2.2 : 3.2);
  const bed = (freq, type, gainV, q = 0.7, lfoHz = 0, lfoDepth = 0) => {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true; src.playbackRate.value = rnd(0.9, 1.1);
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = gainV; src.connect(f); f.connect(g); g.connect(ambBus); src.start(); ambientNodes.push(src);
    if (lfoHz) { const o = ctx.createOscillator(); o.frequency.value = lfoHz; const og = ctx.createGain(); og.gain.value = gainV * lfoDepth; o.connect(og); og.connect(g.gain); o.start(); ambientNodes.push(o); }
  };
  if (wet) { bed(3200, 'bandpass', 0.14, 0.4); bed(800, 'lowpass', 0.06); if (level.weather === 'tormenta') bed(300, 'lowpass', 0.08, 0.7, 0.07, 0.8); }
  if (b === 'desierto' || b === 'paramo' || b === 'llanos' || lm === 'molinos') bed(b === 'paramo' ? 600 : 400, 'lowpass', b === 'paramo' ? 0.12 : 0.07, 0.7, 0.09, 0.9); // viento con ráfagas
  if (b === 'caribe' || b === 'isla' || lm === 'molinos') bed(500, 'lowpass', 0.1, 0.6, 0.11, 1.0);                        // olas
  if (b === 'ciudad') { bed(160, 'lowpass', 0.12); bed(900, 'bandpass', 0.015, 0.5, 0.05, 0.8); }                              // tráfico
  if ((b === 'selva' || b === 'pacifico' || b === 'cafetero') && !wet) bed(5200, 'bandpass', night ? 0.03 : 0.02, 6, night ? 9 : 0, 0.6); // insectos / chicharras
  if (night && b !== 'ciudad') bed(4300, 'bandpass', 0.025, 10, 14, 0.9);                                                      // grillos
  const river = /cano_cristales|mavecure|cocora|guatavita/.test(lm) || b === 'pacifico' || b === 'selva'; if (river) bed(1200, 'bandpass', 0.025, 0.5);
  // eventos: aves, monos, ganado, gaviotas, perros, bocinas, ranas, campanas
  const bird = (f0) => { const n = 2 + Math.floor(Math.random() * 4), f = f0 * rnd(0.85, 1.2); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = rnd(-0.9, 0.9); p.connect(ambBus); for (let i = 0; i < n; i++) tone(f * rnd(0.95, 1.08), rnd(0.06, 0.14), 'sine', 0.025, f * rnd(1.15, 1.5), p, i * rnd(0.1, 0.18)); };
  const id = setInterval(() => {
    if (!ctx || Math.random() < 0.35) return;
    const r = Math.random();
    if (b === 'selva' || b === 'pacifico' || b === 'cafetero') {
      if (night) { if (r < 0.5) for (let i = 0; i < 3; i++) tone(rnd(380, 520), 0.12, 'square', 0.01, null, ambBus, i * 0.25); return; } // ranas
      if (r < 0.65) bird(rnd(1400, 3200)); else if (r < 0.75 && b === 'selva') { const n = noise(2.2, 'bandpass', 420, 5, 0.06, 0.4, ambBus); if (n) n.f.frequency.exponentialRampToValueAtTime(260, n.t + 2); } // mono aullador
      else if (r < 0.85) { tone(rnd(700, 900), 0.4, 'sine', 0.02, rnd(500, 600), ambBus); } // tucán
    } else if (b === 'llanos' || lm === 'hacienda' || lm === 'sabana') {
      if (r < 0.25) { const o = noise(1.4, 'bandpass', 260, 6, 0.05, 0.3, ambBus); tone(110, 1.3, 'sawtooth', 0.012, 95, ambBus); } // mugido
      else if (r < 0.6) bird(rnd(1800, 2600));
    } else if (b === 'caribe' || b === 'isla') { if (r < 0.35) { for (let i = 0; i < 3; i++) tone(rnd(1300, 1600), 0.18, 'sawtooth', 0.008, 900, ambBus, i * 0.22); } } // gaviotas
    else if (b === 'ciudad') {
      if (r < 0.2) tone(rnd(380, 460), 0.45, 'square', 0.012, null, ambBus);       // bocina
      else if (r < 0.35) for (let i = 0; i < 2; i++) noise(0.15, 'bandpass', 700, 4, 0.04, 0.01, ambBus, i * 0.3); // perro
      else if (r < 0.4) [0, 0.9, 1.8].forEach(t => tone(523, 1.6, 'sine', 0.02, null, ambBus, t));    // campanas
      else if (r < 0.5) { const n = noise(3, 'lowpass', 300, 0.7, 0.05, 1.2, ambBus); } // moto que pasa
    } else if (b === 'andes' || b === 'paramo' || b === 'desierto') { if (r < 0.3) bird(rnd(2400, 3400)); }
  }, 2000);
  ambientNodes.push({ stop: () => clearInterval(id) });
}
export function stopAmbient() { ambientNodes.forEach(n => { try { n.stop(); } catch (e) {} }); ambientNodes = []; heliLoop(null, false); }

// ------------------------------------------------------------------ música (cumbia de tensión)
export function startMusic(mode = 'menu') {
  stopMusic(); if (!ctx) return;
  const bpm = mode === 'combat' ? 112 : 96, beat = 60 / bpm; let step = 0;
  const bass = mode === 'menu' ? [55, 55, 82.4, 73.4, 55, 55, 65.4, 61.7] : [49, 49, 58.3, 55, 49, 49, 65.4, 61.7];
  musicTimer = setInterval(() => {
    if (!ctx) return; const s = step++ % 16;
    if (s % 4 === 0) tone(60, 0.18, 'sine', 0.5, 40, musicBus);
    if (s % 2 === 1) noise(0.06, 'highpass', 5000, 1, 0.18, 0.002, musicBus);
    if (s % 4 === 2) noise(0.12, 'bandpass', 900, 1.5, 0.15, 0.002, musicBus);
    if (s % 2 === 0) tone(bass[(s / 2) % 8], beat * 0.9, 'triangle', 0.22, null, musicBus);
    if (mode === 'menu' && s % 8 === 4) tone([330, 392, 440, 494][Math.floor(Math.random() * 4)], beat * 1.5, 'sine', 0.05, null, musicBus);
  }, beat * 500);
}
export function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; }

// ------------------------------------------------------------------ VOCES
let VIDX = null, vidxP = null; const bufCache = new Map(); let curVoice = null;
export const VOICE_BASE = 'assets/voz/';
export function loadVoiceIndex() { if (!vidxP) vidxP = fetch(VOICE_BASE + 'index.json').then(r => r.ok ? r.json() : {}).then(j => (VIDX = j)).catch(() => (VIDX = {})); return vidxP; }
// Las voces vienen en paquetes (.bin): uint32 tamaño de cabecera + JSON {nombre:[offset,largo]} + mp3 concatenados
const packs = new Map();
function getPack(b) {
  if (!packs.has(b)) packs.set(b, fetch(VOICE_BASE + b + '.bin').then(r => { if (!r.ok) throw new Error('voz'); return r.arrayBuffer(); }).then(ab => {
    const n = new DataView(ab).getUint32(0, true); const head = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))); return { ab, head, base: 4 + n };
  }).catch(e => { packs.delete(b); throw e; }));
  return packs.get(b);
}
async function getBuf(name, b) {
  if (bufCache.has(name)) return bufCache.get(name);
  const p = getPack(b).then(P => { const e = P.head[name]; if (!e) throw new Error('voz'); return ctx.decodeAudioData(P.ab.slice(P.base + e[0], P.base + e[0] + e[1])); });
  bufCache.set(name, p); p.catch(() => bufCache.delete(name)); if (bufCache.size > 80) bufCache.delete(bufCache.keys().next().value);
  return p;
}
// Efectos de voz: radio (banda estrecha y saturada), megáfono, televisión
function voiceChain(fx, out) {
  if (!fx) return out;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = fx === 'tv' ? 250 : 450;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = fx === 'tv' ? 5000 : 3000;
  const sh = ctx.createWaveShaper(); const c = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; c[i] = Math.tanh(x * (fx === 'megafono' ? 4 : 2.5)); } sh.curve = c;
  hp.connect(lp); lp.connect(sh); sh.connect(out); return hp;
}
export function stopVoice() { if (curVoice) { try { curVoice.stop(); } catch (e) {} curVoice = null; } }
// Reproduce una línea de diálogo. Devuelve una promesa que se resuelve al terminar (o enseguida si no hay voz).
export async function playLine(spk, text) {
  if (!ctx || audioSettings.voice <= 0) return false;
  stopVoice();
  if (!VIDX) await loadVoiceIndex();
  const k = voiceKey(spk, text), e = VIDX && VIDX[k]; if (!e) return false;
  try {
    const buf = await getBuf(k, e.b);
    if (e.fx === 'radio') sfxRadio();
    const s = ctx.createBufferSource(); s.buffer = buf; s.connect(voiceChain(e.fx, voiceBus)); s.start(ctx.currentTime + (e.fx === 'radio' ? 0.12 : 0)); curVoice = s;
    return new Promise(res => { s.onended = () => { if (curVoice === s) curVoice = null; res(true); }; });
  } catch (err) { return false; }
}
// Precarga las voces de una lista de líneas [hablante, texto] (para que suenen sin demora)
export function preloadLines(lines) { if (!ctx) return; loadVoiceIndex().then(() => { for (const [s, t] of lines) { const k = voiceKey(s, t); if (VIDX && VIDX[k]) getBuf(k, VIDX[k].b).catch(() => {}); } }); }
// Grito de combate posicional: grupo de voces (ejercito, guerrilla, paramilitar, sicario, policia, civil, jugador_g/s), categoría
const barkT = {};
// Devuelve el texto elegido (para subtítulos) o null si no habló
export function playBark(group, cat, pos = null, who = 0, force = false) {
  if (!BARKS[group] || !BARKS[group][cat]) return null;
  const now = performance.now(), gk = group + cat; if (!force && now - (barkT[gk] || 0) < 2500) return null; barkT[gk] = now;
  if (!force && now - (barkT._any || 0) < 700) return null; barkT._any = now;
  const list = BARKS[group][cat]; const t = list[Math.floor(Math.random() * list.length)];
  if (!ctx || audioSettings.voice <= 0) return t;
  (async () => {
    if (!VIDX) await loadVoiceIndex();
    const k = voiceKey('BARK_' + group, t), e = VIDX && VIDX[k]; if (!e) return;
    const v = (who >>> 0) % e.n;
    try {
      const buf = await getBuf(`${k}_${v}`, e.b);
      const sp = spatial(pos, voiceBus, 70); if (sp.att < 0.02) return;
      const g = ctx.createGain(); g.gain.value = 1.3 * sp.att; g.connect(sp.node);
      if (e.fx === 'radio') sfxRadio();
      const s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = e.fx ? 1 : rnd(0.97, 1.05); s.connect(e.fx ? voiceChain(e.fx, g) : g); s.start(ctx.currentTime + (e.fx ? 0.12 : 0));
    } catch (err) {}
  })();
  return t;
}

// ------------------------------------------------------------------ motor de vehículos (bucle)
let eng = null;
export function engineLoop(kind, speed = 0, throttle = 0, on = true) {
  if (!ctx) return;
  if (!on) { if (eng) { const e = eng; eng = null; e.g.gain.setTargetAtTime(0, ctx.currentTime, 0.15); setTimeout(() => { try { e.o1.stop(); e.o2.stop(); e.n.stop(); } catch (er) {} }, 800); } return; }
  if (!eng || eng.kind !== kind) {
    if (eng) engineLoop(null, 0, 0, false);
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; const o2 = ctx.createOscillator(); o2.type = 'square';
    const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 900; nf.Q.value = 0.8; const ng = ctx.createGain(); ng.gain.value = 0.05;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600; f.Q.value = 3;
    const g = ctx.createGain(); g.gain.value = 0; const g2 = ctx.createGain(); g2.gain.value = 0.35;
    o1.connect(f); o2.connect(g2); g2.connect(f); n.connect(nf); nf.connect(ng); ng.connect(f); f.connect(g); g.connect(sfxBus);
    o1.start(); o2.start(); n.start(); eng = { kind, o1, o2, n, f, g, ng };
  }
  const base = kind === 'moto' ? 70 : kind === 'lancha' ? 45 : 38, mul = kind === 'moto' ? 5.5 : kind === 'lancha' ? 3 : 3.6;
  const gear = kind === 'camioneta' ? (speed % 7) / 7 : (speed % 9) / 9; // cambios simulados
  const f0 = base + gear * mul * 10 + speed * mul * 0.4 + Math.max(0, throttle) * 12;
  const t = ctx.currentTime;
  eng.o1.frequency.setTargetAtTime(f0, t, 0.05); eng.o2.frequency.setTargetAtTime(f0 * 0.5, t, 0.05);
  eng.f.frequency.setTargetAtTime(400 + f0 * 6 + Math.max(0, throttle) * 600, t, 0.08);
  eng.ng.gain.setTargetAtTime(kind === 'lancha' ? 0.12 : 0.03 + speed * 0.002, t, 0.1);
  eng.g.gain.setTargetAtTime(0.09 + Math.max(0, throttle) * 0.06, t, 0.1);
}
export function sfxCrash(power = 1) { if (!ctx) return; noise(0.35, 'lowpass', 900, 0.8, Math.min(1, 0.3 + power * 0.04), 0.002); noise(0.25, 'bandpass', 2600, 1.5, 0.15, 0.002, sfxBus, 0.03); for (let i = 0; i < 4; i++) tone(rnd(1800, 3500), 0.12, 'triangle', 0.03, null, sfxBus, rnd(0.05, 0.3)); }
export function sfxDoor() { noise(0.08, 'lowpass', 600, 1, 0.3, 0.002); noise(0.04, 'bandpass', 1800, 2, 0.15, 0.001, sfxBus, 0.05); }
