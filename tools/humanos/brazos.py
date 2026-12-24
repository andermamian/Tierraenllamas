"""Brazos de primera persona: las mismas manos y mangas de los soldados, en pose de agarre.
BrazoD empuña (el origen es el centro de la empuñadura) y BrazoI sostiene el guardamanos (origen: centro del guardamanos).
   python brazos.py <carpeta de construir_humanos.py> Assets/TEL/Resources/Armas/Brazos.fbx"""
import sys, os, math, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, bpy, bmesh
from mathutils import Matrix, Vector
D, SAL = sys.argv[1], sys.argv[2]
bpy.ops.wm.open_mainfile(filepath=D + '/base_h.blend')
from base_mh import *
c = Cuerpo('male', {'caucasian': .5, 'african': .12, 'asian': .38}, 1.80, musculo=.62, peso=.47); arm = bpy.data.objects['Armature']; c.arm = arm; HU = json.load(open(D + '/huesos_h.json'))
RH = {b.name: np.array(b.head_local) for b in arm.data.bones}; PAD = {b.name: b.parent.name if b.parent else None for b in arm.data.bones}
B = lambda x, y, z: np.array([-x, -z, y], float)     # Unity → Blender (igual que las armas)
un = lambda v: v / np.linalg.norm(v)
def ejes(f, p): f = un(f); p = un(p - f * (p @ f)); return np.stack([f, p, np.cross(f, p)], 1)
def giro(e, a): e = un(e); K = np.array([[0, -e[2], e[1]], [e[2], 0, -e[0]], [-e[1], e[0], 0]]); return np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K
nom, W = c.pesos_np(); idx = {n: i for i, n in enumerate(nom)}; dom = np.array(nom)[W.argmax(1)]
def pesos_de(o):
    P = np.array([v.co for v in o.data.vertices]); w = np.zeros((len(P), len(nom))); g = {x.index: x.name for x in o.vertex_groups}
    for v in o.data.vertices:
        for q in v.groups: w[v.index, idx[g[q.group]]] = q.weight
    return P, w / np.maximum(w.sum(1, keepdims=True), 1e-6)
