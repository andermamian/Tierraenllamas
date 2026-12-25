"""Paso 2 de la fauna (Blender 4.x): aligera la talla, le pone ojos, cascos, cuernos, crines, picos y plumas, la envuelve en su
esqueleto, desdobla la textura y exporta <Especie>.fbx con dos niveles de detalle. Uso: blender -b -P armar.py -- <temporal> <salida> [especies…]"""
import bpy, bmesh, numpy as np, json, sys, os, math, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
TMP, OUT = argv[0], argv[1]; os.makedirs(OUT, exist_ok=True); B = lambda p: Vector((-p[0], -p[2], p[1]))
CUERPO, OJO, CUERNO, CASCO, CRIN, NARIZ, PICO, CRESTA, ZANCA, COLA, ALA = range(11); V = np.array

class Piezas:
    def __init__(s): s.v = []; s.f = []; s.parte = []; s.aux = []; s.hueso = []; s.mat = []
    def tubo(s, pts, radios, parte, hueso, lados=6, plano=1.0, ref=(1, 0, 0), t0=0, t1=1, tapa=True):
        """tubo que sigue unos puntos; plano<1 lo aplasta; hueso: nombre o función(punto, t)"""
        P = [V(p, float) for p in pts]; n = len(P); base = len(s.v); up = V(ref, float)
        for i, p in enumerate(P):
            d = P[min(i + 1, n - 1)] - P[max(i - 1, 0)]; d /= max(1e-9, np.linalg.norm(d)); a = up - d * (up @ d); a = a / np.linalg.norm(a) if np.linalg.norm(a) > 1e-4 else V([0, 0, 1.]); b = np.cross(d, a); t = t0 + (t1 - t0) * i / max(1, n - 1)
            for k in range(lados): g = 2 * math.pi * k / lados; q = p + (a * math.cos(g) + b * math.sin(g) * plano) * radios[i]; s.v.append(q); s.aux.append((t, math.cos(g))); s.hueso.append(hueso(q, t) if callable(hueso) else hueso)
        for i in range(n - 1):
            for k in range(lados): k2 = (k + 1) % lados; s.cara([base + i * lados + k, base + i * lados + k2, base + (i + 1) * lados + k2, base + (i + 1) * lados + k], parte)
        if tapa: s.cara([base + k for k in range(lados)][::-1], parte); s.cara([base + (n - 1) * lados + k for k in range(lados)], parte)
    def cara(s, f, parte): s.f.append(f); s.parte.append(parte); s.mat.append(1 if parte in (OJO, NARIZ) else 0)
    def bola(s, c, r, parte, hueso, esc=(1, 1, 1), n=10, m=7):
        base = len(s.v)
        for i in range(m + 1):
            for k in range(n): a = math.pi * i / m; g = 2 * math.pi * k / n; s.v.append(V(c, float) + V([math.sin(a) * math.cos(g) * esc[0], math.cos(a) * esc[1], math.sin(a) * math.sin(g) * esc[2]]) * r); s.aux.append((i / m, 0)); s.hueso.append(hueso)
        for i in range(m):
            for k in range(n): k2 = (k + 1) % n; s.cara([base + i * n + k, base + i * n + k2, base + (i + 1) * n + k2, base + (i + 1) * n + k], parte)
    def hoja(s, p, d, lat, l, w, parte, hueso, punta=.75, comba=.06, t0=0.):
        """pluma: lámina con raquis, más ancha hacia la punta; se ve por los dos lados"""
        d = V(d, float) / np.linalg.norm(d); lat = V(lat, float); lat -= d * (lat @ d); lat /= np.linalg.norm(lat); nor = np.cross(d, lat); perf = [(0, .28), (.25, .72), (.55, 1.), (.82, .92), (.95, .55), (1, .12)]
        for cara in (1, -1):
            base = len(s.v)
            for t, a in perf:
                c = V(p, float) + d * l * t - nor * (abs(comba) * l * t * t) * np.sign(comba) + nor * cara * .0006
                for e in (-1, 0, 1): s.v.append(c + lat * e * w * a * .5 + nor * (.10 * w * (1 - abs(e)))); s.aux.append((t0 + (1 - t0) * t, e * .999)); s.hueso.append(hueso(c, t) if callable(hueso) else hueso)
            for i in range(len(perf) - 1):
                for e in (0, 1): q = [base + i * 3 + e, base + i * 3 + e + 1, base + (i + 1) * 3 + e + 1, base + (i + 1) * 3 + e]; s.cara(q if cara == 1 else q[::-1], parte)

