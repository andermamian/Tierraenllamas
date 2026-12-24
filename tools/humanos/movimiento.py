"""Movimiento real para los personajes: ciclos sacados de la captura de movimiento de la Universidad Carnegie Mellon
(mocap.cs.cmu.edu, sin restricciones de uso; versión BVH de B. Hahne), pasados al esqueleto del juego.
Cada ciclo empieza cuando el pie izquierdo toca el suelo, así caminar, trotar y correr se mezclan con los pasos sincronizados, y se
mide su velocidad de avance para que el juego los reproduzca al ritmo exacto (los pies no patinan).
   python movimiento.py <carpeta cmu-mocap> <base_h.blend> <salida.fbx> <salida.json>"""
import sys, math, json, numpy as np, bpy
from mathutils import Matrix, Vector, Quaternion
CMU, BASE, SAL, JS = sys.argv[1:5]; FPS = 30
def bvh(p):
    L = open(p).read().split('\n'); J = []; pila = []; i = 0
    while 'MOTION' not in L[i]:
        t = L[i].split()
        if t and t[0] in ('ROOT', 'JOINT'): J.append(dict(n=t[1], p=pila[-1] if pila else -1, ch=[])); pila.append(len(J) - 1)
        elif t and t[0] == 'End': pila.append(-9)
        elif t and t[0] == 'OFFSET' and pila[-1] >= 0: J[pila[-1]]['o'] = np.array([float(x) for x in t[1:4]])
        elif t and t[0] == 'CHANNELS': J[pila[-1]]['ch'] = t[2:]
        elif t and t[0] == '}': pila.pop()
        i += 1
    n = int(L[i + 1].split()[1]); dt = float(L[i + 2].split()[2]); D = np.array([[float(x) for x in l.split()] for l in L[i + 3:i + 3 + n]]); return J, dt, D
def eje(e, a):
    a = np.radians(a); c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    m = {'X': [o, z, z, z, c, -s, z, s, c], 'Y': [c, z, s, z, o, z, -s, z, c], 'Z': [c, -s, z, s, c, z, z, z, o]}[e]; return np.stack(m, -1).reshape(-1, 3, 3)
C3 = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)   # y arriba, mira a +z → z arriba, mira a -y
def fk(J, D):
    G, P, k = [], [], 0
    for j in J:
        R = np.repeat(np.eye(3)[None], len(D), 0); T = np.repeat(j['o'][None], len(D), 0)
        for c in j['ch']:
            if c.endswith('position'): T = T.copy(); T[:, 'XYZ'.index(c[0])] = D[:, k] + (0 if j['p'] < 0 else j['o']['XYZ'.index(c[0])])
            else: R = R @ eje(c[0], D[:, k])
            k += 1
        if j['p'] < 0: G.append(R); P.append(T)
        else: g = G[j['p']]; G.append(g @ R); P.append(P[j['p']] + np.einsum('nij,nj->ni', g, T))
    G = {j['n']: C3 @ g @ C3.T for j, g in zip(J, G)}; P = {j['n']: p @ C3.T for j, p in zip(J, P)}; return G, P
MAPA = {'Hips': 'Hips', 'Spine': 'LowerBack', 'Spine1': 'Spine', 'Spine2': 'Spine1', 'Neck': 'Neck', 'Head': 'Head'}
for L in ('Left', 'Right'): MAPA.update({L + 'Shoulder': L + 'Shoulder', L + 'Arm': L + 'Arm', L + 'ForeArm': L + 'ForeArm', L + 'Hand': L + 'Hand', L + 'UpLeg': L + 'UpLeg', L + 'Leg': L + 'Leg', L + 'Foot': L + 'Foot', L + 'ToeBase': L + 'ToeBase'})
SIG = {}
for L in ('Left', 'Right'): SIG.update({L + 'Arm': L + 'ForeArm', L + 'ForeArm': L + 'Hand', L + 'UpLeg': L + 'Leg', L + 'Leg': L + 'Foot', L + 'Foot': L + 'ToeBase'})
def alinear(a, b):
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def rz(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])

bpy.ops.wm.open_mainfile(filepath=BASE)
for o in list(bpy.data.objects):
    if o.type != 'ARMATURE': bpy.data.objects.remove(o, do_unlink=True)
