# Árboles y plantas de Colombia hechos con Blender (bpy), con ramas de verdad, hojas en tarjetas con transparencia,
# raíces tablares en la ceiba, frondas curvas en las palmas, macollas de guadua, rosetas de frailejón y cactus con
# costillas. Cada especie sale en un FBX con dos niveles de detalle (<tipo>_LOD0 cerca y <tipo>_LOD1 lejos).
# Uso: python construir_arboles.py <carpeta salida>      (Assets/TEL/Arboles)
import sys, math, random, bpy, bmesh, mathutils
V = mathutils.Vector; OUT = sys.argv[-1]
MATS = ["corteza", "corteza_clara", "corteza_palma", "corteza_cera", "guadua", "cactus", "tronco_frailejon",
        "hojas_ancha", "hojas_cafeto", "hojas_pequenas", "agujas", "fronda", "abanico", "platano", "hojas_guadua", "frailejon", "hoja_maiz", "heliconia_flor", "flores"]
HOJAS = set(MATS[7:])

class Malla:
    def __init__(s): s.bm = bmesh.new(); s.uv = s.bm.loops.layers.uv.new("UVMap"); s.hojas = []  # caras de hoja para sus normales suaves
    def cara(s, vs, uvs, mat):
        f = s.bm.faces.new(vs); f.material_index = MATS.index(mat); f.smooth = True
        for l, t in zip(f.loops, uvs): l[s.uv].uv = t
        if mat in HOJAS: s.hojas.append(f)
        return f

def marco(d):
    d = d.normalized(); a = V((0, 0, 1)) if abs(d.z) < 0.95 else V((1, 0, 0)); x = d.cross(a).normalized(); return x, d.cross(x).normalized()

def tubo(m, pts, radios, lados, mat, perfil=None, rep_v=2.0):
    """tronco o rama: anillos a lo largo de pts; perfil(angulo, k) cambia el radio (raíces tablares, costillas)"""
    anillos = []; largo = 0; x, y = marco(pts[1] - pts[0])
    circ = 2 * math.pi * max(radios); ru = max(1, round(circ / 0.7))
    for k, (p, r) in enumerate(zip(pts, radios)):
        d = (pts[min(k + 1, len(pts) - 1)] - pts[max(k - 1, 0)]).normalized()
        x = (x - d * x.dot(d)).normalized(); y = d.cross(x)  # transporte paralelo: el tubo no se tuerce
        if k: largo += (pts[k] - pts[k - 1]).length
        anillo = []
        for j in range(lados + 1):
            a = 2 * math.pi * j / lados; rr = r * (perfil(a, k) if perfil else 1)
            anillo.append((m.bm.verts.new(p + (x * math.cos(a) + y * math.sin(a)) * rr), (j / lados * ru, largo / rep_v)))
        anillos.append(anillo)
    for a, b in zip(anillos, anillos[1:]):
        for j in range(lados):
            m.cara([a[j][0], a[j + 1][0], b[j + 1][0], b[j][0]], [a[j][1], a[j + 1][1], b[j + 1][1], b[j][1]], mat)

def tarjeta(m, base, eje, normal, largo, ancho, mat, uvs=((0, 0), (1, 0), (1, 1), (0, 1))):
    """hoja o ramito: rectángulo que nace en base y crece a lo largo de eje"""
    eje = eje.normalized(); lado = eje.cross(normal).normalized() * ancho / 2
    vs = [m.bm.verts.new(p) for p in (base - lado, base + lado, base + lado + eje * largo, base - lado + eje * largo)]
    m.cara(vs, list(uvs), mat)

def tira(m, pts, anchos, normales, mat, u0=0.0, u1=1.0):
    """hoja larga y curva (palma, plátano, maíz): franja a lo largo de pts"""
    largo_total = sum((pts[i] - pts[i - 1]).length for i in range(1, len(pts))); ac = 0; prev = None
    for k, p in enumerate(pts):
        d = (pts[min(k + 1, len(pts) - 1)] - pts[max(k - 1, 0)]).normalized(); lado = d.cross(normales[k]).normalized() * anchos[k] / 2
        if k: ac += (pts[k] - pts[k - 1]).length
        v = ac / largo_total; par = (m.bm.verts.new(p - lado), m.bm.verts.new(p + lado), v)
        if prev: m.cara([prev[0], prev[1], par[1], par[0]], [(u0, prev[2]), (u1, prev[2]), (u1, v), (u0, v)], mat)
        prev = par

