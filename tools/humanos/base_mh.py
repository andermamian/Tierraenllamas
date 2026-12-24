"""Cuerpo humano anatómico para el juego a partir de los datos libres (CC0) de MakeHuman / MPFB:
malla base, formas por sexo, edad y origen (macro targets), esqueleto y pesos Mixamo, y ojos con textura real.
No usa el programa MakeHuman: solo lee sus archivos de datos.
  MH   = carpeta makehuman/makehuman/data     (github.com/makehumancommunity/makehuman)
  MPFB = carpeta mpfb2/src/mpfb/data          (github.com/makehumancommunity/mpfb2)"""
import os, json, math
import numpy as np
import bpy, bmesh
from mathutils import Vector

MH = os.environ.get('MH_DATA', '/home/claude/makehumancommunity/makehuman/makehuman/data')
MPFB = os.environ.get('MPFB_DATA', '/home/claude/makehumancommunity/mpfb2/src/mpfb/data')

def leer_obj(p):
    vs, uv, caras, grupo = [], [], [], ''
    for l in open(p):
        t = l.split()
        if not t: continue
        if t[0] == 'v': vs.append([float(x) for x in t[1:4]])
        elif t[0] == 'vt': uv.append([float(x) for x in t[1:3]])
        elif t[0] == 'g': grupo = t[1]
        elif t[0] == 'f': caras.append((grupo, [int(x.split('/')[0]) - 1 for x in t[1:]], [int(x.split('/')[1]) - 1 for x in t[1:]] if '/' in t[1] else None))
    return np.array(vs), np.array(uv), caras
def target(nombre, n):
    d = np.zeros((n, 3))
    for l in open(os.path.join(MH, 'targets', nombre + '.target'), errors='ignore'):
        t = l.split()
        if len(t) == 4 and t[0].isdigit(): d[int(t[0])] = [float(x) for x in t[1:]]
    return d

VS, UV, CARAS = leer_obj(os.path.join(MH, '3dobjs/base.obj')); NV = len(VS)
GRUPOS = {}
for g, vi, _ in CARAS: GRUPOS.setdefault(g, set()).update(vi)
def T(n, _c={}):
    if n not in _c: _c[n] = target(n, NV)
    return _c[n]
def macro(sexo, etnia, edad=0.0, musculo=0.5, peso=0.5):
    """etnia: {'caucasian': a, 'african': b, 'asian': c} (suman 1); edad 0 joven … 1 mayor; músculo y peso 0…1"""
    d = np.zeros((NV, 3))
    for ed, we in (('young', 1 - edad), ('old', edad)):
        if we <= 0: continue
        for e, w in etnia.items():
            if w: d += T(f'macrodetails/{e}-{sexo}-{ed}') * w * we
        mus = (('averagemuscle', 1 - abs(musculo - 0.5) * 2), ('maxmuscle', max(0, musculo - 0.5) * 2), ('minmuscle', max(0, 0.5 - musculo) * 2))
        pes = (('averageweight', 1 - abs(peso - 0.5) * 2), ('maxweight', max(0, peso - 0.5) * 2), ('minweight', max(0, 0.5 - peso) * 2))
        for a, wa in mus:
            for b, wb in pes:
                if wa * wb > 0: d += T(f'macrodetails/universal-{sexo}-{ed}-{a}-{b}') * wa * wb * we
    return d
def rasgos(lista):
    """suma de rasgos finos: [('nose/nose-width', 'incr', 0.5), ('eyes/l-…')]; los pares l-/r- se ponen con '*'"""
    d = np.zeros((NV, 3))
    for n, w in lista:
        for q in ((n.replace('*', 'l-'), n.replace('*', 'r-')) if '*' in n else (n,)):
            if os.path.exists(os.path.join(MH, 'targets', q + '.target')): d += T(q) * w
            else: print('falta rasgo', q)
    return d

RIG = json.load(open(os.path.join(MPFB, 'rigs/standard/rig.mixamo.json')))['bones']
PESOS = json.load(open(os.path.join(MPFB, 'rigs/standard/weights.mixamo.json')))['weights']
corto = lambda b: b.replace('mixamorig:', '')
def B(p): return Vector((p[0], -p[2], p[1]))  # MakeHuman (y arriba, mira a +z) → Blender (z arriba, mira a -y)

