"""Paso 3 de la fauna: pinta el pelaje, la piel y las plumas de cada animal punto por punto sobre su forma (no hay fotos: todo es calculado).
Sale <Especie>_<color>.jpg por cada color y <Especie>_normal.png con el relieve del pelo o la pluma. Uso: python3 pintar.py <temporal> <salida> [especies…]"""
import numpy as np, cv2, sys, json, os
from scipy.ndimage import map_coordinates, distance_transform_edt, gaussian_filter
CUERPO, OJO, CUERNO, CASCO, CRIN, NARIZ, PICO, CRESTA, ZANCA, COLA, ALA = range(11)
RED = np.random.default_rng(3).random((48, 48, 48)).astype(np.float32)
def ruido(p, f, oct=1):
    r = 0; s = 0; a = 1.
    for i in range(oct): r = r + a * map_coordinates(RED, ((p * np.float32(f) * 2 ** i + i * 7.3) % 48).T, order=1, mode='grid-wrap'); s += a; a *= .5
    return r / s
def pas(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mez(a, b, t): return a * (1 - t[:, None]) + np.asarray(b, float) * t[:, None]

def colores(E, d):
    """d: p posición, n normal, parte, aux (t a lo largo, s a lo ancho), ojo y boca (distancias), pelo (veta fina 0..1). Devuelve {color: rgb}"""
    p, n, q, t, s = d['p'], d['n'], d['parte'], d['aux'][:, 0], d['aux'][:, 1]; y, z, ax = p[:, 1], p[:, 2], np.abs(p[:, 0]); esp = E['nombre']; M = len(p); R = {}
    def base(c): return np.tile(np.asarray(c, float), (M, 1))
    def fin(c, crin=(.07, .055, .045), casco=(.13, .115, .10), cuerno=(.62, .56, .46), nariz=(.035, .03, .03), pico=(.8, .6, .2), cresta=(.62, .05, .04), zanca=(.72, .56, .2), cola=None, veta=.20):
        c = c * (1 + veta * (d['pelo'] - .5) * 2)[:, None] * (1 + .10 * (ruido(p, 9 / d['tam'], 3) - .5) * 2)[:, None]; c = c * (1 - .20 * pas(.1, -.9, n[:, 1]))[:, None]
        c = mez(c, c * .42, pas(d['rojo'] * 2.6, d['rojo'] * 1.35, d['ojo']) * (q == CUERPO))
        for k, col, var in ((OJO, (.055, .032, .02), 0), (NARIZ, nariz, .1), (CASCO, casco, .25), (CRIN, crin, .5), (PICO, pico, .1), (CRESTA, cresta, .25), (ZANCA, zanca, .3)):
            m = q == k
            if m.any(): c[m] = np.asarray(col) * (1 + var * (d['pelo'][m] - .5) * 2)[:, None]
        m = q == CUERNO
        if m.any(): c[m] = mez(base(cuerno)[m], (.10, .085, .07), pas(.45, 1, t[m])) * (1 + .12 * np.sin(t[m] * 60))[:, None]
        m = q == CASCO
        if m.any(): c[m] *= (.8 + .35 * t[m] + .08 * np.sin(t[m] * 40))[:, None]
        m = q == ZANCA
        if m.any(): c[m] *= (.88 + .12 * np.sign(np.sin(p[m, 1] / d['tam'] * 260)))[:, None]
        return c
    def pluma(c, m, raq=.8, borde=.82):
        """raquis claro al centro y barbas inclinadas"""
        b = .90 + .10 * np.sin((t[m] * 90 + np.abs(s[m]) * 14)); return c * (b * (1 - (1 - borde) * pas(.75, 1, np.abs(s[m]))))[:, None] * np.where(np.abs(s[m]) < .06, raq, 1)[:, None]
    def escamas(c, paso, alto, fuerza=.28):
        """plumón: hileras de plumitas redondas montadas unas sobre otras, de adelante hacia atrás"""
        m = q == CUERPO; a = np.arctan2(ax[m], y[m] - d['eje'][m]); u = z[m] / paso + .35 * ruido(p[m], 20 / d['tam']); f = np.floor(u); g = a * d['radio'][m] / alto + .5 * (f % 2); du = u - f; dg = (g - np.floor(g) - .5) * 2; borde = pas(.0, .30, du - .0 + .22 * dg * dg); c[m] = c[m] * (1 - fuerza + fuerza * (.35 + .65 * borde))[:, None]; d['relieve'][m] = borde; return c
    if esp == 'Vaca':
        def cuerpo(c, osc, mor=.95):
            c = mez(c, osc, .55 * pas(.75, 1.35, y) * pas(.0, .45, z) * (.5 + .5 * ruido(p, 6, 2)) + .35 * pas(.62, .30, y)); c = mez(c, (.085, .07, .065), mor * pas(.105, .055, d['boca'])); return mez(c, (.30, .235, .165), .45 * pas(.28, .02, y) * ruido(p, 14, 2) * 1.6)
        R['blanca'] = fin(cuerpo(base((.735, .70, .635)), (.40, .375, .345)), crin=(.10, .09, .085)); R['parda'] = fin(cuerpo(base((.36, .205, .11)), (.17, .095, .055)), crin=(.09, .06, .04))
        man = pas(.50, .535, ruido(p + 3.1, 3.4, 2)); car = pas(.05, .0, ax - .035) * pas(1.02, 1.1, z); c = mez(base((.055, .045, .04)), (.77, .74, .69), np.clip(np.maximum(man * pas(1.0, .9, z), np.maximum(car, pas(.62, .5, y))), 0, 1)); R['pintada'] = fin(cuerpo(c, (.30, .27, .24) if 0 else (.5, .47, .43), .8), crin=(.6, .57, .52))
        R['roja'] = fin(cuerpo(base((.43, .155, .075)), (.27, .085, .045)), crin=(.30, .11, .06))
    elif esp == 'Caballo':
        patas = lambda a, b: pas(a, b, y); luc = pas(.022, .012, ax + .012 * ruido(p, 30)) * pas(1.52, 1.58, y) * pas(1.05, 1.12, z) * pas(1.74, 1.70, y)
        c = mez(base((.30, .135, .06)), (.045, .03, .025), patas(.66, .42)); c = mez(c, (.10, .055, .035), .9 * pas(.13, .06, d['boca'])); R['castano'] = fin(mez(c, (.40, .22, .11), .35 * pas(-.2, -.9, n[:, 1])), crin=(.035, .028, .025), casco=(.07, .06, .055))
        c = base((.46, .215, .095)); c = mez(c, (.78, .74, .68), np.maximum(luc, patas(.36, .32))); R['alazan'] = fin(mez(c, (.30, .15, .09), .7 * pas(.12, .05, d['boca'])), crin=(.58, .38, .2), casco=(.32, .27, .2))
        rod = ruido(p, 13, 1); c = mez(base((.33, .33, .34)), (.62, .62, .62), pas(.45, .75, rod) * pas(.6, .9, y)); c = mez(c, (.66, .655, .64), .8 * pas(1.25, 1.6, y)); c = mez(c, (.10, .095, .10), np.maximum(patas(.72, .4), .85 * pas(.13, .05, d['boca']))); R['tordillo'] = fin(c, crin=(.30, .295, .29))
    elif esp == 'Perro':
        pecho = pas(.42, .36, y) * pas(.12, .20, z) * pas(.05, .02, ax) ; hoc = pas(.075, .035, d['boca']); pie = pas(.085, .05, y); bajo = pas(-.25, -.85, n[:, 1])
        c = mez(base((.40, .235, .115)), (.60, .44, .28), np.clip(.8 * bajo + .5 * pas(.12, .05, y), 0, 1)); c = mez(c, (.13, .075, .045), .75 * pas(.47, .52, y) * pas(.3, .1, z)); R['cafe'] = fin(mez(mez(c, (.09, .06, .045), .9 * hoc), (.72, .67, .6), pecho), casco=(.05, .04, .04))
        ceja = pas(.017, .010, np.abs(d['ojo'] - .019)) * pas(.60, .63, y) * 0; c = mez(base((.040, .034, .032)), (.42, .20, .08), np.clip(np.maximum(pas(.17, .12, y), .8 * bajo * pas(.3, .2, y)) + .85 * pas(.095, .06, d['boca']) * pas(.0, -.4, n[:, 1]) + ceja, 0, 1)); R['negro'] = fin(mez(c, (.72, .68, .62), pecho * .9))
        R['mono'] = fin(mez(mez(base((.66, .47, .27)), (.80, .70, .56), np.clip(bajo + pecho, 0, 1)), (.30, .20, .13), .6 * hoc))
        man = pas(.50, .53, ruido(p + 1.7, 11, 2)); R['pinto'] = fin(mez(base((.74, .70, .63)), (.23, .12, .065), np.maximum(man * pas(.2, .24, y), pas(.30, .33, z) * pas(.014, .022, ax))))
    elif esp == 'Cerdo':
        c = mez(base((.70, .455, .375)), (.74, .40, .34), np.clip(pas(.06, .02, d['boca']) + .6 * pas(.60, .70, y) * pas(.5, .55, z), 0, 1)); suc = .55 * pas(.40, .10, y) * ruido(p, 12, 3) * 1.5; R['rosado'] = fin(mez(c, (.30, .22, .15), np.clip(suc, 0, .8)), casco=(.28, .2, .15), veta=.13)
        R['negro'] = fin(mez(base((.075, .066, .064)), (.24, .18, .13), np.clip(suc * .8, 0, .7)), casco=(.06, .05, .05), veta=.3); man = pas(.52, .56, ruido(p + 5, 7, 2)); R['pintado'] = fin(mez(mez(c, (.07, .06, .06), man), (.30, .22, .15), np.clip(suc, 0, .8)), casco=(.2, .15, .1), veta=.16)
    elif esp == 'Chiguiro':
        c = mez(base((.27, .155, .078)), (.40, .26, .14), .65 * pas(-.1, -.9, n[:, 1])); c = mez(c, (.15, .095, .06), np.clip(.75 * pas(.085, .03, d['boca']) + .5 * pas(.09, .03, y) + .35 * pas(.42, .56, y), 0, 1)); gris = ruido(p * np.array([1, 1, .3], np.float32), 260, 1); R['cafe'] = fin(c * (.80 + .45 * gris)[:, None], casco=(.06, .05, .05), veta=.42)
    elif esp == 'Gallina':
        cara = pas(.030, .018, np.sqrt((y - .383) ** 2 + (z - .138) ** 2)) * pas(.010, .014, ax)
        def ave(c, col, cuello=None):
            if cuello is not None: c = mez(c, cuello, pas(.27, .33, y) * pas(.02, .07, z))
            c = escamas(c, .017, .016); al = (q == CUERPO) & (ax > .062) & (z < .06); c[al] *= (.88 + .12 * np.sign(np.sin((y[al] * .8 + z[al] * .25) * 420)))[:, None]; c = mez(c, (.55, .07, .05), cara); c = fin(c, pico=(.62, .45, .2), veta=.10); m = q == COLA; c[m] = pluma(base(col)[m], m); return c
        R['roja'] = ave(base((.36, .135, .05)), (.055, .06, .05), (.52, .25, .07)); R['blanca'] = ave(base((.76, .735, .68)), (.74, .71, .65)); R['negra'] = ave(base((.055, .055, .06)), (.035, .05, .045), (.09, .075, .06))
        bar = .5 + .5 * np.sign(np.sin(z * 620 + 2.5 * ruido(p, 60))); R['pinta'] = ave(mez(base((.12, .115, .115)), (.68, .66, .62), bar * .85), (.35, .34, .33))
    elif esp == 'Garza':
        c = escamas(base((.83, .83, .81)), .022, .02, .14); lor = pas(.030, .012, np.sqrt((y - .882) ** 2 + (z - .19) ** 2)) * pas(.004, .009, ax); c = fin(mez(c, (.62, .60, .25), lor), pico=(.80, .52, .10), zanca=(.055, .05, .05), veta=.06); m = q == COLA; c[m] = pluma(base((.84, .84, .82))[m], m); R['blanca'] = c
    else:   # aves en vuelo
        W = {'Gallinazo': (.036, .033, .034), 'GarzaVuelo': (.84, .84, .82), 'Guacamaya': (.60, .035, .03)}[esp]; m = q == ALA; k = q == COLA; e = d['tam'] / 1.9
        c = escamas(base(W), .03 * e * 1.6, .03 * e * 1.6, .16); x = ax / (d['tam'] / 2)
        def alas(c, colA, colC):
            c[m] = pluma(colA[m], m); c[k] = pluma(colC[k], k); return c
        if esp == 'Gallinazo': c = mez(c, (.10, .085, .085), pas(.13 * e * 1.9, .20 * e * 1.9, z) * (q == CUERPO)); R['negro'] = alas(fin(c, pico=(.35, .30, .26), veta=.10), mez(base((.040, .036, .036)), (.40, .39, .38), pas(.62, .74, x) * pas(.95, .6, t)), base((.034, .032, .032)))
        elif esp == 'GarzaVuelo': R['blanca'] = alas(fin(c, pico=(.80, .52, .10), veta=.05), base(W), base(W))
        else:
            cab = pas(d['tam'] * .16, d['tam'] * .19, z) * pas(.006, .012, ax); punta = pas(.35, .75, t)
            R['roja'] = alas(fin(mez(c, (.78, .74, .68), cab * .9), pico=(.62, .55, .46), veta=.08), mez(mez(base((.62, .04, .03)), (.72, .50, .03), pas(-.02, -.05, z / e) * pas(.7, .3, x)), (.03, .10, .42), np.maximum(punta, pas(.45, .6, x))), mez(base((.60, .035, .03)), (.03, .12, .45), pas(.12, .16, ax / d['tam'] * 2) * .9))
            R['azul'] = alas(fin(mez(mez(c * 0 + np.array((.025, .20, .46)), (.80, .47, .03), pas(-.1, -.5, n[:, 1])), (.78, .74, .68), cab * .9), pico=(.05, .05, .05), veta=.08), base((.02, .17, .50)), base((.02, .16, .47)))
    return R

if __name__ == '__main__':
    TMP, OUT = sys.argv[1:3]
    for esp in (sys.argv[3:] or [f[:-6] for f in sorted(os.listdir(TMP)) if f.endswith('_2.npz')]):
        E = json.load(open(f'{TMP}/{esp}.json')); D = np.load(f'{TMP}/{esp}_2.npz'); S = 1024 if E['patas'] == 4 else 512; UV, P, N, Q, A = D['uv'] * S, D['p'], D['n'], D['parte'], D['aux']
        pos = np.zeros((S, S, 3), np.float32); nor = pos.copy(); par = np.full((S, S), -1, np.int16); aux = np.zeros((S, S, 2), np.float32)
        for uv, p, n, q, a in zip(UV, P, N, Q, A):
            x0, y0 = np.maximum(0, np.floor(uv.min(0) - 1)).astype(int); x1, y1 = np.minimum(S - 1, np.ceil(uv.max(0) + 1)).astype(int); X, Y = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); a0, b0, c0 = uv; de = (b0[0] - a0[0]) * (c0[1] - a0[1]) - (c0[0] - a0[0]) * (b0[1] - a0[1])
            if abs(de) < 1e-9: continue
            u = ((X - a0[0]) * (c0[1] - a0[1]) - (c0[0] - a0[0]) * (Y - a0[1])) / de; v = ((b0[0] - a0[0]) * (Y - a0[1]) - (X - a0[0]) * (b0[1] - a0[1])) / de; w = 1 - u - v; tol = -.75 / max(1., np.sqrt(abs(de))); m = (u >= tol) & (v >= tol) & (w >= tol)
            if not m.any(): continue
            iy, ix = np.nonzero(m); K = np.stack([w[m], u[m], v[m]], 1); iy = iy + y0; ix = ix + x0; pos[iy, ix] = K @ p; nn = K @ n; nor[iy, ix] = nn / np.maximum(1e-6, np.linalg.norm(nn, axis=1, keepdims=True)); par[iy, ix] = q; aux[iy, ix] = K @ a
        lleno = par >= 0; I = distance_transform_edt(~lleno, return_distances=False, return_indices=True); m = lleno; p = pos[m]; q = par[m]; tam = float((P.reshape(-1, 3).max(0) - P.reshape(-1, 3).min(0)).max())
        area3 = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1).sum() / 2; tx = np.sqrt(area3 / max(1, m.sum())); f = .62 / tx                     # tamaño de un punto de la textura en metros
        oj = [np.array(d['p']) for d in E['duras'] if d['tipo'] == 'ojo']; ro = [d['r'] for d in E['duras'] if d['tipo'] == 'ojo'][0]; ap = p.copy(); ap[:, 0] = np.abs(ap[:, 0]); alto = P[..., 1].max()
        pata = np.clip(1.6 - p[:, 1] / max(1e-6, alto * .34), 0, 1) if E['patas'] == 4 else np.zeros(len(p)); v1 = ruido(p * np.array([1, 1, .10], np.float32), f) * .65 + ruido(p * np.array([1, 1, .2], np.float32) + 9, f * .45) * .35; v2 = ruido(p * np.array([1, .10, 1], np.float32), f) * .65 + ruido(p * np.array([1, .2, 1], np.float32) + 9, f * .45) * .35; cr = q == CRIN; pelo = v1 * (1 - pata) + v2 * pata; pelo[cr] = v2[cr]; pelo = np.clip(.5 + (pelo - pelo.mean()) / max(1e-6, pelo.std()) * .22, 0, 1)
        cu = {h['n']: h for h in E['huesos']}; ejey = np.full(len(p), (np.array(cu['cadera']['a'])[1] + np.array(cu['cadera']['b'])[1]) / 2)
        d = dict(p=p, n=nor[m], parte=q, aux=aux[m], ojo=np.linalg.norm(ap - oj[0], axis=1), rojo=ro, boca=np.linalg.norm(p - np.array(E['boca']), axis=1), pelo=pelo, tam=tam, eje=ejey, radio=np.maximum(.01, np.hypot(ap[:, 0], p[:, 1] - ejey)), relieve=np.zeros(len(p)))
        for nom, c in colores(E, d).items():
            im = np.zeros((S, S, 3), np.float32); im[m] = np.clip(c, 0, 1); im = im[I[0], I[1]]; im = np.clip(im, 0, 1) ** (1 / 2.2); cv2.imwrite(f'{OUT}/{esp}_{nom}.jpg', (im[::-1, :, ::-1] * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])
        fz = np.where(np.isin(q, (OJO, NARIZ, PICO)), 0, np.where(q == CUERPO, 1.0, .6)); al = np.zeros((S, S), np.float32); al[m] = pelo * fz * (1.0 if E['patas'] == 4 else .25) + d['relieve'] * 1.3 + np.where(q >= COLA, .5 * np.sin(aux[m][:, 0] * 90 + np.abs(aux[m][:, 1]) * 14) - 1.0 * np.abs(aux[m][:, 1]), 0) * .5; al = gaussian_filter(al[I[0], I[1]], .6); gy, gx = np.gradient(al); k = 1.5; nn = np.stack([-gx * k, -gy * k, np.ones_like(al)], -1); nn /= np.linalg.norm(nn, axis=-1, keepdims=True); im = nn * .5 + .5
        cv2.imwrite(f'{OUT}/{esp}_normal.png', (im[::-1, :, ::-1] * 255 + .5).astype(np.uint8)); print(esp, S, 'punto', round(tx * 1000, 2), 'mm', 'ocupa', round(m.mean(), 2))
