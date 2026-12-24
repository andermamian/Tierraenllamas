"""Modelos 3D de las armas del juego (Blender 4.x, sin descargas): perfiles reales extruidos, biselados y redondeados,
con sus piezas (cajón, tapa, guardamanos, tubo de gases, miras, cargador curvo, empuñadura, culata, rieles, remaches...).
Cada arma sale como Assets/TEL/Resources/Armas/<id>.fbx con dos marcadores vacíos: "Boca" (salida de la bala) y
"Guardamanos" (donde va la mano izquierda). Los materiales se llaman como los del juego (ArmaMetal, ArmaMadera…), así el
juego les pone sus texturas.
Coordenadas: se trabaja en las de Unity (x derecha, y arriba, z hacia la boca del cañón; origen en la empuñadura).
Uso: blender --background --python construir_armas.py -- <carpeta_salida> [ids...]"""
import bpy, bmesh, math, sys, os
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(os.path.dirname(__file__), "../../Assets/TEL/Resources/Armas")
SOLO = set(argv[1:])
os.makedirs(OUT, exist_ok=True)

def B(x, y, z): return Vector((-x, -z, y))  # Unity → Blender (exportado con -Z adelante, Y arriba)
MATS = {}
def mat(n):
    if n not in MATS: MATS[n] = bpy.data.materials.new(n)
    return MATS[n]
PIEZAS = []

def _obj(bm, nombre, m, bisel=0.0, seg=2, angulo=40):
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(mat(m))
    if bisel > 0:
        md = o.modifiers.new("b", "BEVEL"); md.width = bisel; md.segments = seg; md.limit_method = "ANGLE"; md.angle_limit = math.radians(angulo); md.harden_normals = False
    PIEZAS.append(o); return o

def perfil(pts, t, m, bisel=0.0015, seg=2, xc=0.0):
    """polígono de perfil lateral [(z, y), ...] extruido t metros de ancho centrado en x = xc"""
    bm = bmesh.new(); a = [bm.verts.new(B(xc + t / 2, y, z)) for z, y in pts]; b = [bm.verts.new(B(xc - t / 2, y, z)) for z, y in pts]
    try:
        bm.faces.new(a); bm.faces.new(list(reversed(b)))
        n = len(pts)
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    except ValueError: pass
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _obj(bm, "perfil", m, bisel, seg)

def caja(x, y, z, sx, sy, sz, m, bisel=0.0012, rx=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz))
    if rx:
        c, s = math.cos(math.radians(rx)), math.sin(math.radians(rx))
        for v in bm.verts: yy, zz = v.co.y, v.co.z; v.co.y, v.co.z = yy * c - zz * s, yy * s + zz * c
    for v in bm.verts: v.co = B(x + v.co.x, y + v.co.y, z + v.co.z)
    return _obj(bm, "caja", m, bisel)

def tubo(x, y, z0, z1, r, m, lados=20, r1=None, hueco=0.0):
    """cilindro a lo largo de z (cañones, tubos); r1 para hacerlo cónico; hueco = radio interior (boca del cañón)"""
    r1 = r if r1 is None else r1; bm = bmesh.new(); ini, fin = [], []
    for k in range(lados):
        a = 2 * math.pi * k / lados
        ini.append(bm.verts.new(B(x + math.cos(a) * r, y + math.sin(a) * r, z0))); fin.append(bm.verts.new(B(x + math.cos(a) * r1, y + math.sin(a) * r1, z1)))
    for k in range(lados): bm.faces.new((ini[k], ini[(k + 1) % lados], fin[(k + 1) % lados], fin[k]))
    bm.faces.new(list(reversed(ini)))
    if hueco > 0:
        inn = [bm.verts.new(B(x + math.cos(2 * math.pi * k / lados) * hueco, y + math.sin(2 * math.pi * k / lados) * hueco, z1)) for k in range(lados)]
        for k in range(lados): bm.faces.new((fin[k], fin[(k + 1) % lados], inn[(k + 1) % lados], inn[k]))
        fondo = [bm.verts.new(B(x + math.cos(2 * math.pi * k / lados) * hueco, y + math.sin(2 * math.pi * k / lados) * hueco, z1 - 0.03)) for k in range(lados)]
        for k in range(lados): bm.faces.new((inn[k], inn[(k + 1) % lados], fondo[(k + 1) % lados], fondo[k]))
        bm.faces.new(fondo)
    else: bm.faces.new(fin)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _obj(bm, "tubo", m, 0.0008, 1, 50)

def curva(f, n, a=0.0, b=1.0): return [f(a + (b - a) * i / (n - 1)) for i in range(n)]