def curva(p0, d0, largo, n, giro=V((0, 0, 0)), azar=0.0, R=random):
    pts = [p0.copy()]; d = d0.normalized()
    for i in range(n):
        d = (d + giro * (largo / n) + V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1))) * azar).normalized(); pts.append(pts[-1] + d * largo / n)
    return pts

# ------------------------------------------------------------------ árbol de hoja ancha (ramas recursivas)
def ramas(m, R, p0, d0, largo, radio, nivel, P, lod):
    n = max(3, int(P["seg"] * (1 if lod == 0 else 0.6)) - nivel)
    pts = curva(p0, d0, largo, n, V((0, 0, P["sube"])) if nivel else V((0, 0, 0)), P["torcer"], R)
    radios = [radio * (1 - 0.75 * i / n) for i in range(n + 1)]
    tubo(m, pts, radios, max(4, P["lados"] - 2 * nivel - (2 if lod else 0)), P["corteza"])
    if nivel >= P["niveles"] or (lod and nivel >= P["niveles"] - 1):
        # punta: racimo de ramitos con hojas
        k = int(P["hojas"] * (1 if lod == 0 else 0.4))
        for i in range(k):
            t = R.uniform(0.35, 1.0); idx = min(n, int(t * n)); base = pts[idx]
            eje = (pts[-1] - pts[0]).normalized() + V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-0.4, 1))) * 0.9
            tam = P["tam_hoja"] * R.uniform(0.75, 1.2) * (1.4 if lod else 1)
            tarjeta(m, base, eje, V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-0.3, 1))), tam, tam * P["aspecto"], P["hoja"])
        return
    hijos = P["hijos"][nivel]
    for i in range(hijos):
        t = R.uniform(P["desde"], 0.95); idx = min(n - 1, int(t * n)); base = pts[idx]
        az = 2 * math.pi * (i / hijos) + R.uniform(-0.4, 0.4); x, y = marco(pts[-1] - pts[0])
        d = ((pts[-1] - pts[0]).normalized() * math.cos(P["abre"]) + (x * math.cos(az) + y * math.sin(az)) * math.sin(P["abre"])).normalized()
        ramas(m, R, base, d, largo * P["acorta"] * R.uniform(0.8, 1.1), radios[idx] * 0.65, nivel + 1, P, lod)

def latifoliada(m, R, P, lod):
    alto = P["alto"]; perfil = None
    if P.get("tablas"):  # raíces tablares de la ceiba
        fase = R.uniform(0, 6)
        perfil = lambda a, k: 1 + 1.6 * max(0, math.cos(5 * a + fase)) ** 6 * math.exp(-k * 0.9)
    pts = curva(V((0, 0, -0.3)), V((R.uniform(-0.08, 0.08), R.uniform(-0.08, 0.08), 1)), alto, 12 if lod == 0 else 6, azar=P["torcer"] * 0.3, R=R)
    rad = [P["radio"] * (1 - 0.55 * i / (len(pts) - 1)) for i in range(len(pts))]
    tubo(m, pts, rad, P["lados"] + (4 if P.get("tablas") and lod == 0 else 0), P["corteza"], perfil)
    for i in range(P["principales"]):
        t = R.uniform(P["copa_desde"], 1.0); idx = min(len(pts) - 2, int(t * (len(pts) - 1))); az = 2 * math.pi * i / P["principales"] + R.uniform(-0.3, 0.3)
        d = V((math.cos(az) * math.sin(P["abre0"]), math.sin(az) * math.sin(P["abre0"]), math.cos(P["abre0"]))) + V((0, 0, R.uniform(-0.1, 0.2)))
        ramas(m, R, pts[idx], d, P["largo_rama"] * R.uniform(0.8, 1.15), rad[idx] * 0.6, 1, P, lod)

