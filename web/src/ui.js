// Interfaz: menús, creación de personaje, mapa, diálogos, HUD, resultados, códice y finales.
import * as THREE from 'three';
import { LEVELS, CHAPTERS, CHARACTERS, WEAPONS, FACTIONS, DIFFICULTIES, ENDINGS, ENDINGS_SOLDADO, BIOMES, OBJECTIVE_TEXT, OPERATIONS, OP_FACTIONS, ROLES, endingsFor, MUNICIPIOS } from './data.js';
import { UNIFORMS } from './models.js';
import { makeHuman, setHumanWeapon, animateHuman, makeWeapon, portraitDataURL } from './models.js';
const ALL_ENDINGS = { ...ENDINGS, ...ENDINGS_SOLDADO };
export function playerLook(save, role) { const U = UNIFORMS[ROLES[role || save.role || 'guerrillero'].uniform]; const l = save.look || {}; return { ...U, face: l.face || null, skin: l.skin ?? 0x8d5a3b, hair: l.hair ?? 0x1a1410, hat: (role || save.role) === 'soldado' && !['casco', 'gorra', 'boina'].includes(l.hat) ? U.hat : (l.hat ?? U.hat), hatColor: (role || save.role) === 'soldado' && !['casco', 'gorra', 'boina'].includes(l.hat) ? U.hatColor : (l.hatColor ?? U.hatColor), beard: !!l.beard, female: !!l.female, longHair: !!l.female }; }
import * as SFX from './audio.js';
import * as GORE from './gore.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SPEAKER_CHAR = { 'Sargento Ortega': 'sargento_ortega', 'Pecas Rojas': 'soldado_rojas', 'Comandante Araña': 'comandante_arana', 'Marcos': 'marcos', 'Dra. Inés': 'la_doctora', 'Capitana Restrepo': 'capitana_restrepo', 'Don Aurelio': 'el_patron', 'Taita Uriel': 'taita_uriel', 'Profe Yolanda': 'profe_yolanda', 'Coronel Vargas': 'coronel_vargas', 'Buitre Salcedo': 'buitre_salcedo', 'Senador Vélez': 'senador_velez', 'Lucía': 'lucia' };
const CH_CSS = { 1: '#4f8a34', 2: '#2f8a8a', 3: '#c06a2a', 4: '#d0a020', 5: '#a83a3a' };
const TIME_TXT = { dia: 'Día', amanecer: 'Amanecer', atardecer: 'Atardecer', noche: 'Noche' };
const WEATHER_TXT = { claro: 'despejado', lluvia: 'lluvia', niebla: 'niebla', tormenta: 'tormenta' };
const TIPS = ['Agáchate (C) para que te detecten más tarde.', 'Los enemigos con ⚑ se rindieron: perdonarlos sube tu Humanidad.', 'El machete elimina en silencio a quien no te ha visto.', 'Usa la mira (clic derecho) para disparar con precisión.', 'Las granadas sacan a los enemigos de su cobertura.', 'Herir civiles baja tu Humanidad y la confianza de los Civiles.', 'Tus decisiones deciden cuál de los 5 finales vives.', 'El diamante dorado señala tu siguiente objetivo.'];

class Preview { // mini visor 3D para el creador y el códice
  constructor(canvas) {
    this.canvas = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); this.r.setPixelRatio(Math.min(2, devicePixelRatio));
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x404030, 1.6)); const d = new THREE.DirectionalLight(0xffffff, 2); d.position.set(2, 4, 3); this.scene.add(d);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), new THREE.MeshLambertMaterial({ color: 0x2a2a24 })); floor.rotation.x = -Math.PI / 2; this.scene.add(floor);
    this.obj = null; this.spin = 0; this.kind = 'human';
  }
  set(obj, kind = 'human') {
    if (this.obj) this.scene.remove(this.obj); this.obj = obj; this.kind = kind; if (obj) this.scene.add(obj);
    if (kind === 'human') { this.cam.position.set(0, 1.25, 4.2); this.cam.lookAt(0, 0.95, 0); }
    else { this.cam.position.set(0, 1.25, 2.4); this.cam.lookAt(0, 1.0, 0); }
  }
  render(dt) {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return;
    if (this.canvas.width !== Math.floor(w * this.r.getPixelRatio())) { this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
    this.spin += dt * 0.7; if (this.obj) { this.obj.rotation.y = this.spin; if (this.kind === 'human') animateHuman(this.obj, dt, 0, 'aim', 0); }
    this.r.render(this.scene, this.cam);
  }
}

export class UI {
  constructor(app) {
    this.app = app; this.save = app.save;
    this.hudCache = {}; this.toastT = 0;
    this.buildTitle(); this.buildCreator(); this.buildMapUI(); this.buildSettings(); this.buildPause(); this.buildCodex();
    $('btnControls').onclick = () => this.show('controls', true); $('ctClose').onclick = () => this.hide('controls');
    $('pControls').onclick = () => this.show('controls', true);
    // brasas del título
    const em = $('embers'); for (let i = 0; i < 40; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.animationDuration = 5 + Math.random() * 8 + 's'; e.style.animationDelay = -Math.random() * 10 + 's'; const s = 2 + Math.random() * 4; e.style.width = e.style.height = s + 'px'; em.appendChild(e); }
    document.addEventListener('click', (e) => { if (e.target.tagName === 'BUTTON') SFX.sfxClick(); });
  }
  askConfirm(text) { return new Promise((res) => { $('confirmTxt').textContent = text; $('confirmBox').classList.add('on'); $('confirmYes').onclick = () => { $('confirmBox').classList.remove('on'); res(true); }; $('confirmNo').onclick = () => { $('confirmBox').classList.remove('on'); res(false); }; }); }
  show(id, overlay = false) { if (!overlay) document.querySelectorAll('.screen.on').forEach(s => { if (s.id !== id) s.classList.remove('on'); }); $(id).classList.add('on'); }
  hide(id) { $(id).classList.remove('on'); }

  // ------------------------------------------------------------------ título
  buildTitle() {
    $('btnContinue').onclick = () => { SFX.initAudio(); this.app.openMap(); };
    $('btnNew').onclick = async () => { SFX.initAudio(); if (this.save.started && !(await this.askConfirm('¿Empezar de nuevo? Se borrará el progreso de la campaña actual.'))) return; this.openCreator(); };
    $('btnCodex').onclick = () => { SFX.initAudio(); this.openCodex(); };
    $('btnSettings').onclick = () => this.openSettings();
  }
  refreshTitle() { $('btnContinue').style.display = this.save.started ? '' : 'none'; $('btnNew').className = this.save.started ? '' : 'primary'; }