def cargador_curvo(z0, z1, y0, alto, avance, t, m, costillas=True, n=14):
    """cargador curvo (AK, Galil): borde trasero y delantero como curvas que se van hacia adelante al bajar"""
    atras = curva(lambda s: (z0 + avance * s * s, y0 - alto * s), n)
    adelante = curva(lambda s: (z1 + avance * 1.1 * s * s, y0 - alto * 0.97 * s), n)
    pts = atras + list(reversed(adelante)); perfil(pts, t, m, bisel=0.002)
    zb, yb = atras[-1]; zf, yf = adelante[-1]
    perfil([(zb - 0.006, yb + 0.004), (zf + 0.006, yf + 0.004), (zf + 0.006, yf - 0.008), (zb - 0.006, yb - 0.008)], t + 0.006, m, bisel=0.002)  # base
    if costillas:
        for s in (0.25, 0.5, 0.75):
            zc = z0 + avance * s * s + (z1 - z0) * 0.5; yc = y0 - alto * s
            caja(t / 2 + 0.001, yc, zc, 0.003, 0.01, (z1 - z0) * 0.7, m, 0.0008)
            caja(-t / 2 - 0.001, yc, zc, 0.003, 0.01, (z1 - z0) * 0.7, m, 0.0008)

def empunadura(z, y, alto, ancho, angulo, m, curvatura=0.012):
    a = math.radians(angulo); dz = math.sin(a) * alto
    pts = [(z - 0.022, y), (z + 0.022, y), (z + 0.018 - dz, y - alto * 0.5 + curvatura), (z + 0.012 - dz * 1.0, y - alto), (z - 0.028 - dz, y - alto + 0.004), (z - 0.032 - dz * 0.5, y - alto * 0.5)]
    perfil(pts, ancho, m, bisel=0.006, seg=3)

def guardamonte(z0, z1, y, m):
    perfil([(z0, y), (z0 + 0.008, y), (z0 + 0.008, y - 0.03), (z1 - 0.008, y - 0.03), (z1 - 0.008, y), (z1, y), (z1, y - 0.038), (z0 - 0.004, y - 0.036)], 0.008, m, bisel=0.0015)
    perfil([(z0 + 0.03, y), (z0 + 0.036, y), (z0 + 0.03, y - 0.022), (z0 + 0.024, y - 0.02)], 0.005, m, bisel=0.001)  # gatillo

def riel(y, z0, z1, m="ArmaMetal"):
    caja(0, y, (z0 + z1) / 2, 0.021, 0.006, z1 - z0, m, 0.0008)
    z = z0 + 0.004
    while z < z1 - 0.003: caja(0, y + 0.0055, z, 0.021, 0.005, 0.0052, m, 0.0005); z += 0.01

def remaches(lista, x, m="ArmaAcero"):
    for z, y in lista:
        for sx in (x, -x): tubo(sx, y, 0, 0, 0.004, m)  # se reemplaza abajo
def remache(x, y, z, m="ArmaAcero"):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=0.0035)
    for v in bm.verts: v.co = B(x + v.co.x * 0.5, y + v.co.y, z + v.co.z)
    return _obj(bm, "remache", m)

def marcador(nombre, x, y, z):
    o = bpy.data.objects.new(nombre, None); o.location = B(x, y, z); bpy.context.scene.collection.objects.link(o); return o