BASE_LAT = dict(seg=6, lados=8, sube=0.25, torcer=0.12, niveles=3, hijos=[0, 3, 3, 2], desde=0.35, abre=0.75, acorta=0.62, aspecto=1.0, corteza="corteza", hoja="hojas_ancha")
ESPECIES = {
    "ceiba": dict(BASE_LAT, alto=15, radio=0.75, tablas=True, principales=6, copa_desde=0.82, abre0=1.25, largo_rama=7.5, hojas=9, tam_hoja=2.6, sube=0.08, corteza="corteza_clara"),
    "arbol_urbano": dict(BASE_LAT, alto=4.2, radio=0.2, principales=5, copa_desde=0.6, abre0=0.7, largo_rama=3.2, hojas=8, tam_hoja=1.5),
    "trupillo": dict(BASE_LAT, alto=1.8, radio=0.14, principales=4, copa_desde=0.7, abre0=1.2, largo_rama=3.2, hojas=7, tam_hoja=1.3, sube=0.05, torcer=0.3, hoja="hojas_pequenas", aspecto=1.0),
}

# ------------------------------------------------------------------ especies con forma propia
def pino(m, R, lod):
    alto = 14; pts = curva(V((0, 0, -0.3)), V((0, 0, 1)), alto, 10 if lod == 0 else 5, azar=0.01, R=R)
    tubo(m, pts, [0.32 * (1 - i / len(pts)) + 0.02 for i in range(len(pts))], 8 if lod == 0 else 5, "corteza")
    z = 3.0
    while z < alto - 0.5:
        largo = 3.4 * (1 - (z - 3) / (alto - 3)) + 0.4; n = 6 if lod == 0 else 4
        for i in range(n):
            az = 2 * math.pi * i / n + z * 1.3 + R.uniform(-0.3, 0.3); d = V((math.cos(az), math.sin(az), 0.15))
            rp = curva(V((0, 0, z)), d, largo, 3, V((0, 0, -0.18)), 0.05, R)
            if lod == 0: tubo(m, rp, [0.05, 0.035, 0.02, 0.01], 4, "corteza")
            for k in range(1, 4):
                for s in ((-1, 0, 1) if lod == 0 else (0,)):
                    eje = (rp[k] - rp[k - 1]).normalized() + V((0, 0, -0.25 + 0.25 * abs(s))) + d.cross(V((0, 0, 1))) * 0.7 * s
                    tarjeta(m, rp[k - 1], eje, V((R.uniform(-0.3, 0.3), R.uniform(-0.3, 0.3), 1)), largo * (0.75 if lod == 0 else 1.1), largo * (0.6 if lod == 0 else 1.0), "agujas")
        z += 0.85 if lod == 0 else 1.5
    tarjeta(m, V((0, 0, alto - 0.6)), V((0, 0, 1)), V((1, 0, 0)), 1.6, 0.8, "agujas"); tarjeta(m, V((0, 0, alto - 0.6)), V((0, 0, 1)), V((0, 1, 0)), 1.6, 0.8, "agujas")