def brazo(nombre, L, mano_codo, codo_hombro, f, p, flex, pulgar, centro):
    h, a = L + 'Hand', L + 'ForeArm'; f0 = RH[h + 'Middle1'] - RH[h]; lat = RH[h + 'Index1'] - RH[h + 'Pinky1']; p0 = np.cross(lat, f0); p0 = p0 if p0[2] < 0 else -p0; F0 = ejes(f0, p0); F1 = ejes(f, p); RM = F1 @ F0.T
    an0 = un(RH[h] - RH[a]); an1 = un(-mano_codo); RA = ejes(an1, F1[:, 1]) @ ejes(an0, F0[:, 1]).T; ub0 = un(RH[a] - RH[L + 'Arm']); RU = ejes(un(-codo_hombro), F1[:, 1]) @ ejes(ub0, F0[:, 1]).T
    R, T = {}, {}; muneca = np.zeros(3); R[h] = RM; T[h] = muneca; R[a] = RA; T[a] = muneca - RA @ (RH[h] - RH[a]); R[L + 'Arm'] = RU; T[L + 'Arm'] = T[a] - RU @ (RH[a] - RH[L + 'Arm'])
    for d, an in flex.items():
        ab, ang = an[0], an[1:]
        for k in (1, 2, 3):
            n = h + d + str(k); pa = PAD[n]; e = np.cross(F1[:, 0], F1[:, 1]); base = R[pa]; q = giro(e, math.radians(ang[k - 1])) @ (giro(F1[:, 1], math.radians(ab)) if k == 1 else np.eye(3)); R[n] = q @ base; T[n] = T[pa] + R[pa] @ (RH[n] - RH[pa])
    for k in (1, 2, 3): n = h + 'Thumb' + str(k); pa = PAD[n]; R[n] = giro(F1 @ np.array(pulgar[0]), math.radians(pulgar[k])) @ R[pa]; T[n] = T[pa] + R[pa] @ (RH[n] - RH[pa])
    for n in nom:
        if n not in R: q = n; 
    def cadena(n):
        while n not in R: n = PAD[n] if PAD.get(n) else L + 'Arm'
        return n
    M = {n: cadena(n) for n in nom}; org = F1 @ np.array(centro)
    def mover(P, w):
        X = np.zeros_like(P)
        for j, n in enumerate(nom):
            k = w[:, j]
            if k.max() < 1e-4: continue
            m = M[n]; X += k[:, None] * ((P - RH[m]) @ R[m].T + T[m])
        return X - org
    # mano completa (sin aligerar) con la textura de manos
    fa = [q for q in CARAS if q[0] == 'body' and all((h in dom[i]) or (dom[i] == a and np.linalg.norm(c.P[i] - RH[h]) < .085) for i in q[1])]
    us = sorted({i for q in fa for i in q[1]}); mp = {v: k for k, v in enumerate(us)}; X = mover(c.P[us], W[us]); mn, mx = map(np.array, HU['uvmanos'])
    me = bpy.data.meshes.new(nombre + '_mano'); me.from_pydata([tuple(q) for q in X], [], [[mp[i] for i in q[1]] for q in fa]); l = me.uv_layers.new(name='UVMap'); uv = np.array([UV[t] for q in fa for t in q[2]]); l.data.foreach_set('uv', ((uv - mn + .002) / (mx - mn + .004)).astype(np.float32).ravel())
    o1 = bpy.data.objects.new(nombre + '_mano', me); me.materials.append(bpy.data.materials.new('Piel'))
    # manga del uniforme
    top = bpy.data.objects['Wolf3D_Outfit_Top']; P, w = pesos_de(top); br = [idx[n] for n in nom if n.startswith(L) and ('Arm' in n or 'Hand' in n)]; s = w[:, br].sum(1); ok = s > .93; m2 = top.data.copy(); m2.name = nombre + '_manga'; X = mover(P, w); m2.vertices.foreach_set('co', X.astype(np.float32).ravel())
    bm = bmesh.new(); bm.from_mesh(m2); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not ok[v.index]], context='VERTS'); bm.to_mesh(m2); bm.free(); o2 = bpy.data.objects.new(nombre + '_manga', m2); m2.materials.clear(); m2.materials.append(bpy.data.materials.new('Manga'))
    for o in (o1, o2):
        bpy.context.scene.collection.objects.link(o)
        for q in o.data.polygons: q.use_smooth = True
        for at in list(o.data.attributes):
            if at.name in ('mh', 'reposo'): o.data.attributes.remove(at)
    print(nombre, len(o1.data.polygons), len(o2.data.polygons)); return o1, o2
g1 = dict(Index=(-4, 18, 38, 22), Middle=(0, 62, 74, 40), Ring=(2, 66, 76, 42), Pinky=(4, 70, 76, 42))
g2 = dict(Index=(-5, 34, 50, 34), Middle=(0, 38, 54, 36), Ring=(3, 42, 56, 36), Pinky=(7, 48, 56, 36))
obs = brazo('BrazoD', 'Right', B(.13, -.165, -.27), B(.17, -.22, -.28), B(-.10, -.12, 1), B(-1, .08, -.12), g1, ((.25, .95, .30), 48, 16, 24), (.088, .030, 0))
obs += brazo('BrazoI', 'Left', B(-.2, -.21, -.32), B(-.16, -.23, -.3), B(.80, .12, .58), B(-.12, 1, .1), g2, ((1, .1, .2), -14, 10, 14), (.082, .036, 0))
for o in list(bpy.data.objects):
    if o not in obs: bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.wm.save_as_mainfile(filepath=D + '/brazos.blend')
bpy.ops.export_scene.fbx(filepath=SAL, object_types={'MESH'}, axis_forward='-Z', axis_up='Y', bake_space_transform=True, apply_scale_options='FBX_SCALE_ALL', mesh_smooth_type='FACE', path_mode='STRIP', bake_anim=False)