# ------------------------------------------------------------------ armas
def ak47():
    perfil([(-0.082, 0.002), (-0.082, 0.062), (0.205, 0.064), (0.236, 0.058), (0.236, 0.003), (0.17, -0.004), (0.095, -0.004), (0.06, 0.002)], 0.046, "ArmaMetal", 0.002)   # cajón de mecanismos
    perfil([(-0.078, 0.06), (-0.074, 0.078), (-0.02, 0.086), (0.19, 0.088), (0.205, 0.08), (0.205, 0.06)], 0.042, "ArmaMetal", 0.009, 3)                                    # tapa redondeada
    for z in (0.0, 0.03, 0.06, 0.09, 0.12): caja(0, 0.088, z, 0.03, 0.003, 0.006, "ArmaMetal", 0.001)                                                                         # nervios de la tapa
    perfil([(0.19, 0.06), (0.19, 0.088), (0.248, 0.09), (0.25, 0.06)], 0.034, "ArmaMetal", 0.003)                                                                              # base del alza
    caja(0, 0.095, 0.215, 0.018, 0.006, 0.055, "ArmaMetal", 0.001, -3)                                                                                                         # hoja del alza
    perfil([(0.236, -0.004), (0.236, 0.058), (0.39, 0.054), (0.405, 0.045), (0.405, 0.004), (0.39, -0.008), (0.30, -0.012), (0.255, -0.01)], 0.055, "ArmaMadera", 0.007, 3)  # guardamanos inferior
    for z in (0.27, 0.3, 0.33, 0.36): caja(0.028, 0.025, z, 0.003, 0.03, 0.006, "ArmaMadera", 0.001)                                                                        # canales para los dedos
    for z in (0.27, 0.3, 0.33, 0.36): caja(-0.028, 0.025, z, 0.003, 0.03, 0.006, "ArmaMadera", 0.001)
    perfil([(0.25, 0.062), (0.25, 0.088), (0.39, 0.09), (0.405, 0.082), (0.405, 0.062)], 0.04, "ArmaMadera", 0.009, 3)                                                       # guardamanos superior
    caja(0, 0.06, 0.24, 0.058, 0.012, 0.012, "ArmaMetal", 0.002); caja(0, 0.03, 0.41, 0.058, 0.07, 0.012, "ArmaMetal", 0.002)                                               # abrazaderas
    tubo(0, 0.078, 0.405, 0.47, 0.0125, "ArmaMetal")                                                                                                                           # tubo de gases
    perfil([(0.465, 0.03), (0.465, 0.098), (0.5, 0.098), (0.505, 0.06), (0.5, 0.03)], 0.03, "ArmaMetal", 0.003)                                                              # bloque de gases
    tubo(0, 0.045, 0.236, 0.592, 0.0115, "ArmaMetal", hueco=0.0)                                                                                                             # cañón
    tubo(0, 0.022, 0.42, 0.58, 0.003, "ArmaAcero")                                                                                                                            # baqueta
    perfil([(0.535, 0.03), (0.535, 0.075), (0.545, 0.115), (0.552, 0.115), (0.56, 0.075), (0.565, 0.03)], 0.028, "ArmaMetal", 0.002)                                        # base del guión con orejas
    caja(0, 0.105, 0.55, 0.003, 0.022, 0.003, "ArmaMetal", 0.0005)
    tubo(0, 0.045, 0.592, 0.638, 0.0145, "ArmaMetal", hueco=0.006)                                                                                                           # freno de boca
    caja(0, 0.017, 0.52, 0.012, 0.012, 0.03, "ArmaMetal", 0.001)                                                                                                             # tetón de bayoneta
    cargador_curvo(0.098, 0.166, -0.004, 0.2, 0.07, 0.028, "ArmaMetal")
    empunadura(0.005, 0.0, 0.1, 0.03, 16, "ArmaBaquelita")
    guardamonte(0.03, 0.095, -0.004, "ArmaMetal")
    perfil([(-0.078, 0.062), (-0.078, 0.002), (-0.12, -0.012), (-0.33, -0.085), (-0.34, -0.085), (-0.34, 0.035), (-0.12, 0.054)], 0.04, "ArmaMadera", 0.006, 3)            # culata
    perfil([(-0.34, -0.088), (-0.34, 0.038), (-0.35, 0.038), (-0.35, -0.088)], 0.044, "ArmaMetal", 0.003)                                                                    # cantonera
    perfil([(-0.01, 0.045), (0.09, 0.052), (0.09, 0.058), (-0.01, 0.06)], 0.004, "ArmaMetal", 0.001, xc=0.025)                                                               # selector (derecha)
    tubo(0.03, 0.06, 0.16, 0.16, 0.006, "ArmaMetal"); caja(0.034, 0.06, 0.163, 0.012, 0.01, 0.012, "ArmaMetal", 0.002)                                                       # palanca de carga
    for z, y in ((0.0, 0.035), (0.07, 0.035), (0.14, 0.035), (0.0, 0.015), (0.2, 0.02)): remache(0.0235, y, z); remache(-0.0235, y, z)
    caja(0, -0.012, -0.24, 0.005, 0.02, 0.012, "ArmaMetal", 0.001); caja(0, 0.0, 0.43, 0.005, 0.018, 0.012, "ArmaMetal", 0.001)                                              # anillas de correa
    return (0, 0.045, 0.64), (0, 0.02, 0.32)