def palma(m, R, lod, alto=10, radio=0.2, curva_tronco=0.0, n_frondas=14, largo_fronda=4.0, caida=0.55, tronco="corteza_palma", hoja="fronda", ancho_fronda=1.4, cocos=False):
    pts = curva(V((0, 0, -0.3)), V((curva_tronco, 0, 1)), alto, 12 if lod == 0 else 6, V((-curva_tronco * 0.12, 0, 0.02)), 0.01, R)
    tubo(m, pts, [radio * (1.25 - 0.3 * i / len(pts)) for i in range(len(pts))], 8 if lod == 0 else 5, tronco, rep_v=1.2)
    cima = pts[-1]; nf = n_frondas if lod == 0 else max(6, n_frondas // 2)
    for i in range(nf):
        az = 2 * math.pi * i / nf + R.uniform(-0.2, 0.2); sube = R.uniform(-0.2, 0.9)
        d = V((math.cos(az), math.sin(az), sube)); seg = 7 if lod == 0 else 4
        fp = curva(cima, d, largo_fronda * R.uniform(0.85, 1.1), seg, V((0, 0, -caida)), 0.02, R)
        lado = V((-math.sin(az), math.cos(az), 0))
        anchos = [ancho_fronda * (0.25 + 0.75 * math.sin(math.pi * min(1, (k / seg) * 1.05 + 0.05))) for k in range(seg + 1)]
        # la fronda forma una V suave: dos mitades levemente inclinadas
        for s, (u0, u1) in ((-1, (0, 0.5)), (1, (0.5, 1))):
            nrm = [(V((0, 0, 1)) + lado * s * 0.35).normalized() for _ in fp]
            mitad = [p + lado * s * a * 0.25 + V((0, 0, -0.04)) * a for p, a in zip(fp, anchos)]
            tira(m, mitad, [a * 0.5 for a in anchos], nrm, hoja, u0, u1)
        if lod == 0: tubo(m, fp[:3], [0.05, 0.035, 0.02], 4, tronco)
    if cocos and lod == 0:
        for i in range(7):
            c = cima + V((R.uniform(-0.3, 0.3), R.uniform(-0.3, 0.3), R.uniform(-0.6, -0.2)))
            res = bmesh.ops.create_uvsphere(m.bm, u_segments=8, v_segments=6, radius=0.14, matrix=mathutils.Matrix.Translation(c))
            for f in set(f for v in res["verts"] for f in v.link_faces): f.material_index = MATS.index("corteza"); f.smooth = True

def moriche(m, R, lod):
    alto = 13; pts = curva(V((0, 0, -0.3)), V((0, 0, 1)), alto, 10 if lod == 0 else 5, azar=0.01, R=R)
    tubo(m, pts, [0.32] * len(pts), 8 if lod == 0 else 5, "corteza_palma", rep_v=1.2)
    n = 14 if lod == 0 else 7
    for i in range(n):
        az = 2 * math.pi * i / n + R.uniform(-0.2, 0.2); d = V((math.cos(az), math.sin(az), R.uniform(0.2, 1.4)))
        pp = curva(pts[-1], d, 2.4, 3, V((0, 0, -0.15)), 0.02, R)
        if lod == 0: tubo(m, pp, [0.05, 0.04, 0.03, 0.025], 4, "corteza_palma")
        eje = (pp[-1] - pp[-2]).normalized() + V((0, 0, 0.3)); nrm = V((math.cos(az), math.sin(az), 0)).cross(V((0, 0, 1))).cross(eje)
        tarjeta(m, pp[-1] - eje.normalized() * 0.2, eje, nrm if nrm.length > 0.01 else V((0, 0, 1)), 2.6, 2.6, "abanico")

def platano(m, R, lod):
    for b in range(3 if lod == 0 else 2):
        o = V((R.uniform(-0.5, 0.5), R.uniform(-0.5, 0.5), -0.2)); alto = R.uniform(2.4, 3.4)
        pts = curva(o, V((R.uniform(-0.1, 0.1), R.uniform(-0.1, 0.1), 1)), alto, 6, azar=0.02, R=R)
        tubo(m, pts, [0.14 - 0.05 * i / len(pts) for i in range(len(pts))], 8 if lod == 0 else 5, "guadua", rep_v=6)
        n = 8 if lod == 0 else 5
        for i in range(n):
            az = 2 * math.pi * i / n + R.uniform(-0.3, 0.3); d = V((math.cos(az), math.sin(az), R.uniform(0.8, 1.8)))
            fp = curva(pts[-1], d, R.uniform(2.0, 2.6), 6, V((0, 0, -0.55)), 0.02, R); lado = V((-math.sin(az), math.cos(az), 0))
            tira(m, fp, [0.15, 0.45, 0.6, 0.62, 0.58, 0.45, 0.1], [(V((0, 0, 1)) + lado * 0.2).normalized()] * len(fp), "platano")

def guadua(m, R, lod):
    n = 12 if lod == 0 else 7
    for i in range(n):
        o = V((R.uniform(-1.1, 1.1), R.uniform(-1.1, 1.1), -0.2)); alto = R.uniform(11, 16); haz = (o + V((0, 0, 0))).normalized() * 0.18
        pts = curva(o, V((haz.x, haz.y, 1)), alto, 10 if lod == 0 else 6, V((o.x, o.y, 0)).normalized() * 0.04 if o.length > 0.01 else V(), 0.01, R)
        tubo(m, pts, [0.085 - 0.04 * k / len(pts) for k in range(len(pts))], 6 if lod == 0 else 4, "guadua", rep_v=3.0)
        for k in range(len(pts) // 2, len(pts)):
            for j in range(3 if lod == 0 else 1):
                eje = (pts[k] - pts[k - 1]).normalized() * 0.4 + V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-0.8, 0.3)))
                tarjeta(m, pts[k], eje, V((R.uniform(-1, 1), R.uniform(-1, 1), 1)), 1.6, 1.4, "hojas_guadua")

