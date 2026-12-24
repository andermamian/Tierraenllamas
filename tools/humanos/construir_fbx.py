# Construye con Blender (bpy) el humano realista para Unity:
#   Assets/TEL/Humanos/Humano.fbx            cuerpo + todos los accesorios de todos los bandos (Unity activa los de cada uno)
#   Assets/TEL/Humanos/Humano_Animaciones.fbx caminar, correr y reposo (esqueleto Mixamo)
# Uso: python construir_fbx.py <hombre.glb> <soldado.glb> <carpeta salida>
import sys, math, bpy, mathutils
HOMBRE, SOLDADO, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
V = mathutils.Vector

def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)

# ------------------------------------------------------------------ cuerpo + accesorios
limpiar(); bpy.ops.import_scene.gltf(filepath=HOMBRE)
for o in list(bpy.data.objects):
    if o.type == 'MESH' and (o.parent is None or o.name.startswith('Icosphere') or o.data.name == 'Mesh' or o.name == 'Wolf3D_Headwear'):
        bpy.data.objects.remove(o, do_unlink=True)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); arm.name = 'Armature'

# El avatar trae un traje de gala: se le quitan el corbatín, la flor, las solapas y la cola del saco,
# y queda una camisa/chaqueta de campaña por fuera del pantalón.
def islas(bm):
    vistos = set(); res = []
    for v in bm.verts:
        if v in vistos: continue
        pila = [v]; comp = []; vistos.add(v)
        while pila:
            x = pila.pop(); comp.append(x)
            for e in x.link_edges:
                y = e.other_vert(x)
                if y not in vistos: vistos.add(y); pila.append(y)
        res.append(comp)
    return res
import bmesh
top = bpy.data.objects['Wolf3D_Outfit_Top']; mw = top.matrix_world; bm = bmesh.new(); bm.from_mesh(top.data); borrar = set()
for comp in islas(bm):
    ps = [mw @ v.co for v in comp]; c = sum(ps, V()) / len(ps); dx = max(p.x for p in ps) - min(p.x for p in ps); dz = max(p.z for p in ps) - min(p.z for p in ps)
    corbatin = abs(c.x) < 0.07 and 1.49 < c.z < 1.59 and c.y < -0.05
    flor = -0.22 < c.x < -0.08 and 1.35 < c.z < 1.48 and c.y < -0.04
    solapa = len(comp) == 46
    if corbatin or flor or solapa: borrar.update(comp)
    elif len(comp) > 250: borrar.update(v for v, p in zip(comp, ps) if p.z < 0.985)  # cola del saco
bmesh.ops.delete(bm, geom=list(borrar), context='VERTS'); bm.to_mesh(top.data); bm.free()
print('vértices quitados del traje:', len(borrar))

def a_hueso(obj, hueso):
    mw = obj.matrix_world.copy(); obj.parent = arm; obj.parent_type = 'BONE'; obj.parent_bone = hueso; obj.matrix_world = mw
def nuevo(nombre, op, **kw):
    op(**kw); o = bpy.context.active_object; o.name = nombre; o.data.name = nombre
    m = bpy.data.materials.new(nombre); o.data.materials.append(m); return o
def aplicar(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
def cortar_abajo(o, z):  # quita los vértices por debajo de z (para cascos y gorras)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data); mw = o.matrix_world
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if (mw @ v.co).z < z], context='VERTS'); bm.to_mesh(o.data); bm.free()
def liso(o):
    for p in o.data.polygons: p.use_smooth = True

