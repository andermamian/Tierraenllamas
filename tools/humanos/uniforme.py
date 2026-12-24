"""Uniforme de campaña confeccionado sobre el cuerpo (base_mh.py): pantalón y guerrera cortados de la malla del cuerpo,
holgados, y caídos con la simulación de tela de Blender (las arrugas son físicas, no dibujadas). Devuelve por prenda una
malla liviana para el juego y una detallada de la que se hornean el relieve (normales) y las sombras de contacto."""
import math, numpy as np, bpy, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from base_mh import *

def vecinos(n, caras):
    I, J = [], []
    for f in caras:
        for k in range(len(f)): a, b = f[k], f[(k + 1) % len(f)]; I += [a, b]; J += [b, a]
    import scipy.sparse as sp
    A = sp.csr_matrix((np.ones(len(I)), (I, J)), (n, n)); A.data[:] = 1; return sp.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
def normales(P, caras):
    N = np.zeros_like(P)
    for f in caras: q = P[f]; n = np.cross(q[2] - q[0], q[(3 if len(f) > 3 else 1)] - q[1 if len(f) > 3 else 0]); N[f] += n
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
def arbol(c, caras): return BVHTree.FromPolygons([Vector(p) for p in c.P], [f[1] for f in caras])
def fuera(P, bvh, d):
    """empuja hacia afuera los puntos que queden a menos de d del cuerpo"""
    for i in range(len(P)):
        co, n, _, _ = bvh.find_nearest(Vector(P[i])); 
        if co is None: continue
        s = (Vector(P[i]) - co).dot(n)
        if s < d: P[i] = np.array(co + n * d)
    return P

def cortar(c, prenda):
    nom, W = c.pesos_np(); dom = np.array(nom)[W.argmax(1)]; P = c.P
    mano = {i for i in c.body if 'Hand' in dom[i]}; cab = {i for i in c.body if dom[i] == 'Head'}
    zc = P[sorted(GRUPOS['joint-pelvis'])].mean(0)[2]; esc = c.P[c.body, 2].max() / 1.74
    r = []
    for g, vi, ti in CARAS:
        if g != 'body': continue
        d = [dom[i] for i in vi]; z = P[vi, 2]; q = P[vi].mean(0)
        u = np.mean([UV[t] for t in ti], 0)
        if any(i in mano or i in cab for i in vi): continue
        if prenda == 'pantalon':
            if any(('Arm' in x or 'Shoulder' in x or 'Spine2' in x or 'Neck' in x) for x in d): continue
            if z.max() > 1.045 * esc or z.min() < 0.075 * esc or (z.max() < 0.12 * esc and False): continue
            if any('Toe' in x for x in d): continue
        else:
            if any(('Leg' in x or 'Foot' in x or 'Toe' in x) for x in d) and z.min() < 0.86 * esc: continue
            if z.min() < 0.855 * esc and not any('Arm' in x for x in d): continue
            if q[2] > c.cuello_z(q): continue
        r.append((g, vi, ti))
    return r
def cuello_z(s, q):
    """línea del cuello de la guerrera: más baja adelante que atrás"""
    n = s.pto(RIG['mixamorig:Neck']['head']); t = np.clip((q[1] - (n[1] - 0.06)) / 0.12, 0, 1); return n[2] - 0.005 + 0.025 * t if abs(q[0]) < 0.09 else 9
Cuerpo.cuello_z = cuello_z

def segmento(P, a, b):
    d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1)[:, None]; return a + d * t