class Cuerpo:
    def __init__(s, sexo, etnia, alto, extra=(), musculo=0.6, peso=0.45, edad=0.0):
        s.sexo = sexo; s.p0 = VS + macro(sexo, etnia, edad, musculo, peso) + rasgos(extra)
        body = np.array(sorted(GRUPOS['body'])); s.body = body
        y = s.p0[body, 1]; s.esc = alto / (y.max() - y.min()); s.base = y.min(); s.etnia = etnia; s.musculo, s.peso = musculo, peso; s.extra = list(extra)
        s.P = s.mundo(s.p0)
    def mundo(s, p): q = p.copy(); q[:, 1] -= s.base; q *= s.esc; return np.stack([q[:, 0], -q[:, 2], q[:, 1]], 1)  # metros, z arriba
    def variante(s, etnia=None, extra=None, edad=0.0, musculo=None, peso=None):
        """la misma persona con otra cara: devuelve posiciones en metros (para las formas mezclables de la cabeza)"""
        return s.mundo(VS + macro(s.sexo, etnia or s.etnia, edad, s.musculo if musculo is None else musculo, s.peso if peso is None else peso) + rasgos(s.extra + list(extra or [])))
    def pto(s, d):
        if d.get('cube_name'):
            return s.P[sorted(GRUPOS[d['cube_name']])].mean(0)
        return s.P[d['vertex_indices']].mean(0)
    def esqueleto(s):
        a = bpy.data.armatures.new('Armature'); o = bpy.data.objects.new('Armature', a); bpy.context.scene.collection.objects.link(o); s.arm = o
        bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT')
        for n, b in RIG.items():
            e = a.edit_bones.new(corto(n)); e.head = Vector(s.pto(b['head'])); e.tail = Vector(s.pto(b['tail'])); e.roll = b['roll']
            if (e.tail - e.head).length < 0.005: e.tail = e.head + Vector((0, 0, 0.02))
        for n, b in RIG.items():
            if b['parent']: a.edit_bones[corto(n)].parent = a.edit_bones[corto(b['parent'])]
        bpy.ops.object.mode_set(mode='OBJECT'); return o
    def pesos_np(s):
        nom = [corto(k) for k in PESOS]; W = np.zeros((NV, len(nom)), np.float32)
        for j, (k, l) in enumerate(PESOS.items()):
            for i, w in l: W[i, j] = w
        W /= np.maximum(W.sum(1, keepdims=True), 1e-6); return nom, W
    def malla(s, nombre, caras, mat=None, pesos=True, P=None):
        """objeto con las caras dadas (índices de la base), con UV de MakeHuman y pesos; guarda el índice original en 'mh'"""
        P = s.P if P is None else P; us = sorted({i for _, vi, _ in caras for i in vi}); mapa = {v: k for k, v in enumerate(us)}
        me = bpy.data.meshes.new(nombre); me.from_pydata([tuple(P[i]) for i in us], [], [[mapa[i] for i in vi] for _, vi, _ in caras]); 
        if caras[0][2]:
            l = me.uv_layers.new(name='UVMap'); k = 0; co = np.array([UV[t] for _, _, ti in caras for t in ti], np.float32); l.data.foreach_set('uv', co.ravel())
        at = me.attributes.new('mh', 'INT', 'POINT'); at.data.foreach_set('value', us)
        o = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat or bpy.data.materials.new(nombre))
        for p in me.polygons: p.use_smooth = True
        if pesos: s.pesar(o, us)
        return o
    def pesar(s, o, us):
        nom, W = s.pesos_np(); us = np.asarray(us)
        for j, n in enumerate(nom):
            w = W[us, j]; idx = np.nonzero(w > 0.004)[0]
            if not len(idx): continue
            g = o.vertex_groups.new(name=n)
            for i in idx: g.add([int(i)], float(w[i]), 'REPLACE')
        s.vestir(o)
    def vestir(s, o):
        md = o.modifiers.new('Armature', 'ARMATURE'); md.object = s.arm; o.parent = s.arm
    def centro(s, idx): return s.P[list(idx)].mean(0)