arm = bpy.data.objects['Armature']; sc = bpy.context.scene; sc.render.fps = FPS; HB = {b.name: b for b in arm.data.bones}; RR = {n: np.array(b.matrix_local.to_3x3()) for n, b in HB.items()}; RH = {n: np.array(b.head_local) for n, b in HB.items()}
ORDEN = [b.name for b in arm.data.bones]; PADRE = {b.name: b.parent.name if b.parent else None for b in arm.data.bones}
def dedos(ang=28):
    """dedos medio cerrados (naturales al caminar y útiles para agarrar el arma): giro local de cada falange"""
    d = {}
    for L in ('Left', 'Right'):
        lat = RH[L + 'HandIndex1'] - RH[L + 'HandPinky1']; lat /= np.linalg.norm(lat); lar = RH[L + 'HandMiddle1'] - RH[L + 'Hand']; pal = np.cross(lat, lar); pal = pal if pal[2] < 0 else -pal   # la palma mira hacia abajo y adentro
        for f in ('Index', 'Middle', 'Ring', 'Pinky'):
            for k in (1, 2, 3):
                n = L + 'Hand' + f + str(k); a = np.array(HB[n].tail_local) - RH[n]; s = 1 if np.cross(lat, a) @ pal > 0 else -1; q = Quaternion(Vector(lat * s), math.radians(ang * (1 if k < 3 else .7))); R = RR[n].T @ np.array(q.to_matrix()) @ RR[n]; d[n] = R
    return d
DEDOS = dedos()
def escribir(nombre, rot, cadera):
    """rot: {hueso: (n,3,3) rotación global sobre la de reposo}; cadera: (n,3) posición"""
    n = len(cadera); arm.animation_data_create(); ac = bpy.data.actions.new(nombre); ac.use_fake_user = True; arm.animation_data.action = ac; Gp = {}
    for b in ORDEN:
        pb = arm.pose.bones[b]; pb.rotation_mode = 'QUATERNION'; p = PADRE[b]; gp = Gp[p] if p else np.repeat(np.eye(3)[None], n, 0)
        g = rot[b] @ RR[b] if b in rot else (np.einsum('nij,jk->nik', gp, (RR[p].T @ RR[b]) @ DEDOS.get(b, np.eye(3))) if p else np.repeat(RR[b][None], n, 0)); Gp[b] = g
        loc = np.einsum('ij,njk->nik', (RR[p].T @ RR[b]).T, np.einsum('nji,njk->nik', gp, g)) if p else np.einsum('ij,njk->nik', RR[b].T, g)
        q0 = None
        for f in range(n):
            q = Matrix(loc[f].tolist()).to_quaternion()
            if q0 and q.dot(q0) < 0: q.negate()
            q0 = q; pb.rotation_quaternion = q; pb.keyframe_insert('rotation_quaternion', frame=f)
            if not p: pb.location = Vector((RR[b].T @ (cadera[f] - RH[b])).tolist()); pb.keyframe_insert('location', frame=f)
    return Gp
def posiciones(Gp, cadera):
    P = {}
    for b in ORDEN: p = PADRE[b]; P[b] = cadera.copy() if not p else P[p] + np.einsum('nij,j->ni', Gp[p] @ RR[p].T, RH[b] - RH[p])
    return P
