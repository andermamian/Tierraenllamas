"""Carrocerías 3D de los carros del juego (Blender 4.x, sin descargas): camioneta doble cabina tipo Hilux, taxi amarillo
tipo Atos/Picanto y Jeep Willys (el de los pueblos cafeteros y el del Ejército). Se arman con secciones redondeadas
(lofts), pasos de rueda recortados, vidrios, parales, techo, persiana, farolas, stops, bómper, espejos, manijas y placas.
Las llantas NO van aquí: el juego las pone y las hace girar. Sale Assets/TEL/Resources/Vehiculos/<tipo>.fbx.
Coordenadas de Unity (x derecha, y arriba, z adelante; origen en el piso, centro del carro).
Uso: blender --background --python construir_vehiculos.py -- <carpeta_salida> [tipos...]"""
import bpy, bmesh, math, sys, os
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(os.path.dirname(__file__), "../../Assets/TEL/Resources/Vehiculos")
SOLO = set(argv[1:]); os.makedirs(OUT, exist_ok=True)

def B(x, y, z): return Vector((-x, -z, y))
MATS = {}
def mat(n):
    if n not in MATS: MATS[n] = bpy.data.materials.new(n)
    return MATS[n]
PIEZAS = []
def _obj(bm, m, bisel=0.0, seg=2):
    me = bpy.data.meshes.new("p"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("p", me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(mat(m))
    if bisel > 0: md = o.modifiers.new("b", "BEVEL"); md.width = bisel; md.segments = seg; md.limit_method = "ANGLE"; md.angle_limit = math.radians(35)
    PIEZAS.append(o); return o

def seccion(yb, yt, wb, wt, n=28, e=4.0):
    """sección redondeada (superelipse) con el ancho de abajo wb y el de arriba wt (los carros se angostan arriba)"""
    yc, h = (yb + yt) / 2, (yt - yb) / 2; pts = []
    for k in range(n):
        a = 2 * math.pi * k / n; c, s = math.cos(a), math.sin(a)
        y = yc + math.copysign(abs(s) ** (2 / e), s) * h; t = (y - yb) / max(1e-5, yt - yb); w = wb + (wt - wb) * t
        pts.append((math.copysign(abs(c) ** (2 / e), c) * w, y))
    return pts

def loft(estaciones, m, n=28, e=4.0, bisel=0.0):
    """estaciones: [(z, yb, yt, wb, wt), ...] de atrás hacia adelante"""
    bm = bmesh.new(); anillos = []
    for z, yb, yt, wb, wt in estaciones: anillos.append([bm.verts.new(B(x, y, z)) for x, y in seccion(yb, yt, wb, wt, n, e)])
    for a, b in zip(anillos, anillos[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bm.faces.new(list(reversed(anillos[0]))); bm.faces.new(anillos[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m, bisel)

def caja(x, y, z, sx, sy, sz, m, bisel=0.01, rx=0, ry=0, rz=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        p = Vector((v.co.x * sx, v.co.y * sy, v.co.z * sz))
        for eje, ang in (("x", rx), ("y", ry), ("z", rz)):
            if not ang: continue
            c, s = math.cos(math.radians(ang)), math.sin(math.radians(ang))
            if eje == "x": p = Vector((p.x, p.y * c - p.z * s, p.y * s + p.z * c))
            elif eje == "y": p = Vector((p.x * c + p.z * s, p.y, -p.x * s + p.z * c))
            else: p = Vector((p.x * c - p.y * s, p.x * s + p.y * c, p.z))
        v.co = B(x + p.x, y + p.y, z + p.z)
    return _obj(bm, m, bisel)

def cilindro_x(x, y, z, r, ancho, m, lados=24):
    """cilindro de lado (a lo largo de x): faros redondos, tanque, rueda de repuesto"""
    bm = bmesh.new(); a = [bm.verts.new(B(x - ancho / 2, y + math.sin(2 * math.pi * k / lados) * r, z + math.cos(2 * math.pi * k / lados) * r)) for k in range(lados)]
    b = [bm.verts.new(B(x + ancho / 2, y + math.sin(2 * math.pi * k / lados) * r, z + math.cos(2 * math.pi * k / lados) * r)) for k in range(lados)]
    for k in range(lados): bm.faces.new((a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]))
    bm.faces.new(a); bm.faces.new(list(reversed(b))); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m, 0.004)

def cilindro_z(x, y, z, r, largo, m, lados=24):
    """cilindro mirando adelante (faros redondos del Willys)"""
    bm = bmesh.new(); a = [bm.verts.new(B(x + math.cos(2 * math.pi * k / lados) * r, y + math.sin(2 * math.pi * k / lados) * r, z - largo / 2)) for k in range(lados)]
    b = [bm.verts.new(B(x + math.cos(2 * math.pi * k / lados) * r, y + math.sin(2 * math.pi * k / lados) * r, z + largo / 2)) for k in range(lados)]
    for k in range(lados): bm.faces.new((a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]))
    bm.faces.new(list(reversed(a))); bm.faces.new(b); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m, 0.003)

def pasos_de_rueda(obj, ruedas, r):
    """recorta los pasos de rueda en la carrocería"""
    for (x, y, z) in ruedas:
        bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=r, depth=0.8, location=B(x, y, z), rotation=(0, math.pi / 2, 0)); c = bpy.context.active_object
        md = obj.modifiers.new("rueda", "BOOLEAN"); md.object = c; md.operation = "DIFFERENCE"; md.solver = "EXACT"
        bpy.context.view_layer.objects.active = obj; bpy.ops.object.modifier_apply(modifier=md.name); bpy.data.objects.remove(c, do_unlink=True)

def espejos(x, y, z):
    for s in (-1, 1): caja(s * (x + 0.08), y, z, 0.16, 0.11, 0.05, "Plastico", 0.015); caja(s * (x + 0.02), y - 0.03, z - 0.02, 0.06, 0.03, 0.04, "Plastico", 0.005)
def manijas(x, y, zs):
    for s in (-1, 1):
        for z in zs: caja(s * x, y, z, 0.02, 0.03, 0.15, "Cromo", 0.006)
def placas(y_del, z_del, y_tras, z_tras):
    caja(0, y_del, z_del, 0.34, 0.11, 0.012, "Placa", 0.003); caja(0, y_tras, z_tras, 0.34, 0.11, 0.012, "Placa", 0.003)

# ------------------------------------------------------------------ camioneta doble cabina
def camioneta():
    R = [(0.88, 0.38, 1.6), (-0.88, 0.38, 1.6), (0.88, 0.38, -1.55), (-0.88, 0.38, -1.55)]
    baja = loft([(-2.5, 0.42, 0.98, 0.9, 0.9), (-2.4, 0.38, 1.0, 0.92, 0.92), (1.4, 0.38, 1.02, 0.92, 0.92), (2.3, 0.4, 1.0, 0.92, 0.9), (2.5, 0.48, 0.92, 0.86, 0.84), (2.54, 0.55, 0.84, 0.8, 0.78)], "Pintura", e=6)
    pasos_de_rueda(baja, R, 0.46)
    loft([(0.95, 0.95, 1.13, 0.91, 0.88), (2.35, 0.95, 1.1, 0.9, 0.86), (2.5, 0.95, 1.02, 0.84, 0.8)], "Pintura", e=6)                                  # capó
    loft([(-0.5, 0.95, 1.13, 0.92, 0.9), (0.95, 0.95, 1.13, 0.92, 0.9)], "Pintura", e=8)                                                                 # puertas (línea de cintura)
    loft([(-0.48, 1.1, 1.72, 0.88, 0.74), (0.6, 1.1, 1.8, 0.88, 0.74), (0.85, 1.1, 1.74, 0.88, 0.76), (1.45, 1.1, 1.16, 0.89, 0.86)], "Vidrio", e=5)    # vidrios de la cabina
    loft([(-0.5, 1.7, 1.81, 0.8, 0.74), (0.66, 1.72, 1.84, 0.8, 0.74), (0.8, 1.7, 1.8, 0.79, 0.74)], "Pintura", e=6)                                     # techo
    for s in (-1, 1):
        caja(s * 0.815, 1.42, 0.2, 0.05, 0.64, 0.09, "Pintura", 0.01, rz=s * 12)                                                                         # paral B
        caja(s * 0.81, 1.42, -0.42, 0.06, 0.64, 0.14, "Pintura", 0.01, rz=s * 12)                                                                        # paral C
    # platón
    for s in (-1, 1): caja(s * 0.88, 1.12, -1.5, 0.08, 0.34, 1.95, "Pintura", 0.02)
    caja(0, 1.12, -2.47, 1.84, 0.34, 0.07, "Pintura", 0.015); caja(0, 0.85, -1.5, 1.7, 0.04, 1.95, "Plastico", 0.005); caja(0, 1.12, -0.52, 1.7, 0.3, 0.05, "Pintura", 0.01)
    caja(0, 1.18, -2.51, 0.24, 0.04, 0.02, "Plastico", 0.005)                                                                                            # manija del portón
    # frente: persiana, farolas, bómper, exploradoras
    caja(0, 0.86, 2.55, 0.95, 0.2, 0.05, "Plastico", 0.01)
    for k in range(4): caja(0, 0.79 + k * 0.05, 2.57, 0.9, 0.012, 0.02, "Cromo", 0.003)
    caja(0, 0.86, 2.575, 0.2, 0.08, 0.02, "Cromo", 0.008)                                                                                                # logo
    for s in (-1, 1): caja(s * 0.66, 0.93, 2.52, 0.34, 0.12, 0.06, "Faro", 0.02, ry=-s * 10); caja(s * 0.62, 0.55, 2.6, 0.14, 0.06, 0.02, "Faro", 0.01)
    caja(0, 0.58, 2.6, 1.86, 0.2, 0.14, "Plastico", 0.03); caja(0, 0.5, -2.55, 1.86, 0.16, 0.12, "Cromo", 0.02)                                          # bómperes
    for s in (-1, 1): caja(s * 0.82, 1.02, -2.52, 0.12, 0.24, 0.04, "Stop", 0.01)
    for (x, y, z) in R: caja(math.copysign(0.95, x), 0.82, z, 0.08, 0.1, 1.0, "Plastico", 0.03)                                                           # guardabarros (molduras)
    for s in (-1, 1): caja(s * 0.98, 0.42, 0.05, 0.14, 0.05, 1.9, "Plastico", 0.01)                                                                      # estribos
    espejos(0.9, 1.3, 1.05); manijas(0.925, 1.02, (0.65, -0.05)); placas(0.6, 2.68, 0.8, -2.53)

def taxi():
    R = [(0.78, 0.34, 1.35), (-0.78, 0.34, 1.35), (0.78, 0.34, -1.35), (-0.78, 0.34, -1.35)]
    baja = loft([(-2.05, 0.4, 0.95, 0.8, 0.78), (-1.95, 0.32, 0.98, 0.84, 0.82), (1.2, 0.32, 0.96, 0.86, 0.84), (1.85, 0.34, 0.86, 0.84, 0.8), (2.08, 0.4, 0.72, 0.78, 0.72), (2.12, 0.45, 0.64, 0.7, 0.64)], "Pintura", e=5)
    pasos_de_rueda(baja, R, 0.4)
    loft([(-1.95, 0.9, 1.45, 0.8, 0.66), (-1.75, 0.9, 1.5, 0.8, 0.66), (0.35, 0.9, 1.52, 0.82, 0.66), (0.6, 0.9, 1.46, 0.82, 0.68), (1.25, 0.9, 0.98, 0.84, 0.8)], "Vidrio", e=5)
    loft([(-1.8, 1.43, 1.53, 0.72, 0.66), (0.4, 1.45, 1.55, 0.72, 0.66), (0.55, 1.42, 1.5, 0.72, 0.66)], "Pintura", e=6)                                 # techo
    for s in (-1, 1):
        caja(s * 0.745, 1.2, -0.25, 0.05, 0.58, 0.09, "Pintura", 0.01, rz=s * 15); caja(s * 0.73, 1.2, -1.72, 0.06, 0.58, 0.22, "Pintura", 0.01, rz=s * 15)
    caja(0, 1.6, -0.3, 0.42, 0.11, 0.2, "Letrero", 0.02)                                                                                                 # aviso TAXI
    caja(0, 0.62, 2.14, 0.75, 0.12, 0.03, "Plastico", 0.01); caja(0, 0.62, 2.155, 0.12, 0.05, 0.02, "Cromo", 0.006)
    for s in (-1, 1): caja(s * 0.6, 0.74, 2.06, 0.3, 0.12, 0.08, "Faro", 0.02, ry=-s * 14); caja(s * 0.7, 0.95, -2.02, 0.2, 0.2, 0.05, "Stop", 0.01)
    caja(0, 0.46, 2.15, 1.7, 0.16, 0.1, "Plastico", 0.03); caja(0, 0.48, -2.06, 1.68, 0.16, 0.1, "Plastico", 0.03)
    caja(0, 0.62, 0.2, 1.74, 0.06, 2.2, "FranjaTaxi", 0.005)                                                                                             # franja negra
    espejos(0.82, 1.08, 0.9); manijas(0.86, 0.98, (0.35, -0.65)); placas(0.5, 2.21, 0.75, -2.08)

def jeep():
    R = [(0.95, 0.42, 1.5), (-0.95, 0.42, 1.5), (0.95, 0.42, -1.5), (-0.95, 0.42, -1.5)]
    tina = loft([(-2.1, 0.55, 1.2, 0.86, 0.86), (0.6, 0.55, 1.2, 0.86, 0.86)], "Pintura", e=12)                                                         # tina (carrocería abierta)
    pasos_de_rueda(tina, R[2:], 0.5)
    caja(0, 1.15, -0.75, 1.5, 0.1, 2.5, "Plastico", 0.01)                                                                                               # piso interior (oscuro)
    loft([(0.6, 0.75, 1.27, 0.66, 0.62), (2.25, 0.75, 1.22, 0.64, 0.6)], "Pintura", e=10)                                                              # capó angosto
    for s in (-1, 1): caja(s * 0.86, 1.02, 1.55, 0.42, 0.05, 1.5, "Pintura", 0.015)                                                                     # guardabarros planos
    caja(0, 0.95, 2.28, 1.3, 0.62, 0.06, "Pintura", 0.02)                                                                                                # frente
    for i in range(7): caja(-0.42 + i * 0.14, 0.98, 2.3, 0.06, 0.4, 0.04, "Plastico", 0.012)                                                             # las 7 ranuras del Willys
    for s in (-1, 1): cilindro_z(s * 0.48, 1.1, 2.3, 0.09, 0.08, "Cromo"); cilindro_z(s * 0.48, 1.1, 2.34, 0.075, 0.02, "Faro")
    # parabrisas plano con marco y bisagras
    caja(0, 1.55, 0.62, 1.58, 0.06, 0.06, "Pintura", 0.01); caja(0, 1.92, 0.58, 1.58, 0.06, 0.06, "Pintura", 0.01)
    for s in (-1, 1): caja(s * 0.77, 1.73, 0.6, 0.06, 0.42, 0.06, "Pintura", 0.01)
    caja(0, 1.73, 0.6, 1.46, 0.32, 0.02, "Vidrio", 0.003)
    # barra antivuelco, rueda de repuesto, bidón
    for s in (-1, 1): caja(s * 0.8, 1.6, -0.9, 0.06, 0.8, 0.06, "Plastico", 0.012)
    caja(0, 1.98, -0.9, 1.66, 0.06, 0.06, "Plastico", 0.012)
    # repuesto: rueda vertical detrás
    cilindro_z(0, 1.0, -2.25, 0.4, 0.26, "Llanta"); cilindro_z(0, 1.0, -2.25, 0.22, 0.28, "Cromo")
    caja(0.6, 0.98, -2.16, 0.3, 0.42, 0.14, "Bidon", 0.02)
    caja(0, 0.62, 2.35, 1.9, 0.12, 0.12, "Plastico", 0.015); caja(0, 0.62, -2.16, 1.75, 0.12, 0.1, "Plastico", 0.015)
    for s in (-1, 1): caja(s * 0.7, 0.95, -2.12, 0.1, 0.12, 0.04, "Stop", 0.01)
    espejos(0.85, 1.5, 0.62); placas(0.75, 2.42, 0.82, -2.2)

TIPOS = {"Camioneta": camioneta, "Taxi": taxi, "Jeep": jeep}
# ------------------------------------------------------------------ moto, helicópteros y aviones
def piel(est, regla=None, m="Pintura", n=44, dz=0.10, e=2.6, eje=None):
    """fuselaje continuo: interpola suave las secciones [(z, yb, yt, wb, wt, (x))] y pinta cada cara según 'regla(x,y,z)' (vidrio, franja…)"""
    E = sorted(est); Z = [q[0] for q in E]
    def en(z, k):
        i = max(0, min(len(E) - 2, next((j for j in range(len(E) - 1) if z <= Z[j + 1]), len(E) - 2))); h = Z[i + 1] - Z[i]; t = (z - Z[i]) / h; pend = lambda j: 0 if j in (0, len(E) - 1) else (0 if (E[j + 1][k] - E[j][k]) * (E[j][k] - E[j - 1][k]) <= 0 else (E[j + 1][k] - E[j - 1][k]) / (Z[j + 1] - Z[j - 1]))
        a, b, da, db = E[i][k], E[i + 1][k], pend(i) * h, pend(i + 1) * h; return (2 * t ** 3 - 3 * t * t + 1) * a + (t ** 3 - 2 * t * t + t) * da + (-2 * t ** 3 + 3 * t * t) * b + (t ** 3 - t * t) * db
    zs = [Z[0]]
    while zs[-1] < Z[-1] - 1e-6: zs.append(min(Z[-1], zs[-1] + dz))
    bm = bmesh.new(); A = []
    for z in zs: A.append([bm.verts.new(B(x, y, z)) for x, y in seccion(en(z, 1), en(z, 2), max(.01, en(z, 3)), max(.01, en(z, 4)), n, e)])
    ms = [m]; fs = []
    for a, b in zip(A, A[1:]):
        for k in range(n): fs.append(bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k])))
    fs += [bm.faces.new(list(reversed(A[0]))), bm.faces.new(A[-1])]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); idx = []
    for f in fs:
        c = f.calc_center_median(); q = (regla(-c.x, c.z, -c.y) if regla else None) or m
        if q not in ms: ms.append(q)
        f.material_index = ms.index(q)
    if len(ms) > 1:   # bordes de ventanas y franjas: se alisan sobre la misma superficie (sin dientes de sierra, con esquinas redondeadas)
        from mathutils.bvhtree import BVHTree
        arb = BVHTree.FromBMesh(bm); ve = {}
        for ed in bm.edges:
            if len(ed.link_faces) == 2 and ed.link_faces[0].material_index != ed.link_faces[1].material_index:
                for p_, q_ in ((ed.verts[0], ed.verts[1]), (ed.verts[1], ed.verts[0])): ve.setdefault(p_, []).append(q_)
        ve = {v: q for v, q in ve.items() if len(q) == 2}
        for _ in range(9):
            nu = {v: v.co * .45 + (q[0].co + q[1].co) * .275 for v, q in ve.items()}
            for v, c in nu.items(): h = arb.find_nearest(c); v.co = h[0] if h[0] else c
    o = _obj(bm, ms[0]); [o.data.materials.append(mat(q)) for q in ms[1:]]; return o
