// Entrada unificada: teclado + ratón (con bloqueo de puntero) y controles táctiles para Android.
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();       // acciones de un solo toque (se consumen)
    this.move = { x: 0, y: 0 };     // x derecha, y adelante
    this.lookDX = 0; this.lookDY = 0;
    this.fire = false; this.aim = false; this.interact = false; this.sprint = false;
    this.aimToggle = false;
    this.enabled = false;
    this.sens = 1; this.invertY = false;
    this.isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    this.usingTouch = false;
    this._bindKeyboard(); this._bindMouse();
    this.touchUI = document.getElementById('touch');
    this._bindTouch();
  }
  consume(a) { if (this.pressed.has(a)) { this.pressed.delete(a); return true; } return false; }
  takeLook() { const r = [this.lookDX, this.lookDY]; this.lookDX = this.lookDY = 0; return r; }
  reset() { this.keys.clear(); this.pressed.clear(); this.fire = this.aim = this.interact = this.sprint = false; this.aimToggle = false; this.move.x = this.move.y = 0; this.lookDX = this.lookDY = 0; }

  _bindKeyboard() {
    const map = { KeyR: 'reload', Space: 'jump', KeyC: 'crouch', ControlLeft: 'crouch', KeyG: 'grenade', KeyQ: 'next', KeyH: 'medkit', Escape: 'pause', KeyP: 'pause', KeyM: 'map', Tab: 'map', KeyV: 'view', KeyX: 'shoulder', KeyF: 'melee', KeyB: 'firemode' };
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      this.usingTouch = false;
      if (!this.keys.has(e.code)) {
        if (map[e.code]) this.pressed.add(map[e.code]);
        if (/^Digit[0-9]$/.test(e.code)) this.pressed.add('slot' + (e.code === 'Digit0' ? 10 : +e.code.slice(5)));
        if (e.code === 'Enter') this.pressed.add('enter');
      }
      this.keys.add(e.code);
      if (e.code === 'KeyE') this.interact = true;
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && this.enabled) e.preventDefault();
      this._kbMove();
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === 'KeyE') this.interact = false; this._kbMove(); });
    window.addEventListener('blur', () => { this.keys.clear(); this.fire = false; this.interact = false; this._kbMove(); });
  }
  _kbMove() {
    if (this.usingTouch) return;
    const k = this.keys;
    this.move.x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    this.move.y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    this.sprint = k.has('ShiftLeft') || k.has('ShiftRight');
  }
  _bindMouse() {
    const c = this.canvas;
    c.addEventListener('mousedown', (e) => {
      if (!this.enabled) return; this.usingTouch = false;
      if (document.pointerLockElement !== c) { try { const p = c.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) {} return; }
      if (e.button === 0) this.fire = true;
      if (e.button === 2) this.aim = true;
    });
    window.addEventListener('mouseup', (e) => { if (e.button === 0) this.fire = false; if (e.button === 2) this.aim = false; });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (!this.enabled || document.pointerLockElement !== c) return;
      this.lookDX += e.movementX * 0.0022 * this.sens; this.lookDY += e.movementY * 0.0022 * this.sens * (this.invertY ? -1 : 1);
    });
    c.addEventListener('wheel', (e) => { if (!this.enabled) return; this.pressed.add(e.deltaY > 0 ? 'next' : 'prev'); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement !== c && this.enabled && !this.usingTouch && !this.isTouch) this.pressed.add('lockLost'); });
  }
  exitPointer() { if (document.pointerLockElement) document.exitPointerLock(); }

  // ----------------------------------------------------------- táctil
  _bindTouch() {
    const ui = this.touchUI; if (!ui) return;
    const joy = ui.querySelector('#joy'), knob = ui.querySelector('#joyKnob'), lookZone = ui.querySelector('#lookZone');
    let joyId = null, jx = 0, jy = 0, lookId = null, lx = 0, ly = 0;
    const R = 55;
    const setJoy = (x, y) => {
      let dx = x - jx, dy = y - jy; const d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.move.x = dx / R; this.move.y = -dy / R;
      this.sprint = d > R * 1.25;
    };
    joy.addEventListener('touchstart', (e) => { e.preventDefault(); this.usingTouch = true; const t = e.changedTouches[0]; joyId = t.identifier; const r = joy.getBoundingClientRect(); jx = r.left + r.width / 2; jy = r.top + r.height / 2; setJoy(t.clientX, t.clientY); }, { passive: false });
    const lookStart = (t) => { lookId = t.identifier; lx = t.clientX; ly = t.clientY; };
    lookZone.addEventListener('touchstart', (e) => { e.preventDefault(); this.usingTouch = true; lookStart(e.changedTouches[0]); }, { passive: false });
    window.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === joyId) setJoy(t.clientX, t.clientY);
        else if (t.identifier === lookId || this._btnLook.has(t.identifier)) {
          const st = this._btnLook.get(t.identifier) || { x: lx, y: ly };
          const dx = t.clientX - st.x, dy = t.clientY - st.y;
          const k = 0.0052 * this.sens * (this.aim || this.aimToggle ? 0.55 : 1);
          this.lookDX += dx * k; this.lookDY += dy * k * (this.invertY ? -1 : 1);
          if (t.identifier === lookId) { lx = t.clientX; ly = t.clientY; } else this._btnLook.set(t.identifier, { x: t.clientX, y: t.clientY });
        }
      }
      if (this.enabled && e.cancelable) e.preventDefault();
    }, { passive: false });
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === joyId) { joyId = null; knob.style.transform = ''; this.move.x = this.move.y = 0; this.sprint = false; }
        if (t.identifier === lookId) lookId = null;
        this._btnLook.delete(t.identifier);
      }
    };
    window.addEventListener('touchend', end); window.addEventListener('touchcancel', end);
    this._btnLook = new Map();
    // botones
    ui.querySelectorAll('[data-btn]').forEach((b) => {
      const name = b.dataset.btn;
      b.addEventListener('touchstart', (e) => {
        e.preventDefault(); e.stopPropagation(); this.usingTouch = true; b.classList.add('on');
        const t = e.changedTouches[0];
        if (name === 'fire') { this.fire = true; this._btnLook.set(t.identifier, { x: t.clientX, y: t.clientY }); }
        else if (name === 'aim') { this.aimToggle = !this.aimToggle; }
        else if (name === 'interact') this.interact = true;
        else this.pressed.add(name);
      }, { passive: false });
      const up = (e) => { b.classList.remove('on'); if (name === 'fire') this.fire = false; if (name === 'interact') this.interact = false; for (const t of e.changedTouches) this._btnLook.delete(t.identifier); };
      b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
    });
  }
  showTouch(on) { if (this.touchUI) this.touchUI.style.display = on && this.isTouch ? 'block' : 'none'; document.body.classList.toggle('touch', this.isTouch); }
}
