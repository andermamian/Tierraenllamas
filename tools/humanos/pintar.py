"""Pinta las texturas de los personajes sobre los mapas horneados de construir_humanos.py. Todo se pinta en el espacio del cuerpo
(cada punto de la textura sabe en qué parte del cuerpo está), así el camuflado no se corta en las costuras y las cejas, la barba,
los labios y las arrugas caen en su lugar.   python pintar.py /tmp/hg Assets/TEL/Humanos/Texturas"""
import sys, os, json
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter, distance_transform_edt
from scipy.spatial import cKDTree
D, OUT = sys.argv[1], sys.argv[2]
Z = np.load(D + '/horneado.npz'); H = json.load(open(D + '/huesos_h.json')); MPFB = os.environ.get('MPFB_DATA', '/home/claude/makehumancommunity/mpfb2/src/mpfb/data')
C = lambda c: np.array(c, np.float32) / 255
def tapar(a, m):   # extiende los bordes para que no aparezcan costuras
    i = distance_transform_edt(~m, return_distances=False, return_indices=True); return a[i[0], i[1]]
def capa(n):
    p = Z[n]; m = np.isfinite(p[..., 0]); return tapar(np.nan_to_num(p), m), m
_g = {}
def ruido3(p, tam, sem):
    """ruido suave en 3D (0…1) con manchas de 'tam' metros"""
    if sem not in _g: _g[sem] = np.random.default_rng(sem).random((48, 48, 48)).astype(np.float32)
    q = (p / np.asarray(tam, np.float32) + 100.0) % 48; return map_coordinates(_g[sem], [q[..., k] for k in range(3)], order=1, mode='grid-wrap') if 0 else map_coordinates(_g[sem], [q[..., k] for k in range(3)], order=3, mode='grid-wrap')
def fractal(p, tam, sem, oct=3): return sum(ruido3(p, tam / 2 ** k, sem + k * 7) / 2 ** k for k in range(oct)) / sum(1 / 2 ** k for k in range(oct))
def suave(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def gau(d, s): return np.exp(-(d / s) ** 2)
def guardar(a, n, q=90):
    a = a[::-1]; im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); r = os.path.join(OUT, n); im.save(r, quality=q) if n.endswith('jpg') else im.save(r); return 'Texturas/' + n

# ------------------------------------------------------------------ camuflados en 3D
def manchas(pal, sem, tam=.075, est=(1.35, 1.35, 1)):
    def f(p, nn):
        o = np.zeros(p.shape, np.float32) + C(pal[0])
        for i, c in enumerate(pal[1:]):
            m = fractal(p / np.array(est, np.float32), tam * (1 - .12 * i), sem + i * 31, 3); o[m > (.555 + .018 * i)] = C(c)
        return o
    return f
def pixel(pal, sem, b=.0105):
    def f(p, nn):
        e = np.abs(nn); mx = e.max(-1, keepdims=True); q = np.where(e >= mx - 1e-6, np.floor(p / .06) * .06, np.floor(p / b) * b) + b / 2; o = np.zeros(p.shape, np.float32) + C(pal[0])
        for i, c in enumerate(pal[1:]):
            m = fractal(q / np.array([1.3, 1.3, 1], np.float32), .072 * (1 - .1 * i), sem + i * 29, 2) * .72 + ruido3(q, b * 2.1, sem + 90 + i) * .28; o[m > (.545 + .02 * i)] = C(c)
        return o
    return f
def tigre(pal, sem):
    def f(p, nn):
        o = np.zeros(p.shape, np.float32) + C(pal[0]); a = fractal(p / np.array([3.2, 3.2, 1], np.float32), .045, sem, 2); b = fractal(p / np.array([3.6, 3.6, 1], np.float32), .04, sem + 40, 2)
        o[np.abs(b - .5) < .035] = C(pal[2]); o[np.abs(a - .5) < .045] = C(pal[1]); return o
    return f
def liso(c, v=.05):
    return lambda p, nn: np.clip(C(c) * (1 + (fractal(p, .05, 5, 3) - .5)[..., None] * v * 2), 0, 1)