def galil():
    perfil([(-0.085, 0.002), (-0.085, 0.064), (0.22, 0.066), (0.25, 0.06), (0.25, 0.002), (0.17, -0.006), (0.095, -0.006), (0.06, 0.0)], 0.05, "ArmaMetal", 0.002)
    perfil([(-0.08, 0.062), (-0.075, 0.08), (0.2, 0.084), (0.215, 0.064)], 0.045, "ArmaMetal", 0.008, 3)
    perfil([(0.25, -0.01), (0.25, 0.08), (0.43, 0.078), (0.44, 0.066), (0.44, 0.0), (0.43, -0.012)], 0.06, "ArmaPolimero", 0.008, 3)                                         # guardamanos de polímero
    for z in (0.28, 0.31, 0.34, 0.37, 0.40):
        caja(0.031, 0.035, z, 0.004, 0.045, 0.01, "ArmaPolimero", 0.0015); caja(-0.031, 0.035, z, 0.004, 0.045, 0.01, "ArmaPolimero", 0.0015)
    tubo(0, 0.045, 0.25, 0.6, 0.012, "ArmaMetal"); tubo(0, 0.08, 0.44, 0.5, 0.012, "ArmaMetal")
    perfil([(0.49, 0.03), (0.49, 0.1), (0.52, 0.1), (0.525, 0.03)], 0.03, "ArmaMetal", 0.003)
    perfil([(0.47, 0.095), (0.475, 0.13), (0.485, 0.13), (0.49, 0.095)], 0.02, "ArmaMetal", 0.002)                                                                           # guión alto
    tubo(0, 0.045, 0.6, 0.66, 0.016, "ArmaMetal", hueco=0.007)                                                                                                               # apagallamas
    for k in range(4): caja(0, 0.045, 0.61 + k * 0.012, 0.034, 0.004, 0.004, "ArmaMetal", 0.0005)
    perfil([(0.08, 0.084), (0.09, 0.125), (0.2, 0.125), (0.21, 0.084), (0.19, 0.084), (0.185, 0.112), (0.105, 0.112), (0.1, 0.084)], 0.01, "ArmaMetal", 0.002)             # asa de transporte
    caja(0, 0.1, -0.06, 0.03, 0.03, 0.03, "ArmaMetal", 0.003)                                                                                                                 # alza de dioptra
    cargador_curvo(0.1, 0.168, -0.006, 0.19, 0.055, 0.03, "ArmaMetal")
    empunadura(0.005, 0.0, 0.1, 0.031, 14, "ArmaPolimero")
    guardamonte(0.03, 0.095, -0.006, "ArmaMetal")
    for sx in (0.021, -0.021): tubo(sx, 0.035, -0.4, -0.085, 0.007, "ArmaMetal")                                                                                            # culata plegable de tubos
    perfil([(-0.4, -0.08), (-0.4, 0.05), (-0.415, 0.05), (-0.415, -0.08)], 0.048, "ArmaPolimero", 0.006)
    perfil([(-0.4, -0.075), (-0.14, -0.01), (-0.14, 0.0), (-0.4, -0.06)], 0.008, "ArmaMetal", 0.002)
    perfil([(-0.0, 0.045), (0.1, 0.052), (0.1, 0.058), (0.0, 0.06)], 0.004, "ArmaMetal", 0.001, xc=0.027)
    caja(0.034, 0.065, 0.12, 0.012, 0.024, 0.01, "ArmaMetal", 0.003)                                                                                                          # palanca de carga hacia arriba
    return (0, 0.045, 0.66), (0, 0.02, 0.33)