def ala(raiz_, punta, m="Pintura", grueso=.12):
    """perfil alar entre dos secciones ((x, y, z del borde de ataque), cuerda)"""
    bm = bmesh.new(); pr = [(0, 0), (.05, .42), (.18, .55), (.4, .5), (.7, .28), (1, .02), (.7, -.12), (.4, -.25), (.18, -.3), (.05, -.22)]; A = []
    for (x, y, z), c in (raiz_, punta): A.append([bm.verts.new(B(x, y + g * grueso * c, z - t * c)) for t, g in pr])
    for k in range(len(pr)): bm.faces.new((A[0][k], A[0][(k + 1) % len(pr)], A[1][(k + 1) % len(pr)], A[1][k]))
    bm.faces.new(A[0]); bm.faces.new(A[1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m)
def deriva(z0, y0, c0, z1, y1, c1, m="Pintura", g=.10, x=0):
    """timón vertical"""
    bm = bmesh.new(); pr = [(0, 0), (.08, .4), (.3, .5), (.65, .3), (1, .02), (.65, -.3), (.3, -.5), (.08, -.4)]; A = []
    for z, y, c in ((z0, y0, c0), (z1, y1, c1)): A.append([bm.verts.new(B(x + q * g * c, y, z - t * c)) for t, q in pr])
    for k in range(len(pr)): bm.faces.new((A[0][k], A[0][(k + 1) % len(pr)], A[1][(k + 1) % len(pr)], A[1][k]))
    bm.faces.new(A[0]); bm.faces.new(A[1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m)
def tubo(pts, r, m, n=10):
    P = [B(*p) for p in pts]; bm = bmesh.new(); A = []; R_ = r if isinstance(r, (list, tuple)) else [r] * len(P); ref = None
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); u = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized() if ref is None else (ref - d * ref.dot(d)).normalized(); ref = u; w = d.cross(u); A.append([bm.verts.new(p + (u * math.cos(2 * math.pi * k / n) + w * math.sin(2 * math.pi * k / n)) * R_[i]) for k in range(n)])
    for a, b in zip(A, A[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bm.faces.new(A[0]); bm.faces.new(A[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m)
def curva(pts, k=6):
    P = [Vector(p) for p in pts]; P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]; r = []
    for i in range(1, len(P) - 2):
        for j in range(k): t = j / k; a, b, c, d = P[i - 1:i + 3]; r.append(tuple(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return r + [tuple(P[-2])]

def moto():
    """moto de trabajo 125 (tipo AKT/Boxer), la que más se ve en los pueblos. Ruedas en z = 0,72 y -0,70 (las pone el juego)"""
    for s in (-1, 1):
        tubo([(s * .085, .33, .72), (s * .085, .62, .60), (s * .085, .98, .455)], [.021, .021, .017], "Cromo"); tubo([(s * .085, .33, .72), (s * .085, .60, .61)], .028, "Plastico")      # horquilla telescópica
        tubo([(s * .10, .33, -.70), (s * .10, .36, -.30), (s * .08, .42, -.12)], .017, "Plastico")                                                                    # basculante
        tubo([(s * .125, .34, -.66), (s * .125, .72, -.52)], .024, "Cromo"); tubo([(s * .125, .40, -.638), (s * .125, .62, -.558)], .034, "Plastico")                    # amortiguadores
        caja(s * .13, .32, .02, .10, .03, .035, "Plastico", .006); caja(s * .15, .40, -.46, .07, .025, .03, "Plastico", .005)                                          # estribos
        tubo(curva([(s * .02, 1.02, .43), (s * .14, 1.06, .42), (s * .27, 1.10, .33), (s * .37, 1.09, .27)]), .012, "Cromo"); tubo([(s * .27, 1.10, .33), (s * .385, 1.088, .262)], .019, "Plastico")   # manubrio y puños
        tubo([(s * .26, 1.10, .345), (s * .37, 1.085, .325)], .006, "Cromo"); tubo(curva([(s * .22, 1.09, .36), (s * .27, 1.22, .38), (s * .30, 1.27, .36)]), .006, "Plastico")                         # maniguetas y espejos
        caja(s * .33, 1.29, .355, .12, .075, .02, "Plastico", .02); caja(s * .33, 1.29, .343, .10, .06, .004, "Cromo", .001)
        cilindro_z(s * .15, .93, .50, .032, .06, "Stop"); cilindro_z(s * .13, .74, -.83, .028, .05, "Stop"); caja(s * .115, .62, -.20, .02, .19, .26, "Pintura", .03)                                     # direccionales y tapas laterales
    tubo([(0, 1.0, .42), (0, .80, .36), (0, .46, .24), (0, .30, .18)], .022, "Plastico"); tubo([(0, .90, .39), (0, .78, -.05), (0, .74, -.45), (0, .76, -.80)], .02, "Plastico"); tubo([(0, .78, -.12), (0, .50, -.16), (0, .32, -.10)], .02, "Plastico")   # chasis
    # motor con aletas, cárter, carburador y escape
    loft([(-.16, .28, .50, .10, .09), (-.10, .25, .52, .13, .11), (.10, .25, .50, .13, .11), (.18, .30, .46, .09, .08)], "Cromo", e=4)
    for k in range(7): caja(0, .515 + k * .026, .10 + k * .006, .185 - .01 * abs(k - 3), .010, .17, "Cromo", .002, rx=-14)
    caja(0, .60, .11, .12, .20, .11, "Plastico", .01, rx=-14); caja(0, .70, .14, .13, .04, .12, "Cromo", .012, rx=-14); cilindro_x(.13, .38, -.04, .085, .03, "Cromo"); cilindro_x(-.13, .38, -.02, .075, .03, "Cromo"); caja(0, .60, -.06, .07, .08, .10, "Plastico", .015)
    tubo(curva([(.03, .60, .21), (.06, .52, .33), (.10, .34, .30), (.13, .27, .12), (.14, .28, -.15), (.15, .32, -.35)]), .017, "Cromo"); tubo([(.15, .32, -.33), (.155, .34, -.42), (.165, .40, -.84), (.165, .41, -.88)], [.018, .042, .042, .030], "Plastico", 14); tubo([(.165, .41, -.88), (.166, .413, -.92)], .015, "Cromo")
    # tanque, sillín, colín, farola, tablero, guardabarros, parrilla y placa
    piel([(-.10, .80, .90, .07, .06), (0, .78, .95, .10, .08), (.14, .78, .99, .135, .11), (.28, .80, .99, .14, .11), (.38, .84, .96, .10, .08), (.42, .87, .93, .05, .04)], lambda x, y, z: "Franja" if abs(y - .885) < .018 and abs(x) > .07 and z > -.02 else None, n=30, dz=.03, e=2.8); cilindro_x(0, .99, .16, .02, .05, "Cromo")
    piel([(-.78, .82, .87, .07, .07), (-.70, .79, .89, .115, .10), (-.42, .77, .875, .12, .11), (-.15, .78, .865, .095, .085), (-.06, .80, .89, .06, .05)], None, "Plastico", n=26, dz=.05, e=3.2); piel([(-.90, .74, .79, .05, .05), (-.80, .70, .80, .09, .09), (-.45, .68, .78, .11, .11)], n=24, dz=.05, e=3)
    cilindro_z(0, .93, .55, .085, .10, "Plastico"); cilindro_z(0, .93, .605, .078, .02, "Faro"); cilindro_z(0, .93, .60, .087, .02, "Cromo"); caja(0, 1.04, .47, .17, .07, .05, "Plastico", .02, rx=-35); cilindro_z(.04, 1.045, .455, .03, .05, "Plastico"); cilindro_z(-.04, 1.045, .455, .03, .05, "Plastico")
    def guarda(zc, a0, a1, r, w, m):
        bm = bmesh.new(); A = []
        for i in range(13):
            a = math.radians(a0 + (a1 - a0) * i / 12); A.append([bm.verts.new(B(x, .33 + math.sin(a) * (r + h), zc + math.cos(a) * (r + h))) for x, h in ((-w, -.025), (-w * .8, .004), (0, .012), (w * .8, .004), (w, -.025), (w * .8, -.002), (0, .006), (-w * .8, -.002))])
        for a, b in zip(A, A[1:]):
            for k in range(8): bm.faces.new((a[k], a[(k + 1) % 8], b[(k + 1) % 8], b[k]))
        bm.faces.new(A[0]); bm.faces.new(A[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return _obj(bm, m)
    guarda(.72, 28, 165, .355, .065, "Pintura"); guarda(-.70, 35, 172, .37, .075, "Plastico")
    caja(0, .76, -.90, .10, .06, .04, "Stop", .012); caja(0, .60, -1.0, .20, .13, .008, "Placa", .003, rx=12); caja(0, .69, -.97, .03, .12, .02, "Plastico", .004, rx=25)
    tubo(curva([(.10, .86, -.55), (.13, .90, -.75), (.10, .91, -.93), (0, .91, -.97), (-.10, .91, -.93), (-.13, .90, -.75), (-.10, .86, -.55)]), .011, "Cromo"); [tubo([(-.12, .905, z), (.12, .905, z)], .007, "Cromo") for z in (-.72, -.81, -.89)]; tubo([(.11, .43, -.03), (.11, .37, -.70), (.11, .29, -.70), (.11, .33, -.03)], .008, "Plastico")

def blackhawk():
    def r(x, y, z):
        if 2.72 < z < 3.62 and y > 1.52 + (z - 2.72) * .12 and abs(x) > .06 and not (abs(z - 3.02) < .04 and abs(x) > .8): return "Vidrio"          # parabrisas y ventanas de piloto
        if 1.95 < z < 2.62 and 1.55 < y < 2.12 and abs(x) > .8: return "Vidrio"
        if 3.55 < z < 4.0 and .85 < y < 1.15 and abs(x) > .2: return "Vidrio"                                                                              # mentón
        if abs(x) > .95 and -.95 < z < 1.25 and 1.5 < y < 2.1 and min(abs(z - .15), abs(z - .72), abs(z + .42)) > .06 and z < 1.15: return "Vidrio"      # puerta corrediza
        if abs(x) > .95 and (abs(z - 1.42) < .03 or abs(z + 1.12) < .03) and .7 < y < 2.2: return "Plastico"
        if abs(x) > .2 and -5.6 < z < -5.2: return "Franja"
    piel([(4.42, 1.18, 1.32, .12, .1), (4.3, 1.0, 1.42, .42, .36), (4.0, .82, 1.52, .66, .58), (3.6, .70, 1.66, .84, .70), (3.2, .62, 1.98, .97, .78), (2.75, .57, 2.32, 1.05, .84), (2.2, .54, 2.42, 1.1, .92), (0, .54, 2.44, 1.12, .98), (-1.8, .56, 2.42, 1.12, .95), (-2.8, .80, 2.36, .92, .74), (-3.7, 1.18, 2.26, .55, .46), (-4.6, 1.42, 2.16, .36, .32), (-6.6, 1.66, 2.08, .24, .21), (-7.5, 1.80, 2.06, .14, .12)], r, n=52, dz=.09, e=3.4)
    piel([(1.5, 2.36, 2.52, .32, .26), (1.1, 2.34, 2.80, .62, .5), (.2, 2.34, 2.94, .74, .6), (-1.2, 2.34, 2.88, .78, .62), (-2.2, 2.32, 2.62, .6, .45), (-2.7, 2.28, 2.42, .35, .3)], lambda x, y, z: "Plastico" if .95 < z and 2.45 < y and abs(x) > .22 else None, n=36, dz=.10, e=3)                   # cubierta de motores y tomas de aire
    for s in (-1, 1):
        tubo([(s * .72, 2.58, -1.3), (s * .86, 2.60, -2.0), (s * .98, 2.62, -2.35)], [.20, .20, .17], "Plastico", 16)                                                                                       # escapes
        ala(((s * .9, 2.02, .55), .95), ((s * 2.75, 1.86, .40), .72), grueso=.13); tubo([(s * 1.05, 1.0, .05), (s * 1.9, 1.86, .05)], .045, "Pintura")                                                # alas cortas (ESSS)
        for x, z0 in ((1.95, .95), (2.62, .85)):
            caja(s * x, 1.72, .05, .06, .22, .5, "Plastico", .01)
            if x < 2: tubo([(s * x, 1.42, z0), (s * x, 1.42, -.85)], .20, "Pintura", 20); [cilindro_z(s * x + .10 * math.cos(k * 1.047), 1.42 + .10 * math.sin(k * 1.047), z0 + .005, .034, .02, "Plastico", 10) for k in range(6)]; cilindro_z(s * x, 1.42, z0 + .005, .034, .02, "Plastico", 10)
            else: tubo([(s * x, 1.45, z0 + .4), (s * x, 1.45, -.7)], .05, "Plastico"); caja(s * x, 1.48, -.2, .16, .2, .9, "Plastico", .03)                                                             # ametralladora
        tubo([(s * .95, .85, 2.35), (s * 1.25, .42, 2.2)], .07, "Pintura"); tubo([(s * 1.02, 1.15, 1.75), (s * 1.24, .5, 2.12)], .04, "Cromo")                                                       # tren
        ala(((s * .05, 1.86, -6.55), .95), ((s * 2.15, 1.86, -6.75), .62)); caja(s * 1.06, .60, .15, .12, .05, 2.1, "Plastico", .015)                                                                 # estabilizador y estribo
        caja(s * 1.115, 2.17, .1, .03, .05, 2.4, "Plastico", .008); cilindro_z(s * .35, .60, 3.5, .06, .06, "Faro")
    deriva(-6.2, 1.9, 1.5, -7.35, 3.35, .75, g=.14); tubo([(0, 1.62, -6.8), (0, .55, -6.62)], [.06, .05], "Pintura"); tubo([(0, 2.8, .2), (0, 3.02, .2)], [.30, .16], "Plastico", 18); caja(0, 2.35, -5.0, .02, .34, .02, "Plastico", .003); caja(.55, .52, 3.05, .02, .02, .6, "Plastico", .004)
    piel([(4.62, .86, .98, .05, .05), (4.5, .72, 1.02, .14, .14), (4.28, .72, 1.02, .15, .15)], None, "Plastico", n=18, dz=.05)                                                                       # cámara FLIR
def helicivil():
    """helicóptero liviano tipo Bell 206 (dimensiones para el juego: rotor a 1,95 m)"""
    def r(x, y, z):
        if z > 1.05 and y > .82 + max(0, z - 1.9) * -.35 and abs(x) > .025 and not (abs(z - 1.42) < .03 and abs(x) > .45): return "Vidrio"
        if -.45 < z < 1.0 and 1.02 < y < 1.42 and abs(x) > .5 and min(abs(z - .28), abs(z + .42)) > .04: return "Vidrio"
        if abs(y - .82) < .05 and z < 1.6: return "Franja"
        if abs(x) > .55 and (abs(z - 1.02) < .015 or abs(z - .26) < .015) and .5 < y < 1.45: return "Plastico"
    piel([(2.55, .62, .74, .08, .06), (2.4, .50, .92, .30, .24), (2.05, .42, 1.18, .50, .38), (1.6, .38, 1.42, .63, .48), (1.1, .36, 1.54, .70, .55), (.3, .36, 1.57, .72, .58), (-.5, .40, 1.55, .70, .55), (-1.2, .70, 1.45, .46, .36), (-1.9, .98, 1.38, .24, .20), (-3.4, 1.12, 1.34, .13, .11), (-4.8, 1.18, 1.32, .08, .07)], r, n=44, dz=.06, e=2.8)
    piel([(.75, 1.50, 1.58, .14, .10), (.5, 1.48, 1.74, .30, .22), (-.1, 1.48, 1.82, .36, .27), (-.8, 1.46, 1.72, .33, .24), (-1.4, 1.36, 1.50, .18, .13)], n=28, dz=.08)
    tubo([(0, 1.75, .2), (0, 1.98, .2)], [.12, .05], "Plastico", 14); deriva(-4.35, 1.22, .72, -4.95, 2.02, .42, g=.12); deriva(-4.45, 1.28, .5, -4.85, .72, .3, g=.12)
    for s in (-1, 1):
        ala(((s * .1, 1.24, -3.35), .42), ((s * .95, 1.24, -3.40), .34)); deriva(-3.38, 1.05, .34, -3.42, 1.5, .28, x=s * .95, g=.1); tubo([(s * .25, 1.62, -.75), (s * .34, 1.72, -1.1)], .07, "Cromo", 12)
        tubo(curva([(s * .9, .30, 1.75), (s * .9, .16, 1.55), (s * .9, .15, 1.0), (s * .9, .15, -1.6)]), .038, "Cromo")
        for z in (.75, -.7): tubo(curva([(s * .35, .44, z), (s * .62, .42, z), (s * .82, .30, z), (s * .9, .16, z)]), .032, "Cromo")
    cilindro_z(0, .40, 2.1, .06, .05, "Faro")
def tucano():
    def r(x, y, z):
        if y > 1.98 and -.55 < z < 3.05 and min(abs(z - 2.05), abs(z - .85)) > .035 : return "Vidrio"
        if -3.6 < z < -3.1: return "Franja"
        if 4.75 < z and y > 1.72 and abs(x) < .22: return "Plastico"
    piel([(6.28, 1.40, 1.80, .20, .20), (6.05, 1.24, 1.92, .34, .32), (5.3, 1.08, 2.02, .46, .42), (4.2, 1.02, 2.08, .52, .46), (3.1, 1.0, 2.12, .54, .44), (2.6, 1.0, 2.36, .54, .34), (1.9, 1.0, 2.62, .54, .30), (.7, 1.02, 2.68, .54, .30), (-.3, 1.05, 2.50, .52, .30), (-.9, 1.1, 2.24, .48, .30), (-2.4, 1.28, 2.02, .34, .24), (-4.2, 1.45, 1.90, .18, .14), (-5.0, 1.55, 1.82, .08, .06)], r, n=46, dz=.09, e=2.5)
    for s in (-1, 1):
        ala(((s * .3, 1.22, 1.85), 2.2), ((s * 5.5, 1.52, 1.35), 1.05), grueso=.13); ala(((s * .1, 1.72, -3.75), 1.05), ((s * 2.2, 1.76, -4.05), .6))
        for x in (1.75, 3.2):
            caja(s * x, 1.06, .95, .06, .18, .7, "Pintura", .01)
            if x < 2: tubo([(s * x, .90, 2.0), (s * x, .90, 1.75), (s * x, .90, .35), (s * x, .90, -.15)], [.03, .14, .14, .03], "Pintura", 16); [caja(s * x, .90, -.02, .34 if k else .015, .015 if k else .34, .2, "Plastico", .002) for k in (0, 1)]
            else: tubo([(s * x, .88, 1.7), (s * x, .88, .25)], .15, "Plastico", 18)
        tubo([(s * 1.1, 1.36, 1.95), (s * 1.1, 1.36, 2.35)], .025, "Plastico"); tubo([(s * 1.3, 1.15, .75), (s * 1.3, .40, .2)], .05, "Cromo"); tubo(curva([(s * .42, 1.35, 5.75), (s * .52, 1.38, 5.5), (s * .60, 1.42, 5.1)]), .09, "Plastico", 14)
    deriva(-3.2, 1.85, 1.9, -4.35, 3.45, .8, g=.09); deriva(-1.4, 2.15, 2.2, -3.4, 2.3, .8, g=.05); tubo([(0, 1.05, 4.35), (0, .40, 4.2)], .05, "Cromo"); caja(0, 2.42, 2.9, .03, .02, .5, "Plastico", .004)
def cessna():
    def r(x, y, z):
        if 1.02 < z < 1.72 and y > 1.72 + max(0, z - 1.1) * -.25 and abs(x) > .02 and y < 2.24: return "Vidrio"
        if -.95 < z < 1.0 and 1.66 < y < 2.1 and abs(x) > .42 and min(abs(z - .35), abs(z + .38)) > .045: return "Vidrio"
        if abs(y - 1.42) < .06 and z < 3.2: return "Franja"
        if abs(x) > .5 and (abs(z - 1.0) < .015 or abs(z - .02) < .015) and 1.1 < y < 2.1: return "Plastico"
        if z > 3.25 and 1.28 < y < 1.62 and .14 < abs(x): return "Plastico"
    piel([(3.52, 1.22, 1.66, .28, .26), (3.4, 1.06, 1.74, .44, .40), (2.9, .98, 1.80, .52, .47), (2.0, .94, 1.84, .55, .48), (1.6, .92, 1.96, .56, .47), (1.1, .92, 2.24, .57, .45), (.4, .92, 2.28, .57, .45), (-.6, .98, 2.24, .54, .42), (-1.3, 1.10, 2.02, .44, .34), (-2.6, 1.36, 1.84, .24, .20), (-4.3, 1.58, 1.80, .08, .07)], r, n=44, dz=.07, e=3.4)
    for s in (-1, 1):
        ala(((s * 0, 2.30, 1.45), 1.62), ((s * 2.6, 2.36, 1.45), 1.62), grueso=.13); ala(((s * 2.6, 2.36, 1.45), 1.62), ((s * 5.5, 2.46, 1.35), 1.12), grueso=.12); tubo([(s * .54, 1.06, .75), (s * 2.55, 2.28, .85)], [.045, .035], "Pintura", 8); ala(((s * .05, 1.74, -3.35), 1.0), ((s * 1.75, 1.76, -3.60), .62))
        tubo(curva([(s * .45, 1.0, .35), (s * .85, .82, .28), (s * 1.25, .42, .2)]), .04, "Pintura"); piel([(.62, .30, .42, .05, .05, 0), (.4, .20, .52, .11, .10, 0), (-.05, .22, .52, .11, .10, 0), (-.4, .36, .46, .04, .04, 0)], n=16, dz=.1).location = B(s * 1.3, 0, 0)
    deriva(-3.0, 1.70, 1.35, -4.15, 3.05, .62, g=.09); deriva(-1.9, 1.95, 1.7, -3.4, 2.1, .7, g=.04); tubo([(0, 1.0, 2.55), (0, .38, 2.42)], .045, "Cromo"); caja(0, 1.10, 3.45, .36, .16, .06, "Plastico", .03); cilindro_z(0, 1.0, 3.42, .06, .05, "Faro")
TIPOS.update({"Moto": moto, "BlackHawk": blackhawk, "HeliCivil": helicivil, "Tucano": tucano, "Cessna": cessna})

def limpiar():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
    PIEZAS.clear()

for nombre, f in TIPOS.items():
    if SOLO and nombre not in SOLO: continue
    limpiar(); f()
    vivos = [o for o in PIEZAS if o.name in bpy.data.objects]
    for o in vivos:
        if o.location.length > 0: bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    for o in vivos:
        bpy.context.view_layer.objects.active = o
        for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.ops.object.select_all(action="DESELECT")
    for o in vivos: o.select_set(True)
    bpy.context.view_layer.objects.active = vivos[0]; bpy.ops.object.join(); car = bpy.context.active_object; car.name = car.data.name = nombre
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=0.0005)
    bpy.ops.uv.smart_project(angle_limit=math.radians(55), island_margin=0.01); bpy.ops.object.mode_set(mode="OBJECT")
    for p in car.data.polygons: p.use_smooth = True
    try: bpy.ops.object.shade_smooth_by_angle(angle=math.radians(32))
    except Exception: pass
    bpy.ops.object.select_all(action="DESELECT"); car.select_set(True)
    bpy.ops.export_scene.fbx(filepath=os.path.join(OUT, nombre + ".fbx"), use_selection=True, object_types={"MESH"}, apply_scale_options="FBX_SCALE_ALL", bake_space_transform=True,
                             axis_forward="-Z", axis_up="Y", mesh_smooth_type="FACE", use_mesh_modifiers=True, path_mode="STRIP")
    print("vehiculo", nombre, len(car.data.polygons), "caras")
