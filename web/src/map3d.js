// Mapa 3D de campaña: los 32 departamentos + Bogotá D.C. extruidos en relieve.
import * as THREE from 'three';
import { GEO } from './geo.js';
import { LEVELS } from './data.js';

const CH_COLOR = { 1: 0x4f8a34, 2: 0x2f8a8a, 3: 0xc06a2a, 4: 0xd0a020, 5: 0xa83a3a };
const proj = (lon, lat) => [(lon + 73.4) * 5.2, -(lat - 4.3) * 5.2];

export class CampaignMap {
  constructor(renderer) {
    this.renderer = renderer;
    const scene = this.scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0e1418);
    scene.fog = new THREE.Fog(0x0e1418, 120, 260);
    this.camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 1000);
    scene.add(new THREE.HemisphereLight(0xdde8ff, 0x202018, 1.3));
    const d = new THREE.DirectionalLight(0xfff0d8, 2.2); d.position.set(-30, 80, 40); scene.add(d);
    // mar y océanos
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ color: 0x10283a })); sea.rotation.x = -Math.PI / 2; sea.position.y = -0.6; scene.add(sea);
    const grid = new THREE.GridHelper(400, 80, 0x1a3a4a, 0x14303e); grid.position.y = -0.55; scene.add(grid);
    this.depts = {}; this.pickables = [];
    for (const [code, rings] of Object.entries(GEO)) {
      const L = LEVELS.find(l => l.id === code);
      const grp = new THREE.Group(); grp.userData.code = code;
      let cx = 0, cz = 0, n = 0;
      for (let ring of rings) {
        if (code === 'SAP') { // San Andrés: ampliado y acercado al continente
          const c = ring.reduce((a, p) => [a[0] + p[0] / ring.length, a[1] + p[1] / ring.length], [0, 0]);
          ring = ring.map(p => [-79.4 + (p[0] - c[0]) * 7 + (c[1] > 13 ? 1.2 : 0), 11.4 + (p[1] - c[1]) * 7 + (c[1] > 13 ? 1.8 : 0)]);
        }
        const pts = ring.map(([lo, la]) => proj(lo, la));
        const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
        const h = code === 'DC' ? 1.6 : 0.8;
        const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const mat = new THREE.MeshLambertMaterial({ color: 0x333333 });
        const mesh = new THREE.Mesh(geo, mat); mesh.userData.code = code; grp.add(mesh); this.pickables.push(mesh);
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x0b0b0b }));
        grp.add(edges);
        for (const [x, z] of pts) { cx += x; cz += z; n++; }
      }
      cx /= n; cz /= n;
      if (code === 'CUN') { cx -= 2; cz += 2; }
      if (code === 'BOL') { cz += 3; }
      const pin = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.2, 8), new THREE.MeshBasicMaterial({ color: 0xff7a20 })); pin.rotation.x = Math.PI; pin.position.set(cx, 3, cz); pin.visible = false; grp.add(pin);
      scene.add(grp);
      this.depts[code] = { grp, meshes: grp.children.filter(c => c.isMesh && c !== pin), pin, center: new THREE.Vector3(cx, 0, cz), level: L };
    }
    this.target = new THREE.Vector3(0, 0, 0); this.theta = 0; this.phi = 0.95; this.dist = 105;
    this.selected = null; this.hover = null; this.t = 0;
    this.ray = new THREE.Raycaster(); this.mouse = new THREE.Vector2();
    this.active = false;
  }
  refresh(save) {
    LEVELS.forEach((L, i) => {
      const d = this.depts[L.id]; if (!d) return;
      const avail = save.levelIndexAvailable(i), done = !!save.completed[L.id];
      const c = new THREE.Color(CH_COLOR[L.chapter]);
      if (!avail) c.lerp(new THREE.Color(0x222222), 0.78); else if (!done) c.lerp(new THREE.Color(0xffffff), 0.12);
      d.meshes.forEach(m => { m.material.color.copy(c); m.material.emissive = new THREE.Color(done ? 0x0a1a08 : 0); });
      d.state = done ? 'done' : avail ? 'avail' : 'locked';
      d.pin.visible = avail && !done;
      d.grp.position.y = done ? 0.6 : 0;
    });
  }
  select(code) {
    this.selected = code; const d = this.depts[code];
    if (d) this.target.copy(d.center);
  }
  update(dt) {
    this.t += dt;
    for (const d of Object.values(this.depts)) {
      if (d.pin.visible) { d.pin.position.y = 3 + Math.sin(this.t * 3) * 0.5; d.pin.rotation.y += dt * 2; }
      const sel = this.selected && d.level && d.level.id === this.selected;
      const lift = sel ? 2.2 : (this.hover === d.level?.id ? 1.0 : 0);
      d.grp.position.y += ((d.state === 'done' ? 0.6 : 0) + lift - d.grp.position.y) * Math.min(1, dt * 8);
    }
    if (!this.dragging && !this.selected) this.theta += dt * 0.03;
    const c = this.camera; const p = this.phi;
    c.position.set(this.target.x + Math.sin(this.theta) * Math.sin(p) * this.dist, this.target.y + Math.cos(p) * this.dist, this.target.z + Math.cos(this.theta) * Math.sin(p) * this.dist);
    c.lookAt(this.target);
  }
  pick(x, y) {
    this.mouse.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1);
    this.ray.setFromCamera(this.mouse, this.camera);
    const hits = this.ray.intersectObjects(this.pickables, false);
    if (!hits.length) return null;
    // Bogotá encima de Cundinamarca
    const dc = hits.find(h => h.object.userData.code === 'DC'); return (dc && hits[0].distance > dc.distance - 1.0) ? 'DC' : hits[0].object.userData.code;
  }
  bind(el, onPick) {
    let sx = 0, sy = 0, moved = 0, down = false, pinch = 0;
    const start = (x, y) => { down = true; sx = x; sy = y; moved = 0; this.dragging = true; };
    const move = (x, y) => { if (!down) { this.hover = this.pick(x, y); el.style.cursor = this.hover ? 'pointer' : 'grab'; return; } const dx = x - sx, dy = y - sy; moved += Math.abs(dx) + Math.abs(dy); this.theta -= dx * 0.006; this.phi = Math.max(0.25, Math.min(1.35, this.phi - dy * 0.005)); sx = x; sy = y; };
    const end = (x, y) => { if (!down) return; down = false; this.dragging = false; if (moved < 8) { const code = this.pick(x, y); if (code) onPick(code); } };
    el.addEventListener('mousedown', e => start(e.clientX, e.clientY));
    window.addEventListener('mousemove', e => this.active && move(e.clientX, e.clientY));
    window.addEventListener('mouseup', e => this.active && end(e.clientX, e.clientY));
    el.addEventListener('wheel', e => { this.dist = Math.max(35, Math.min(170, this.dist + e.deltaY * 0.06)); }, { passive: true });
    el.addEventListener('touchstart', e => { if (e.touches.length === 2) { pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); down = false; return; } const t = e.touches[0]; start(t.clientX, t.clientY); }, { passive: true });
    el.addEventListener('touchmove', e => { if (e.touches.length === 2) { const p = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); this.dist = Math.max(35, Math.min(170, this.dist * pinch / p)); pinch = p; return; } const t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
    el.addEventListener('touchend', e => { const t = e.changedTouches[0]; end(t.clientX, t.clientY); });
  }
  render() { this.renderer.render(this.scene, this.camera); }
  resize() { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
}