H = V((0, -0.025, 1.69))  # centro de la cabeza
# casco militar
o = nuevo('acc_casco', bpy.ops.mesh.primitive_uv_sphere_add, segments=40, ring_count=20, radius=1, location=H + V((0, 0.012, 0.03)))
o.scale = (0.126, 0.142, 0.118); aplicar(o)
bmh = bmesh.new(); bmh.from_mesh(o.data)
mwh = o.matrix_world; bmesh.ops.delete(bmh, geom=[v for v in bmh.verts if (mwh @ v.co).z < H.z - 0.045 + max(0.0, -((mwh @ v.co).y - H.y)) * 0.55], context='VERTS'); bmh.to_mesh(o.data); bmh.free()
so = o.modifiers.new('g', 'SOLIDIFY'); so.thickness = 0.012; so.offset = 1; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='g')
liso(o); a_hueso(o, 'Head')
# gorra con visera
o = nuevo('acc_gorra', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=16, radius=1, location=H + V((0, 0.005, 0.045)))
o.scale = (0.114, 0.128, 0.1); aplicar(o); cortar_abajo(o, H.z + 0.015); liso(o)
v = nuevo('acc_gorra_visera', bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=1, depth=1, location=H + V((0, -0.125, 0.02)))
v.scale = (0.085, 0.07, 0.006); v.rotation_euler = (math.radians(-10), 0, 0); aplicar(v)
bpy.ops.object.select_all(action='DESELECT'); v.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.join(); o.name = 'acc_gorra'; a_hueso(o, 'Head')
# boina
o = nuevo('acc_boina', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=12, radius=1, location=H + V((0.02, 0.0, 0.095)))
o.scale = (0.13, 0.125, 0.045); o.rotation_euler = (0, math.radians(-12), 0); aplicar(o); liso(o); a_hueso(o, 'Head')
# sombrero campesino (aguadeño)
o = nuevo('acc_sombrero', bpy.ops.mesh.primitive_cylinder_add, vertices=40, radius=1, depth=1, location=H + V((0, 0, 0.1)))
o.scale = (0.108, 0.118, 0.1); aplicar(o)
a = nuevo('ala', bpy.ops.mesh.primitive_cylinder_add, vertices=40, radius=1, depth=1, location=H + V((0, 0, 0.055)))
a.scale = (0.24, 0.25, 0.008); aplicar(a)
bpy.ops.object.select_all(action='DESELECT'); a.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.join(); o.name = 'acc_sombrero'; a_hueso(o, 'Head')
# pañoleta al cuello
o = nuevo('acc_panoleta', bpy.ops.mesh.primitive_torus_add, major_radius=0.07, minor_radius=0.022, location=(0, 0.005, 1.545))
o.scale = (1.05, 1.0, 0.8); aplicar(o); liso(o); a_hueso(o, 'Neck')
# brazalete en el brazo izquierdo y parche en el derecho
def en_brazo(nombre, hueso, desde, hasta, t, radio, alto):
    p0 = arm.matrix_world @ arm.data.bones[hueso].head_local; p1 = arm.matrix_world @ arm.data.bones[hueso].tail_local
    c = p0.lerp(p1, t); d = (p1 - p0).normalized()
    o = nuevo(nombre, bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=radio, depth=alto, location=c, end_fill_type='NOTHING')
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = V((0, 0, 1)).rotation_difference(d); aplicar(o); liso(o); a_hueso(o, hueso); return o
en_brazo('acc_brazalete', 'LeftArm', 0, 1, 0.42, 0.058, 0.075)
en_brazo('acc_parche', 'RightArm', 0, 1, 0.22, 0.06, 0.07)
# chaleco (antibalas, reflectivo o táctico): sale de la misma camisa, inflado hacia afuera y con grosor,
# así se ajusta al cuerpo y se dobla con él (antes era un cilindro rígido)
src = bpy.data.objects['Wolf3D_Outfit_Top']
ves = src.copy(); ves.data = src.data.copy(); src.users_collection[0].objects.link(ves); ves.name = ves.data.name = 'acc_chaleco'
ves.data.materials.clear(); ves.data.materials.append(bpy.data.materials.new('acc_chaleco'))
mw = ves.matrix_world; mwi = mw.inverted(); m3 = mw.to_3x3()
nombres = {g.index: g.name for g in ves.vertex_groups}
bm = bmesh.new(); bm.from_mesh(ves.data); bm.normal_update(); dl = bm.verts.layers.deform.active
def peso(v, *claves): return sum(w for gi, w in v[dl].items() if any(k in nombres.get(gi, '') for k in claves)) if dl else 0
borrar = []
for v in bm.verts:
    p = mw @ v.co
    if p.z < 1.05 or p.z > 1.53 or peso(v, 'Arm', 'Hand') > 0.15 or peso(v, 'Shoulder') > 0.55 or (p.z > 1.40 and abs(p.x) < 0.085): borrar.append(v); continue
    n = (m3 @ v.normal).normalized(); v.co = mwi @ (p + n * 0.02)