def m4a1():
    perfil([(-0.06, 0.012), (-0.06, 0.062), (0.17, 0.062), (0.17, 0.012), (0.12, 0.0), (0.06, 0.0)], 0.044, "ArmaMetal", 0.0025)                                           # cajón superior
    perfil([(-0.04, 0.012), (0.03, -0.006), (0.16, -0.006), (0.17, 0.012)], 0.042, "ArmaMetal", 0.0025)                                                                     # cajón inferior y brocal
    riel(0.068, -0.055, 0.165)
    tubo(0, 0.045, 0.17, 0.39, 0.026, "ArmaPolimero", lados=24)                                                                                                             # guardamanos redondo
    for z in (0.19, 0.22, 0.25, 0.28, 0.31, 0.34, 0.37):
        for a in range(0, 360, 45): x = math.cos(math.radians(a)) * 0.0265; y = 0.045 + math.sin(math.radians(a)) * 0.0265; caja(x, y, z, 0.006, 0.006, 0.012, "ArmaMetal", 0.0008)  # agujeros de ventilación (relieve)
    riel(0.074, 0.17, 0.39)
    tubo(0, 0.045, 0.39, 0.53, 0.0085, "ArmaMetal"); tubo(0, 0.045, 0.53, 0.575, 0.0115, "ArmaMetal", hueco=0.005)
    perfil([(0.4, 0.035), (0.41, 0.06), (0.405, 0.105), (0.43, 0.105), (0.43, 0.06), (0.425, 0.035)], 0.018, "ArmaMetal", 0.002)                                           # guión tipo A2
    tubo(0, 0.103, -0.04, 0.03, 0.018, "ArmaPolimero"); caja(0, 0.103, 0.032, 0.04, 0.04, 0.004, "ArmaLente", 0.001)                                                         # mira holográfica
    caja(0, 0.08, -0.005, 0.024, 0.014, 0.05, "ArmaPolimero", 0.003)
    perfil([(0.09, -0.006), (0.155, -0.006), (0.16, -0.18), (0.11, -0.18)], 0.024, "ArmaMetal", 0.0025)                                                                     # cargador casi recto
    for z in (0.11, 0.13): caja(0.0125, -0.09, z, 0.002, 0.15, 0.004, "ArmaMetal", 0.0005); caja(-0.0125, -0.09, z, 0.002, 0.15, 0.004, "ArmaMetal", 0.0005)
    empunadura(0.0, 0.0, 0.095, 0.03, 20, "ArmaPolimero")
    guardamonte(0.025, 0.09, -0.006, "ArmaMetal")
    tubo(0, 0.035, -0.29, -0.06, 0.015, "ArmaMetal")                                                                                                                        # tubo amortiguador
    perfil([(-0.13, 0.055), (-0.32, 0.055), (-0.33, 0.04), (-0.33, -0.06), (-0.3, -0.065), (-0.13, 0.008)], 0.042, "ArmaPolimero", 0.006, 3)                                # culata retráctil
    perfil([(0.1, 0.056), (0.16, 0.058), (0.16, 0.064), (0.1, 0.064)], 0.004, "ArmaMetal", 0.001, xc=-0.024)                                                                # retén del cerrojo
    caja(0.025, 0.04, 0.115, 0.01, 0.012, 0.03, "ArmaMetal", 0.002)                                                                                                          # asistente de cierre
    return (0, 0.045, 0.58), (0, 0.02, 0.27)

def beretta92():
    perfil([(-0.03, 0.038), (-0.03, 0.068), (0.17, 0.068), (0.175, 0.058), (0.175, 0.038)], 0.03, "ArmaMetal", 0.003)                                                       # corredera
    for z in range(6): caja(0.0158, 0.052, -0.02 + z * 0.006, 0.0015, 0.022, 0.0022, "ArmaMetal", 0.0003); caja(-0.0158, 0.052, -0.02 + z * 0.006, 0.0015, 0.022, 0.0022, "ArmaMetal", 0.0003)
    perfil([(0.05, 0.058), (0.11, 0.058), (0.11, 0.07), (0.05, 0.07)], 0.032, "ArmaAcero", 0.002)                                                                            # ventana de expulsión abierta (cañón a la vista)
    tubo(0, 0.05, 0.15, 0.18, 0.0075, "ArmaMetal", hueco=0.0045)
    perfil([(-0.03, 0.012), (-0.03, 0.038), (0.16, 0.038), (0.16, 0.024), (0.12, 0.012)], 0.026, "ArmaMetal", 0.002)                                                       # armazón
    empunadura(-0.002, 0.012, 0.105, 0.03, 12, "ArmaMetal", 0.008)
    perfil([(-0.03, 0.0), (0.01, 0.0), (0.0, -0.085), (-0.035, -0.08)], 0.002, "ArmaMadera", 0.001, xc=0.0155); perfil([(-0.03, 0.0), (0.01, 0.0), (0.0, -0.085), (-0.035, -0.08)], 0.002, "ArmaMadera", 0.001, xc=-0.0155)  # cachas
    guardamonte(0.02, 0.085, 0.012, "ArmaMetal")
    caja(0, 0.072, 0.16, 0.004, 0.008, 0.006, "ArmaMetal", 0.0008); caja(0, 0.072, -0.025, 0.016, 0.008, 0.006, "ArmaMetal", 0.0008)
    caja(0, 0.06, -0.034, 0.012, 0.016, 0.01, "ArmaMetal", 0.002)                                                                                                             # martillo
    return (0, 0.05, 0.18), (0, -0.03, 0.0)