RES = {}
def ciclo(nombre, arch, desde=0.0, hasta=1.0, sentido=1, espejo=False, tramo=None):
    """espejo: toma medio ciclo (de pisada izquierda a pisada derecha) y arma el otro medio reflejándolo (tomas cortas de carrera)"""
    J, dt, D = bvh(CMU + '/data/%03d/%s.bvh' % (int(arch.split('_')[0]), arch)); G, P = fk(J, D); G0 = {k: g[0] for k, g in G.items()}; P0 = {k: p[0] for k, p in P.items()}; m = len(D); a, b = max(2, int(m * desde)), int(m * hasta); H = P['Hips']
    pie = lambda L: P[L + 'Foot']; rumbo = H[b - 1] - H[a]; rumbo[2] = 0; rumbo /= np.linalg.norm(rumbo); rel = (pie('Left') - H) @ rumbo; from scipy.ndimage import gaussian_filter1d; rel = gaussian_filter1d(rel, 3)
    ini = [i for i in range(a + 4, b - 4) if rel[i] == rel[i - 4:i + 5].max() and rel[i] > np.percentile(rel[a:b], 75)]
    ini = [i for k, i in enumerate(ini) if k == 0 or i - ini[k - 1] > .25 / dt]; mejor = None; hue = list(MAPA.values())
    for i, j in zip(ini, ini[1:]):   # el ciclo que mejor cierra
        e = sum(np.linalg.norm(G[h][i] - G[h][j]) for h in hue) + 3 * abs((pie('Left')[i] - H[i])[2] - (pie('Left')[j] - H[j])[2]) / 10
        if mejor is None or e < mejor[0]: mejor = (e, i, j)
    if espejo:
        rd = gaussian_filter1d((pie('Right') - H) @ rumbo, 3); dd = [q for q in range(a + 4, b - 4) if rd[q] == rd[q - 4:q + 5].max() and rd[q] > np.percentile(rd[a:b], 75)]; pr = [(i, j) for i in ini for j in dd if .15 / dt < j - i < .7 / dt]; print('   pares', pr); mejor = (0, *pr[len(pr) // 2]) if pr else None
    if tramo:   # quieto: un trozo de la toma, mirando al frente
        i, j = int(tramo[0] / dt), int(tramo[1] / dt); mejor = (0, i, j)
    if not mejor: print('sin ciclo', nombre, arch, ini); return
    e, i, j = mejor; dur = (j - i) * dt; n = max(8, round(dur * FPS)); t = np.linspace(i, j, n + 1); f0 = np.floor(t).astype(int); av = H[j] - H[i]; av[2] = 0; ang = math.atan2(av[0], -av[1]) * -1 + (math.pi if sentido < 0 else 0); Rz = rz(-math.atan2(av[0], -av[1]) + (math.pi if sentido < 0 else 0))
    if tramo: l_ = (P['LeftUpLeg'][i:j] - P['RightUpLeg'][i:j]).mean(0); Rz = rz(-math.atan2(l_[1], l_[0]))
    esc = RH['Hips'][2] / P0['Hips'][2] if P0['Hips'][2] > 5 else RH['Hips'][2] / (P0['Hips'][2] - P0['LeftToeBase'][2])
    esc = (RH['LeftUpLeg'][2]) / (P0['LeftUpLeg'][2] - min(P0['LeftToeBase'][2], P0['RightToeBase'][2])); vel = np.linalg.norm(av) * esc / dur; rot = {}
    for h, s in MAPA.items():
        g = Rz @ G[s][f0]; A = np.eye(3)
        if h in SIG:
            dt_, ds = RH[SIG[h]] - RH[h], P0[MAPA[SIG[h]]] - P0[s]
            if h.endswith('Foot'): dt_, ds = dt_ * [1, 1, 0], ds * [1, 1, 0]
            A = alinear(dt_, ds)
        elif h.endswith('Hand'): A = alinear(RH[h] - RH[h.replace('Hand', 'ForeArm')], P0[s] - P0[s.replace('Hand', 'ForeArm')])
        elif h.endswith('ToeBase'): f_ = h.replace('ToeBase', 'Foot'); A = alinear((RH[h] - RH[f_]) * [1, 1, 0], (P0[MAPA[h]] - P0[f_]) * [1, 1, 0])
        q = [Matrix((x @ G0[s].T @ A).tolist()).to_quaternion() for x in g]
        rot[h] = q
    if espejo:
        esp = {}
        for h, q in rot.items():
            o_ = h.replace('Left', '#').replace('Right', 'Left').replace('#', 'Right'); esp[h] = q[:-1] + [Quaternion((x.w, x.x, -x.y, -x.z)) for x in rot[o_]]
        rot = esp
    for h, q in rot.items():
        n = len(q) - 1
        # cierre exacto: la diferencia entre el final y el comienzo se reparte a lo largo del ciclo
        d = q[0] @ q[-1].inverted(); d = d if d.w >= 0 else -d; q = [Quaternion().slerp(d, k / n) @ x for k, x in enumerate(q)]; rot[h] = np.array([np.array(x.to_matrix()) for x in q])
    c = (H[f0] - H[i]) @ Rz.T * esc
    if espejo: c -= np.linspace(0, 1, len(c))[:, None] * (c[-1] * [0, 1, 0]); c = np.concatenate([c[:-1], (c - c[0]) * [-1, 1, 1] + c[-1]])
    lin = np.linspace(0, 1, n + 1)[:, None]; c -= lin * c[-1]; c[:, :2] -= c[:, :2].mean(0); cad = RH['Hips'] * [0, 1, 0] + c + [0, 0, (H[i, 2] - min(P0['LeftToeBase'][2], P0['RightToeBase'][2])) * esc]
    Gp = escribir(nombre, rot, cad); X = posiciones(Gp, cad); piso = min(np.percentile(X['LeftToeBase'][:, 2], 8), np.percentile(X['RightToeBase'][:, 2], 8)); dz = RH['LeftToeBase'][2] - piso; cad[:, 2] += dz
    bpy.data.actions.remove(bpy.data.actions[nombre]); Gp = escribir(nombre, rot, cad); X = posiciones(Gp, cad)
    if tramo: vel = 0
    # velocidad real del pie apoyado (la que evita que patine)
    ap = []
    for L in ('Left', 'Right'): z = X[L + 'ToeBase'][:, 2]; v = np.gradient(X[L + 'ToeBase'][:, 1]) * FPS; ap += list(v[z < z.min() + .02])
    RES[nombre] = dict(vel=round(vel, 3), dur=round(n / FPS, 3), archivo=arch); print('%-14s %s ciclo %.2fs vel %.2f m/s pie %.2f cierre %.2f ajuste z %.3f cadera %.2f' % (nombre, arch, dur, vel, np.median(ap), e, dz, cad[:, 2].mean()))
def pose(nombre, piernas, cadera, tronco=0, brazos=None, resp=.6, dur=3.0):
    """pose quieta con respiración. piernas: {hueso: (dirección)}"""
    n = int(dur * FPS); w = np.sin(np.linspace(0, 2 * math.pi, n + 1)); rot = {}; I = np.repeat(np.eye(3)[None], n + 1, 0); rx = lambda a: np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
    for h in ('Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'): k = {'Hips': 0, 'Spine': .4, 'Spine1': .8, 'Spine2': 1, 'Neck': .5, 'Head': .1}[h]; rot[h] = np.array([rx(math.radians(tronco * k + resp * x * (1 if 'Spine' in h else .2))) for x in w])
    for h, d in {**piernas, **(brazos or {})}.items():
        if h.endswith('Foot'): rot[h] = np.repeat((rx(math.radians(d)))[None], n + 1, 0); continue
        rot[h] = np.repeat(alinear(RH[SIG[h]] - RH[h], np.array(d, float))[None], n + 1, 0)
    cad = np.repeat(np.array(cadera, float)[None], n + 1, 0); cad[:, 2] += w * .002; escribir(nombre, rot, cad); RES[nombre] = dict(vel=0, dur=dur, archivo='')
if __name__ == '__main__':
    PR = json.loads(sys.argv[5]) if len(sys.argv) > 5 else None
    import traceback
    LI = PR or [['Caminar', '07_01', 0, 1, 1], ['Marcha', '08_01', 0, 1, 1], ['Trotar', '35_17', 0, 1, 1], ['Correr', '104_37', 0, 1, 1, True], ['Atras', '136_26', 0, 1, -1], ['Atras_Rapido', '143_39', 0, 1, -1], ['Agachado_Caminar', '136_09', 0, 1, 1], ['Paseo', '104_19', 0, 1, 1]]
    for l in LI:
        try: ciclo(*l)
        except Exception as e_: print("falla", l, repr(e_)[:80])
    for n_, ar_, tr_ in (('Quieto', '77_02', (1.5, 6)), ('Quieto_Civil', '111_28', (.4, 3.7))):
        try: ciclo(n_, ar_, tramo=tr_)
        except Exception as e_: print('falla', n_, repr(e_)[:200])
    ml = np.linalg.norm(RH['LeftLeg'] - RH['LeftUpLeg'])
    pose('Agachado_Quieto', {'RightUpLeg': (-.10, -.10, -1), 'RightLeg': (-.05, 1, -.18), 'LeftUpLeg': (.18, -1, -.06), 'LeftLeg': (.02, .06, -1), 'RightFoot': 62, 'LeftFoot': 0}, (0, .03, ml + .075), 8, {'LeftArm': (.35, -.5, -1), 'LeftForeArm': (-.2, -1, -.2), 'RightArm': (-.35, -.2, -1), 'RightForeArm': (.1, -1, .1)})
    pose('Sentado', {'RightUpLeg': (-.16, -1, .02), 'RightLeg': (-.02, -.28, -1), 'LeftUpLeg': (.16, -1, .02), 'LeftLeg': (.02, -.28, -1), 'RightFoot': 8, 'LeftFoot': 8}, (0, .0, .52), -6, {'LeftArm': (.22, -.75, -.75), 'LeftForeArm': (-.12, -1, .12), 'RightArm': (-.22, -.75, -.75), 'RightForeArm': (.12, -1, .12)}, .3)
    json.dump(RES, open(JS, 'w'), indent=1); sc.frame_start = 0; arm.animation_data.action = bpy.data.actions[LI[0][0]]; bpy.ops.wm.save_as_mainfile(filepath='/tmp/hg/mov.blend')
    for a in list(bpy.data.actions):
        if a.name not in RES: bpy.data.actions.remove(a)
    # la pose del archivo es la de reposo: con ella arma Unity el avatar (con una pose a medio paso el avatar sale torcido y todos caminan raro)
    arm.animation_data.action = None
    for pb in arm.pose.bones: pb.matrix_basis = Matrix()
    bpy.context.view_layer.update()
    bpy.ops.export_scene.fbx(filepath=SAL, object_types={'ARMATURE'}, add_leaf_bones=False, apply_unit_scale=True, apply_scale_options='FBX_SCALE_ALL', bake_anim=True, bake_anim_use_all_actions=True, bake_anim_use_nla_strips=False, bake_anim_force_startend_keying=True, bake_anim_simplify_factor=0.3)