def jean(c):
    def f(p, nn):
        g = suave(fractal(p, .12, 71, 2), .42, .62) * suave(-nn[..., 1], .1, .8); hilo = (ruido3(p / np.array([1, 1, 8], np.float32), .0022, 72) - .5) * .22; return np.clip(C(c) * (1 + hilo)[..., None] * (1 + g[..., None] * .55), 0, 1)
    return f

# ------------------------------------------------------------------ tela: relieve (pliegues simulados + costuras) y sombras
JO = lambda b, k=0: np.array(H[b][k], np.float32); E = 1.80 / 1.74
def seg(p, a, b):
    d = b - a; t = np.clip(((p - a) @ d) / (d @ d), 0, 1); return t, np.linalg.norm(p - (a + t[..., None] * d), axis=-1)
def costura(d, w=.0022, h=.0011): return -h * gau(d, w) + h * .55 * gau(np.abs(d) - .0045, .0016)
def relieve(n):
    p, m = capa(n + '_r' if n + '_r' in Z else n + '_p'); nn, _ = capa(n + '_nn'); real, _ = capa(n + '_p'); x, y, z = p[..., 0], p[..., 1], p[..., 2]; h = np.zeros(x.shape, np.float32); res = np.arange(1024)[:, None] < 1024 * .121
    if n.endswith('Top'):
        fr = nn[..., 1] < 0; ct = np.abs(x) < .16
        h += np.where(fr & ct & (z > .8), costura(np.abs(x) - .019) + .0012 * suave(.019 - np.abs(x), 0, .002), 0)     # tapeta
        h += np.where(~fr & (np.abs(x) < .24), costura(z - (JO('Spine2')[2] + .055)), 0)                                  # canesú de la espalda
        for L, s in (('Left', 1), ('Right', -1)):
            a, b = JO(L + 'Arm'), JO(L + 'ForeArm'); w = JO(L + 'Hand'); u = (b - a) / np.linalg.norm(b - a); h += np.where(x * s > .1, costura((p - a) @ u - .012), 0)   # sisa de la manga
            v = (w - b) / np.linalg.norm(w - b); t = (p - w) @ v; h += np.where(x * s > .2, costura(t + .062) + .0014 * suave(t, -.063, -.060), 0)     # puño
            tc, dc = seg(p, a, w); ab = (p - b) @ u; h += np.where(x * s > .2, .0035 * gau(np.abs(ab), .055) * (np.sin(ab / .0105 * np.pi + 3 * ruido3(p, .05, 9)) * suave(ruido3(p, .04, 12), .3, .7)), 0)  # arrugas del codo
        h += np.where(np.abs(x) < .25, costura(z - .868 * E - .018), 0)
    else:
        for L, s in (('Left', 1), ('Right', -1)):
            a, b, c = JO(L + 'UpLeg'), JO(L + 'Leg'), JO(L + 'Foot'); eje = np.where((z > b[2])[..., None], a + (b - a) * ((z - a[2]) / (b[2] - a[2]))[..., None], b + (c - b) * ((z - b[2]) / (c[2] - b[2]))[..., None]); dy = y - eje[..., 1] - .006; la = x * s > .004
            h += np.where(la & (z < a[2] + .1), costura(dy), 0)                                                             # costuras de los lados
            dk = z - b[2]; fr = nn[..., 1] < -.15; h += np.where(la & fr & (np.abs(dk) < .15), costura(np.abs(dk) - .105) + .0012 * suave(.105 - np.abs(dk), 0, .003), 0)  # refuerzo de la rodilla
            h += np.where(la, .004 * gau(np.abs(dk), .07) * np.sin(dk / .013 * np.pi + 3.5 * ruido3(p, .06, 19)) * suave(ruido3(p, .05, 14), .3, .7) * np.where(fr, .45, 1), 0)  # arrugas de la rodilla y la corva
            h += np.where(la, .003 * suave(z, .34, .24) * np.sin(z / .012 * np.pi + 4 * ruido3(p, .06, 23)) * suave(ruido3(p, .05, 24), .35, .65), 0)        # fuelle sobre la bota
        h += np.where((np.abs(x) < .05) & (nn[..., 1] < 0) & (z > .84), costura(np.abs(x - .012)), 0) + costura(z - 1.0 * E)
    h += (ruido3(p, .0024, 33) - .5) * .00022                                                                                # grano de la tela
    # pendiente en el espacio de la textura
    dpu, dpv = np.stack([np.gradient(real[..., k], axis=1) for k in range(3)], -1), np.stack([np.gradient(real[..., k], axis=0) for k in range(3)], -1); lu, lv = np.maximum(np.linalg.norm(dpu, axis=-1), 5e-4), np.maximum(np.linalg.norm(dpv, axis=-1), 5e-4)
    gu, gv = np.gradient(h, axis=1) / lu, np.gradient(h, axis=0) / lv; bor = ~m | (distance_transform_edt(m) < 1.5); gu[bor] = gv[bor] = 0
    b = Z[n + '_n'] * 2 - 1; malo = (b[..., 2] < .45) | res; malo = gaussian_filter(malo.astype(np.float32), 2.5); b = b * (1 - malo[..., None]) + np.array([0, 0, 1]) * malo[..., None]; b[..., :2] *= 1.25
    q = np.stack([b[..., 0] - np.clip(gu, -1.2, 1.2), b[..., 1] - np.clip(gv, -1.2, 1.2), np.maximum(b[..., 2], .3)], -1); q /= np.linalg.norm(q, axis=-1, keepdims=True); q = tapar(q, m)
    ao = np.clip(tapar(Z[n + '_ao'], m), .3, 1); ao = np.where(res, np.maximum(ao, .75), ao); cav = np.clip(1 + (h - gaussian_filter(h, 3)) * 260, .72, 1.12)
    return dict(p=p, nn=nn, m=m, h=h, n=q, ao=ao, cav=cav, res=res)