def remington870():
    perfil([(-0.04, 0.0), (-0.04, 0.065), (0.17, 0.065), (0.17, 0.0), (0.12, -0.005), (0.02, -0.005)], 0.04, "ArmaMetal", 0.003)
    tubo(0, 0.055, 0.17, 0.68, 0.0115, "ArmaMetal", hueco=0.009); tubo(0, 0.025, 0.17, 0.6, 0.0125, "ArmaMetal")
    caja(0, 0.04, 0.6, 0.016, 0.04, 0.012, "ArmaMetal", 0.002)
    perfil([(0.26, 0.002), (0.26, 0.048), (0.41, 0.048), (0.41, 0.002)], 0.048, "ArmaMadera", 0.01, 3)                                                                     # corredera (bomba)
    for z in (0.28, 0.3, 0.32, 0.34, 0.36, 0.38, 0.40): caja(0, 0.025, z, 0.05, 0.05, 0.004, "ArmaMadera", 0.0015)
    caja(0, 0.071, 0.66, 0.006, 0.006, 0.006, "ArmaAcero", 0.002)
    perfil([(-0.04, 0.06), (-0.04, 0.0), (-0.07, -0.03), (-0.36, -0.09), (-0.37, -0.09), (-0.37, 0.04), (-0.1, 0.058)], 0.04, "ArmaMadera", 0.007, 3)
    perfil([(-0.37, -0.092), (-0.37, 0.043), (-0.385, 0.043), (-0.385, -0.092)], 0.044, "ArmaPolimero", 0.004)
    empunadura(-0.01, 0.0, 0.08, 0.032, 30, "ArmaMadera")
    guardamonte(0.015, 0.08, -0.005, "ArmaMetal")
    return (0, 0.055, 0.69), (0, 0.025, 0.33)

def mini_uzi():
    perfil([(-0.05, 0.005), (-0.05, 0.078), (0.18, 0.078), (0.18, 0.005)], 0.048, "ArmaMetal", 0.004)
    for z in (0.0, 0.04, 0.08, 0.12): caja(0.0245, 0.04, z, 0.002, 0.05, 0.022, "ArmaMetal", 0.001); caja(-0.0245, 0.04, z, 0.002, 0.05, 0.022, "ArmaMetal", 0.001)
    tubo(0, 0.045, 0.18, 0.23, 0.01, "ArmaMetal", hueco=0.0045)
    perfil([(0.0, 0.005), (0.05, 0.005), (0.05, -0.1), (0.0, -0.1)], 0.034, "ArmaPolimero", 0.006, 3)                                                                      # empuñadura con el cargador adentro
    perfil([(0.008, -0.1), (0.042, -0.1), (0.042, -0.2), (0.008, -0.2)], 0.026, "ArmaMetal", 0.002)
    guardamonte(0.05, 0.1, 0.005, "ArmaMetal")
    for sx in (0.02, -0.02): tubo(sx, 0.03, -0.24, -0.05, 0.004, "ArmaMetal")
    perfil([(-0.24, -0.03), (-0.24, 0.05), (-0.25, 0.05), (-0.25, -0.03)], 0.046, "ArmaMetal", 0.003)
    caja(0, 0.088, 0.16, 0.006, 0.02, 0.006, "ArmaMetal", 0.001); caja(0, 0.088, -0.03, 0.016, 0.02, 0.006, "ArmaMetal", 0.001)
    caja(0, 0.082, 0.05, 0.012, 0.01, 0.02, "ArmaMetal", 0.002)
    return (0, 0.045, 0.23), (0, -0.04, 0.13)

def dragunov():
    perfil([(-0.07, 0.0), (-0.07, 0.065), (0.24, 0.067), (0.27, 0.06), (0.27, 0.0), (0.19, -0.006), (0.11, -0.006)], 0.045, "ArmaMetal", 0.002)
    perfil([(-0.065, 0.063), (-0.06, 0.08), (0.22, 0.083), (0.235, 0.065)], 0.04, "ArmaMetal", 0.008, 3)
    perfil([(0.27, -0.006), (0.27, 0.085), (0.45, 0.082), (0.46, 0.07), (0.46, 0.005), (0.45, -0.008)], 0.05, "ArmaMadera", 0.008, 3)
    for z in (0.3, 0.34, 0.38, 0.42): caja(0.0255, 0.045, z, 0.003, 0.04, 0.014, "ArmaPolimero", 0.001); caja(-0.0255, 0.045, z, 0.003, 0.04, 0.014, "ArmaPolimero", 0.001)
    tubo(0, 0.045, 0.27, 0.8, 0.0115, "ArmaMetal"); tubo(0, 0.045, 0.8, 0.865, 0.016, "ArmaMetal", hueco=0.006)
    for k in range(5): caja(0, 0.045, 0.81 + k * 0.011, 0.034, 0.004, 0.004, "ArmaMetal", 0.0005)
    perfil([(0.82, 0.03), (0.825, 0.08), (0.84, 0.08), (0.845, 0.03)], 0.02, "ArmaMetal", 0.002)
    cargador_curvo(0.11, 0.17, -0.006, 0.11, 0.02, 0.026, "ArmaMetal", False, 8)
    # culata esqueleto de madera con carrillera
    perfil([(-0.07, 0.065), (-0.07, 0.0), (-0.1, -0.02), (-0.36, -0.08), (-0.37, -0.08), (-0.37, 0.065), (-0.1, 0.07)], 0.038, "ArmaMadera", 0.006, 3)
    perfil([(-0.12, 0.03), (-0.13, -0.01), (-0.33, -0.055), (-0.33, 0.035)], 0.04, "ArmaMadera", 0.004)  # (relleno: el hueco del esqueleto se insinúa con la carrillera)
    perfil([(-0.18, 0.068), (-0.3, 0.068), (-0.3, 0.095), (-0.18, 0.09)], 0.036, "ArmaMadera", 0.008, 3)                                                                    # carrillera
    empunadura(0.0, -0.005, 0.1, 0.03, 18, "ArmaMadera")
    guardamonte(0.04, 0.105, -0.006, "ArmaMetal")
    # mira PSO-1 al lado izquierdo
    caja(-0.03, 0.085, 0.09, 0.014, 0.035, 0.07, "ArmaMetal", 0.003); tubo(-0.03, 0.12, -0.03, 0.2, 0.019, "ArmaMetal", 26)
    tubo(-0.03, 0.12, 0.2, 0.235, 0.025, "ArmaMetal", 26); tubo(-0.03, 0.12, -0.075, -0.03, 0.022, "ArmaPolimero", 26); tubo(-0.03, 0.12, 0.234, 0.236, 0.022, "ArmaLente", 26)
    tubo(-0.03, 0.143, 0.07, 0.07, 0.009, "ArmaMetal")
    return (0, 0.045, 0.87), (0, 0.02, 0.33)

