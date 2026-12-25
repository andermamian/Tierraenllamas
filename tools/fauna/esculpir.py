"""Paso 1 de la fauna: esculpe cada animal con volúmenes suaves (músculos, costillas, papada, giba…) y saca la malla.
Unidades en metros, coordenadas de Unity (x derecha, y arriba, z adelante, piso en y=0). Todo es simétrico: se modela el lado derecho.
Uso: python3 esculpir.py <carpeta_temporal> [especies…]      después: armar.py (Blender) y pintar.py"""
import numpy as np, sys, os, json
from skimage import measure
V = np.array

class Forma:
    """lista de volúmenes que se funden: C cápsula con dos radios, E elipsoide, S lo mismo pero quitando material"""
    def __init__(s): s.p = []; s.duras = []; s.huesos = []
    def C(s, a, b, ra, rb, k=.04, ancho=1.0, quita=False): s.p.append(('C', V(a, float), V(b, float), ra, rb, k, ancho, quita)); return s
    def E(s, c, r, k=.04, rx=0.0, ry=0.0, rz=0.0, quita=False): s.p.append(('E', V(c, float), V(r, float), rot(rx, ry, rz), 0, k, 1, quita)); return s
    def cadena(s, pts, k=.03, ancho=1.0):
        for (a, ra), (b, rb) in zip(pts, pts[1:]): s.C(a, b, ra, rb, k, ancho)
        return s
    def hueso(s, n, padre, a, b, r): s.huesos.append(dict(n=n, padre=padre, a=list(map(float, a)), b=list(map(float, b)), r=float(r)))
    def dura(s, tipo, hueso, **k): s.duras.append(dict(tipo=tipo, hueso=hueso, **k))
    def campo(s, P):
        d = None; X = P.copy(); X[..., 0] = np.abs(X[..., 0])
        for t, a, b, c, rb, k, an, q in s.p:
            if t == 'C':
                Q = X.copy(); A = a.copy(); B = b.copy()
                if an != 1: Q[..., 0] = A[0] + (Q[..., 0] - A[0]) / an if A[0] > 1e-6 else Q[..., 0] / an
                ab = B - A; L = max(1e-9, ab @ ab); h = np.clip(((Q - A) @ ab) / L, 0, 1); e = np.sqrt((((Q - A) - h[..., None] * ab) ** 2).sum(-1)) - (c + (rb - c) * h)
                if an < 1: e = e * an
            else:
                Q = (X - a) @ c.T.astype(np.float32) if c is not None else X - a; k0 = np.sqrt(((Q / b) ** 2).sum(-1)); k1 = np.sqrt(((Q / (b * b)) ** 2).sum(-1)); e = k0 * (k0 - 1) / np.maximum(k1, 1e-9)
            e = e.astype(np.float32)
            if d is None: d = e; continue
            if q: h = np.maximum(k - np.abs(-e - d), 0) / k; d = np.maximum(d, -e) + h * h * k / 4
            else: h = np.maximum(k - np.abs(d - e), 0) / k; d = np.minimum(d, e) - h * h * k / 4
        return d