def confeccionar(c, prenda, colision, holgura=1.0, cuadros=34, niveles=2, ver=False):
    caras = cortar(c, prenda); us = sorted({i for _, vi, _ in caras for i in vi}); mp = {v: k for k, v in enumerate(us)}
    F = [[mp[i] for i in vi] for _, vi, _ in caras]; P0 = c.P[us].copy(); A = vecinos(len(us), F); N = normales(P0, F)
    bv = arbol(c, [f for f in CARAS if f[0] == 'body'])
    nom, W = c.pesos_np(); dom = np.array(nom)[W.argmax(1)][us]; J = lambda b, e='head': c.pto(RIG['mixamorig:' + b][e]); esc = c.P[c.body, 2].max() / 1.74
    # borde de la malla (no se alisa hacia adentro)
    E = {}
    for f in F:
        for k in range(len(f)): e = tuple(sorted((f[k], f[(k + 1) % len(f)]))); E[e] = E.get(e, 0) + 1
    borde = np.zeros(len(us), bool); [borde.__setitem__(list(e), True) for e, n in E.items() if n == 1]
    P = P0 + N * 0.012
    for it in range(26):
        Q = A @ P; P = np.where(borde[:, None], P * 0.7 + Q * 0.3 if it < 4 else P, P * 0.45 + Q * 0.55); P = fuera(P, bv, 0.007) if it % 5 == 4 else P
    # corte holgado: mangas y piernas más anchas que el brazo y la pierna; la guerrera cae recta desde el pecho
    def ensanchar(b0, b1, k0, k1, mask):
        a, b = J(b0), J(b1); d = b - a; t = np.clip(((P[mask] - a) @ d) / (d @ d), 0, 1); eje = a + d * t[:, None]; v = P[mask] - eje; k = (k0 + (k1 - k0) * t)[:, None]; P[mask] = eje + v * (1 + (k - 1) * holgura)
    if prenda == 'pantalon':
        for L in ('Left', 'Right'):
            m = dom == L + 'UpLeg'; ensanchar(L + 'UpLeg', L + 'Leg', 1.03, 1.18, m); m = (dom == L + 'Leg') | (dom == L + 'Foot'); ensanchar(L + 'Leg', L + 'Foot', 1.2, 1.45, m)
    else:
        for L in ('Left', 'Right'):
            m = dom == L + 'Arm'; ensanchar(L + 'Arm', L + 'ForeArm', 1.08, 1.22, m); m = dom == L + 'ForeArm'; ensanchar(L + 'ForeArm', L + 'Hand', 1.25, 1.3, m)
        tr = np.array([('Spine' in x or x == 'Hips' or 'UpLeg' in x) for x in dom]); z = P[:, 2]; zp = J('Spine2')[2] + 0.05; cen = np.array([0, 0.005])
        ref = tr & (abs(z - zp) < 0.05) & (abs(P[:, 0]) < 0.3); ang = lambda q: np.arctan2(q[:, 1] - cen[1], q[:, 0] - cen[0])
        rr = np.linalg.norm(P[ref][:, :2] - cen, axis=1); aa = ang(P[ref]); m = tr & (z < zp)
        for i in np.nonzero(m)[0]:
            a = math.atan2(P[i, 1] - cen[1], P[i, 0] - cen[0]); dd = np.abs(np.angle(np.exp(1j * (aa - a)))); w = np.exp(-(dd / 0.18) ** 2); rp = (w * rr).sum() / max(w.sum(), 1e-6)
            r = np.linalg.norm(P[i, :2] - cen); k = max(1, (rp * 0.97) / max(r, 1e-6)); P[i, :2] = cen + (P[i, :2] - cen) * (1 + (k - 1) * 0.8)
    for it in range(6): Q = A @ P; P = np.where(borde[:, None], P, P * 0.6 + Q * 0.4)
    P = fuera(P, bv, 0.008)
    # malla liviana + UV propia (0–1) recortada de la distribución de MakeHuman
    me = bpy.data.meshes.new(prenda); me.from_pydata([tuple(p) for p in P], [], F); uv = np.array([UV[t] for _, _, ti in caras for t in ti]); mn, mx = uv.min(0), uv.max(0)
    l = me.uv_layers.new(name='UVMap'); uvn = 0.008 + (uv - mn) / (mx - mn) * 0.984; l.data.foreach_set('uv', uvn.astype(np.float32).ravel())
    at = me.attributes.new('mh', 'INT', 'POINT'); at.data.foreach_set('value', us)
    alta = bpy.data.objects.new(prenda + '_alta', me); bpy.context.scene.collection.objects.link(alta)
    bpy.context.view_layer.objects.active = alta; bpy.ops.object.select_all(action='DESELECT'); alta.select_set(True)
    n0 = len(me.vertices); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    for _ in range(niveles): bpy.ops.mesh.subdivide(number_cuts=1, smoothness=0.6)
    bpy.ops.object.mode_set(mode='OBJECT')
    # lo que sujeta la prenda: cuello y hombros (guerrera), pretina (pantalón), y los puños
    g = alta.vertex_groups.new(name='pin'); X = np.array([v.co for v in me.vertices])
    zn = J('Neck')[2]; ph = [J('LeftHand'), J('RightHand')]
    for i, p in enumerate(X):
        w = 0.0
        if prenda == 'pantalon':
            if p[2] > 1.0 * esc: w = 1.0
            elif p[2] < 0.13 * esc: w = 0.6
        else:
            if p[2] > zn - 0.03 and abs(p[0]) < 0.1: w = 1.0
            dm = min(np.linalg.norm(p - h) for h in ph)
            if dm < 0.05: w = max(w, 0.7)
        if w: g.add([i], w, 'REPLACE')
    for o in colision:
        if not any(m.type == 'COLLISION' for m in o.modifiers):
            o.modifiers.new('col', 'COLLISION'); o.collision.thickness_outer = 0.004; o.collision.cloth_friction = 12; o.collision.damping = 0.5
    md = alta.modifiers.new('tela', 'CLOTH'); s = md.settings; s.quality = 7; s.mass = 0.28; s.tension_stiffness = s.compression_stiffness = 22; s.shear_stiffness = 12; s.bending_stiffness = 0.35; s.air_damping = 2.0
    s.tension_damping = s.compression_damping = 12; s.bending_damping = 0.6; s.vertex_group_mass = 'pin'; s.pin_stiffness = 1.5
    s.shrink_min = -0.05 if prenda != 'pantalon' else -0.055   # un poco de tela de más: de ahí salen las arrugas
    k = md.collision_settings; k.distance_min = 0.004; k.collision_quality = 3; k.use_self_collision = False
    md.point_cache.frame_start = 1; md.point_cache.frame_end = cuadros; sc = bpy.context.scene; sc.frame_start = 1; sc.frame_end = cuadros
    for f in range(1, cuadros + 1): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); ev = alta.evaluated_get(dg); m2 = bpy.data.meshes.new_from_object(ev); alta.modifiers.clear(); alta.data = m2; 
    for p in m2.polygons: p.use_smooth = True
    XX = np.array([v.co for v in m2.vertices])
    # seguridad: nada dentro del cuerpo
    XX = fuera(XX, bv, 0.005)
    for v, p in zip(m2.vertices, XX): v.co = p
    baja = bpy.data.meshes.new(prenda + '_b'); L = XX[:n0]; baja.from_pydata([tuple(p) for p in L], [], F); l = baja.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', uvn.astype(np.float32).ravel())
    ob = bpy.data.objects.new(prenda, baja); bpy.context.scene.collection.objects.link(ob); at = baja.attributes.new('mh', 'INT', 'POINT'); at.data.foreach_set('value', us)
    for p in baja.polygons: p.use_smooth = True
    print(prenda, 'liviana', len(baja.vertices), 'detallada', len(m2.vertices), 'aspecto UV', (mx - mn)); return ob, alta, us