def m60():
    perfil([(-0.06, -0.005), (-0.06, 0.078), (0.24, 0.078), (0.24, -0.005)], 0.06, "ArmaMetal", 0.004)
    perfil([(-0.04, 0.078), (-0.035, 0.1), (0.17, 0.102), (0.18, 0.078)], 0.056, "ArmaMetal", 0.006, 3)                                                                      # tapa de alimentación
    perfil([(0.24, -0.01), (0.24, 0.08), (0.4, 0.075), (0.41, 0.0)], 0.07, "ArmaPolimero", 0.01, 3)
    tubo(0, 0.04, 0.24, 0.8, 0.017, "ArmaMetal"); tubo(0, 0.0, 0.3, 0.6, 0.014, "ArmaMetal"); tubo(0, 0.04, 0.8, 0.85, 0.021, "ArmaMetal", hueco=0.008)
    for sx in (0.012, -0.012): perfil([(0.36, 0.06), (0.37, 0.14), (0.44, 0.14), (0.45, 0.06)], 0.006, "ArmaMetal", 0.002, xc=sx)                                           # asa del cañón
    caja(0, 0.137, 0.405, 0.03, 0.01, 0.08, "ArmaPolimero", 0.003)
    perfil([(0.04, -0.005), (0.18, -0.005), (0.18, -0.13), (0.04, -0.13)], 0.075, "ArmaOliva", 0.004, xc=0.045)                                                             # caja de la cinta
    for i in range(7): caja(0.028 + i * 0.005, 0.07 - i * 0.012, 0.12, 0.009, 0.012, 0.034, "ArmaLaton", 0.002)                                                             # cinta de cartuchos
    empunadura(-0.01, -0.005, 0.1, 0.033, 15, "ArmaPolimero")
    guardamonte(0.015, 0.08, -0.005, "ArmaMetal")
    perfil([(-0.06, 0.07), (-0.06, -0.005), (-0.1, -0.02), (-0.36, -0.07), (-0.37, -0.07), (-0.37, 0.05), (-0.1, 0.068)], 0.045, "ArmaPolimero", 0.006, 3)
    for sx in (0.025, -0.025):                                                                                                                                                  # bípode recogido
        perfil([(0.62, 0.0), (0.63, 0.005), (0.79, -0.02), (0.78, -0.026)], 0.008, "ArmaMetal", 0.002, xc=sx)
    return (0, 0.04, 0.86), (0, 0.0, 0.36)

