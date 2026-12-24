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

def limpiar():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
    PIEZAS.clear()

for nombre, f in TIPOS.items():
    if SOLO and nombre not in SOLO: continue
    limpiar(); f()
    vivos = [o for o in PIEZAS if o.name in bpy.data.objects]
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
