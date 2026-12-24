"""Paso 1: cuerpo, ropa, botas, cabeza, manos y ojos (sin accesorios) de un hombre o una mujer sobre la base de MakeHuman.
   python construir_humanos.py tela h|m carpeta      → simula la ropa (lento) y guarda carpeta/tela_h.blend
   python construir_humanos.py armar h|m carpeta     → arma las piezas con los nombres que usa el juego: carpeta/base_h.blend
   python construir_humanos.py hornear carpeta       → normales, sombras y mapas de posición (los usa texturas.py)"""
import sys, os, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, bpy, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from uniforme import *
MODO = sys.argv[1]
ALTO = 1.80
MEZCLA = {'caucasian': .5, 'african': .12, 'asian': .38}
def cuerpo(g): return Cuerpo('male' if g == 'h' else 'female', MEZCLA, ALTO, musculo=0.62 if g == 'h' else 0.5, peso=0.47)
def limpio(): bpy.ops.wm.read_factory_settings(use_empty=True)
def pos(o): return np.array([o.matrix_world @ v.co for v in o.data.vertices])
def objeto(nombre, V_, F, uv=None, liso=True):
    me = bpy.data.meshes.new(nombre); me.from_pydata([tuple(map(float, p)) for p in V_], [], [tuple(int(i) for i in f) for f in F])
    if uv is not None: l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.array([uv[i] for f in F for i in f], np.float32).ravel())
    for p in me.polygons: p.use_smooth = liso
    o = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(o); return o
def juntar(objs, nombre):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = objs[0]; o.name = o.data.name = nombre; return o
def grupos(o, W, nom):
    for j, n in enumerate(nom):
        idx = np.nonzero(W[:, j] > 0.01)[0]
        if len(idx):
            g = o.vertex_groups.new(name=n)
            for i in idx: g.add([int(i)], float(W[i, j]), 'REPLACE')

# ------------------------------------------------------------------ paso lento: simulación de la ropa
if MODO == 'tela':
    g, D = sys.argv[2], sys.argv[3]; limpio(); c = cuerpo(g); c.esqueleto(); cu = c.malla('cuerpo', [f for f in CARAS if f[0] == 'body'], pesos=False)
    cr = json.load(open(D + '/cortes.json')) if g == 'm' else {}; k = {}
    for pr, col in (('pantalon', 'cuerpo'), ('guerrera', 'cuerpo,pantalon_alta')):
        cs = [CARAS[i] for i in cr[pr]] if g == 'm' else None
        o, a, us, usadas = confeccionar(c, pr, [bpy.data.objects[n] for n in col.split(',')], cs); o.name, a.name = pr, pr + '_alta'
        if g == 'h': ids = {id(f[1]): i for i, f in enumerate(CARAS)}; k[pr] = [ids[id(f[1])] for f in usadas]
    if g == 'h': json.dump(k, open(D + '/cortes.json', 'w'))
    for o in bpy.data.objects: o.modifiers.clear()
    bpy.ops.wm.save_as_mainfile(filepath=D + '/tela_%s.blend' % g); sys.exit()