def duras(E, S, R):   # S: función que saca un punto a la superficie del cuerpo
    P = Piezas(); H = {h['n']: h for h in E['huesos']}; esp = E['nombre']
    for d in E['duras']:
        t = d['tipo']; dos = (('D', 1), ('I', -1))
        if t == 'ojo':
            for _, x in dos: P.bola((d['p'][0] * x, d['p'][1], d['p'][2]), d['r'], OJO, 'cabeza')
        elif t == 'nariz': P.bola(d['p'], d['r'], NARIZ, 'cabeza', (1, .85, .85))
        elif t == 'cuerno':
            for _, x in dos: q = [(a * x, b, c) for a, b, c in d['pts']]; q = suave(q, 7); P.tubo(q, [d['r'] * (1 - .93 * (i / 6) ** 1.3) for i in range(7)], CUERNO, 'cabeza', 8)
        elif t == 'pezuna':
            r = d['r']
            for l, x in dos:
                c = V(d['p'], float); c[0] *= x; ped = [(-.5, .52), (.5, .52)] if d['hendida'] else [(0, 1)]
                for dx, an in ped:
                    base = len(P.v); n = 14
                    for y, k, dz in ((0, 1.10, .16), (.35, 1.05, .10), (1.25, .90, -.16)):
                        for i in range(n): g = 2 * math.pi * i / n; P.v.append(c + V([(dx * 1.02 + math.cos(g) * an) * r * k, y * r, (math.sin(g) * 1.22 + dz) * r * k])); P.aux.append((y / 1.25, 0)); P.hueso.append(d['hueso'] + l + '4')
                    for j in range(2):
                        for i in range(n): i2 = (i + 1) % n; P.cara([base + j * n + i, base + (j + 1) * n + i, base + (j + 1) * n + i2, base + j * n + i2], CASCO)
                    P.cara([base + i for i in range(n)], CASCO); P.cara([base + 2 * n + i for i in range(n)][::-1], CASCO)
        elif t == 'mechon':
            a, b = V(d['a']), V(d['b']); L = np.linalg.norm(b - a); cola = d['hueso'].startswith('cola')
            for i in range(d['n']):
                g = R.random() * 6.28; o = V([math.cos(g), 0, math.sin(g)]) * d['r'] * math.sqrt(R.random()); l = R.uniform(.72, 1.05); pts = []
                for k in range(5): u = k / 4; pts.append(a + (b - a) * u * l + o * (.45 + 1.1 * math.sin(math.pi * min(1, u * .85))) * (1 if cola else .5) + V([R.uniform(-1, 1), 0, R.uniform(-1, 1)]) * L * .02 * u)
                r = d['r'] * (.40 if d['n'] > 12 else .5); hu = (lambda q, t: 'cola1' if t < .3 else 'cola2' if t < .65 else 'cola3') if d['hueso'] == 'cola' else d['hueso']; P.tubo(pts, [r * .6, r, r * .95, r * .6, r * .08], CRIN, hu, 5, .55, (math.cos(g), 0, math.sin(g)))
        elif t == 'crin':
            pts = suave(d['pts'], 24); g = 'cabeza cuello2 cuello1'.split()
            for i, p in enumerate(pts):
                u = i / 23
                for lado, amp in ((1, 1.0), (1, .8), (-1, .35)):
                    l = d['largo'] * R.uniform(.75, 1.15) * amp * (1 - .35 * abs(u - .45)); w = (.052 + .055 * u) * (1 if lado > 0 else .9); z = R.uniform(-.02, .02); dz = R.uniform(-.02, .05)
                    q = [p + V([0, .012, z]), p + V([lado * w * .55, .010, z]), p + V([lado * w * 1.05, -l * .35, z + dz * .4]), p + V([lado * w * 1.32, -l * .72, z + dz * .8]), p + V([lado * w * 1.38, -l, z + dz])]
                    q = [S(a, .012 if k_ else .004) for k_, a in enumerate(q)]; P.tubo(q, [.015, .023, .025, .018, .003], CRIN, g[0] if u < .12 else g[1] if u < .6 else g[2], 5, .42, (0, 0, 1))
        elif t == 'pico':
            a, b = V(d['a'], float), V(d['b'], float); ga = d.get('gancho', 0); m = (a + b) / 2 + V([0, np.linalg.norm(b - a) * .28 * ga, np.linalg.norm(b - a) * .16 * ga]); q = suave([a, m, b], 6); P.tubo(q, [d['r'] * (1 - .92 * (i / 5) ** (1.2 if not ga else 1.8)) for i in range(6)], PICO, 'cabeza', 8, .8 if not ga else 1.25)
        elif t == 'cresta':
            p = V(d['p'], float); n = 5
            for i in range(n): z = (i / (n - 1) - .5) * d['l']; h = d['h'] * (.65 + .5 * math.sin(math.pi * (i + .6) / n)); P.tubo([p + V([0, -.006, z]), p + V([0, h * .55, z - .001]), p + V([0, h, z - .005])], [d['l'] * .17, d['l'] * .135, d['l'] * .03], CRESTA, 'cabeza', 6, .28, (0, 0, 1))
        elif t == 'barbas':
            for _, x in dos: P.bola((d['p'][0] * x, d['p'][1] - d['l'] * .4, d['p'][2]), d['l'] * .5, CRESTA, 'cabeza', (.28, 1.1, .62), 8, 6)
        elif t == 'pluma':
            lados = [1] if d.get('centro') else [1, -1]
            for x in lados:
                an, ab = math.radians(d['ang']), math.radians(d['abre']) * x; dr = V([math.sin(ab), math.sin(an) * math.cos(ab), -math.cos(an) * math.cos(ab)]); pl = d['ang'] > 5
                P.hoja(V(d['p'], float) + V([.004 * x, 0, 0]), dr, (0, math.cos(an), math.sin(an)) if pl else (1, 0, 0), d['l'], d['w'], COLA, d['hueso'], comba=.10 if pl else .02)
        elif t == 'zanca':
            r = d['r']; k = V([1, 1, 1.])
            for l, x in dos:
                m = lambda q: V([q[0] * x, q[1], q[2]], float); rod, tob, pie = m(d['rod']), m(d['tob']), m(d['pie']); ca = m(H['pataD1']['a']); P.tubo([ca + (rod - ca) * .45, ca + (rod - ca) * .8, rod - (ca - rod) * .06], [r * 3.4, r * 2.5, r * 1.5], CUERPO, 'pata' + l + '1', 8); P.tubo([rod, tob], [r * 1.5, r * 1.05], ZANCA, 'pata' + l + '2', 7, t0=0, t1=.3); P.bola(tob, r * 1.35, ZANCA, 'pata' + l + '3', n=7, m=5); P.tubo([tob, pie], [r, r * .95], ZANCA, 'pata' + l + '3', 7, t0=.3, t1=.8)
                for an, lar in ((0, 1), (32, .85), (-32, .85), (180, .5)):
                    a = math.radians(an); u = V([math.sin(a), 0, math.cos(a)]); D = d['dedo'] * lar; pi = V([pie[0], r * .8, pie[2]]); P.tubo([pie, pi + u * D * .4 + V([0, r * .5, 0]), pi + u * D * .85, pi + u * D * 1.05 - V([0, r * .5, 0])], [r * .95, r * .85, r * .65, r * .1], ZANCA, 'pata' + l + '4', 6, t0=.8, t1=1)
        elif t == 'ala':
            e = d['e']; nd = d['dedos']
            for l, x in dos:
                hu = lambda q, t, l=l: 'ala' + l + ('1' if abs(q[0]) < .30 * e else '2')
                def capa(largo, y, n1, n2, anc, t0):
                    for i in range(n1): u = i / (n1 - 1); b = V([(.055 + .47 * u) * e * x, y * e, (.085 + .06 * math.sin(math.pi * u)) * e]); P.hoja(b, (x * (-.06 + .26 * u), -.02, -1), (1, 0, 0), .27 * e * largo * (1 - .10 * abs(u - .4)), .066 * e * anc, ALA, hu(b, 0), comba=.05 * x, t0=t0)
                    for i in range(n2): u = i / (n2 - 1); b = V([(.52 + .10 * u) * e * x, y * e, (.12 - .035 * u) * e]); a = math.radians(-75 + 82 * u); P.hoja(b, (x * math.cos(a), .02 * u * nd / 3, math.sin(a)), (0, 0, 1) if u > .5 else (1, 0, 0), (.27 + .16 * math.sin(math.pi * min(1, .25 + u * .62))) * e * largo, (.060 - .012 * u * min(1, nd / 4)) * e * anc, ALA, hu(b, 0), comba=.05 * x, t0=t0)
                capa(1, .028, 12, 10, 1, 0); capa(.52, .040, 11, 8, 1.15, 0); capa(.27, .050, 11, 6, 1.2, 0)
    return P
