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
o = nuevo('acc_casco', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=16, radius=1, location=H + V((0, 0.01, 0.035)))
o.scale = (0.128, 0.142, 0.118); aplicar(o); cortar_abajo(o, H.z - 0.005); liso(o); a_hueso(o, 'Head')
# gorra con visera
o = nuevo('acc_gorra', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=16, radius=1, location=H + V((0, 0.005, 0.045)))
o.scale = (0.112, 0.124, 0.085); aplicar(o); cortar_abajo(o, H.z + 0.04); liso(o)
v = nuevo('acc_gorra_visera', bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=1, depth=1, location=H + V((0, -0.115, 0.045)))
v.scale = (0.09, 0.075, 0.006); v.rotation_euler = (math.radians(-8), 0, 0); aplicar(v)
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
# chaleco (antibalas, reflectivo o táctico) alrededor del pecho
o = nuevo('acc_chaleco', bpy.ops.mesh.primitive_cylinder_add, vertices=32, radius=1, depth=1, location=(0, -0.008, 1.3), end_fill_type='NOTHING')
o.scale = (0.212, 0.168, 0.3); aplicar(o); liso(o); a_hueso(o, 'Spine2')
# camiseta bajo el cuello (tapa el hueco donde estaba el corbatín)
o = nuevo('acc_camiseta', bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=1, depth=1, location=(0, -0.025, 1.475))
o.scale = (0.062, 0.05, 0.05); aplicar(o); liso(o); a_hueso(o, 'Spine2')
# portacargador (pecho, tres bolsillos) y mochila de campaña
pc = []
for i, x in enumerate((-0.085, 0, 0.085)):
    b = nuevo('pc%d' % i, bpy.ops.mesh.primitive_cube_add, size=1, location=(x, -0.19, 1.24)); b.scale = (0.075, 0.045, 0.13); aplicar(b); pc.append(b)
f = nuevo('pcf', bpy.ops.mesh.primitive_cube_add, size=1, location=(0, -0.168, 1.27)); f.scale = (0.3, 0.02, 0.2); aplicar(f); pc.append(f)
bpy.ops.object.select_all(action='DESELECT')
for b in pc: b.select_set(True)
bpy.context.view_layer.objects.active = pc[0]; bpy.ops.object.join(); pc[0].name = 'acc_portacargador'; a_hueso(pc[0], 'Spine2')
o = nuevo('acc_mochila', bpy.ops.mesh.primitive_cube_add, size=1, location=(0, 0.2, 1.27)); o.scale = (0.3, 0.15, 0.42); aplicar(o)
bv = o.modifiers.new('bisel', 'BEVEL'); bv.width = 0.03; bv.segments = 3
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='bisel'); liso(o); a_hueso(o, 'Spine2')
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