# ------------------------------------------------------------------ piezas
def bota(c, L, alto_cana, ancho=0.0, alto_z=None):
    """bota por anillos ajustada al pie: suela con tacón, puntera y caña. s: largo (talón → punta), t: ancho"""
    J = lambda b, e='head': c.pto(RIG['mixamorig:' + b][e]); to = J(L + 'Foot'); pt = J(L + 'ToeBase'); d = pt - to; d[2] = 0; d /= np.linalg.norm(d); lat = np.array([-d[1], d[0], 0])
    pie = [i for i in c.body if (c.P[i, 0] > 0) == (L == 'Left') and c.P[i, 2] < 0.05]; S = (c.P[pie] - to) @ d; T_ = (c.P[pie] - to) @ lat; tal, pun = S.min() - 0.006, S.max() + 0.012; largo = pun - tal; tc = (T_.min() + T_.max()) / 2; sem = (T_.max() - T_.min()) / 2 + 0.004
    pi = to + (J(L + 'Leg') - to) * 0; pierna = lambda z: to + (J(L + 'Leg') - to) * ((z - to[2]) / (J(L + 'Leg')[2] - to[2]))
    # (z, atrás, adelante, semiancho en el talón, semiancho en la planta) en fracción del largo
    AN = [(0.000, .010, .985, .74, 1.00), (0.018, .000, 1.0, .78, 1.05), (0.024, .000, 1.0, .78, 1.05), (0.0245, .012, .985, .70, .97), (0.042, .010, .985, .72, .97), (0.058, .012, .955, .72, .93), (0.070, .016, .88, .70, .88), (0.084, .022, .74, .70, .82), (0.100, .030, .62, .70, .76), (0.118, .036, .52, .70, .72), (0.140, .034, .45, .70, .70)]
    n = 26; V_, uv, zz = [], [], []; anillos = []
    def anillo(pts, z, v):
        a = []
        for k, p in enumerate(pts): a.append(len(V_)); V_.append(p); uv.append((k / n, v)); zz.append(z)
        anillos.append(a)
    for z, b, f, wh, wb in AN:
        if ancho and z > .06: g_ = 1 + ancho / .045 * min(1, (z - .06) / .05); wh, wb = wh * g_, wb * g_; b -= .05 * (g_ - 1); f += .05 * (g_ - 1)
        pts = []
        for k in range(n + 1):
            a = 2 * math.pi * k / n; s = 0.5 - 0.5 * math.cos(a); s = 0.5 - 0.5 * math.cos(math.pi * s) * 0.55 - 0.225 * (1 - 2 * s); s = min(1, max(0, 0.5 - 0.5 * math.cos(a)))
            lado = 1 if math.sin(a) >= 0 else -1; fs = b + (f - b) * s
            w = sem * np.interp(fs, [0, .18, .42, .70, 1.0], [wh * .95, wh, (wh * .45 + wb * .45), wb, wb * .9]); perfil = (1 - abs(2 * s - 1) ** 2.6) ** (1 / 2.3); al = 0.012 * np.interp(z, [0, .024, .06], [1, 1, 0]) * np.interp(fs, [.6, 1], [0, 1])
            q = to + d * (tal + largo * fs) + lat * (tc + lado * w * perfil); q[2] = z + al * 0.6 + (0.006 * np.interp(fs, [.28, .34], [0, 1]) * np.interp(fs, [.34, .55], [1, 0]) if z == 0 else 0); pts.append(q)
        anillo(pts, z, z * 1.6)
    for z in [zq for zq in (0.17, 0.205, 0.24, 0.27, 0.31, 0.35, 0.39) if zq < alto_cana - 0.01] + [alto_cana]:
        e = pierna(z); r = np.interp(z, [.15, .2, .27, .33, .39], [.047, .048, .050, .064, .070]) + ancho; pts = []
        for k in range(n + 1): a = 2 * math.pi * k / n; pts.append(np.array([*(e + d * (-math.cos(a) * r * 1.08 - 0.004) + lat * math.sin(a) * r)[:2], z]))
        anillo(pts, z, z * 1.6)
    z = zz[-1]; e = V_[anillos[-1][0]]; cen = sum(V_[i] for i in anillos[-1]) / (n + 1); anillo([cen + (V_[i] - cen) * 0.86 for i in anillos[-1]], z, z * 1.6 + .02); anillo([cen + (V_[i] - cen) * 0.8 - np.array([0, 0, .05]) for i in anillos[-2]], z, z * 1.6 + .03)
    F = [(a[k], a[k + 1], b[k + 1], b[k]) for a, b in zip(anillos, anillos[1:]) for k in range(n)]
    k0 = anillos[0]; F += [(k0[i], k0[n - i], k0[n - i - 1], k0[i + 1]) for i in range(0, n // 2 - 1)]   # planta
    if L == 'Left': F = [f for f in F]
    o = objeto('bota_' + L, V_, F, uv); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    P = np.array(V_); nom = [L + 'Leg', L + 'Foot', L + 'ToeBase']; W = np.zeros((len(P), 3)); s = ((P - to) @ d - tal) / largo; W[:, 0] = np.clip((P[:, 2] - 0.095) / 0.07, 0, 1); W[:, 2] = np.clip((s - 0.68) / 0.14, 0, 1) * (1 - W[:, 0]); W[:, 1] = 1 - W[:, 0] - W[:, 2]; grupos(o, W, nom)
    return o, (to, d, lat, tal, largo, tc)
def cordones(c, L, marco, obj):
    """cordones de la bota: tiras cortas cruzadas sobre el empeine"""
    to, d, lat, tal, largo, tc = marco; bvh = BVHTree.FromObject(obj, bpy.context.evaluated_depsgraph_get()); V_, F, uv = [], [], []
    for k in range(7):
        z = 0.085 + k * 0.022; pl = []
        for t in (-0.021, -0.007, 0.007, 0.021):
            o0 = to + d * 0.4 + lat * (tc * max(0, 1 - z / .15) + t); o0[2] = z + (0.007 if (t > 0) == (k % 2 == 0) else 0); h = bvh.ray_cast(Vector(o0), Vector(-d)); 
            if h[0] is None: break
            pl.append((np.array(h[0]), np.array(h[1])))
        if len(pl) < 4: continue
        b0 = len(V_)
        for q, nn in pl: V_ += [q + nn * 0.0005 - np.array([0, 0, .004]), q + nn * 0.005, q + nn * 0.0005 + np.array([0, 0, .004])]; uv += [(.93, .985)] * 3
        for i in range(3): a = b0 + i * 3; F += [(a, a + 3, a + 4, a + 1), (a + 1, a + 4, a + 5, a + 2)]
    if not V_: return None
    o = objeto('cord_' + L, V_, F, uv); P = np.array(V_); w = np.clip((P[:, 2] - 0.095) / 0.07, 0, 1); grupos(o, np.stack([w, 1 - w], 1), [L + 'Leg', L + 'Foot']); return o
def parche(bvh, dirs, origen, U, V_eje, w, h, alto, uv0, uv1, nu=5, nv=5, bisel=0.12):
    """bolsillo o tapa que copia la forma de la prenda: rejilla proyectada sobre la tela y levantada 'alto' metros"""
    V_, uv, F = [], [], []
    for j in range(nv + 1):
        for i in range(nu + 1):
            sua = lambda i_, n_: 0 if i_ == 0 else 1 if i_ == n_ else .035 + (i_ - 1) / (n_ - 2) * .93
            a, b = sua(i, nu), sua(j, nv); q = origen + U * (a - .5) * w + V_eje * (b - .5) * h; hit = bvh.ray_cast(Vector(q + dirs * 0.4), Vector(-dirs), 0.8)
            if hit[0] is None: hit = bvh.find_nearest(Vector(q))
            nn = np.array(hit[1]); borde = min(a, 1 - a, b, 1 - b) <= 1e-9; V_.append(np.array(hit[0]) + (nn * 0.6 + dirs * 0.4) * (alto if not borde else -0.001)); uv.append((uv0[0] + (uv1[0] - uv0[0]) * a, uv0[1] + (uv1[1] - uv0[1]) * b))
    for j in range(nv):
        for i in range(nu): a = j * (nu + 1) + i; F.append((a, a + 1, a + nu + 2, a + nu + 1))
    o = objeto('parche', V_, F, uv); bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update()
    if sum((f.normal.dot(Vector(dirs)) for f in bm.faces)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(o.data); bm.free(); return o
def heredar(o, prenda):
    """pesos del esqueleto tomados del punto más cercano de la prenda"""
    P, Q = pos(prenda), pos(o); from_ = [g.name for g in prenda.vertex_groups]; W = np.zeros((len(P), len(from_)))
    for v in prenda.data.vertices:
        for g in v.groups: W[v.index, g.group] = g.weight
    from scipy.spatial import cKDTree
    d, i = cKDTree(P).query(Q, k=3); w = 1 / (d + 1e-4); w /= w.sum(1, keepdims=True); grupos(o, (W[i] * w[..., None]).sum(1), from_)
def lazos(o, filtro):
    """borde abierto de la malla, en orden"""
    bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); ab = [e for e in bm.edges if e.is_boundary and all(filtro(v.co) for v in e.verts)]; sig = {}
    for e in ab: a, b = e.verts[0].index, e.verts[1].index; sig.setdefault(a, []).append(b); sig.setdefault(b, []).append(a)
    ini = min(sig, key=lambda i: (bm.verts[i].co.y, abs(bm.verts[i].co.x))); r = [ini]; ant = None
    while True:
        s = [x for x in sig[r[-1]] if x != ant]
        if not s or s[0] == ini: break
        ant = r[-1]; r.append(s[0])
        if len(r) > 500: break
    P = [np.array(bm.verts[i].co) for i in r]; bm.free(); return P
if MODO == 'armar':
    g, D = sys.argv[2], sys.argv[3]; limpio(); c = cuerpo(g); arm = c.esqueleto(); J = lambda b, e='head': c.pto(RIG['mixamorig:' + b][e]); esc = ALTO / 1.74
    with bpy.data.libraries.load(D + '/tela_%s.blend' % g) as (de, a): a.objects = [n for n in de.objects if n in ('pantalon', 'guerrera')]
    prendas = {}
    for o in a.objects: bpy.context.scene.collection.objects.link(o); prendas[o.name] = o
    for n, o in prendas.items(): c.pesar(o, [x.value for x in o.data.attributes['mh'].data]); o.data.materials.clear()
    # arrugas demasiado hundidas en la malla liviana (pecho, bocapierna): se alisan; el detalle fino queda en el mapa de relieve
    for n, o in prendas.items():
        bm = bmesh.new(); bm.from_mesh(o.data); zz = J('Spine2')[2]
        if n == 'pantalon': vs_ = [v for v in bm.verts if v.co.z < 0.36 * esc and not v.is_boundary]; it = 5
        else: vs_ = [v for v in bm.verts if v.co.y < 0.02 and zz - .22 < v.co.z < zz + .07 and abs(v.co.x) < .2 and not v.is_boundary]; it = 14 if g == 'm' else 3
        for _ in range(it): bmesh.ops.smooth_vert(bm, verts=vs_, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
        if n == 'guerrera' and g == 'm':
            bm.normal_update()
            for v in vs_: v.co += v.normal * 0.006
        if n == 'pantalon':
            for v in vs_:
                L = 'Left' if v.co.x > 0 else 'Right'; a_, b_ = J(L + 'Leg'), J(L + 'Foot'); e_ = a_ + (b_ - a_) * ((v.co.z - a_[2]) / (b_[2] - a_[2])); w_ = np.array(v.co[:2]) - e_[:2]; q_ = np.linalg.norm(w_); mi = .063 * esc * np.clip((.31 * esc - v.co.z) / (.05 * esc), 0, 1)
                if q_ < mi: v.co.x, v.co.y = e_[:2] + w_ / q_ * mi
        bm.to_mesh(o.data); bm.free()
    dg = bpy.context.evaluated_depsgraph_get(); RV = 0.12
    # ---- guerrera: cuello, bolsillos del pecho con tapa, tapeta y botones
    gu = prendas['guerrera']; bv = BVHTree.FromObject(gu, dg); ex = []; zn = J('Neck')[2]
    lz = lazos(gu, lambda p: p.z > zn - 0.08 and abs(p.x) < 0.14); cen = sum(lz) / len(lz); n = len(lz); m = 30
    L_ = np.array(lz + [lz[0]]); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(L_, axis=0), axis=1))]); t = np.linspace(0.012, s[-1] - 0.012, m); lin = np.stack([np.interp(t, s, L_[:, k]) for k in range(3)], 1)
    for _ in range(6): lin[1:-1] = lin[1:-1] * .4 + (lin[:-2] + lin[2:]) * .3
    V_, uv = [], []; pr = []
    for i, p in enumerate(lin):
        r = p - cen; r[2] = 0; r /= max(np.linalg.norm(r), 1e-6); pu = abs(i / (m - 1) * 2 - 1); pico = max(0, (pu - 0.82) / 0.18); up = np.array([0, 0, 1.])
        pr = [p - r * 0.003 - up * .012, p - r * 0.002 + up * 0.018, p - r * 0.003 + up * 0.034, p + r * 0.004 + up * 0.037, p + r * 0.014 + up * (0.022 - .006 * pico), p + r * (0.021 + .004 * pico) + up * (-0.002 - 0.022 * pico), p + r * (0.0195 + .004 * pico) + up * (-0.003 - 0.022 * pico), p + r * 0.010 + up * 0.012]
        for k, q in enumerate(pr): V_.append(q); uv.append((0.01 + 0.46 * i / (m - 1), 0.005 + 0.105 * k / 7))
    F = [(i * 8 + k, i * 8 + k + 1, i * 8 + k + 9, i * 8 + k + 8) for i in range(m - 1) for k in range(7)]
    co = objeto('cuello', V_, F, uv); bm = bmesh.new(); bm.from_mesh(co.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ff = min(bm.faces, key=lambda f: -(f.calc_center_median() - Vector(cen)).to_2d().length)
    if ff.normal.dot(ff.calc_center_median() - Vector(cen)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(co.data); bm.free(); ex.append(co)
    zb = J('Spine2')[2] - 0.025
    for sx in (-1, 1):
        dr = np.array([sx * 0.25, -1, 0.05]); dr /= np.linalg.norm(dr); U = np.array([1., sx * .25, 0]); VV = np.array([0, 0, 1.]); o0 = np.array([sx * 0.092, -0.1, zb])
        u0 = 0.49 if sx < 0 else 0.62
        ex += [parche(bv, dr, o0, U, VV, .125, .15, .008, (u0, .005), (u0 + .12, .075)), parche(bv, dr, o0 + VV * .058, U, VV, .135, .058, .0135, (u0, .08), (u0 + .12, .112), 5, 3)]
    for k in range(6):   # botones de la tapeta
        h = bv.ray_cast(Vector((0, -0.6, zn - 0.075 - k * 0.075)), Vector((0, 1, 0)))
        if h[0] is None: continue
        q, nn = np.array(h[0]), np.array(h[1]); U = np.array([1., 0, 0]); W2 = np.cross(nn, U); V_ = [q + nn * .004] + [q + (U * math.cos(a) + W2 * math.sin(a)) * .0065 + nn * .003 for a in np.linspace(0, 2 * math.pi, 9)[:-1]]; b = objeto('boton', V_, [(0, 1 + i, 1 + (i + 1) % 8) for i in range(8)], [(.985, .03)] * 9)
        if b.data.polygons[0].normal.dot(Vector(nn)) < 0: b.data.flip_normals()
        ex.append(b)
    ex = [e for e in ex if e]; [heredar(e, gu) for e in ex]; gu = juntar([gu] + ex, 'Wolf3D_Outfit_Top')
    # ---- pantalón: bolsillos de carga a los lados del muslo
    pa = prendas['pantalon']; bv = BVHTree.FromObject(pa, dg); ex = []; zk = (J('LeftUpLeg')[2] + J('LeftLeg')[2]) / 2 - 0.02
    for sx, u0 in ((-1, .02), (1, .30)):
        e = J(('Left' if sx > 0 else 'Right') + 'UpLeg'); k_ = J(('Left' if sx > 0 else 'Right') + 'Leg'); q = e + (k_ - e) * ((zk - e[2]) / (k_[2] - e[2])); dr = np.array([sx, -.12, 0.]); dr /= np.linalg.norm(dr); U = np.array([-dr[1], dr[0], 0]); VV = (e - k_) / np.linalg.norm(e - k_)
        ex += [parche(bv, dr, q, U, VV, .15, .19, .015, (u0, .005), (u0 + .2, .075), 6, 6), parche(bv, dr, q + VV * .085, U, VV, .158, .06, .021, (u0, .08), (u0 + .2, .112), 6, 3)]
    ex = [e for e in ex if e]; [heredar(e, pa) for e in ex]; pa = juntar([pa] + ex, 'Wolf3D_Outfit_Bottom')
    # ---- botas (cuero, con cordones) y pantaneras
    bs = []
    for L in ('Left', 'Right'): b, mc = bota(c, L, 0.245); k = cordones(c, L, mc, b); bs += [b] + ([k] if k else [])
    juntar(bs, 'Wolf3D_Outfit_Footwear'); juntar([bota(c, L, 0.39, .021)[0] for L in ('Left', 'Right')], 'acc_botas_caucho')
    # ---- cabeza y manos: piel
    nom, W = c.pesos_np(); dom = np.array(nom)[W.argmax(1)]; zc = zn - 0.055
    def esta(f, pred): return f[0] == 'body' and pred(f)
    isla = lambda f: min(UV[t][0] for t in f[2]) > 0.60 and min(UV[t][1] for t in f[2]) > 0.13
    # interior de la boca y de los ojos: fuera (no se ven). El cuello está en la isla del torso: va en su propia franja, abajo
    def cab(f): return isla(f) and all(dom[i] in ('Head', 'Neck') for i in f[1])
    interior = set(); bo = [f for f in CARAS if f[0] == 'body']
    def cue(f): return not isla(f) and all((dom[i] in ('Neck', 'Head') or dom[i] in ('Spine2', 'LeftShoulder', 'RightShoulder')) and c.P[i, 2] > zc - .02 and abs(c.P[i, 0]) < 0.115 for i in f[1]) and np.mean([c.P[i, 2] for i in f[1]]) < J('Head')[2] + 0.02 and np.linalg.norm(np.mean([c.P[i, :2] for i in f[1]], 0) - J('Neck')[:2]) > 0.035
    fc, fn = [f for f in CARAS if esta(f, cab)], [f for f in CARAS if esta(f, cue)]
    he = c.malla('Wolf3D_Head', fc + fn); q = np.array([UV[t] for f in fc for t in f[2]]); print('cuello', len(fn)); print('UV cabeza', q.min(0), q.max(0))
    CU = json.load(open(D + '/uvcab.json')) if g == 'm' else [*map(float, q.min(0) - .004), *map(float, q.max(0) + .004)]
    if g == 'h': json.dump(CU, open(D + '/uvcab.json', 'w'))
    # boca cerrada: los labios se juntan en la línea del medio (la base la trae entreabierta)
    bm = bmesh.new(); bm.from_mesh(he.data); ez_ = c.P[sorted(GRUPOS['helper-l-eye'])].mean(0)[2]; bl = [v for v in bm.verts if v.is_boundary and abs(v.co.x) < .04 and ez_ - .10 < v.co.z < ez_ - .055 and v.co.y < J('Head')[1] - .03]; print('labios', len(bl)); nz = {}
    for v in bl: ce_ = [w.co.z for w in bl if abs(w.co.x - v.co.x) < .004]; nz[v] = (min(ce_) + max(ce_)) / 2 * .92 + v.co.z * .08
    mv = {v: z_ - v.co.z for v, z_ in nz.items()}
    for v, d_ in mv.items():
        for e_ in v.link_edges:
            w = e_.other_vert(v)
            if w not in mv: w.co.z += d_ * .3
    for v, d_ in mv.items(): v.co.z += d_
    bm.to_mesh(he.data); bm.free()
    uv = np.stack([(q[:, 0] - CU[0]) / (CU[2] - CU[0]), 0.13 + 0.87 * (q[:, 1] - CU[1]) / (CU[3] - CU[1])], 1)
    uc = []
    for f in fn:
        P_ = c.P[f[1]] - J('Neck'); an = np.arctan2(P_[:, 0], P_[:, 1]) / (2 * math.pi) + .5; an = np.where((an.max() - an.min() > .5) & (an < .5), an + 1, an); uc += [(.02 + .9 * a, .004 + .11 * np.clip((p[2] + .1) / .22, 0, 1)) for a, p in zip(an, P_)]
    uv = np.concatenate([uv, np.array(uc).reshape(-1, 2)]); he.data.uv_layers[0].data.foreach_set('uv', uv.astype(np.float32).ravel())
    ha, hb = {}, {}
    def man(f):
        for L in ('Left', 'Right'):
            if all((L + 'Hand') in dom[i] or (dom[i] == L + 'ForeArm' and np.linalg.norm(c.P[i] - J(L + 'Hand')) < 0.085) for i in f[1]): return True
        return False
    mf = [f for f in CARAS if esta(f, man)]; ma = c.malla('Wolf3D_Body', mf); q = np.array([UV[t] for f in mf for t in f[2]]); mn, mx = q.min(0) , q.max(0); print('UV manos', mn, mx)
    ma.data.uv_layers[0].data.foreach_set('uv', ((q - mn + .002) / (mx - mn + .004)).astype(np.float32).ravel())
    bpy.ops.object.select_all(action='DESELECT'); ma.select_set(True); bpy.context.view_layer.objects.active = ma; md = ma.modifiers.new('d', 'DECIMATE'); md.ratio = 0.30; bpy.ops.object.modifier_move_to_index(modifier='d', index=0); bpy.ops.object.modifier_apply(modifier='d')
    # camiseta bajo el cuello
    def cami(f): return all(c.P[i, 2] > zn - 0.2 and c.P[i, 2] < zn - 0.012 + 0.03 * np.clip((c.P[i, 1] + .05) / .1, 0, 1) and abs(c.P[i, 0]) < 0.12 and 'Arm' not in dom[i] for i in f[1])
    ct = c.malla('acc_camiseta', [f for f in CARAS if esta(f, cami)]); me = ct.data; me.calc_loop_triangles(); nn = [v.normal.copy() for v in me.vertices]
    for v, k in zip(me.vertices, nn): v.co += k * 0.0035
    # ojos: media esfera con el iris al frente (la textura va proyectada de frente)
    for L, gr in (('Left', 'helper-l-eye'), ('Right', 'helper-r-eye')):
        q = c.P[sorted(GRUPOS[gr])]; ce = (q.min(0) + q.max(0)) / 2; r = (q.max(0) - q.min(0)).max() / 2; V_, uv, F = [], [], []; nr, na = 7, 16
        for i in range(nr + 1):
            fi = i / nr * math.radians(95)
            for k in range(na): a = 2 * math.pi * k / na; ab = r * (1 + 0.045 * max(0, 1 - (fi / 0.42) ** 2)); V_.append(ce + np.array([math.sin(fi) * math.cos(a), -math.cos(fi), math.sin(fi) * math.sin(a)]) * ab); uv.append((.5 + math.sin(min(fi, 1.57)) * math.cos(a) * .49, .5 + math.sin(min(fi, 1.57)) * math.sin(a) * .49))
        F = [(i * na + k, i * na + (k + 1) % na, (i + 1) * na + (k + 1) % na, (i + 1) * na + k) for i in range(nr) for k in range(na)]
        o = objeto('Eye' + L, V_, F, uv); o['centro'] = ce.tolist(); o['radio'] = float(r); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if sum((f.normal.dot(f.calc_center_median() - Vector(ce)) for f in bm.faces)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.to_mesh(o.data); bm.free(); grupos(o, np.ones((len(o.data.vertices), 1)), ['Head'])
    # ---- caras distintas: formas mezclables (origen, edad, nariz, mandíbula, gordura) relativas al cuello
    E = MEZCLA; FO = {
        'afro': dict(etnia={'caucasian': .1, 'african': .85, 'asian': .05}), 'indigena': dict(etnia={'caucasian': .1, 'african': 0, 'asian': .9}), 'europeo': dict(etnia={'caucasian': .95, 'african': 0, 'asian': .05}),
        'mayor': dict(edad=.6), 'lleno': dict(peso=.85), 'flaco': dict(peso=.12),
        'nariz': dict(extra=[('nose/nose-scale-vert-incr', .5), ('nose/nose-hump-incr', .8), ('nose/nose-scale-horiz-incr', .35)]), 'mandibula': dict(extra=[('chin/chin-width-incr', .8), ('chin/chin-height-incr', .4), ('chin/chin-bones-incr', .7)])}
    base = c.P; j = J('Head'); f = np.clip((base[:, 2] - (j[2] - 0.05)) / 0.05, 0, 1)[:, None]; f = f * f * (3 - 2 * f); FORMAS = {}
    idn = sorted({i for i in c.body if abs(base[i, 2] - j[2]) < .03 and abs(base[i, 0]) < .09})
    for n_, kw in FO.items():
        Q = c.variante(**kw); d = Q - base; d -= d[idn].mean(0); FORMAS[n_] = (d * f).astype(np.float32)
    np.savez_compressed(D + '/formas_%s.npz' % g, ojoI=np.array(sorted(GRUPOS['helper-l-eye'])), ojoD=np.array(sorted(GRUPOS['helper-r-eye'])), **FORMAS)
    for o in bpy.data.objects:
        if o.type != 'MESH': continue
        if o.name not in ('Wolf3D_Head', 'Wolf3D_Body', 'acc_camiseta'):
            for md in list(o.modifiers): o.modifiers.remove(md)
            c.vestir(o)
        o.data.materials.clear(); o.data.materials.append(bpy.data.materials.new(o.name))
        for at in list(o.data.attributes):
            if at.name == 'mh' and not o.name.startswith(('Wolf3D_Head',)): o.data.attributes.remove(at)
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm, faces=[f_ for f_ in bm.faces if len(f_.verts) > 3]); bm.to_mesh(o.data); bm.free(); print(o.name, len(o.data.polygons))
    J_ = {b.name: [list(b.head_local), list(b.tail_local)] for b in arm.data.bones}; J_['uvmanos'] = [list(map(float, mn)), list(map(float, mx))]; J_['uvcab'] = CU
    for L in ('Left', 'Right'):
        o = bpy.data.objects['Eye' + L]; ce, r_ = list(o['centro']), o['radio']; J_['ojo' + L] = [ce, r_]; bm = bmesh.new(); bm.from_mesh(bpy.data.objects['Wolf3D_Head'].data); J_['parpado' + L] = [list(v.co) for v in bm.verts if v.is_boundary and (v.co - Vector(ce)).length < r_ * 1.6]; bm.free(); print('párpado', len(J_['parpado' + L]))
    json.dump(J_, open(D + '/huesos_%s.json' % g, 'w'))
    bpy.ops.wm.save_as_mainfile(filepath=D + '/base_%s.blend' % g)

# ------------------------------------------------------------------ hornear: normales y sombras de la tela detallada, sombras de la cara y mapas de posición
def rasterizar(o, N, attr=None):
    """posición (o el atributo dado) de cada texel de la textura; NaN donde no hay malla"""
    me = o.data; uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2) * N; A = pos(o) if attr is None else attr
    out = np.full((N, N, A.shape[1]), np.nan, np.float32)
    for p in me.polygons:
        L = list(p.loop_indices); T3 = uv[L]; a, b, c_ = T3; X = A[[me.loops[i].vertex_index for i in L]]; den = (b[1] - c_[1]) * (a[0] - c_[0]) + (c_[0] - b[0]) * (a[1] - c_[1])
        if abs(den) < 1e-9: continue
        x0, y0 = np.maximum(np.floor(T3.min(0)).astype(int), 0); x1, y1 = np.minimum(np.ceil(T3.max(0)).astype(int), N - 1); xx, yy = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5)
        w0 = ((b[1] - c_[1]) * (xx - c_[0]) + (c_[0] - b[0]) * (yy - c_[1])) / den; w1 = ((c_[1] - a[1]) * (xx - c_[0]) + (a[0] - c_[0]) * (yy - c_[1])) / den; w2 = 1 - w0 - w1; ok = (w0 > -.02) & (w1 > -.02) & (w2 > -.02)
        if ok.any(): out[yy[ok].astype(int), xx[ok].astype(int)] = (w0[ok, None] * X[0] + w1[ok, None] * X[1] + w2[ok, None] * X[2])
    return out