def suave(pts, n):
    """curva de Catmull-Rom por los puntos"""
    P = [V(p, float) for p in pts]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; r = []; m = len(P) - 3
    for i in range(n): u = i / (n - 1) * m; k = min(int(u), m - 1); t = u - k; a, b, c, d = P[k:k + 4]; r.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return r
def pesos(v, huesos, ave):
    W = np.zeros((len(v), len(huesos)))
    for i, h in enumerate(huesos):
        a, b = V(h['a']), V(h['b']); ab = b - a; t = np.clip((v - a) @ ab / max(1e-9, ab @ ab), 0, 1); d = np.linalg.norm(v - a - t[:, None] * ab, axis=1) / max(h['r'], .004); w = 1 / (d + .12) ** 4
        n = h['n']; s = 1 if 'D' in n[3:] else -1 if 'I' in n[3:] else 0
        if n.startswith(('tras', 'del', 'pata', 'oreja', 'ala')) and s: w = w * (v[:, 0] * s > (-.004 if ave else 0)); w = w * np.clip(np.abs(v[:, 0]) / max(1e-6, abs(a[0]) * .55), 0, 1)
        if n.startswith(('tras', 'del')) and n.endswith('1'): w = w * np.clip(1.6 - (v[:, 1] - b[1]) / max(1e-6, (a[1] - b[1]) * 1.25), 0, 1)       # el músculo de arriba se queda con el tronco
        if n.startswith('oreja'): w = w * (np.linalg.norm(v - a, axis=1) < np.linalg.norm(ab) * 1.25) * np.clip(t * 5, 0, 1)
        if n.startswith('cabeza'): w = w * (5 if ave else 2.2)
        W[:, i] = w
    return W / np.maximum(1e-12, W.sum(1, keepdims=True))