def frailejon(m, R, lod):
    alto = R.uniform(1.4, 2.4); pts = curva(V((0, 0, -0.2)), V((0, 0, 1)), alto, 5, azar=0.03, R=R)
    tubo(m, pts, [0.2, 0.22, 0.22, 0.21, 0.2, 0.18], 8 if lod == 0 else 5, "tronco_frailejon", rep_v=1.0)
    n = 36 if lod == 0 else 14; cima = pts[-1]
    for i in range(n):
        az = i * 2.39996; incl = 0.25 + 0.9 * (i / n)  # filotaxia en espiral
        d = V((math.cos(az) * math.sin(incl), math.sin(az) * math.sin(incl), math.cos(incl)))
        fp = curva(cima, d, R.uniform(0.45, 0.6), 4, V((0, 0, -0.4 * (i / n))), 0.0, R)
        tira(m, fp, [0.03, 0.08, 0.09, 0.07, 0.02], [d.cross(V((-math.sin(az), math.cos(az), 0))).normalized()] * len(fp), "frailejon")

def cactus(m, R, lod):
    costillas = lambda a, k: 1 + 0.1 * math.cos(9 * a)
    alto = R.uniform(3, 4.2); pts = curva(V((0, 0, -0.2)), V((0, 0, 1)), alto, 6, azar=0.01, R=R)
    tubo(m, pts, [0.2, 0.22, 0.22, 0.21, 0.2, 0.18, 0.12], 18 if lod == 0 else 8, "cactus", costillas, rep_v=4)
    for i in range(R.randint(2, 3)):
        az = R.uniform(0, 6.28); z = R.uniform(0.8, 1.8); d = V((math.cos(az), math.sin(az), 0.15))
        bp = curva(V((0, 0, z)), d, 1.6, 5, V((0, 0, 1.3)), 0.0, R)
        tubo(m, bp, [0.13, 0.14, 0.14, 0.13, 0.12, 0.08], 14 if lod == 0 else 6, "cactus", costillas, rep_v=4)

def arbusto(m, R, lod, alto=1.8, hoja="hojas_ancha", tallos=4, hojas=55, tam=0.7):
    for i in range(tallos):
        d = V((R.uniform(-0.4, 0.4), R.uniform(-0.4, 0.4), 1)); pts = curva(V((0, 0, -0.1)), d, alto * R.uniform(0.7, 1), 4, azar=0.15, R=R)
        tubo(m, pts, [0.035, 0.03, 0.022, 0.015, 0.008], 5 if lod == 0 else 3, "corteza")
    k = hojas if lod == 0 else hojas // 3
    for i in range(k):
        t = R.random(); c = V((R.uniform(-0.55, 0.55), R.uniform(-0.55, 0.55), 0)) * (alto * 0.6) + V((0, 0, alto * (0.25 + 0.7 * t)))
        tarjeta(m, c, V((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(0, 1.2))), V((R.uniform(-1, 1), R.uniform(-1, 1), 1)), tam * (1.4 if lod else 1), tam, hoja)