if MODO == 'hornear':
    D = sys.argv[2]; limpio()
    with bpy.data.libraries.load(D + '/base_h.blend') as (de, a): a.objects = [n for n in de.objects if n.startswith('Wolf3D')]
    with bpy.data.libraries.load(D + '/tela_h.blend') as (de, a2): a2.objects = ['pantalon_alta', 'guerrera_alta']
    for o in list(a.objects) + list(a2.objects): bpy.context.scene.collection.objects.link(o); o.hide_render = False
    O = bpy.data.objects; sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; bpy.context.view_layer.update()
    def quemar(o, tipo, N, fuente=None, muestras=1, ocultar=()):
        im = bpy.data.images.new('q', N, N, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; m = o.data.materials[0]; m.use_nodes = True; nt = m.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.nodes.active = t
        for x in O: x.hide_render = x not in (o, fuente) and x.name in ocultar
        bpy.ops.object.select_all(action='DESELECT'); (fuente.select_set(True) if fuente else None); o.select_set(True); bpy.context.view_layer.objects.active = o; sc.cycles.samples = muestras
        kw = dict(type=tipo, margin=12, use_clear=True)
        if fuente: kw.update(use_selected_to_active=True, cage_extrusion=0.012, max_ray_distance=0.03)
        bpy.ops.object.bake(**kw); q = np.zeros(N * N * 4, np.float32); im.pixels.foreach_get(q); bpy.data.images.remove(im); nt.nodes.remove(t); return q.reshape(N, N, 4)[..., :3]
    todo = [o.name for o in O]; R_ = {}
    for n_, alta, N in (('Wolf3D_Outfit_Top', 'guerrera_alta', 1024), ('Wolf3D_Outfit_Bottom', 'pantalon_alta', 1024)):
        R_[n_ + '_n'] = quemar(O[n_], 'NORMAL', N, O[alta], 1, [x for x in todo if x not in (n_, alta)])
        R_[n_ + '_ao'] = quemar(O[alta] if 0 else O[n_], 'AO', N, O[alta], 48, [x for x in todo if x not in (n_, alta, 'Wolf3D_Head', 'Wolf3D_Body')])[..., 0]
    R_['Wolf3D_Head_ao'] = quemar(O['Wolf3D_Head'], 'AO', 1024, None, 64, [x for x in todo if x != 'Wolf3D_Head'])[..., 0]
    R_['Wolf3D_Body_ao'] = quemar(O['Wolf3D_Body'], 'AO', 512, None, 48, [x for x in todo if x != 'Wolf3D_Body'])[..., 0]
    R_['Wolf3D_Outfit_Footwear_ao'] = quemar(O['Wolf3D_Outfit_Footwear'], 'AO', 512, None, 48, [x for x in todo if x != 'Wolf3D_Outfit_Footwear'])[..., 0]
    for n_, N in (('Wolf3D_Outfit_Top', 1024), ('Wolf3D_Outfit_Bottom', 1024), ('Wolf3D_Head', 1024), ('Wolf3D_Body', 512), ('Wolf3D_Outfit_Footwear', 512)):
        o = O[n_]; R_[n_ + '_p'] = rasterizar(o, N); nn = np.array([(o.matrix_world.to_3x3() @ v.normal) for v in o.data.vertices]); R_[n_ + '_nn'] = rasterizar(o, N, nn)
        if 'reposo' in o.data.attributes:
            at = np.array([x.vector for x in o.data.attributes['reposo'].data]); P_ = pos(o); at[np.abs(at).sum(1) == 0] = P_[np.abs(at).sum(1) == 0]; R_[n_ + '_r'] = rasterizar(o, N, at)
    np.savez_compressed(D + '/horneado.npz', **R_); print('horneado', list(R_))