def rot(rx, ry, rz):
    if not (rx or ry or rz): return None
    a, b, c = np.radians([rx, ry, rz]); X = V([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); Y = V([[np.cos(b), 0, np.sin(b)], [0, 1, 0], [-np.sin(b), 0, np.cos(b)]]); Z = V([[np.cos(c), -np.sin(c), 0], [np.sin(c), np.cos(c), 0], [0, 0, 1]])
    return (Z @ Y @ X).T
class Cara:
    """marco de la cabeza: u de la nuca al hocico, v hacia arriba del cráneo, x hacia el lado"""
    def __init__(s, nuca, hocico): s.o = V(nuca, float); d = V(hocico, float) - s.o; s.L = np.linalg.norm(d); s.u = d / s.L; s.v = V([0, s.u[2], -s.u[1]]); s.ang = -np.degrees(np.arctan2(s.u[1], s.u[2]))
    def __call__(s, u, v=0., x=0.): p = s.o + s.u * u + s.v * v; return (x, p[1], p[2])

def patas(F, tras, dela, k=.035, dedos='pezuna', rp=.05):
    """tras y dela: [(punto, radio)…] de la cadera a la punta del pie; crea carne y huesos"""
    for pref, P in (('tras', tras), ('del', dela)):
        F.cadena(P[:4], k); (f, rf), (t, rt) = P[3], P[4]
        if dedos == 'pezuna': F.C(f, (t[0], rp * 1.05, t[2] - rp * .1), rf * 1.05, rp * .78, k * .5)
        else: F.C(f, (t[0], rp * .75, t[2] - rp * .5), rf, rp * .8, k * .5); F.E((t[0], rp * .62, t[2] + rp * .1), (rp * 1.0, rp * .66, rp * 1.45), k * .5)
        for lado, sx in (('D', 1), ('I', -1)):
            m = lambda p: (p[0] * sx, p[1], p[2]); base = 'cadera' if pref == 'tras' else 'pecho'
            for i, (n) in enumerate(('1', '2', '3', '4')): F.hueso(f'{pref}{lado}{n}', base if i == 0 else f'{pref}{lado}{i}', m(P[i][0]), m(P[i + 1][0]), P[i][1])
        if dedos == 'pezuna': F.dura('pezuna', pref, p=list(map(float, t)), r=rp, hendida=F.hendida)

def vaca():
    F = Forma(); F.hendida = True; F.nombre = 'Vaca'; F.voxel = .0125; F.tris = 5200; F.patas = 4
    # tronco
    F.E((0, .98, -.05), (.315, .335, .66), .05).E((0, .91, .36), (.235, .335, .34), .14).E((0, 1.08, -.58), (.225, .225, .33), .14).E((0, .79, -.02), (.285, .245, .47), .14).E((0, .98, -.30), (.29, .27, .34), .14)
    F.C((0, 1.25, -.62), (0, 1.27, .34), .075, .085, .13).E((0, 1.345, .36), (.105, .175, .215), .16, rx=-22)                                    # lomo y giba
    F.E((.185, 1.18, -.50), (.055, .06, .085), .06).E((.12, 1.12, -.87), (.045, .06, .05), .06)                                                    # huesos de la cadera
    F.E((.175, 1.06, .42), (.085, .25, .14), .08, rx=16).E((.185, .88, .53), (.065, .10, .09), .09).E((.165, .98, -.60), (.105, .30, .235), .10, rx=12).E((.15, .90, -.76), (.085, .22, .11), .08, rx=6).E((.185, .74, -.52), (.065, .17, .115), .07, rx=36)  # paleta, encuentro, muslo
    F.E((0, .68, -.46), (.135, .10, .15), .06)                                                                                                    # ubre
    # cuello y papada
    F.cadena([((0, 1.10, .48), .235), ((0, 1.22, .78), .172), ((0, 1.37, 1.01), .118)], .12, .66); F.cadena([((0, 1.12, 1.03), .05), ((0, .93, .83), .115), ((0, .70, .58), .12)], .07, .26)
    H = Cara((0, 1.46, 1.03), (0, 1.11, 1.36)); F.C(H(.02), H(.20), .098, .088, .05, .92).C(H(.18), H(.44), .082, .064, .05, .95).E(H(.13, -.085, .035), (.045, .085, .115), .05, rx=H.ang).C(H(.18, -.09), H(.42, -.045), .045, .036, .04)
    F.E(H(.45, -.004), (.071, .060, .055), .035, rx=H.ang).E(H(.155, .035, .085), (.026, .032, .042), .025, rx=H.ang).E(H(.155, .028, .107), (.017, .015, .021), .012, rx=H.ang, quita=True).E(H(.488, .018, .036), (.013, .011, .015), .012, quita=True).C(H(.34, -.05, .03), H(.49, -.045, .0), .006, .006, .012, quita=True)
    F.C(H(.0, .055), H(.05, .08, .04), .05, .035, .04)
    F.C(H(.035, .045, .085), H(.06, -.02, .20), .028, .046, .025, 1).C(H(.06, -.02, .20), H(.09, -.115, .255), .046, .012, .03)                 # orejas largas y caídas
    F.C(H(.075, -.01, .165), H(.105, -.08, .235), .022, .012, .012, quita=True)
    F.dura('ojo', 'cabeza', p=H(.155, .029, .097), r=.0205); F.dura('cuerno', 'cabeza', pts=[H(.005, .10, .065), H(-.035, .17, .115), H(-.10, .225, .125), H(-.17, .245, .10)], r=.026)
    patas(F, [((.165, 1.08, -.60), .135), ((.205, .80, -.42), .092), ((.165, .52, -.79), .047), ((.155, .15, -.735), .035), ((.155, 0, -.70), .04)],
             [((.185, .92, .57), .085), ((.175, .76, .42), .092), ((.15, .435, .475), .049), ((.145, .14, .45), .033), ((.145, 0, .50), .04)], .05, rp=.058)
    F.E((.158, .51, -.80), (.038, .055, .05), .03).E((.15, .43, .48), (.042, .052, .046), .03).E((.155, .15, -.74), (.042, .04, .044), .03).E((.145, .145, .45), (.04, .038, .042), .03)
    F.cadena([((0, 1.22, -.88), .05), ((0, 1.05, -1.0), .026), ((0, .62, -1.02), .014)], .04)
    F.dura('mechon', 'cola3', a=(0, .64, -1.02), b=(0, .34, -1.0), r=.045, n=9, mat='crin')
    esp = [('cadera', '', (0, 1.12, -.62), (0, 1.15, -.25), .3), ('lomo', 'cadera', (0, 1.15, -.25), (0, 1.15, .15), .32), ('pecho', 'lomo', (0, 1.15, .15), (0, 1.13, .55), .3), ('cuello1', 'pecho', (0, 1.13, .55), (0, 1.24, .80), .18), ('cuello2', 'cuello1', (0, 1.24, .80), (0, 1.40, 1.0), .13), ('cabeza', 'cuello2', (0, 1.40, 1.0), H(.5), .1),
           ('cola1', 'cadera', (0, 1.22, -.88), (0, 1.05, -1.0), .04), ('cola2', 'cola1', (0, 1.05, -1.0), (0, .8, -1.02), .03), ('cola3', 'cola2', (0, .8, -1.02), (0, .4, -1.0), .03)]
    for e in esp: F.hueso(*e)
    for l, s in (('D', 1), ('I', -1)): a, b = H(.035, .045, .085), H(.09, -.115, .255); F.hueso('oreja' + l, 'cabeza', (a[0] * s, a[1], a[2]), (b[0] * s, b[1], b[2]), .035)
    F.boca = H(.5, -.03); return F

def caballo():
    F = Forma(); F.hendida = False; F.nombre = 'Caballo'; F.voxel = .0125; F.tris = 5400; F.patas = 4
    F.E((0, 1.13, .02), (.262, .30, .56), .05).E((0, 1.11, .38), (.215, .31, .30), .12).E((0, 1.22, -.50), (.235, .245, .32), .12).E((0, 1.0, -.02), (.21, .19, .42), .1).C((0, 1.40, -.42), (0, 1.40, .36), .07, .075, .13).E((0, 1.47, .34), (.05, .06, .17), .1)
    F.E((.15, 1.24, .42), (.07, .235, .125), .08, rx=20).E((.15, 1.05, .57), (.065, .10, .085), .09).E((0, 1.04, .60), (.14, .15, .10), .09).E((.145, 1.13, -.56), (.10, .29, .225), .11, rx=12).E((.125, 1.10, -.74), (.08, .24, .10), .09, rx=4).E((.16, .92, -.46), (.062, .18, .115), .07, rx=36)
    F.cadena([((0, 1.26, .46), .275), ((0, 1.46, .72), .205), ((0, 1.66, .92), .140), ((0, 1.735, .99), .112)], .10, .47)
    H = Cara((0, 1.80, 1.00), (0, 1.36, 1.36)); F.C(H(.03), H(.22), .088, .080, .05, .80).C(H(.20), H(.50), .076, .052, .05, .80).E(H(.15, -.10, .038), (.030, .085, .10), .04, rx=H.ang).C(H(.22, -.095), H(.50, -.042), .040, .030, .04, .8)
    F.E(H(.535, -.004), (.050, .050, .050), .035, rx=H.ang).E(H(.17, .030, .064), (.022, .030, .040), .025, rx=H.ang).E(H(.17, .024, .083), (.016, .014, .019), .012, rx=H.ang, quita=True).E(H(.565, .012, .036), (.012, .013, .017), .014, quita=True).C(H(.46, -.052, .025), H(.575, -.04, 0), .005, .005, .01, quita=True)
    F.C(H(.015, .055, .042), H(-.04, .125, .062), .030, .031, .02).C(H(-.04, .125, .062), H(-.10, .185, .058), .031, .008, .02).C(H(-.02, .115, .083), H(-.075, .165, .080), .016, .009, .01, quita=True)
    F.dura('ojo', 'cabeza', p=H(.17, .025, .073), r=.0195)
    patas(F, [((.15, 1.20, -.55), .13), ((.175, .96, -.36), .088), ((.135, .58, -.72), .046), ((.125, .17, -.68), .034), ((.125, 0, -.61), .04)],
             [((.155, 1.08, .60), .085), ((.145, .90, .45), .088), ((.125, .50, .49), .045), ((.12, .16, .48), .032), ((.12, 0, .56), .04)], .05, rp=.06)
    F.E((.13, .575, -.735), (.036, .055, .052), .03).E((.125, .495, .495), (.040, .052, .044), .03).E((.125, .17, -.68), (.040, .038, .044), .03).E((.12, .165, .48), (.038, .036, .042), .03)
    F.C((0, 1.34, -.78), (0, 1.22, -.90), .05, .03, .05)
    crin = [(0, 1.83, .955), (0, 1.76, .83), (0, 1.66, .70), (0, 1.56, .56), (0, 1.48, .42)]
    F.dura('crin', 'cuello', pts=crin, largo=.23, r=.022, mat='crin'); F.dura('mechon', 'cabeza', a=H(-.01, .10), b=H(.17, .10), r=.03, n=5, mat='crin')
    F.dura('mechon', 'cola', a=(0, 1.30, -.84), b=(0, .42, -.93), r=.075, n=22, mat='crin')
    esp = [('cadera', '', (0, 1.25, -.55), (0, 1.27, -.2), .28), ('lomo', 'cadera', (0, 1.27, -.2), (0, 1.28, .15), .28), ('pecho', 'lomo', (0, 1.28, .15), (0, 1.27, .5), .28), ('cuello1', 'pecho', (0, 1.27, .5), (0, 1.48, .76), .18), ('cuello2', 'cuello1', (0, 1.48, .76), (0, 1.73, .98), .13), ('cabeza', 'cuello2', (0, 1.73, .98), H(.57), .1),
           ('cola1', 'cadera', (0, 1.33, -.80), (0, 1.1, -.92), .05), ('cola2', 'cola1', (0, 1.1, -.92), (0, .8, -.94), .05), ('cola3', 'cola2', (0, .8, -.94), (0, .42, -.93), .05)]
    for e in esp: F.hueso(*e)
    for l, s in (('D', 1), ('I', -1)): a, b = H(.015, .06, .042), H(-.10, .165, .05); F.hueso('oreja' + l, 'cabeza', (a[0] * s, a[1], a[2]), (b[0] * s, b[1], b[2]), .03)
    F.boca = H(.575, -.03); return F

def perro():
    F = Forma(); F.hendida = False; F.nombre = 'Perro'; F.voxel = .0052; F.tris = 4200; F.patas = 4
    F.E((0, .405, .10), (.080, .118, .165), .03).E((0, .425, -.09), (.066, .082, .17), .06).E((0, .445, -.22), (.066, .078, .10), .05).C((0, .50, -.20), (0, .505, .14), .026, .03, .05)
    F.E((.052, .43, .17), (.030, .085, .050), .03, rx=14).E((.050, .385, -.235), (.036, .105, .080), .035, rx=14).E((.056, .30, -.20), (.024, .070, .042), .03, rx=38).E((0, .35, .22), (.045, .055, .05), .04)
    F.cadena([((0, .455, .21), .066), ((0, .53, .29), .050), ((0, .585, .34), .047)], .035, .88)
    H = Cara((0, .625, .335), (0, .555, .545)); F.E(H(.055, -.004), (.053, .052, .068), .02, rx=H.ang).C(H(.10, -.012), H(.20, -.014), .031, .0225, .022, .88).C(H(.08, -.040), H(.185, -.034), .022, .014, .018).E(H(.055, -.03, .034), (.018, .028, .034), .02, rx=H.ang)
    F.E(H(.208, -.004), (.0145, .012, .012), .006).E(H(.092, .016, .026), (.012, .012, .016), .012, rx=H.ang).E(H(.10, .012, .032), (.0085, .008, .010), .006, rx=H.ang, quita=True).C(H(.12, -.030, .02), H(.215, -.024, 0), .0025, .0025, .006, quita=True)
    F.C(H(.022, .030, .034), H(.0, .072, .050), .019, .016, .012, .55).C(H(.0, .072, .050), H(.045, .066, .068), .0155, .005, .012, .55)                # orejas a medio doblar
    F.dura('ojo', 'cabeza', p=H(.097, .0125, .0275), r=.0098); F.dura('nariz', 'cabeza', p=H(.214, -.002), r=.0125)
    patas(F, [((.045, .445, -.235), .050), ((.062, .325, -.155), .034), ((.050, .160, -.300), .0165), ((.050, .035, -.280), .0145), ((.050, 0, -.245), .015)],
             [((.048, .385, .215), .034), ((.055, .295, .135), .026), ((.048, .120, .165), .0165), ((.048, .030, .165), .0145), ((.048, 0, .200), .015)], .022, 'garra', rp=.022)
    F.cadena([((0, .485, -.295), .021), ((0, .535, -.385), .0175), ((0, .585, -.42), .0165), ((0, .64, -.425), .014), ((0, .69, -.395), .008)], .02)
    esp = [('cadera', '', (0, .45, -.25), (0, .46, -.1), .08), ('lomo', 'cadera', (0, .46, -.1), (0, .46, .05), .08), ('pecho', 'lomo', (0, .46, .05), (0, .455, .2), .09), ('cuello1', 'pecho', (0, .455, .2), (0, .53, .29), .055), ('cuello2', 'cuello1', (0, .53, .29), (0, .60, .345), .045), ('cabeza', 'cuello2', (0, .60, .345), H(.21), .045),
           ('cola1', 'cadera', (0, .485, -.305), (0, .53, -.385), .02), ('cola2', 'cola1', (0, .53, -.385), (0, .615, -.425), .02), ('cola3', 'cola2', (0, .615, -.425), (0, .69, -.38), .015)]
    for e in esp: F.hueso(*e)
    for l, s in (('D', 1), ('I', -1)): a, b = H(.022, .030, .034), H(.045, .066, .068); F.hueso('oreja' + l, 'cabeza', (a[0] * s, a[1], a[2]), (b[0] * s, b[1], b[2]), .015)
    F.boca = H(.2, -.03); return F

def cerdo():
    F = Forma(); F.hendida = True; F.nombre = 'Cerdo'; F.voxel = .0078; F.tris = 4200; F.patas = 4
    F.E((0, .48, -.02), (.19, .20, .42), .04).E((0, .47, .26), (.17, .205, .20), .1).E((0, .50, -.33), (.175, .195, .20), .1).E((0, .355, -.03), (.175, .15, .30), .12).C((0, .62, -.3), (0, .63, .2), .05, .06, .1)
    F.E((.115, .47, .27), (.06, .15, .095), .05, rx=12).E((.11, .42, -.37), (.075, .19, .15), .07, rx=10).cadena([((0, .52, .34), .165), ((0, .53, .50), .135)], .09)
    H = Cara((0, .60, .52), (0, .40, .80)); F.C(H(.0), H(.13), .118, .084, .05).C(H(.12), H(.31), .074, .049, .05).E(H(.08, -.075, .05), (.055, .07, .09), .05, rx=H.ang).C(H(.10, -.08), H(.27, -.045), .045, .026, .03)
    F.C(H(.305), H(.335), .044, .046, .012).E(H(.342, .004, .017), (.0085, .012, .014), .005, quita=True).E(H(.13, .042, .060), (.017, .017, .022), .016, rx=H.ang).E(H(.137, .04, .073), (.010, .008, .011), .007, rx=H.ang, quita=True).C(H(.16, -.066, .03), H(.32, -.047, 0), .004, .004, .008, quita=True)
    F.C(H(.02, .075, .068), H(.05, .135, .105), .042, .040, .025, .5).C(H(.05, .135, .105), H(.155, .115, .115), .040, .010, .025, .5)
    F.dura('ojo', 'cabeza', p=H(.135, .040, .064), r=.0115)
    patas(F, [((.115, .46, -.36), .11), ((.125, .33, -.27), .070), ((.11, .20, -.39), .036), ((.105, .075, -.365), .027), ((.105, 0, -.33), .03)],
             [((.115, .44, .33), .075), ((.12, .33, .25), .060), ((.105, .19, .285), .036), ((.10, .070, .275), .027), ((.10, 0, .31), .03)], .04, rp=.036)
    F.cadena([((0, .58, -.50), .018), ((.0, .60, -.545), .013), ((.0, .55, -.575), .011), ((0, .515, -.545), .010), ((0, .53, -.565), .006)], .012)
    esp = [('cadera', '', (0, .52, -.36), (0, .53, -.12), .19), ('lomo', 'cadera', (0, .53, -.12), (0, .53, .1), .2), ('pecho', 'lomo', (0, .53, .1), (0, .53, .35), .2), ('cuello1', 'pecho', (0, .53, .35), (0, .54, .44), .15), ('cuello2', 'cuello1', (0, .54, .44), (0, .56, .53), .13), ('cabeza', 'cuello2', (0, .56, .53), H(.34), .09),
           ('cola1', 'cadera', (0, .58, -.50), (0, .60, -.545), .02), ('cola2', 'cola1', (0, .60, -.545), (0, .55, -.575), .02), ('cola3', 'cola2', (0, .55, -.575), (0, .52, -.55), .02)]
    for e in esp: F.hueso(*e)
    for l, s in (('D', 1), ('I', -1)): a, b = H(.02, .075, .068), H(.155, .115, .115); F.hueso('oreja' + l, 'cabeza', (a[0] * s, a[1], a[2]), (b[0] * s, b[1], b[2]), .035)
    F.boca = H(.33, -.04); return F

def chiguiro():
    F = Forma(); F.hendida = False; F.nombre = 'Chiguiro'; F.voxel = .0072; F.tris = 3800; F.patas = 4
    F.E((0, .37, -.05), (.165, .185, .36), .04).E((0, .37, .18), (.145, .175, .19), .09).E((0, .385, -.29), (.155, .175, .17), .09).E((0, .29, -.05), (.14, .12, .28), .07).C((0, .50, -.28), (0, .51, .16), .045, .05, .09)
    F.E((.10, .36, .22), (.05, .12, .08), .045, rx=12).E((.09, .31, -.30), (.07, .165, .125), .06, rx=10).cadena([((0, .42, .26), .13), ((0, .475, .38), .105)], .08, .92)
    H = Cara((0, .545, .37), (0, .475, .66)); F.C(H(.02, -.01), H(.15, -.012), .078, .074, .05, .82).C(H(.14, -.012), H(.255, -.018), .070, .058, .045, .80).E(H(.27, -.02), (.047, .062, .036), .03, rx=H.ang).E(H(.10, -.06, .025), (.042, .05, .085), .04, rx=H.ang)   # cabeza cuadrada
    F.E(H(.10, .046, .050), (.014, .014, .020), .014, rx=H.ang).E(H(.105, .044, .060), (.009, .0075, .010), .006, rx=H.ang, quita=True).E(H(.298, .012, .020), (.006, .009, .008), .007, quita=True).C(H(.20, -.058, .03), H(.30, -.058, 0), .0035, .0035, .007, quita=True)
    F.C(H(.022, .055, .046), H(.0, .092, .058), .019, .013, .012, .7).E(H(.018, .083, .062), (.007, .010, .010), .006, quita=True)
    F.dura('ojo', 'cabeza', p=H(.103, .044, .052), r=.0105)
    patas(F, [((.10, .33, -.30), .085), ((.115, .24, -.215), .052), ((.10, .115, -.325), .026), ((.095, .040, -.30), .021), ((.095, 0, -.255), .02)],
             [((.10, .32, .26), .055), ((.10, .235, .185), .043), ((.09, .12, .215), .025), ((.085, .038, .215), .020), ((.085, 0, .255), .02)], .03, 'garra', rp=.030)
    esp = [('cadera', '', (0, .41, -.30), (0, .42, -.12), .16), ('lomo', 'cadera', (0, .42, -.12), (0, .42, .06), .17), ('pecho', 'lomo', (0, .42, .06), (0, .43, .25), .16), ('cuello1', 'pecho', (0, .43, .25), (0, .455, .33), .12), ('cuello2', 'cuello1', (0, .455, .33), (0, .50, .39), .10), ('cabeza', 'cuello2', (0, .50, .39), H(.29), .08)]
    for e in esp: F.hueso(*e)
    for l, s in (('D', 1), ('I', -1)): a, b = H(.022, .055, .046), H(.0, .092, .058); F.hueso('oreja' + l, 'cabeza', (a[0] * s, a[1], a[2]), (b[0] * s, b[1], b[2]), .015)
    F.boca = H(.29, -.05); return F

def zancas(F, cad, rod, tob, pie, r, dedo):
    """patas de ave: muslo emplumado, zanca y cuatro dedos"""
    F.C(cad, rod, r[0], r[1], .012); 
    for lado, sx in (('D', 1), ('I', -1)):
        m = lambda p: (p[0] * sx, p[1], p[2]); F.hueso('pata' + lado + '1', 'cadera', m(cad), m(rod), r[0]); F.hueso('pata' + lado + '2', 'pata' + lado + '1', m(rod), m(tob), r[1]); F.hueso('pata' + lado + '3', 'pata' + lado + '2', m(tob), m(pie), r[2]); F.hueso('pata' + lado + '4', 'pata' + lado + '3', m(pie), m((pie[0], pie[1], pie[2] + dedo)), r[2])
    F.dura('zanca', 'pata', rod=rod, tob=tob, pie=pie, r=r[2], dedo=dedo)

def gallina():
    F = Forma(); F.nombre = 'Gallina'; F.voxel = .0033; F.tris = 3000; F.patas = 2
    F.E((0, .225, .0), (.078, .080, .115), .02, rx=-12).E((0, .215, .065), (.066, .072, .070), .04).cadena([((0, .255, .075), .052), ((0, .32, .115), .032), ((0, .365, .125), .024)], .035)
    F.E((.066, .235, -.015), (.018, .052, .088), .012, rx=-14)                                                                                      # ala recogida
    F.C((0, .25, -.085), (0, .30, -.15), .046, .024, .035, .7)
    H = Cara((0, .388, .118), (0, .383, .178)); F.E(H(.012), (.0205, .022, .027), .012)
    F.dura('ojo', 'cabeza', p=H(.017, .004, .0165), r=.0045); F.dura('pico', 'cabeza', a=H(.033, -.002), b=H(.062, -.009), r=.0085); F.dura('cresta', 'cabeza', p=H(.012, .018), l=.044, h=.026); F.dura('barbas', 'cabeza', p=H(.026, -.014, .007), l=.024)
    for i, (an, l) in enumerate([(62, .125), (52, .145), (40, .15), (28, .14), (16, .12)]): F.dura('pluma', 'cola1', p=(0, .275 + .004 * (4 - i), -.125), ang=an, l=l, w=.034, abre=7 + i * 4, mat='cola')
    zancas(F, (.034, .185, .0), (.040, .125, .022), (.040, .075, -.010), (.042, .008, .005), (.032, .015, .0058), .042)
    esp = [('cadera', '', (0, .24, -.06), (0, .24, .0), .08), ('pecho', 'cadera', (0, .24, .0), (0, .255, .075), .08), ('cuello1', 'pecho', (0, .255, .075), (0, .32, .115), .04), ('cuello2', 'cuello1', (0, .32, .115), (0, .375, .125), .028), ('cabeza', 'cuello2', (0, .375, .125), (0, .38, .18), .025), ('cola1', 'cadera', (0, .265, -.10), (0, .36, -.2), .04)]
    for e in esp: F.hueso(*e)
    F.boca = (0, .372, .18); return F

def garza():
    F = Forma(); F.nombre = 'Garza'; F.voxel = .0042; F.tris = 3000; F.patas = 2
    F.E((0, .56, -.03), (.066, .075, .165), .02, rx=-24).E((0, .545, .055), (.05, .06, .075), .04, rx=-20).E((.052, .565, -.055), (.018, .052, .150), .012, rx=-26).C((0, .505, -.16), (0, .45, -.27), .034, .012, .03, .8)
    F.cadena([((0, .575, .085), .038), ((0, .60, .165), .026), ((0, .675, .185), .021), ((0, .745, .14), .018), ((0, .82, .125), .0165), ((0, .875, .155), .016)], .02)
    H = Cara((0, .888, .152), (0, .872, .215)); F.E(H(.016), (.0165, .018, .031), .01)
    F.dura('ojo', 'cabeza', p=H(.028, .003, .0125), r=.0042); F.dura('pico', 'cabeza', a=H(.036, -.001), b=H(.150, -.006), r=.0085)
    for i in range(5): F.dura('pluma', 'cadera', p=(0, .53 - i * .012, -.14 - i * .012), ang=-28 - i * 2, l=.17 - i * .01, w=.030, abre=5 + i * 6, mat='cola')
    zancas(F, (.030, .505, -.03), (.034, .40, .012), (.034, .235, -.018), (.036, .010, .0), (.030, .011, .0058), .065)
    esp = [('cadera', '', (0, .54, -.10), (0, .56, .0), .07), ('pecho', 'cadera', (0, .56, .0), (0, .58, .085), .06), ('cuello1', 'pecho', (0, .58, .085), (0, .675, .185), .03), ('cuello2', 'cuello1', (0, .675, .185), (0, .80, .125), .022), ('cabeza', 'cuello2', (0, .80, .125), (0, .87, .3), .02), ('cola1', 'cadera', (0, .50, -.17), (0, .43, -.3), .04)]
    for e in esp: F.hueso(*e)
    F.boca = (0, .865, .30); return F

def volador(nombre, tam, cuello, pico, cola, dedos, color_pata=True):
    """ave en vuelo, mirando a +z, alas abiertas de plumas sueltas (cada pluma es una pieza: la silueta se recorta de verdad)"""
    F = Forma(); F.nombre = nombre; F.voxel = .0065 * tam; F.tris = 1100; F.patas = 0; e = tam
    F.E((0, 0, 0), (.075 * e, .070 * e, .20 * e), .02 * e).E((0, -.01 * e, .10 * e), (.070 * e, .068 * e, .10 * e), .05 * e).C((0, 0, -.15 * e), (0, .01 * e, -.27 * e), .045 * e, .018 * e, .04 * e)
    F.C((0, .005 * e, .16 * e), (0, .02 * e, (.16 + cuello) * e), .048 * e, .030 * e, .04 * e); hz = .16 + cuello; F.E((0, .025 * e, (hz + .03) * e), (.033 * e, .034 * e, .048 * e), .02 * e)
    F.C((.04 * e, .03 * e, .09 * e), (.30 * e, .035 * e, .15 * e), .032 * e, .017 * e, .03 * e).C((.30 * e, .035 * e, .15 * e), (.60 * e, .035 * e, .10 * e), .017 * e, .009 * e, .02 * e)                    # brazo del ala
    F.dura('ojo', 'cabeza', p=(.026 * e, .032 * e, (hz + .045) * e), r=.0065 * e); F.dura('pico', 'cabeza', a=(0, .022 * e, (hz + .06) * e), b=(0, (.022 - pico[1]) * e, (hz + .06 + pico[0]) * e), r=pico[2] * e, gancho=pico[3])
    F.dura('ala', 'ala', e=e, dedos=dedos); 
    n = cola[0]
    for i in range(n): t = i / max(1, n - 1) * 2 - 1; F.dura('pluma', 'cola1', p=(0, .005 * e + .001 * abs(i - n // 2), -.24 * e), ang=-2, l=cola[1] * e * (1 - cola[3] * abs(t)), w=cola[2] * e, abre=t * cola[4], centro=True, mat='cola')
    for x in [('cadera', '', (0, 0, -.1 * e), (0, 0, .15 * e), .08 * e), ('cabeza', 'cadera', (0, .01 * e, .16 * e), (0, .02 * e, (hz + .1) * e), .04 * e), ('cola1', 'cadera', (0, 0, -.2 * e), (0, 0, -.5 * e), .05 * e)]: F.hueso(*x)
    for l, s in (('D', 1), ('I', -1)): F.hueso('ala' + l + '1', 'cadera', (.05 * e * s, .03 * e, .06 * e), (.30 * e * s, .035 * e, .06 * e), .04 * e); F.hueso('ala' + l + '2', 'ala' + l + '1', (.30 * e * s, .035 * e, .06 * e), (.95 * e * s, .035 * e, 0), .03 * e)
    F.boca = (0, 0, hz * e); return F
ESPECIES = dict(Vaca=vaca, Caballo=caballo, Perro=perro, Cerdo=cerdo, Chiguiro=chiguiro, Gallina=gallina, Garza=garza,
    Gallinazo=lambda: volador('Gallinazo', .85, .035, (.055, .012, .013, .5), (7, .20, .055, .1, 22), 6), Guacamaya=lambda: volador('Guacamaya', .55, .03, (.050, .055, .026, 1.0), (7, .62, .042, .45, 9), 2), GarzaVuelo=lambda: volador('GarzaVuelo', .62, .05, (.17, .01, .012, .1), (7, .16, .05, .1, 20), 3))

if __name__ == '__main__':
    OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
    for n in (sys.argv[2:] or ESPECIES):
        F = ESPECIES[n](); h = F.voxel; pts = []
        for t, a, b, c, rb, *_ in F.p:
            if t == 'C': pts += [a - c, a + c, b - rb, b + rb]
            else: pts += [a - b.max(), a + b.max()]
        pts = V(pts); mn, mx = pts.min(0) - 3 * h, pts.max(0) + 3 * h; mx[0] = max(mx[0], -mn[0]); mn[0] = -3 * h
        ej = [np.arange(mn[i], mx[i], h, dtype=np.float32) for i in range(3)]; G = np.stack(np.meshgrid(*ej, indexing='ij'), -1); d = F.campo(G)
        # se refleja para que la malla sea exactamente simétrica
        i0 = np.argmin(np.abs(ej[0])); ej0 = ej[0] - ej[0][i0]; G[..., 0] -= ej[0][i0]; d = F.campo(G)[i0:]; D = np.concatenate([d[:0:-1], d], 0); org = V([-(d.shape[0] - 1) * h, ej[1][0], ej[2][0]])
        v, f, _, _ = measure.marching_cubes(D, 0, spacing=(h, h, h)); v += org
        hu = []; falta = list(F.huesos)
        while falta: listos = [x for x in falta if not x['padre'] or any(q['n'] == x['padre'] for q in hu)]; hu += listos; falta = [x for x in falta if x not in listos]        # los padres primero
        F.huesos = hu
        np.savez_compressed(f'{OUT}/{n}_1.npz', v=v.astype(np.float32), f=f.astype(np.int32)); json.dump(dict(nombre=n, tris=F.tris, patas=F.patas, huesos=F.huesos, duras=F.duras, boca=list(map(float, F.boca))), open(f'{OUT}/{n}.json', 'w'))
        print(n, D.shape, len(v), 'vértices')