def maiz(m, R, lod):
    for b in range(3):
        o = V((R.uniform(-0.18, 0.18), R.uniform(-0.18, 0.18), -0.05)); alto = R.uniform(1.8, 2.3)
        pts = curva(o, V((0, 0, 1)), alto, 5, azar=0.02, R=R); tubo(m, pts, [0.025, 0.022, 0.02, 0.016, 0.012, 0.006], 5 if lod == 0 else 3, "guadua", rep_v=8)
        for k in range(1, len(pts) - 1):
            for s in (0, 1):
                if lod and s: continue
                az = R.uniform(0, 6.28); d = V((math.cos(az), math.sin(az), 1.2))
                fp = curva(pts[k], d, 0.9, 4, V((0, 0, -1.0)), 0.02, R)
                tira(m, fp, [0.04, 0.08, 0.08, 0.06, 0.01], [V((0, 0, 1))] * len(fp), "hoja_maiz")
        tarjeta(m, pts[-1], V((0, 0, 1)), V((1, 0, 0)), 0.4, 0.2, "hoja_maiz")

def helecho(m, R, lod, arbol=False):
    """helecho de monte (o arborescente, con tronco): frondas que salen en roseta y se arquean"""
    cima = V((0, 0, 0.05))
    if arbol:
        pts = curva(V((0, 0, -0.2)), V((0, 0, 1)), 4.5, 5, azar=0.03, R=R); tubo(m, pts, [0.12, 0.11, 0.1, 0.09, 0.09, 0.1], 6 if lod == 0 else 4, "tronco_frailejon", rep_v=1.0); cima = pts[-1]
    n = (14 if lod == 0 else 7) if arbol else (10 if lod == 0 else 5)
    for i in range(n):
        az = 2 * math.pi * i / n + R.uniform(-0.2, 0.2); d = V((math.cos(az), math.sin(az), R.uniform(0.6, 1.3)))
        fp = curva(cima, d, R.uniform(1.6, 2.2) if arbol else R.uniform(0.7, 1.1), 5 if lod == 0 else 3, V((0, 0, -0.6)), 0.02, R); lado = V((-math.sin(az), math.cos(az), 0))
        tira(m, fp, [0.12 * (2 if arbol else 1) * math.sin(math.pi * min(1, (k / (len(fp) - 1)) * 1.05 + 0.08)) + 0.02 for k in range(len(fp))], [(V((0, 0, 1)) + lado * 0.2).normalized()] * len(fp), "fronda")