def mascara(ao, suav): a = np.zeros(ao.shape + (4,), np.float32); a[..., 1] = ao; a[..., 2] = .5; a[..., 3] = suav; return a
TE = {'sup': relieve('Wolf3D_Outfit_Top'), 'inf': relieve('Wolf3D_Outfit_Bottom')}
def tela(k, patron, sucio=.35, polvo=(112, 92, 66)):
    t = TE[k]; p, nn = t['p'], t['nn']; c = patron(p, nn); z = p[..., 2]
    if k == 'inf': s = suave(z, .62, .24) * .8 + gau(z - JO('LeftLeg')[2], .07) * suave(-nn[..., 1], .1, .7) * .7
    else: s = np.minimum.reduce([seg(p, JO(L + 'ForeArm'), JO(L + 'Hand'))[1] for L in ('Left', 'Right')]) ; s = suave(s, .09, .045) * .45
    s = np.clip(s * suave(fractal(p, .07, 55, 3), .33, .66) * sucio, 0, 1)[..., None]; c = c * (1 - s) + C(polvo) * s
    c = c * (.93 + .14 * fractal(p, .035, 57, 3))[..., None] * (1 + (ruido3(p, .0021, 58) - .5) * .10)[..., None]             # desteñido y trama
    return np.clip(c * (t['ao'] ** .55 * t['cav'])[..., None], 0, 1)

# ------------------------------------------------------------------ botas
BP, BM = capa('Wolf3D_Outfit_Footwear_p'); BN, _ = capa('Wolf3D_Outfit_Footwear_nn'); BA = np.clip(tapar(Z['Wolf3D_Outfit_Footwear_ao'], BM), .35, 1)
def bota(tipo):
    z = BP[..., 2]; cord = BP[..., 2] * 0 > 1; cord[int(512 * .97):int(512 * .999), int(512 * .9):int(512 * .96)] = True
    base = {'cuero': (34, 28, 24), 'caucho': (22, 22, 23), 'tenis': (206, 204, 198), 'cafe': (84, 62, 42)}[tipo]; suela = {'tenis': (232, 230, 224)}.get(tipo, (20, 19, 18)); c = np.zeros(BP.shape, np.float32) + C(base)
    c *= (.82 + .36 * fractal(BP, .03, 81, 4))[..., None]; r = suave(fractal(BP, .018, 83, 3), .56, .7) * suave(z, .11, .05); c = c * (1 - r[..., None] * .35) + C((110, 92, 72)) * r[..., None] * .35   # rozones y polvo
    c = np.where((z < .0245)[..., None], C(suela) * (.8 + .4 * ruido3(BP, .01, 84))[..., None], c); lodo = suave(z, .05, .012) * suave(fractal(BP, .03, 85, 3), .4, .6) * .55; c = c * (1 - lodo[..., None]) + C((96, 76, 54)) * lodo[..., None]
    if tipo == 'tenis': c = np.where((z > .115)[..., None], C((40, 42, 48)) * (.8 + .4 * ruido3(BP / np.array([1, 1, 6], np.float32), .004, 86))[..., None], c)
    c[cord] = C({'cuero': (26, 22, 18), 'tenis': (60, 60, 66)}.get(tipo, (40, 32, 24))); return np.clip(c * (BA ** .7)[..., None], 0, 1)