  // ------------------------------------------------------------------ creador
  buildCreator() {
    const skins = [0xc99b76, 0xb5845e, 0x9a6644, 0x8d5a3b, 0x6a4028, 0x4a2c1c];
    const C = this.cr = { role: 'guerrillero', skin: 0x8d5a3b, hair: 0x1a1410, hat: 'panoleta', hatColor: 0x7a1f1f, beard: false, female: false };
    const roleBox = $('cRole'); roleBox.innerHTML = '';
    Object.entries(ROLES).forEach(([id, R]) => { const b = document.createElement('button'); b.dataset.role = id; b.innerHTML = `<b>${R.short}</b><small>${R.desc}</small>`; b.onclick = () => { C.role = id; this.syncCreator(); }; roleBox.appendChild(b); });
    const sk = $('cSkin'); sk.innerHTML = '';
    skins.forEach((c, i) => { const b = document.createElement('button'); b.className = 'swatch' + (c === C.skin ? ' sel' : ''); b.style.background = '#' + c.toString(16).padStart(6, '0'); b.setAttribute('aria-label', 'tono ' + (i + 1)); b.onclick = () => { C.skin = c; sk.querySelectorAll('button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); this.updateCreator(); }; sk.appendChild(b); });
    const body = $('cBody'); body.innerHTML = '';
    [['m', 'Hombre'], ['f', 'Mujer'], ['b', 'Barba']].forEach(([k, n]) => { const b = document.createElement('button'); b.textContent = n; b.dataset.k = k; b.onclick = () => { if (k === 'b') C.beard = !C.beard; else C.female = k === 'f'; if (C.female) C.beard = false; this.syncCreator(); }; body.appendChild(b); });
    this.diffButtons($('cDiff'), () => this.creatorDiff, (i) => this.creatorDiff = i);
    $('cBack').onclick = () => { this.creatorOpen = false; this.show('title'); };
    // cara del jugador a partir de su foto
    $('cFaceBtn').onclick = () => $('cFaceFile').click();
    $('cFaceDel').onclick = () => { C.face = null; this.syncFace(); this.updateCreator(); };
    $('cFaceFile').onchange = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => this.openFaceCrop(img); img.src = URL.createObjectURL(f); e.target.value = ''; };
    $('cGo').onclick = () => {
      const name = $('cName').value.trim() || (C.role === 'soldado' ? 'Ríos' : 'Ceniza');
      this.save.reset(true, C.role); this.save.started = true; this.save.name = name; this.save.look = { skin: C.skin, hair: C.hair, hat: C.hat, hatColor: C.hatColor, beard: C.beard, female: C.female, face: C.face || null }; this.save.difficulty = this.creatorDiff; this.save.persist();
      this.creatorOpen = false; this.app.openMap(true);
    };
  }
  syncFace() { const C = this.cr; $('cFaceImg').style.display = C.face ? '' : 'none'; if (C.face) $('cFaceImg').src = C.face; $('cFaceDel').style.display = C.face ? '' : 'none'; $('cFaceBtn').textContent = C.face ? '📷 Cambiar foto' : '📷 Usar mi foto'; }
  // Recorte de la foto: el usuario alinea ojos y boca con la guía; se guarda una imagen de 256×320
  openFaceCrop(img) {
    const el = $('faceCrop'); el.style.display = 'flex'; const cv = $('fcCanvas'), x = cv.getContext('2d'); const W = cv.width, H = cv.height;
    const st = { s: Math.min(W / img.width, H / img.height) * 1.3, rot: 0, ox: 0, oy: 0 }; $('fcZoom').value = 1; $('fcRot').value = 0; const base = st.s;
    const EY = 0.38 * H, EX1 = 0.33 * W, EX2 = 0.67 * W, MY = EY + 0.94 * (EX2 - EX1);
    const draw = (guides = true) => {
      x.fillStyle = '#111'; x.fillRect(0, 0, W, H); x.save(); x.translate(W / 2 + st.ox, H / 2 + st.oy); x.rotate(st.rot); x.scale(st.s, st.s); x.drawImage(img, -img.width / 2, -img.height / 2); x.restore();
      if (!guides) return;
      x.save(); x.fillStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.rect(0, 0, W, H); x.ellipse(W / 2, H * 0.47, W * 0.36, H * 0.4, 0, 0, Math.PI * 2, true); x.fill('evenodd'); x.restore();
      x.strokeStyle = '#ffb020'; x.lineWidth = 2; x.beginPath(); x.ellipse(W / 2, H * 0.47, W * 0.36, H * 0.4, 0, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#ffb020'; for (const ex of [EX1, EX2]) { x.beginPath(); x.arc(ex, EY, 5, 0, Math.PI * 2); x.fill(); }
      x.beginPath(); x.moveTo(W * 0.4, MY); x.lineTo(W * 0.6, MY); x.stroke();
    };
    draw();
    let drag = null; const pos = (e) => { const r = cv.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return [(t.clientX - r.left) * W / r.width, (t.clientY - r.top) * H / r.height]; };
    cv.onpointerdown = (e) => { drag = pos(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = (e) => { if (!drag) return; const p = pos(e); st.ox += p[0] - drag[0]; st.oy += p[1] - drag[1]; drag = p; draw(); };
    cv.onpointerup = () => { drag = null; };
    cv.onwheel = (e) => { e.preventDefault(); const z = Math.max(0.2, Math.min(4, +$('fcZoom').value * (e.deltaY < 0 ? 1.06 : 0.94))); $('fcZoom').value = z; st.s = base * z; draw(); };
    $('fcZoom').oninput = (e) => { st.s = base * +e.target.value; draw(); };
    $('fcRot').oninput = (e) => { st.rot = +e.target.value; draw(); };
    const close = () => { el.style.display = 'none'; };
    $('fcCancel').onclick = close;
    $('fcOk').onclick = () => {
      draw(false); const out = document.createElement('canvas'); out.width = 256; out.height = 320; out.getContext('2d').drawImage(cv, 0, 0, W, H, 0, 0, 256, 320);
      // tono de piel: promedio de las mejillas
      const d = out.getContext('2d').getImageData(60, 170, 136, 40).data; let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { const L = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; if (L > 40 && L < 235 && d[i] > d[i + 2]) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; } }
      const C = this.cr; C.face = out.toDataURL('image/jpeg', 0.86);
      if (n > 50) C.skin = (Math.round(r / n * 0.92) << 16) | (Math.round(g / n * 0.92) << 8) | Math.round(b / n * 0.92);
      $('cSkin').querySelectorAll('button').forEach(x => x.classList.remove('sel'));
      close(); this.syncFace(); this.updateCreator(); this.toast('Listo: tu cara quedó en tu personaje.', 3);
    };
  }
  syncCreator() {
    const C = this.cr;
    [...$('cRole').children].forEach(b => b.classList.toggle('sel', b.dataset.role === C.role));
    [...$('cBody').children].forEach(b => b.classList.toggle('sel', b.dataset.k === 'b' ? C.beard : (b.dataset.k === 'f') === C.female));
    $('cNameLbl').textContent = C.role === 'soldado' ? 'Apellido (así te llaman en el batallón)' : 'Nombre de guerra';
    const nm = $('cName'); if (nm.value === 'Ceniza' || nm.value === 'Ríos' || !nm.value) nm.value = C.role === 'soldado' ? 'Ríos' : 'Ceniza';
    const hats = C.role === 'soldado' ? [['casco', 'Casco', 0x5b6b45], ['gorra', 'Gorra', 0x4a5636], ['boina', 'Boina', 0x2a3a2a]] : [['panoleta', 'Pañoleta roja', 0x7a1f1f], ['boina', 'Boina', 0x1d1d1d], ['gorra', 'Gorra', 0x3a4428], ['vueltiao', 'Vueltiao', 0xe8dcc0], ['none', 'Nada', 0]];
    if (!hats.some(h => h[0] === C.hat)) { C.hat = hats[0][0]; C.hatColor = hats[0][2]; }
    const hc = $('cHat'); hc.innerHTML = '';
    hats.forEach(([id, n, col]) => { const b = document.createElement('button'); b.textContent = n; if (id === C.hat) b.classList.add('sel'); b.onclick = () => { C.hat = id; C.hatColor = col; this.syncCreator(); }; hc.appendChild(b); });
    this.updateCreator();
  }
  diffButtons(cont, get, set) {
    cont.innerHTML = '';
    DIFFICULTIES.forEach((d, i) => { const b = document.createElement('button'); b.innerHTML = `<b>${d.name}</b><small>${d.desc}</small>`; b.onclick = () => { set(i); [...cont.children].forEach((x, j) => x.classList.toggle('sel', j === i)); }; cont.appendChild(b); });
    [...cont.children].forEach((x, j) => x.classList.toggle('sel', j === get()));
  }
  openCreator() {
    this.creatorDiff = 1; this.diffButtons($('cDiff'), () => this.creatorDiff, (i) => this.creatorDiff = i);
    this.show('creator'); this.creatorOpen = true;
    if (!this.cPrev) this.cPrev = new Preview($('creatorView'));
    this.syncCreator();
  }
  updateCreator() { const C = this.cr; const h = makeHuman(playerLook({ look: C, role: C.role }, C.role)); setHumanWeapon(h, C.role === 'soldado' ? 'galil' : 'ak47'); this.cPrev?.set(h); }

  // ------------------------------------------------------------------ mapa
  buildMapUI() {
    $('mBack').onclick = () => this.app.openTitle();
    $('dcClose').onclick = () => { $('deptCard').classList.remove('on'); this.app.map.selected = null; };
    $('dcFree').onclick = () => { const L = this.save.levels.find(l => l.id === this.app.map.selected); if (L) this.app.playFree(L); };
    $('dcPlay').onclick = () => { const L = this.save.levels.find(l => l.id === this.app.map.selected); if (L) this.app.playLevel(L); };
    $('mFactions').onclick = () => { this.openCodex('facciones'); };
    $('chapList').innerHTML = CHAPTERS.map(c => `<div><span style="background:${CH_CSS[c.id]}"></span><b>Cap. ${c.id}</b> ${c.name}</div>`).join('') + '<div class="dim" style="margin-top:6px">Toca un departamento. Arrastra para girar.</div>';
  }
  refreshMap() {
    const s = this.save;
    $('kHonor').textContent = Math.round(s.honor); $('mHonor').style.width = s.honor + '%';
    $('kHum').textContent = Math.round(s.hum); $('mHum').style.width = s.hum + '%';
  }
  showDept(code) {
    const LV = this.save.levels; const L = LV.find(l => l.id === code); if (!L) return;
    const i = LV.indexOf(L), s = this.save, avail = s.levelIndexAvailable(i), done = s.completed[L.id];
    const ch = CHAPTERS[L.chapter - 1];
    $('dcChap').innerHTML = `<span style="color:${CH_CSS[L.chapter]}">Capítulo ${L.chapter} · ${ch.name}</span> · Misión ${i + 1}/33`;
    $('dcTitle').textContent = `${L.dept}: ${L.title}`;
    $('dcMeta').textContent = `${L.capital} · ${BIOMES[L.biome].name} · ${TIME_TXT[L.time]}, ${WEATHER_TXT[L.weather]} · Dificultad ${'☠'.repeat(L.skull)}`;
    $('dcObj').innerHTML = `<b>Objetivo:</b> ${esc(OBJECTIVE_TEXT[L.obj.type]({ n: L.obj.n, t: L.obj.t, boss: L.obj.boss }))}`;
    const fx = [L.e, L.e2].filter(Boolean).map(e => `<span style="color:${FACTIONS[e[0]].css}">${FACTIONS[e[0]].name}</span>`).join(' y ');
    $('dcInfo').innerHTML = `Enemigos: ${fx}${L.unlock ? ` · Desbloquea: <b>${WEAPONS[L.unlock].name}</b>` : ''}${avail ? '' : '<br><b style="color:#e04a3a">Bloqueado:</b> completa la misión anterior.'}`;
    { const M = MUNICIPIOS[code]; if (M) $('dcInfo').innerHTML += `<br>🏘️ Caserío: <b>${esc(M[0])}</b>${M[1] ? ` <span class="dim">· ${esc(M[1])}</span>` : ''}`; }
    $('dcStars').textContent = done ? '★'.repeat(done.stars) + '☆'.repeat(3 - done.stars) : '';
    $('dcPlay').disabled = !avail; $('dcPlay').textContent = done ? 'Repetir' : 'Jugar historia';
    const ops = OPERATIONS.filter(o => o.dept === code);
    $('dcOps').innerHTML = ops.length ? '<div style="font-size:12px;color:var(--gold);letter-spacing:.06em">OPERACIONES HISTÓRICAS</div>' + ops.map((o, k) => `<div class="op"><span>${esc(o.name)} <span class="dim">· ${esc(o.date.replace(/.* de (\d{4})$/, '$1'))}</span>${s.opsDone[o.id] ? ` <span style="color:var(--gold)">${'★'.repeat(s.opsDone[o.id])}</span>` : ''}</span><button data-op="${k}">${o.playable ? '▶ Operación' : '📖 Memoria'}</button></div>`).join('') : '';
    $('dcOps').querySelectorAll('button').forEach(b => b.onclick = () => { const op = ops[+b.dataset.op]; this.showOpCard(op, null); });
    $('deptCard').classList.add('on');
  }

  // ------------------------------------------------------------------ fichas de operaciones históricas
  showOpCard(op, onDone, after = false) {
    const side = op.game ? OP_FACTIONS[op.game.side] : null;
    const enemies = op.game ? [op.game.enemies, op.game.e2].filter(Boolean).map(e => OP_FACTIONS[e[0]].name).join(' y ') : '';
    $('opBody').innerHTML = `<div class="dim" style="font-size:12px;letter-spacing:.1em;text-transform:uppercase">${after ? 'Memoria · ' : ''}${esc(op.kind)}</div>
      <h2>${esc(op.name)}</h2><div class="meta">${esc(op.date)} · ${esc(op.place)}</div>
      <p>${esc(op.summary)}</p><p class="toll">${esc(op.toll)}</p><p class="dim">${esc(op.memory)}</p>
      ${op.playable && !after ? `<p style="font-size:13px"><b>En el juego:</b> juegas del lado de <span style="color:${side.css}">${esc(side.name)}</span>${enemies ? ` contra ${esc(enemies)}` : ''}. ${esc(OBJECTIVE_TEXT[op.game.obj.type]({ ...op.game.obj, boss: op.game.obj.boss }))}.</p>` : ''}
      <p class="dim" style="font-size:12px">${op.playable ? 'Recreación jugable simplificada e inspirada en hechos reales. Ningún personaje del juego representa a una persona real.' : 'Ficha de memoria: por respeto a las víctimas este hecho no tiene misión de combate.'}</p>
      <div class="src"><span class="dim" style="font-size:12px">Fuentes:</span>${op.sources.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>`).join('')}</div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button id="opClose">${after ? 'Volver al mapa' : 'Cerrar'}</button>${op.playable && !after ? '<button class="primary" id="opPlay">Jugar operación</button>' : ''}</div>`;
    this.show('opCard', true); SFX.initAudio(); SFX.playLine('Narrador', op.summary);
    $('opClose').onclick = () => { SFX.stopVoice(); this.hide('opCard'); onDone && onDone(); };
    if ($('opPlay')) $('opPlay').onclick = () => { SFX.stopVoice(); this.hide('opCard'); this.hide('codex'); this.codexOpen = false; this.app.playOperation(op); };
  }

  // ------------------------------------------------------------------ diálogos
  async dialogue(L, lines, choice = null, header = true) {
    this.show('dialog');
    $('dlgDept').textContent = header ? `${L.dept} · ${L.capital}` : ''; $('dlgTitle').textContent = header ? L.title : '';
    SFX.preloadLines([...lines, ...(choice ? [[choice.who, choice.text]] : [])]);
    for (const [who, text] of lines) await this.say(who, text);
    SFX.stopVoice();
    if (!choice) return null;
    return await this.ask(choice, L);
  }
  portrait(who) {
    const cid = SPEAKER_CHAR[who]; if (cid) return portraitDataURL(CHARACTERS.find(c => c.id === cid).look, who);
    if (who === 'Ceniza') return portraitDataURL(playerLook(this.save), who);
    return portraitDataURL(null, who === 'Narrador' ? '…' : who);
  }
  say(who, text) {
    return new Promise((res) => {
      const name = who === 'Ceniza' ? this.save.name : who;
      $('dlgWho').textContent = name; $('dlgImg').src = this.portrait(who); $('dlgOpts').innerHTML = ''; $('dlgTimer').style.width = '0';
      const t = text.replace(/Ceniza|\{nombre\}/g, this.save.name);
      const el = $('dlgTxt'); el.textContent = ''; let i = 0; let done = false;
      SFX.playLine(who, text);
      const next = $('dlgNext'); next.style.display = '';
      const iv = setInterval(() => { i += 2; el.textContent = t.slice(0, i); if (i >= t.length) { clearInterval(iv); done = true; } }, 18);
      const go = () => { if (!done) { clearInterval(iv); el.textContent = t; done = true; return; } SFX.stopVoice(); cleanup(); res(); };
      const key = (e) => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); go(); } };
      const cleanup = () => { next.onclick = null; $('dialog').onclick = null; window.removeEventListener('keydown', key); };
      next.onclick = (e) => { e.stopPropagation(); go(); };
      $('dialog').onclick = () => go();
      window.addEventListener('keydown', key);
    });
  }
  ask(choice, L) {
    return new Promise((res) => {
      $('dlgWho').textContent = choice.who; $('dlgImg').src = this.portrait(choice.who);
      $('dlgTxt').textContent = choice.text.replace(/Ceniza|\{nombre\}/g, this.save.name); $('dlgNext').style.display = 'none'; $('dialog').onclick = null;
      const box = $('dlgOpts'); box.innerHTML = '';
      const total = 30 * DIFFICULTIES[this.save.difficulty].decisionTime; let left = total; let finished = false;
      SFX.playLine(choice.who, choice.text);
      const pick = async (i) => {
        if (finished) return; finished = true; clearInterval(iv); box.innerHTML = '';
        // el jugador dice su respuesta en voz alta
        const me = this.save.role === 'soldado' ? 'JUGADOR_S' : 'JUGADOR_G';
        $('dlgWho').textContent = this.save.name; $('dlgImg').src = this.portrait('Ceniza'); $('dlgTxt').textContent = choice.opts[i].t;
        const pr = SFX.playLine(me, choice.opts[i].t);
        await Promise.race([pr.then(ok => ok ? null : new Promise(r => setTimeout(r, 900))), new Promise(r => setTimeout(r, 7000))]);
        res(i);
      };
      choice.opts.forEach((o, i) => {
        const tags = []; if (o.hum) tags.push(`Humanidad ${o.hum > 0 ? '↑' : '↓'}`); if (o.honor) tags.push(`Honor ${o.honor > 0 ? '↑' : '↓'}`);
        if (o.fac) for (const [k, v] of Object.entries(o.fac)) tags.push(`${FACTIONS[k].name} ${v > 0 ? '↑' : '↓'}`);
        const modTxt = { aliado: '+1 aliado', menos: 'menos enemigos', municion: '+munición', botiquin: '+botiquines', alerta: 'enemigos alerta', granadas: '+granadas' }[o.mod];
        if (modTxt) tags.push(modTxt);
        const b = document.createElement('button'); b.innerHTML = `${i + 1}. ${esc(o.t)}${tags.length ? `<small>${tags.join(' · ')}</small>` : ''}`; b.onclick = (e) => { e.stopPropagation(); pick(i); };
        box.appendChild(b);
      });
      const key = (e) => { const n = +e.key; if (n >= 1 && n <= choice.opts.length) { window.removeEventListener('keydown', key); pick(n - 1); } };
      window.addEventListener('keydown', key);
      const iv = setInterval(() => { left -= 0.1; $('dlgTimer').style.width = Math.max(0, left / total * 100) + '%'; if (left <= 0) { window.removeEventListener('keydown', key); pick(Math.min(1, choice.opts.length - 1)); } }, 100);
    });
  }

  // ------------------------------------------------------------------ HUD
  showHUD(on) { $('hud').classList.toggle('on', on); }
  clearToasts() { $('toast').style.opacity = 0; $('ktoast').style.opacity = 0; $('prompt').style.display = 'none'; this._pr = null; $('objList').style.display = 'none'; }
  toast(t, dur = 3) { const el = $('toast'); el.textContent = t; el.style.opacity = 1; clearTimeout(this._tt); this._tt = setTimeout(() => el.style.opacity = 0, dur * 1000); }
  karmaToast(t, reason, good) { if (!t) return; const el = $('ktoast'); el.innerHTML = `<b style="color:${good ? '#5fbf4a' : '#e04a3a'}">${esc(t)}</b><br><span class="dim">${esc(reason)}</span>`; el.style.opacity = 1; clearTimeout(this._kt); this._kt = setTimeout(() => el.style.opacity = 0, 3000); }
  hitmarker(head, kill) { const h = $('hit'); h.className = head || kill ? 'head' : ''; h.style.opacity = 1; clearTimeout(this._ht); this._ht = setTimeout(() => h.style.opacity = 0, kill ? 300 : 120); }
  damage(k, ang) { const bs = $('bloodScr'); if (bs) { if (!bs.style.backgroundImage) bs.style.backgroundImage = `url(${GORE.screenBlood()})`; this._blood = Math.min(1, (this._blood || 0) + 0.25 + k * 0.6); bs.style.opacity = this._blood; } const d = $('dmg'); d.style.boxShadow = `inset 0 0 140px ${40 + k * 60}px rgba(200,0,0,${0.35 + k * 0.35})`; clearTimeout(this._dt); this._dt = setTimeout(() => d.style.boxShadow = 'inset 0 0 120px 40px rgba(200,0,0,0)', 220); const dd = $('dmgdir'); dd.style.transform = `rotate(${-ang}rad)`; dd.style.opacity = 1; clearTimeout(this._dd); this._dd = setTimeout(() => dd.style.opacity = 0, 600); }
  scope(on) { if (this._scope === on) return; this._scope = on; $('scope').style.display = on ? 'block' : 'none'; $('cross').style.display = on ? 'none' : 'block'; }
  prompt(t, k) { const p = $('prompt'); if (!t) { if (this._pr) { p.style.display = 'none'; this._pr = null; } return; } if (this._pr !== t) { this._pr = t; p.style.display = 'block'; $('promptTxt').textContent = (this.app.input.usingTouch ? '✋ ' : '[E] ') + t; } $('promptBar').style.width = (k * 100) + '%'; $('promptBar').parentElement.style.display = k > 0 ? 'block' : 'none'; }
  objective(main, prog) { if (this.hudCache.obj !== main) { this.hudCache.obj = main; $('objtxt').textContent = main; } if (this.hudCache.prog !== prog) { this.hudCache.prog = prog; $('objprog').textContent = prog; } }
  toggleObjectives(g) {
    const el = $('objList'); if (el.style.display === 'block') { el.style.display = 'none'; return; }
    const L = g.level; const s = this.save;
    el.innerHTML = `<h3>${esc(L.dept)}: ${esc(L.title)}</h3><p>${esc($('objtxt').textContent)} <b>${esc($('objprog').textContent)}</b></p><p class="dim">Enemigos restantes: ${g.remainingEnemies()} · Bajas: ${g.stats.kills} · Perdonados: ${g.stats.spared}</p><p>Honor ${Math.round(s.honor)} · Humanidad ${Math.round(s.hum)}</p><p class="dim" style="font-size:12px">Pulsa Tab / 📋 para cerrar.</p>`;
    el.style.display = 'block';
  }
  updateHUD(g) {
    const P = g.player, id = P.weapons[P.cur], w = WEAPONS[id], C = this.hudCache, noHud = g.diff.noHud;
    const hp = Math.ceil(P.hp); if (C.hp !== hp) { C.hp = hp; $('hpnum').textContent = noHud ? '' : hp; $('hpbar').firstElementChild.style.width = hp + '%'; }
    const st = Math.round(P.stamina); if (C.st !== st) { C.st = st; $('stbar').firstElementChild.style.width = st + '%'; }
    if (C.med !== P.medkits) { C.med = P.medkits; $('nmed').textContent = P.medkits; }
    if (C.gren !== P.grenades) { C.gren = P.grenades; $('ngren').textContent = P.grenades; }
    if (this._blood > 0) { this._blood = Math.max(0, this._blood - 0.012); const bs = $('bloodScr'); if (bs) bs.style.opacity = Math.max(this._blood, P.hp < 30 ? (30 - P.hp) / 45 : 0); }
    const stance = [P.bleed ? '🩸 Sangrando' : '', P.limpT > 0 ? 'Cojeando' : '', P.crouch ? 'Agachado' : P.sprinting ? 'Corriendo' : ''].filter(Boolean).join(' · '); if (C.stance !== stance) { C.stance = stance; $('stance').textContent = stance; }
    if (g.vehicle) { const v = g.vehicle; const vn = `${v.type[0].toUpperCase() + v.type.slice(1)} · ${Math.max(0, Math.round(v.hp / v.T.hp * 100))}%`; if (C.w !== vn) { C.w = vn; $('wname').textContent = vn; } const am = `${v.speedKmh()}<small> km/h</small>`; if (C.am !== am) { C.am = am; $('wammo').innerHTML = am; } }
    else {
    if (C.w !== id) { C.w = id; $('wname').textContent = `${P.cur + 1}. ${w.name}`; }
    const a0 = P.ammo[id]; const am = w.mag ? `${a0.mag}<small> / ${g.infAmmo ? '∞' : a0.res}</small>` : '—';
    if (C.am !== am) { C.am = am; $('wammo').innerHTML = am; }
    }
    const a = P.ammo[id]; const rl = g.vehicle ? '' : P.reloadT > 0 ? 'Recargando…' : (w.mag && a.mag === 0 ? (a.res ? 'Recarga (R)' : 'Sin munición') : ''); if (C.rl !== rl) { C.rl = rl; $('reloadTxt').textContent = rl; }
    // jefe
    const bb = $('bossbar');
    const bossTarget = g.boss && g.boss.alive && (g.boss.state === 'combat' || g.boss.pos.distanceTo(P.pos) < 45) ? g.boss : (g.heli && g.heli.alive && g.heli.active ? g.heli : null);
    if (bossTarget) { bb.style.display = 'block'; $('bossname').textContent = bossTarget === g.heli ? 'Helicóptero de Los Halcones' : bossTarget.name; $('bossfill').style.width = Math.max(0, bossTarget.hp / bossTarget.maxHp * 100) + '%'; } else bb.style.display = 'none';
    // minimapa
    const mini = $('mini'); mini.style.display = noHud ? 'none' : 'block';
    if (!noHud) this.drawMini(g, mini);
    // marcador del objetivo
    const m = $('marker'); const tp = g.nextObjectivePos();
    if (tp && !noHud) {
      const v = new THREE.Vector3(tp.x, tp.y + 2, tp.z).project(g.camera);
      let x = (v.x * 0.5 + 0.5) * innerWidth, y = (-v.y * 0.5 + 0.5) * innerHeight;
      if (v.z > 1) { x = innerWidth - x; y = innerHeight - 30; }
      x = Math.max(30, Math.min(innerWidth - 30, x)); y = Math.max(60, Math.min(innerHeight - 40, y));
      m.style.display = 'block'; m.style.left = x + 'px'; m.style.top = y + 'px'; m.lastElementChild.textContent = Math.round(tp.distanceTo(P.pos)) + ' m';
    } else m.style.display = 'none';
  }
  drawMini(g, cv) {
    const x = cv.getContext('2d'), W = cv.width, H = cv.height, P = g.player, sc = 1.1, cx = W / 2, cy = H / 2;
    x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.arc(cx, cy, W / 2 - 1, 0, Math.PI * 2); x.clip();
    x.fillStyle = 'rgba(20,30,20,.55)'; x.fillRect(0, 0, W, H);
    const cos = Math.cos(P.yaw), sin = Math.sin(P.yaw);
    const tr = (p) => { const dx = p.x - P.pos.x, dz = p.z - P.pos.z; return [cx + (dx * cos - dz * sin) * sc, cy + (dx * sin + dz * cos) * sc]; };
    const dot = (p, col, r = 3) => { const [a, b] = tr(p); x.fillStyle = col; x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fill(); };
    const sq = (p, col, r = 4) => { const [a, b] = tr(p); x.fillStyle = col; x.fillRect(a - r, b - r, r * 2, r * 2); };
    if (g.W.extractMarker.ring.visible) dot(g.W.extract, '#40ff80', 5);
    if (g.W.sites.defend) { const [a, b] = tr(g.W.sites.defend); x.strokeStyle = '#4a8ad0'; x.lineWidth = 2; x.beginPath(); x.arc(a, b, 16 * sc, 0, Math.PI * 2); x.stroke(); }
    g.W.sites.intel?.forEach(i => !i.done && sq(i.pos, '#f0d040'));
    g.W.sites.targets?.forEach(t => !t.done && sq(t.pos, t.armed ? '#ff3a3a' : '#ff9a30'));
    for (const a of g.agents) {
      if (!a.alive) continue;
      if (a.kind === 'enemy') { if (a.surrendered) dot(a.pos, '#ffffff', 2.5); else if (a.state === 'combat' || a.pos.distanceTo(P.pos) < 28 || a.boss) dot(a.pos, a.team === 'E2' ? '#ff9a3a' : '#ff3a3a', a.boss ? 5 : 3); }
      else if (a.kind === 'ally') dot(a.pos, '#4a9aff', 3);
      else if (a.kind === 'hostage') dot(a.pos, '#f0d040', 4);
      else dot(a.pos, '#d8d0b0', 2);
    }
    if (g.heli?.alive && g.heli.active) dot(g.heli.pos, '#ff3a3a', 6);
    x.restore();
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(cx, cy - 7); x.lineTo(cx - 5, cy + 5); x.lineTo(cx + 5, cy + 5); x.closePath(); x.fill();
    x.fillStyle = '#e0b52c'; x.font = 'bold 11px sans-serif'; x.textAlign = 'center'; const [nx, ny] = tr({ x: P.pos.x, z: P.pos.z - 56 / sc }); x.fillText('N', Math.max(8, Math.min(W - 8, nx)), Math.max(12, Math.min(H - 4, ny)));
  }

  // ------------------------------------------------------------------ pausa / ajustes
  buildPause() {
    $('pResume').onclick = () => this.app.resume();
    $('pRestart').onclick = () => this.app.restartLevel();
    $('pSettings').onclick = () => this.openSettings();
    $('pQuit').onclick = () => { this.hide('pause'); this.app.openMap(); };
  }
  pause() { this.app.pause(); }
  wanted(n) { const el = $('wanted'); el.style.display = n > 0 ? 'block' : 'none'; el.innerHTML = '★'.repeat(n) + '<span style="opacity:.25">' + '★'.repeat(5 - n) + '</span>'; }
  showPause(g) { $('pauseInfo').textContent = `${g.level.dept}: ${g.level.title}`; this.show('pause', true); }
  buildSettings() {
    const s = this.save.settings;
    $('sSens').oninput = (e) => { s.sens = +e.target.value; $('sSensV').textContent = s.sens.toFixed(1); this.app.applySettings(); };
    $('sVol').oninput = (e) => { s.vol = +e.target.value; this.app.applySettings(); };
    $('sMusic').oninput = (e) => { s.music = +e.target.value; this.app.applySettings(); };
    $('sVoice').oninput = (e) => { s.voice = +e.target.value; this.app.applySettings(); };
    $('sQual').querySelectorAll('button').forEach(b => b.onclick = () => { s.quality = +b.dataset.q; this.syncSettings(); this.app.applySettings(); });
    $('sInv').querySelectorAll('button').forEach(b => b.onclick = () => { s.invertY = b.dataset.i === '1'; this.syncSettings(); this.app.applySettings(); });
    $('sAmmo').querySelectorAll('button').forEach(b => b.onclick = () => { s.infAmmo = b.dataset.a === '1'; this.syncSettings(); });
    $('sView').querySelectorAll('button').forEach(b => b.onclick = () => { s.view = b.dataset.v; if (this.app.game.running) this.app.game.view = s.view; this.syncSettings(); });
    $('sAuto').querySelectorAll('button').forEach(b => b.onclick = () => { s.autoFire = b.dataset.a === '1'; this.syncSettings(); });
    $('sReal').querySelectorAll('button').forEach(b => b.onclick = () => { s.realHumans = b.dataset.r === '1'; this.syncSettings(); this.app.applySettings(); this.toast('Se aplica al empezar la próxima misión.', 3); });
    $('sClose').onclick = () => { this.save.persist(); this.hide('settings'); };
    $('sReset').onclick = async () => { if (await this.askConfirm('¿Borrar todo el progreso? No se puede deshacer.')) { this.save.reset(); this.save.persist(); this.hide('settings'); this.app.openTitle(); } };
  }
  syncSettings() {
    const s = this.save.settings;
    $('sSens').value = s.sens; $('sSensV').textContent = (+s.sens).toFixed(1); $('sVol').value = s.vol; $('sMusic').value = s.music; $('sVoice').value = s.voice ?? 1;
    $('sQual').querySelectorAll('button').forEach(b => b.classList.toggle('sel', +b.dataset.q === s.quality));
    $('sInv').querySelectorAll('button').forEach(b => b.classList.toggle('sel', (b.dataset.i === '1') === !!s.invertY));
    $('sAmmo').querySelectorAll('button').forEach(b => b.classList.toggle('sel', (b.dataset.a === '1') === (s.infAmmo !== false)));
    $('sView').querySelectorAll('button').forEach(b => b.classList.toggle('sel', b.dataset.v === (s.view || 'fps')));
    $('sAuto').querySelectorAll('button').forEach(b => b.classList.toggle('sel', (b.dataset.a === '1') === (s.autoFire !== false)));
    $('sReal').querySelectorAll('button').forEach(b => b.classList.toggle('sel', (b.dataset.r === '1') === (s.realHumans !== false)));
    this.diffButtons($('sDiff'), () => this.save.difficulty, (i) => { this.save.difficulty = i; });
  }
  openSettings() { this.syncSettings(); this.show('settings', true); }

  // ------------------------------------------------------------------ códice
  buildCodex() {
    $('cxClose').onclick = () => { this.hide('codex'); this.codexOpen = false; };
    const tabs = [['personajes', 'Personajes'], ['armas', 'Armas'], ['facciones', 'Facciones'], ['operaciones', 'Operaciones históricas'], ['diario', 'Diario']];
    $('cxTabs').innerHTML = ''; tabs.forEach(([id, n]) => { const b = document.createElement('button'); b.textContent = n; b.dataset.t = id; b.onclick = () => this.codexTab(id); $('cxTabs').appendChild(b); });
  }
  openCodex(tab = 'personajes') { this.show('codex', true); this.codexOpen = true; if (!this.xPrev) this.xPrev = new Preview($('codexView')); this.codexTab(tab); }
  codexTab(t) {
    [...$('cxTabs').children].forEach(b => b.classList.toggle('sel', b.dataset.t === t));
    const body = $('cxBody'); const s = this.save; $('codexView').style.display = (t === 'personajes' || t === 'armas') ? 'block' : 'none';
    if (t === 'personajes') {
      body.innerHTML = '<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px;line-height:1.5"></div>';
      const sel = (c, b) => { [...$('cxList').children].forEach(x => x.classList.remove('sel')); b.classList.add('sel'); const look = c.id === 'protagonista' ? playerLook(s) : c.look; const h = makeHuman(look); const wpn = { protagonista: 'ak47', comandante_arana: 'ak47', marcos: 'ak47', capitana_restrepo: 'galil', coronel_vargas: 'm4a1', buitre_salcedo: 'remington870', el_patron: 'beretta92' }[c.id]; if (wpn) setHumanWeapon(h, wpn); this.xPrev.set(h); $('cxDesc').innerHTML = `<b style="font-size:17px">${esc(c.id === 'protagonista' ? `${s.name} — “${s.name}”` : c.name)}</b><br><span class="dim">${c.role} · ${c.age} años · ${c.origin} · <span style="color:${FACTIONS[c.faction].css}">${FACTIONS[c.faction].name}</span></span><p>${esc(c.desc)}</p>`; };
      CHARACTERS.forEach((c, i) => { const b = document.createElement('button'); b.textContent = c.id === 'protagonista' ? `${s.name} (tú)` : c.name; b.onclick = () => sel(c, b); $('cxList').appendChild(b); if (i === 0) sel(c, b); });
    } else if (t === 'armas') {
      const un = s.unlockedWeapons();
      body.innerHTML = '<div class="clist" id="cxList"></div><div id="cxDesc" style="margin-top:10px;font-size:14px"></div>';
      const bar = (n, v, max) => `<div class="statbar"><span>${n}</span><div class="bar" style="margin:0"><i style="width:${Math.min(100, v / max * 100)}%;background:var(--fire)"></i></div></div>`;
      const sel = (id, b) => { [...$('cxList').children].forEach(x => x.classList.remove('sel')); b.classList.add('sel'); const w = WEAPONS[id]; const m = makeWeapon(id); const g = new THREE.Group(); m.rotation.y = Math.PI / 2; m.position.set(0.2, 1.0, 0); m.scale.setScalar(1.4); g.add(m); this.xPrev.set(g, 'weapon'); const from = (this.save.levels.find(l => l.unlock === id)); $('cxDesc').innerHTML = `<b style="font-size:17px">${w.name}</b> <span class="dim">(${w.type})</span><p>${esc(w.desc)}</p>${bar('Daño', w.damage * (w.pellets || 1), 300)}${bar('Cadencia', w.rpm, 950)}${bar('Alcance', w.range, 320)}${bar('Precisión', w.spread ? 0.1 - w.spread : 0.1, 0.1)}${bar('Cargador', w.mag, 100)}<p class="dim">${un.includes(id) ? 'Disponible' : `Se desbloquea en ${from ? from.dept : '—'}`}</p>`; };
      Object.keys(WEAPONS).forEach((id, i) => { const b = document.createElement('button'); b.textContent = (un.includes(id) ? '' : '🔒 ') + WEAPONS[id].name; b.onclick = () => sel(id, b); $('cxList').appendChild(b); if (i === 2) sel(id, b); });
    } else if (t === 'facciones') {
      this.xPrev.set(null);
      body.innerHTML = Object.entries(FACTIONS).map(([k, f]) => `<div style="margin:8px 0"><b style="color:${f.css}">${f.name}</b> <span class="dim">— ${Math.round(s.fac[k] ?? 0)}/100</span><div class="bar"><i style="width:${s.fac[k] ?? 0}%;background:${f.css}"></i></div><div class="dim" style="font-size:12px;margin-top:3px">${f.desc}</div></div>`).join('') +
        `<div style="margin-top:14px"><b>Honor</b> ${Math.round(s.honor)} · <b>Humanidad</b> ${Math.round(s.hum)}</div><p class="dim" style="font-size:12px">Honor: lealtad, palabra y disciplina. Humanidad: compasión con civiles y enemigos. Las facciones recuerdan lo que haces.</p>` +
        `<div style="margin-top:10px"><b>Finales descubiertos:</b> ${s.endings.length ? s.endings.map(e => ALL_ENDINGS[e]?.name).join(', ') : 'ninguno todavía'}</div>`;
    } else if (t === 'operaciones') {
      this.xPrev.set(null);
      body.innerHTML = '<p class="dim" style="font-size:13px">Hechos reales del conflicto armado. Las marcadas con ▶ tienen una misión inspirada en ellos.</p><div class="clist" style="max-height:none">' + OPERATIONS.map((o, k) => `<button data-k="${k}">${o.playable ? '▶' : '📖'} <b>${esc(o.name)}</b> <span class="dim">· ${esc(o.date)} · ${esc(LEVELS.find(l => l.id === o.dept).dept)}</span></button>`).join('') + '</div>';
      body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => this.showOpCard(OPERATIONS[+b.dataset.k], null));
    } else {
      this.xPrev.set(null);
      body.innerHTML = `<h3 style="font-size:16px">Diario de ${esc(s.name)}</h3>` + (s.journal.length ? `<ul class="journal">${s.journal.map(j => `<li><b>${esc(j.dept)}:</b> ${esc(j.note)}</li>`).join('')}</ul>` : '<p class="dim">Aún no hay entradas. Tus decisiones quedarán aquí.</p>');
    }
  }

  // ------------------------------------------------------------------ resultados
  levelComplete(g) { this.app.onLevelComplete(g); }
  levelFailed(g, reason) {
    this.clearToasts(); this.showHUD(false); this.app.input.showTouch(false);
    $('resPanel').innerHTML = `<h2 style="color:#e04a3a">Misión fallida</h2><p>${esc(reason)}</p><p class="dim">${esc(TIPS[Math.floor(Math.random() * TIPS.length)])}</p><div class="row" style="justify-content:flex-end;margin-top:14px"><button id="rMap">Volver al mapa</button><button class="primary" id="rRetry">Reintentar</button></div>`;
    this.show('results', true);
    $('rRetry').onclick = () => { this.hide('results'); this.app.restartLevel(); };
    $('rMap').onclick = () => { this.hide('results'); this.app.openMap(); };
  }
  showResults(g, stars, unlocked, onNext) {
    const S = g.stats, mm = Math.floor(S.time / 60), ss = Math.floor(S.time % 60);
    const acc = S.shots ? Math.round(S.hits / S.shots * 100) : 0;
    $('resPanel').innerHTML = `<div class="dim" style="letter-spacing:.15em;text-transform:uppercase;font-size:12px">${esc(g.level.dept)} · misión cumplida</div><h2>${esc(g.level.title)}</h2>
      <div class="bigstars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="stats"><div><b>${mm}:${String(ss).padStart(2, '0')}</b><small>Tiempo</small></div><div><b>${S.kills}</b><small>Bajas (${S.heads} a la cabeza)</small></div><div><b>${acc}%</b><small>Precisión</small></div><div><b>${S.spared}</b><small>Enemigos perdonados</small></div><div><b style="color:${S.civHurt ? '#e04a3a' : '#5fbf4a'}">${S.civHurt}</b><small>Civiles heridos</small></div><div><b>${Math.round(this.save.honor)} / ${Math.round(this.save.hum)}</b><small>Honor / Humanidad</small></div></div>
      ${unlocked ? `<p style="color:var(--gold)">🔓 Nueva arma desbloqueada: <b>${WEAPONS[unlocked].name}</b></p>` : ''}
      <p class="dim" style="font-size:12px">★ misión cumplida · ★ sin civiles heridos ni ejecuciones · ★ rápido o en dificultad Veterano+</p>
      <div class="row" style="justify-content:flex-end"><button class="primary" id="rNext">Continuar ▸</button></div>`;
    this.show('results', true);
    $('rNext').onclick = () => { this.hide('results'); onNext(); };
  }

  // ------------------------------------------------------------------ final
  async showEnding(id) {
    const EE = endingsFor(this.save.role); const E = EE[id]; const el = $('ending'); this.show('ending');
    el.innerHTML = `<div class="dim" style="letter-spacing:.3em;text-transform:uppercase;font-size:12px">Final ${Object.keys(EE).indexOf(id) + 1} de ${Object.keys(EE).length} · ${esc(E.tone)}</div><h1 style="color:${E.color}">${esc(E.name)}</h1>` + E.text.map(p => `<p>${esc(p.replace(/Ceniza|\{nombre\}/g, this.save.name))}</p>`).join('') + `<div id="endBtns" style="margin-top:20px;opacity:0;transition:opacity 1s" class="row"><button id="eCodex">Ver diario</button><button class="primary" id="eMenu">Volver al menú</button></div><p class="dim" style="font-size:12px;margin-top:18px">Tierra en Llamas · Gracias por jugar. Hay 5 finales: tus decisiones cambian la historia.</p>`;
    const ps = el.querySelectorAll('p'); for (let i = 0; i < ps.length - 1; i++) { await new Promise(r => setTimeout(r, i ? 600 : 600)); ps[i].classList.add('on'); if (i < E.text.length) { const ok = await Promise.race([SFX.playLine('Narrador', E.text[i]), new Promise(r => setTimeout(() => r('t'), 20000))]); if (!ok) await new Promise(r => setTimeout(r, 2000)); } }
    ps[ps.length - 1].classList.add('on'); $('endBtns').style.opacity = 1;
    $('eMenu').onclick = () => { SFX.stopVoice(); this.app.openTitle(); }; $('eCodex').onclick = () => this.openCodex('diario');
  }
  loading(on) { if (on) { $('loadTip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)]; $('loading').classList.add('on'); } else $('loading').classList.remove('on'); }
  renderPreviews(dt) { if (this.creatorOpen && this.cPrev) this.cPrev.render(dt); if (this.codexOpen && this.xPrev) this.xPrev.render(dt); }
}