bmesh.ops.delete(bm, geom=borrar, context='VERTS')
# coordenadas de textura alrededor del torso: u da la vuelta (0 = espalda, 0,5 = pecho), v sube; 1 unidad de alto = 52 cm
for capa in list(bm.loops.layers.uv): bm.loops.layers.uv.remove(capa)
uv = bm.loops.layers.uv.new('UVMap')
for f in bm.faces:
    us = []
    for l in f.loops:
        p = mw @ l.vert.co; us.append((-math.atan2(p.x, p.y) / (2 * math.pi)) % 1.0)
    if max(us) - min(us) > 0.5: us = [u + 1 if u < 0.5 else u for u in us]
    for l, u in zip(f.loops, us): l[uv].uv = (u, ((mw @ l.vert.co).z - 1.0) / 0.52)  # (u invertida para que los letreros no salgan al revés)
bm.to_mesh(ves.data); bm.free()
bpy.ops.object.select_all(action='DESELECT'); ves.select_set(True); bpy.context.view_layer.objects.active = ves
so = ves.modifiers.new('grosor', 'SOLIDIFY'); so.thickness = 0.016; so.offset = 1; so.use_rim = True
bpy.ops.object.modifier_move_to_index(modifier='grosor', index=0); bpy.ops.object.modifier_apply(modifier='grosor'); liso(ves)
vs = [mw @ v.co for v in ves.data.vertices]
def frente(x, z): c = [p.y for p in vs if abs(p.x - x) < 0.03 and abs(p.z - z) < 0.035]; return min(c) if c else -0.17
def espalda(x, z): c = [p.y for p in vs if abs(p.x - x) < 0.03 and abs(p.z - z) < 0.035]; return max(c) if c else 0.14
def caja(nombre, c, tam, bisel, seg=2):
    b = nuevo(nombre, bpy.ops.mesh.primitive_cube_add, size=1, location=c); b.scale = tam; aplicar(b)
    if bisel:
        m = b.modifiers.new('b', 'BEVEL'); m.width = bisel; m.segments = seg; bpy.ops.object.select_all(action='DESELECT'); b.select_set(True); bpy.context.view_layer.objects.active = b; bpy.ops.object.modifier_apply(modifier='b')
    return b
def unir(partes, nombre, hueso):
    bpy.ops.object.select_all(action='DESELECT')
    for b in partes: b.select_set(True)
    bpy.context.view_layer.objects.active = partes[0]; bpy.ops.object.join(); o = partes[0]; o.name = o.data.name = nombre; liso(o); a_hueso(o, hueso); return o
# camiseta bajo el cuello (tapa el hueco donde estaba el corbatín)
o = nuevo('acc_camiseta', bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=1, depth=1, location=(0, -0.025, 1.475))
o.scale = (0.062, 0.05, 0.05); aplicar(o); liso(o); a_hueso(o, 'Spine2')
# portacargador: tres porta-proveedores con tapa, sobre el pecho del chaleco
pc = []
for i, x in enumerate((-0.078, 0, 0.078)):
    yf = frente(x, 1.2) - 0.002
    pc.append(caja('pc%d' % i, (x, yf - 0.019, 1.19), (0.072, 0.038, 0.125), 0.007))
    pc.append(caja('pt%d' % i, (x, yf - 0.021, 1.258), (0.076, 0.044, 0.016), 0.005))