def bota_n():
    n = 512; h = (fractal(BP, .006, 87, 2) - .5) * .0009; z = BP[..., 2]; h += np.where(z < .024, .0022 * (np.sin(np.arange(n)[None] / n * 2 * np.pi * 34) > 0), 0); h += costura(z - .062) + costura(z - .092) + np.where((z > .1) & (z < .24), .0016 * np.sin(z / .02 * np.pi) * suave(fractal(BP, .04, 88, 2), .4, .6), 0)
    h = gaussian_filter(h, .7); gu, gv = np.gradient(h, axis=1) / .0011, np.gradient(h, axis=0) / .0012; bor = distance_transform_edt(BM) < 1.5; gu[bor] = gv[bor] = 0; q = np.stack([-gu, -gv, np.ones_like(gu)], -1); return q / np.linalg.norm(q, axis=-1, keepdims=True)

# ------------------------------------------------------------------ piel
P, M = capa('Wolf3D_Head_p'); NN, _ = capa('Wolf3D_Head_nn'); AO = np.clip(tapar(Z['Wolf3D_Head_ao'], M), .15, 1); N = 1024
OI, RO = np.array(H['ojoLeft'][0]), H['ojoLeft'][1]; EX, EY, EZ = OI; X, Y, Zz = np.abs(P[..., 0]), P[..., 1], P[..., 2]; S = np.sign(P[..., 0]); dz = Zz - EZ; frente = suave(-(Y - EY), -.045, -.02)
par = np.array(H['parpadoLeft'] + H['parpadoRight']); PD = cKDTree(par).query(P.reshape(-1, 3))[0].reshape(N, N)
CU = H['uvcab']; v_, u_ = np.mgrid[0:N, 0:N] / N; lab = np.asarray(Image.open(MPFB + '/textures/mpfb_lips.jpg').convert('L')).astype(np.float32)[::-1] / 255
LAB = map_coordinates(lab, [(CU[1] + (v_ - .13) / .87 * (CU[3] - CU[1])) * 2048, (CU[0] + u_ * (CU[2] - CU[0])) * 2048], order=1) * (v_ > .13); LAB = gaussian_filter(LAB, 1.2)
ll = P[(LAB > .5) & M]; BOZ = (ll[:, 2].min() + ll[:, 2].max()) / 2; BOX = np.abs(ll[:, 0]).max(); BOY = ll[:, 1].min(); nar = (X < .012) & M & (dz < -.012) & (dz > -.06); k = np.argmin(np.where(nar, Y, 9)); NAZ = Zz.ravel()[k]; NAY = Y.ravel()[k]
print('ojo', OI, 'boca', BOX, BOZ - EZ, 'nariz', NAZ - EZ)
def pelo_borde(x, y, dz, mujer=False):
    """> 0 dentro del cuero cabelludo (línea del pelo). La usan también el pelo de malla y los cascos"""
    lin = .066 + (.004 if not mujer else -.004) * np.cos(x * 60) - np.maximum(0, y - (EY + .004)) * .75 - np.maximum(0, x - .052) * .9; atras = dz + .055 - np.maximum(0, .012 - y) * 3.5
    pat = np.where((x > .058) & (y > EY + .038) & (y < EY + .058), dz + .018, -1); return np.maximum(np.maximum(dz - lin, np.where(y > -.015, np.minimum(atras, (y + .015) * 3 + .001), -1)), pat)