for arch in (argv[2:] or [f[:-5] for f in sorted(os.listdir(TMP)) if f.endswith('.json') and not f.startswith('_')]):
    E = json.load(open(f'{TMP}/{arch}.json')); D = np.load(f'{TMP}/{arch}_1.npz'); R = random.Random(5); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; v = D['v']; ave = E['patas'] != 4
    me = bpy.data.meshes.new('c'); me.from_pydata([B(p) for p in v], [], D['f'].tolist()); o = bpy.data.objects.new('c', me); sc.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    md = o.modifiers.new('s', 'SMOOTH'); md.iterations = 2; md.factor = .4; bpy.ops.object.modifier_apply(modifier='s'); md = o.modifiers.new('d', 'DECIMATE'); md.ratio = E['tris'] / len(me.polygons); md.use_symmetry = True; md.symmetry_axis = 'X'; bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    vc = V([(-q.co.x, q.co.z, -q.co.y) for q in me.vertices]); bvh = BVHTree.FromPolygons([Vector(q) for q in vc], [list(p.vertices) for p in me.polygons])
    def afuera(q, sep):
        c, n, _, dist = bvh.find_nearest(Vector(q)); n = -V(n); c = V(c); return V(q, float) if (V(q) - c) @ n > sep else c + n * sep
    # (al pasar a ejes de Unity la malla queda en espejo: por eso la normal va con el signo cambiado)
    P = duras(E, afuera, R); hu = E['huesos']; ni = {h['n']: i for i, h in enumerate(hu)}
    # malla final: cuerpo + piezas
    nv = len(vc); vs = np.concatenate([vc, V(P.v).reshape(-1, 3)]) if P.v else vc; fs = [list(p.vertices) for p in me.polygons] + [[i + nv for i in f] for f in P.f]; parte = [CUERPO] * len(me.polygons) + P.parte; mats = [0] * len(me.polygons) + P.mat
    W = pesos(vc, hu, ave)
    # se reparten con los vecinos para que las articulaciones doblen suave
    A = [[] for _ in range(nv)]
    for e_ in me.edges: a, b = e_.vertices; A[a].append(b); A[b].append(a)
    for _ in range(2): W = .5 * W + .5 * V([W[A[i]].mean(0) if A[i] else W[i] for i in range(nv)])
    Wd = np.zeros((len(P.v), len(hu)))
    for i, n in enumerate(P.hueso): Wd[i, ni[n]] = 1
    W = np.concatenate([W, Wd]); W[W < .03] = 0
    for i in range(len(W)): k = np.argsort(W[i])[:-4]; W[i, k] = 0
    W /= W.sum(1, keepdims=True); aux = [(0, 0)] * nv + P.aux
    m = bpy.data.meshes.new(arch + '_LOD0'); m.from_pydata([B(p) for p in vs], [], fs); o2 = bpy.data.objects.new(arch + '_LOD0', m); bpy.data.objects.remove(o); sc.collection.objects.link(o2)
    for n in ('pelo', 'brillo'): m.materials.append(bpy.data.materials.new(n))
    m.polygons.foreach_set('material_index', mats); m.polygons.foreach_set('use_smooth', [True] * len(fs)); at = m.attributes.new('parte', 'INT', 'FACE'); at.data.foreach_set('value', parte); at = m.attributes.new('aux', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', V(aux, float).ravel())
    # las piezas se arman en ejes de Unity y al pasar a los de Blender quedan en espejo: se voltean para que miren hacia afuera (las plumas ya salen bien)
    bm = bmesh.new(); bm.from_mesh(m); ca = bm.faces.layers.int['parte']; bmesh.ops.recalc_face_normals(bm, faces=[f for f in bm.faces if f[ca] not in (COLA, ALA)]); bm.to_mesh(m); bm.free(); m.update()
    for i, h in enumerate(hu):
        g = o2.vertex_groups.new(name=h['n']); 
        for k in np.nonzero(W[:, i])[0]: g.add([int(k)], float(W[k, i]), 'REPLACE')
    bpy.context.view_layer.objects.active = o2; o2.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.004, area_weight=.3); bpy.ops.object.mode_set(mode='OBJECT')
    # datos para pintar la textura
    m.calc_loop_triangles(); L = m.loops; uv = m.uv_layers.active.data; T = m.loop_triangles; nt = len(T); lp = np.empty(nt * 3, int); T.foreach_get('loops', lp); vi = np.empty(len(L), int); L.foreach_get('vertex_index', vi); UV = np.empty(len(L) * 2); uv.foreach_get('uv', UV); UV = UV.reshape(-1, 2); po = np.empty(nt, int); T.foreach_get('polygon_index', po); N = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('normal', N); N = N.reshape(-1, 3); N = np.stack([-N[:, 0], N[:, 2], -N[:, 1]], 1)
    np.savez_compressed(f'{TMP}/{arch}_2.npz', uv=UV[lp].reshape(-1, 3, 2), p=vs[vi[lp]].reshape(-1, 3, 3), n=N[vi[lp]].reshape(-1, 3, 3), parte=V(parte)[po], aux=V(aux, float)[vi[lp]].reshape(-1, 3, 2))
    # nivel lejano
    o3 = o2.copy(); o3.data = m.copy(); o3.name = arch + '_LOD1'; o3.data.name = arch + '_LOD1'; sc.collection.objects.link(o3); bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o3; o3.select_set(True); md = o3.modifiers.new('d', 'DECIMATE'); md.ratio = .17 if not ave else .3; bpy.ops.object.modifier_apply(modifier='d')
    # esqueleto
    ad = bpy.data.armatures.new('Esqueleto'); ao = bpy.data.objects.new('Esqueleto', ad); sc.collection.objects.link(ao); bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = ao; ao.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
    for h in hu: b = ad.edit_bones.new(h['n']); b.head = B(h['a']); b.tail = B(h['b']); b.parent = ad.edit_bones.get(h['padre']) if h['padre'] else None
    bpy.ops.object.mode_set(mode='OBJECT')
    for q in (o2, o3): q.parent = ao; md = q.modifiers.new('a', 'ARMATURE'); md.object = ao
    for q in (o2, o3):
        for n in ('parte', 'aux'): 
            if n in q.data.attributes: q.data.attributes.remove(q.data.attributes[n])
    bpy.ops.object.select_all(action='SELECT'); f = f'{OUT}/{arch}.fbx'
    bpy.ops.export_scene.fbx(filepath=f, object_types={'ARMATURE', 'MESH'}, add_leaf_bones=False, apply_unit_scale=True, apply_scale_options='FBX_SCALE_ALL', use_mesh_modifiers=False, bake_anim=False, mesh_smooth_type='FACE', path_mode='STRIP')
    print(arch, 'triángulos', nt, '→', sum(len(p.vertices) - 2 for p in o3.data.polygons), 'huesos', len(hu), os.path.getsize(f) // 1024, 'KB')