pc.append(caja('pcadm', (0, frente(0, 1.33) - 0.012, 1.33), (0.16, 0.02, 0.08), 0.006))  # bolsillo de administración
unir(pc, 'acc_portacargador', 'Spine2')
# mochila de campaña: cuerpo acolchado, tapa, bolsillos laterales y correas sobre los hombros
yb = espalda(0, 1.25) + 0.004; zc = 1.2
mo = [caja('m_cuerpo', (0, yb + 0.065, zc), (0.28, 0.13, 0.36), 0.04, 3),
      caja('m_tapa', (0, yb + 0.07, zc + 0.19), (0.27, 0.14, 0.06), 0.025, 2),
      caja('m_bolsI', (-0.155, yb + 0.06, zc - 0.07), (0.04, 0.09, 0.15), 0.015, 2),
      caja('m_bolsD', (0.155, yb + 0.06, zc - 0.07), (0.04, 0.09, 0.15), 0.015, 2),
      caja('m_frente', (0, yb + 0.135, zc - 0.06), (0.18, 0.03, 0.14), 0.012, 2)]
for sx in (-1, 1):
    pts = [(sx * 0.09, yb + 0.002, zc + 0.12), (sx * 0.105, espalda(sx * 0.1, 1.44) + 0.004, 1.44), (sx * 0.11, 0.0, max(p.z for p in vs if abs(p.x - sx * 0.11) < 0.03) + 0.006),
           (sx * 0.105, frente(sx * 0.1, 1.42) - 0.004, 1.42), (sx * 0.1, frente(sx * 0.1, 1.3) - 0.006, 1.3)]
    bmc = bmesh.new(); anillos = []
    for k, q in enumerate(pts):
        q = V(q); d = (V(pts[min(k + 1, len(pts) - 1)]) - V(pts[max(k - 1, 0)])).normalized(); lado = V((1, 0, 0)); nrm = d.cross(lado).normalized()
        anillos.append([bmc.verts.new(q + lado * a + nrm * b) for a, b in ((-0.025, -0.006), (0.025, -0.006), (0.025, 0.006), (-0.025, 0.006))])
    for a, b in zip(anillos, anillos[1:]):
        for t in range(4): bmc.faces.new((a[t], a[(t + 1) % 4], b[(t + 1) % 4], b[t]))
    me = bpy.data.meshes.new('correa'); bmc.to_mesh(me); bmc.free(); oc = bpy.data.objects.new('correa', me); bpy.context.scene.collection.objects.link(oc); mo.append(oc)
mo = unir(mo, 'acc_mochila', 'Spine2')
# coordenadas de textura simples para los accesorios nuevos
for o in bpy.data.objects:
    if o.name.startswith('acc_') and not o.data.uv_layers:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); bpy.ops.object.mode_set(mode='OBJECT')
print('objetos:', sorted(o.name for o in bpy.data.objects))
bpy.ops.export_scene.fbx(filepath=OUT + '/Humano.fbx', object_types={'ARMATURE', 'MESH'}, add_leaf_bones=False, apply_unit_scale=True, apply_scale_options='FBX_SCALE_ALL',
                         use_mesh_modifiers=True, mesh_smooth_type='FACE', path_mode='STRIP', embed_textures=False, bake_anim=False, use_armature_deform_only=False)

# ------------------------------------------------------------------ animaciones
limpiar(); bpy.ops.import_scene.gltf(filepath=SOLDADO)
for o in list(bpy.data.objects):
    if o.type != 'ARMATURE': bpy.data.objects.remove(o, do_unlink=True)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); arm.name = 'Armature'
for a in list(bpy.data.actions):
    if not a.name.endswith('_Character') or a.name.startswith('TPose'): bpy.data.actions.remove(a)
for a in bpy.data.actions: a.name = a.name.replace('_Character', ''); a.use_fake_user = True
arm.animation_data_create(); arm.animation_data.action = bpy.data.actions['Idle']
print('acciones:', [a.name for a in bpy.data.actions])
bpy.ops.export_scene.fbx(filepath=OUT + '/Humano_Animaciones.fbx', object_types={'ARMATURE'}, add_leaf_bones=False, apply_unit_scale=True, apply_scale_options='FBX_SCALE_ALL',
                         bake_anim=True, bake_anim_use_all_actions=True, bake_anim_use_nla_strips=False, bake_anim_force_startend_keying=True, bake_anim_simplify_factor=0.5)