SC = pelo_borde(X, Y, dz)
TONO = (214, 174, 150)
def piel(p, nn, ao, f=1.0):
    c = np.zeros(p.shape, np.float32) + C(TONO); g = fractal(p, .045, 101, 4) - .5; f2 = fractal(p, .008, 103, 3) - .5; c = c * (1 + g * .16 + f2 * .10)[..., None]; c[..., 0] *= 1 + f2 * .06; c[..., 1] *= 1 - g * .05
    po = np.random.default_rng(8).random(p.shape[:2]); po = gaussian_filter(po, .7); c *= (1 + (po - .5) * .16)[..., None]; o = (ao ** .8)[..., None]; return c * (o * np.array([1, .96, .93]) + (1 - o) * np.array([.45, .16, .12]) * .55)   # la sombra de la piel es rojiza
def grano(sem, sv, su): a = gaussian_filter(np.random.default_rng(sem).random((N, N)).astype(np.float32), (sv, su)); return np.clip((a - a.mean()) / (a.std() * 5) + .5, 0, 1)
PELOS = grano(111, .55, 2.6); PELO2 = grano(113, .6, 1.2); PUNTO = grano(115, .45, .45)
def barba_zona():
    q = suave(EZ + dz, 0, 1) * 0 + suave(-(dz), .050, .062) * suave(Y, .02, -.012) * (1 - suave(LAB, .2, .5)); alto = -(.030 + .055 * suave(EX * 1.9 - X, 0, .035)); lado = suave(alto - dz, -.004, .012); cuello = 1 - suave(-(dz), .148, .175); return np.clip(q * np.maximum(lado, gau(Zz - (BOZ + .015), .009) * (X < BOX + .008)) * cuello, 0, 1)
BAR = gaussian_filter(barba_zona(), 3) * (1 - suave(X, .074, .079)); PAT = suave(SC, -.001, .001) * (X > .05)
def ceja(gro, alto=0, arco=1.0):
    t = (X - (EX - .019)) / .046; cen = .0168 + alto + arco * (.0065 * np.sin(np.clip(t, 0, 1) * np.pi * .8) - .004 * np.clip(t, 0, 1) ** 2); g = gro * np.interp(t, [-.02, .08, .5, 1], [.45, 1, .85, .2]); d = np.abs(dz - cen) / g; raya = grano(121, .6, 1.6)
    return np.where((t > -.03) & (t < 1.02), suave(1.2 - d, 0, .85), 0) * frente * (.62 + .5 * suave(raya, .3, .62))
def linea(pts, w):
    d = np.full(X.shape, 9.0)
    for a, b in zip(pts, pts[1:]):
        a, b = np.array(a), np.array(b); q = np.stack([X, dz], -1); e = b - a; t = np.clip(((q - a) @ e) / (e @ e), 0, 1); d = np.minimum(d, np.linalg.norm(q - a - t[..., None] * e, axis=-1))
    return gau(d, w) * frente
BZ, NZ_ = BOZ - EZ, NAZ - EZ
ARR = {'surco': linea([(.0165, NZ_ + .006), (.025, NZ_ - .012), (BOX + .006, BZ + .004), (BOX + .009, BZ - .008)], .0021), 'ojera': linea([(EX - .013, -.0135), (EX, -.019), (EX + .013, -.0165)], .0022),
       'patas': sum(linea([(EX + .021, .002 + k * .001), (EX + .036, .002 + k * .0075)], .0012) for k in (-1, 0, 1)), 'frente': sum(linea([(0, .043 + k * .0095), (.024, .046 + k * .0095), (.043, .042 + k * .009)], .0014) for k in range(3)), 'ceño': linea([(.0055, .019), (.0065, .032)], .0014)}