def heliconia(m, R, lod):
    for i in range(4 if lod == 0 else 2):
        o = V((R.uniform(-0.3, 0.3), R.uniform(-0.3, 0.3), -0.05)); alto = R.uniform(1.2, 2.0); az = R.uniform(0, 6.28)
        pts = curva(o, V((0, 0, 1)), alto, 4, azar=0.04, R=R); tubo(m, pts, [0.03, 0.028, 0.025, 0.02, 0.015], 5 if lod == 0 else 3, "guadua", rep_v=6)
        d = V((math.cos(az), math.sin(az), 0.5)); fp = curva(pts[-1], d, 1.0, 4, V((0, 0, -0.3)), 0.02, R)
        tira(m, fp, [0.05, 0.22, 0.26, 0.22, 0.05], [V((0, 0, 1))] * len(fp), "platano")
        if i % 2 == 0: tarjeta(m, pts[len(pts) // 2], V((0, 0, -1)), V((math.cos(az), math.sin(az), 0)), 0.5, 0.25, "heliconia_flor")
def bromelia(m, R, lod):
    n = 16 if lod == 0 else 8
    for i in range(n):
        az = i * 2.39996; incl = 0.3 + 0.8 * (i / n); d = V((math.cos(az) * math.sin(incl), math.sin(az) * math.sin(incl), math.cos(incl)))
        fp = curva(V((0, 0, 0.02)), d, R.uniform(0.35, 0.5), 3, V((0, 0, -0.5)), 0.0, R)
        tira(m, fp, [0.06, 0.07, 0.05, 0.01], [d.cross(V((-math.sin(az), math.cos(az), 0))).normalized()] * len(fp), "hoja_maiz")
    tarjeta(m, V((0, 0, 0.05)), V((0, 0, 1)), V((1, 0, 0)), 0.3, 0.15, "heliconia_flor"); tarjeta(m, V((0, 0, 0.05)), V((0, 0, 1)), V((0, 1, 0)), 0.3, 0.15, "heliconia_flor")
GENERADORES = {
    "helecho": lambda m, R, l: helecho(m, R, l), "helecho_arbol": lambda m, R, l: helecho(m, R, l, True), "heliconia": heliconia, "bromelia": bromelia,
    "flores": lambda m, R, l: arbusto(m, R, l, 1.3, "flores", 4, 50, 0.6),
    "ceiba": lambda m, R, l: latifoliada(m, R, ESPECIES["ceiba"], l), "arbol_urbano": lambda m, R, l: latifoliada(m, R, ESPECIES["arbol_urbano"], l),
    "trupillo": lambda m, R, l: latifoliada(m, R, ESPECIES["trupillo"], l), "pino": pino,
    "palma": lambda m, R, l: palma(m, R, l), "coco": lambda m, R, l: palma(m, R, l, 9, 0.18, 0.35, 16, 4.2, 0.6, cocos=True),
    "palma_cera": lambda m, R, l: palma(m, R, l, 26, 0.2, 0.0, 12, 3.4, 0.45, "corteza_cera", ancho_fronda=1.2), "moriche": moriche,
    "platano": platano, "guadua": guadua, "frailejon": frailejon, "cactus": cactus,
    "cafeto": lambda m, R, l: arbusto(m, R, l, 2.2, "hojas_cafeto", 5, 70, 0.7), "arbusto": lambda m, R, l: arbusto(m, R, l, 1.4, "hojas_ancha", 4, 45, 0.7),
    "coca": lambda m, R, l: arbusto(m, R, l, 1.3, "hojas_pequenas", 5, 50, 0.55), "papa": lambda m, R, l: arbusto(m, R, l, 0.55, "hojas_ancha", 3, 40, 0.4), "maiz": maiz,
}

def objeto(nombre, m, centro_copa):
    me = bpy.data.meshes.new(nombre)
    for n in MATS:
        mat = bpy.data.materials.get(n) or bpy.data.materials.new(n); me.materials.append(mat)
    m.bm.to_mesh(me); m.bm.free(); ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob)
    # normales de las hojas apuntando hacia afuera de la copa: la copa se ilumina como un volumen y no como papelitos
    me.update(); normales = [V(cn.vector) for cn in me.corner_normals]
    hojas = set(MATS.index(h) for h in HOJAS)
    for p in me.polygons:
        if p.material_index in hojas:
            for li in p.loop_indices:
                v = me.vertices[me.loops[li].vertex_index].co; afuera = (v - centro_copa); afuera.z = max(afuera.z, 0) + 0.3
                normales[li] = (afuera.normalized() * 0.75 + V(p.normal) * 0.25).normalized()
    me.normals_split_custom_set(normales)
    # quitar materiales que no se usan
    usados = set(p.material_index for p in me.polygons)
    for i in reversed(range(len(me.materials))):
        if i not in usados: me.materials.pop(index=i)  # pop corre los índices de las caras
    return ob

if __name__ == "__main__":
    import os; os.makedirs(OUT, exist_ok=True); solo = [a for a in sys.argv if a in GENERADORES]
    for tipo, gen in GENERADORES.items():
        if solo and tipo not in solo: continue
        bpy.ops.wm.read_factory_settings(use_empty=True)
        objs = []; tris = []
        for lod in (0, 1):
            R = random.Random(sum(map(ord, tipo)) + 7); m = Malla(); gen(m, R, lod)
            zs = [v.co.z for v in m.bm.verts]; centro = V((0, 0, (min(zs) + max(zs)) * 0.62))
            ob = objeto(f"{tipo}_LOD{lod}", m, centro); objs.append(ob); tris.append(sum(len(p.vertices) - 2 for p in ob.data.polygons))
        bpy.ops.object.select_all(action="SELECT")
        bpy.ops.export_scene.fbx(filepath=f"{OUT}/{tipo}.fbx", use_selection=True, object_types={"MESH"}, apply_scale_options="FBX_SCALE_ALL", bake_space_transform=True,
                                 axis_forward="-Z", axis_up="Y", mesh_smooth_type="OFF", use_mesh_modifiers=True, path_mode="STRIP")
        print(f"{tipo}: LOD0 {tris[0]} triángulos, LOD1 {tris[1]}", flush=True)