def rpg7():
    tubo(0, 0.06, -0.48, 0.5, 0.032, "ArmaMetal", 24)
    tubo(0, 0.06, -0.12, 0.1, 0.042, "ArmaMadera", 24)                                                                                                                       # protector de madera
    tubo(0, 0.06, -0.56, -0.48, 0.032, "ArmaMetal", 24, r1=0.05)                                                                                                             # tobera
    tubo(0, 0.06, 0.5, 0.6, 0.028, "ArmaAcero", 20); tubo(0, 0.06, 0.6, 0.66, 0.028, "ArmaOliva", 20, r1=0.045)                                                              # cohete PG-7
    tubo(0, 0.06, 0.66, 0.76, 0.045, "ArmaOliva", 24); tubo(0, 0.06, 0.76, 0.86, 0.045, "ArmaOliva", 24, r1=0.012)
    tubo(0, 0.06, 0.86, 0.89, 0.012, "ArmaMetal", 12, r1=0.004)
    perfil([(-0.02, 0.03), (0.02, 0.03), (0.01, -0.07), (-0.03, -0.065)], 0.028, "ArmaPolimero", 0.005)                                                                      # empuñadura del gatillo
    perfil([(0.17, 0.03), (0.21, 0.03), (0.2, -0.06), (0.16, -0.058)], 0.028, "ArmaPolimero", 0.005)                                                                         # empuñadura delantera
    guardamonte(0.02, 0.07, 0.03, "ArmaMetal")
    caja(-0.04, 0.1, 0.0, 0.012, 0.03, 0.05, "ArmaMetal", 0.002); tubo(-0.045, 0.125, -0.06, 0.08, 0.014, "ArmaMetal"); tubo(-0.045, 0.125, -0.09, -0.06, 0.018, "ArmaPolimero")  # óptica PGO-7
    return (0, 0.06, 0.9), (0, -0.02, 0.19)

def machete():
    perfil([(-0.07, -0.014), (-0.07, 0.014), (0.06, 0.016), (0.065, -0.016)], 0.026, "ArmaPolimero", 0.006, 3)                                                              # cacha
    for z in (-0.04, 0.0, 0.04): remache(0.0135, 0.0, z, "ArmaLaton"); remache(-0.0135, 0.0, z, "ArmaLaton")
    # hoja: se ensancha hacia la punta y termina en curva
    hoja = [(0.065, -0.016), (0.065, 0.014), (0.3, 0.022), (0.47, 0.03), (0.51, 0.025), (0.535, 0.005), (0.53, -0.02), (0.47, -0.03), (0.3, -0.028)]
    perfil(hoja, 0.0035, "ArmaAcero", 0.001)
    perfil([(0.07, 0.006), (0.5, 0.02), (0.5, 0.016), (0.07, 0.003)], 0.0045, "ArmaMetal", 0.0005)                                                                           # lomo oscuro
    return (0, 0.0, 0.55), (0, 0.0, 0.0)

ARMAS = {"ak47": ak47, "galil": galil, "m4a1": m4a1, "beretta92": beretta92, "remington870": remington870, "mini_uzi": mini_uzi, "dragunov": dragunov, "m60": m60, "rpg7": rpg7, "machete": machete}

def limpiar():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
    PIEZAS.clear()

for nombre, f in ARMAS.items():
    if SOLO and nombre not in SOLO: continue
    limpiar(); boca, mano = f()
    # aplica biseles, une todo en una malla (un dibujo por material), normales suaves por ángulo y UV
    bpy.ops.object.select_all(action="DESELECT")
    for o in PIEZAS:
        o.select_set(True)
    bpy.context.view_layer.objects.active = PIEZAS[0]
    for o in PIEZAS:
        bpy.context.view_layer.objects.active = o
        for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
    for o in PIEZAS: o.select_set(True)
    bpy.context.view_layer.objects.active = PIEZAS[0]; bpy.ops.object.join(); arma = bpy.context.active_object; arma.name = arma.data.name = nombre
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=0.00005)
    bpy.ops.uv.smart_project(angle_limit=math.radians(55), island_margin=0.01, scale_to_bounds=False); bpy.ops.object.mode_set(mode="OBJECT")
    for p in arma.data.polygons: p.use_smooth = True
    try: bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    except Exception: pass
    # UV en metros reales (las texturas se repiten por metro en el juego)
    uv = arma.data.uv_layers.active.data
    if uv: pass
    mb, mm = marcador("Boca", *boca), marcador("Guardamanos", *mano)
    for e in (mb, mm): e.parent = arma
    bpy.ops.object.select_all(action="DESELECT"); arma.select_set(True); mb.select_set(True); mm.select_set(True)
    bpy.ops.export_scene.fbx(filepath=os.path.join(OUT, nombre + ".fbx"), use_selection=True, object_types={"MESH", "EMPTY"}, apply_scale_options="FBX_SCALE_ALL", bake_space_transform=True,
                             axis_forward="-Z", axis_up="Y", mesh_smooth_type="FACE", use_mesh_modifiers=True, path_mode="STRIP", add_leaf_bones=False)
    print("arma", nombre, len(arma.data.polygons), "caras")