def cara(n, mujer, cejas, barba=0, bigote=0, candado=0, cano=0, edad=0, labios=None, pecas=0, ojos_del=0, sombra=None, lunar=None, cicatriz=False, rapado=.92, rubor=0.0, tono=1.0):
    c = piel(P, NN, AO); 
    rojo = .30 * gau(np.sqrt(X ** 2 + (dz - NZ_) ** 2), .015) * frente + (.16 + rubor) * gau(np.sqrt((X - .040) ** 2 + (dz + .035) ** 2), .021) * frente + .22 * suave(X, .072, .082) + .10 * gau(np.sqrt(X ** 2 + (dz - BZ + .034) ** 2), .016) * frente
    c = c * (1 - rojo[..., None] * np.array([.02, .20, .18])); hu = gau(np.sqrt((X - EX) ** 2 + (dz + .006) ** 2 * 1.6), .021) * frente * (.13 + .16 * edad); c *= 1 - hu[..., None] * np.array([.75, .95, .75])
    L = suave(LAB, .12, .7); lc = C(labios or ((158, 98, 86) if not mujer else (174, 98, 92))); tl = (.78 if labios else .62); c = c * (1 - L[..., None] * tl) + lc * (.82 + .3 * ruido3(P / np.array([1, 3, 6], np.float32), .0017, 131))[..., None] * L[..., None] * tl; bl = gau(Zz - BOZ, .0011) * (X < BOX * .97) * frente; c *= (1 - .55 * bl)[..., None]
    if sombra: s_ = gau(np.sqrt((X - EX) ** 2 + ((dz - .009) * 1.7) ** 2), .015) * frente * .4; c = c * (1 - s_[..., None]) + C(sombra) * s_[..., None]
    arriba = suave(dz, -.004, .003); pe = gau(PD, .0010 + (.0007 if mujer else 0) * arriba + ojos_del * .0009) * (.6 + .4 * arriba) * (1 if mujer else .8) + (gau(PD, .0032) * arriba * (.55 + .3 * ojos_del) * suave(PELO2, .35, .6) if mujer else gau(PD, .0024) * arriba * .4 * suave(PELO2, .35, .6)); c *= (1 - np.clip(pe, 0, .93))[..., None]
    negro = C((30, 23, 19)); gris = C((150, 146, 140)); col = negro * (1 - cano * .55) + gris * cano * .55
    a = ceja(*cejas)[..., None] * .82; c = c * (1 - a) + col * a
    if not mujer:
        b = BAR * barba; big = np.where(Zz > BOZ + .002, 1, 0) * suave(BOX * 1.25 - X, 0, .006) * suave(NZ_ - .010 - dz, -.002, .004) * (1 - suave(LAB, .2, .5)) * frente * suave(dz, BZ - .001, BZ + .003); big = gaussian_filter(big, 2.2) * .92; per = gau(np.sqrt(X ** 2 * .75 + (dz - (BZ - .028)) ** 2), .021) ** .5 * suave(BZ - .006 - dz, 0, .004) * (1 - suave(LAB, .2, .5)) * frente; lat = linea([(BOX + .006, BZ + .012), (BOX + .008, BZ - .014), (BOX, BZ - .028)], .0048)
        som = np.clip(b * .42, 0, .5)[..., None]; c = c * (1 - som) + (c * .55 + C((70, 74, 80)) * .42) * som                        # sombra azulada de la barba
        pts = np.clip(b * suave(PUNTO, .52 - .12 * min(barba, 1), .80) * (.38 + .5 * min(barba, 1)), 0, 1)[..., None]; mz = np.where(ruido3(P, .0015, 141)[..., None] < .5 * cano, gris, negro); c = c * (1 - pts) + mz * pts
        fue = np.clip(np.maximum(big * bigote, np.maximum(per, lat) * candado) + big * candado, 0, 1); fue = (fue * (.5 + .7 * suave(PELOS, .3, .62)))[..., None].clip(0, .93); c = c * (1 - fue) + mz * .9 * fue
    ore = 1 - suave(X, .076, .080); q = ore * suave(SC, -.004, .007) * (.80 + .3 * suave(PELOS, .3, .65)) * (rapado if not mujer else .9); q = np.maximum(q, 0 if mujer else suave(PAT, .3, .8) * .5)[..., None].clip(0, .95); c = c * (1 - q) + (col * (.9 + .3 * PELOS[..., None])) * q
    if pecas: f = suave(grano(151, 1.1, 1.1), .68, .80) * gau(np.sqrt((X * .75) ** 2 + (dz + .028) ** 2), .036) * frente * pecas; c = c * (1 - f[..., None] * np.array([.30, .45, .50]))
    if lunar: m_ = gau(np.sqrt((P[..., 0] - lunar[0]) ** 2 + (dz - lunar[1]) ** 2), .0014) * frente; c = c * (1 - m_[..., None] * .8)
    if cicatriz: x0 = P[..., 0]; d = np.abs((x0 - .036) + (dz + .035) * .45); z_ = gau(d, .0011) * (np.abs(dz + .035) < .021) * frente; c = c * (1 - z_[..., None] * .55) + C((226, 170, 152)) * z_[..., None] * .55
    if edad: a = sum(ARR.values()).clip(0, 1) * edad * .30; c *= 1 - a[..., None] * np.array([.75, 1, 1])
    return guardar(np.clip(c * tono, 0, 1), n, 92)
def cara_normal():
    h = (PUNTO - .5) * .00012 + (fractal(P, .010, 161, 3) - .5) * .00035 - .0002 * sum(ARR.values()).clip(0, 1) + LAB * .00015 * np.sin(X / .0007) * frente - .0012 * gau(Zz - BOZ, .0012) * (X < BOX) * frente; h *= 1 - gau(PD, .003); h += suave(SC, 0, .004) * (PELOS - .5) * .0005
    lu = np.maximum(np.linalg.norm(np.stack([np.gradient(P[..., k], axis=1) for k in range(3)], -1), axis=-1), 1.2e-4); lv = np.maximum(np.linalg.norm(np.stack([np.gradient(P[..., k], axis=0) for k in range(3)], -1), axis=-1), 1.2e-4); gu, gv = np.gradient(h, axis=1) / lu, np.gradient(h, axis=0) / lv; bor = distance_transform_edt(M) < 2; gu[bor] = gv[bor] = 0
    q = np.stack([-np.clip(gu, -.8, .8), -np.clip(gv, -.8, .8), np.ones_like(gu)], -1); return q / np.linalg.norm(q, axis=-1, keepdims=True)
def manos():
    p, m = capa('Wolf3D_Body_p'); nn, _ = capa('Wolf3D_Body_nn'); ao = np.clip(tapar(Z['Wolf3D_Body_ao'], m), .3, 1); c = piel(p, nn, ao); mn, mx = H['uvmanos']; n = 512; v, u = np.mgrid[0:n, 0:n] / n; un = np.asarray(Image.open(MPFB + '/textures/mpfb_fingernails.jpg').convert('L')).astype(np.float32)[::-1] / 255
    U = gaussian_filter(map_coordinates(un, [(mn[1] - .002 + v * (mx[1] - mn[1] + .004)) * 2048, (mn[0] - .002 + u * (mx[0] - mn[0] + .004)) * 2048], order=1), .5)[..., None]; c = c * (1 - U * .7) + C((226, 184, 166)) * U * .7
    for L in ('Left', 'Right'):
        for f in ('Index', 'Middle', 'Ring', 'Pinky'):
            for j in (1, 2, 3):
                d = np.linalg.norm(p - JO(L + 'Hand' + f + str(j)), axis=-1); dor = suave(d, .017, .008) * (.20 if j == 1 else .16); c = c * (1 - dor[..., None] * np.array([.35, 1, 1]))   # nudillos
    return guardar(np.clip(c, 0, 1), 'manos.jpg', 92)
def ojo():
    n = 256; y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; r = np.hypot(x, y) / .98; a = np.arctan2(y, x); g = np.random.default_rng(3); f = sum(np.sin(a * k + g.random() * 6) for k in range(9, 60, 4)) / 13; c = np.zeros((n, n, 3)) + C((228, 220, 212)); c *= (1 - .35 * suave(r, .55, 1))[..., None]; c[..., 1:] *= (1 - .10 * suave(r, .5, .9))[..., None]
    ir = .50; I = C((78, 46, 24)) * (1 + .55 * f)[..., None] * (1.25 - .5 * suave(r, .15, ir))[..., None]; I = I * (1 - .75 * suave(r, ir - .09, ir))[..., None]; k = suave(ir + .02 - r, 0, .03)[..., None]; c = c * (1 - k) + I * k; k = suave(.21 - r, 0, .025)[..., None]; c = c * (1 - k) + .012 * k
    c = c * (1 - .30 * suave(y, .15, .75))[..., None]; k = gau(np.hypot(x + .16, y - .20), .055)[..., None]; c = c * (1 - k * .85) + k * .85; return guardar(np.clip(c, 0, 1), 'ojo.jpg', 95)
