# Paso 2: viste el cuerpo de construir_humanos.py con los accesorios de todos los bandos y exporta para Unity:
#   Assets/TEL/Humanos/Humano.fbx / Humano_Mujer.fbx   cuerpo + accesorios (Unity activa los de cada bando)
#   Assets/TEL/Humanos/Humano_Animaciones.fbx          caminar, correr y reposo (esqueleto Mixamo)
# Uso: python construir_fbx.py <carpeta de construir_humanos.py> <soldado.glb> <carpeta salida> h|m
import sys, math, bpy, bmesh, mathutils, json
import numpy as np
BASE, SOLDADO, OUT, G = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
V = mathutils.Vector
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)

# ------------------------------------------------------------------ cuerpo + accesorios
bpy.ops.wm.open_mainfile(filepath=BASE + '/base_%s.blend' % G); arm = bpy.data.objects['Armature']; HU = json.load(open(BASE + '/huesos_%s.json' % G)); EZ, EY = HU['ojoLeft'][0][2], HU['ojoLeft'][0][1]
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

H = V((0, -0.055, 1.657))  # centro de la cabeza
DC = V((0, -0.030, -0.033))  # lo que se corrió la cabeza frente al modelo anterior
def manga(hueso, t0, t1):  # radio real de la manga en ese tramo del brazo
    a, b = [arm.matrix_world @ q for q in (arm.data.bones[hueso].head_local, arm.data.bones[hueso].tail_local)]; d = b - a; r = []
    for v in bpy.data.objects['Wolf3D_Outfit_Top'].data.vertices:
        t = (v.co - a).dot(d) / d.length_squared
        if t0 < t < t1 and v.co.x * a.x > 0 and (v.co - (a + d * t)).length < .085: r.append((v.co - (a + d * t)).length)
    return min(.074, sorted(r)[int(len(r) * .75)]) if r else .06
# casco militar
o = nuevo('acc_casco', bpy.ops.mesh.primitive_uv_sphere_add, segments=40, ring_count=20, radius=1, location=H + V((0, 0.012, 0.03)))
o.scale = (0.126, 0.142, 0.118); aplicar(o)
bmh = bmesh.new(); bmh.from_mesh(o.data)
mwh = o.matrix_world; bmesh.ops.delete(bmh, geom=[v for v in bmh.verts if (mwh @ v.co).z < H.z - 0.045 + max(0.0, -((mwh @ v.co).y - H.y)) * 0.55], context='VERTS'); bmh.to_mesh(o.data); bmh.free()
so = o.modifiers.new('g', 'SOLIDIFY'); so.thickness = 0.012; so.offset = 1; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='g')
liso(o); a_hueso(o, 'Head')
# gorra con visera
o = nuevo('acc_gorra', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=16, radius=1, location=H + V((0, 0.003, 0.066)))
for v_ in o.data.vertices:
    z_ = min(.98, abs(v_.co.z)); k_ = (1 - z_ ** 6) ** (1 / 6) / math.sqrt(1 - z_ * z_); v_.co.x *= min(k_, 3.2); v_.co.y *= min(k_, 3.2)
o.scale = (0.100, 0.119, 0.088); aplicar(o); cortar_abajo(o, H.z + 0.066); liso(o)
v = nuevo('acc_gorra_visera', bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=1, depth=1, location=H + V((0, -0.118, 0.072)))
v.scale = (0.085, 0.07, 0.006); v.rotation_euler = (math.radians(-10), 0, 0); aplicar(v)
bpy.ops.object.select_all(action='DESELECT'); v.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.join(); o.name = 'acc_gorra'; a_hueso(o, 'Head')
# boina
o = nuevo('acc_boina', bpy.ops.mesh.primitive_uv_sphere_add, segments=32, ring_count=12, radius=1, location=H + V((0.02, 0.0, 0.095)))
o.scale = (0.13, 0.125, 0.045); o.rotation_euler = (0, math.radians(-12), 0); aplicar(o); liso(o); a_hueso(o, 'Head')
# sombrero campesino (aguadeño)
def torno(nombre, perfil, n=36, onda=None):
    """objeto de revolución: perfil [(radio, z)], con 'onda(ángulo, radio, z)' → z para alas curvas"""
    me = bpy.data.meshes.new(nombre); bm_ = bmesh.new(); an = []
    for r_, z_ in perfil: an.append([bm_.verts.new((r_ * math.sin(2 * math.pi * k / n), r_ * 1.08 * math.cos(2 * math.pi * k / n), onda(2 * math.pi * k / n, r_, z_) if onda else z_)) for k in range(n)])
    for p_, q_ in zip(an, an[1:]):
        for k in range(n): bm_.faces.new((p_[k], p_[(k + 1) % n], q_[(k + 1) % n], q_[k]))
    bm_.faces.new(an[-1]); bmesh.ops.recalc_face_normals(bm_, faces=bm_.faces); bm_.to_mesh(me); bm_.free(); me.materials.append(bpy.data.materials.new(nombre)); o_ = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(o_); o_.location = H + V((0, 0, .036)); liso(o_); bpy.context.view_layer.update(); aplicar_loc(o_); return o_
def aplicar_loc(o_): bpy.ops.object.select_all(action='DESELECT'); o_.select_set(True); bpy.context.view_layer.objects.active = o_; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
def ala(a, r_, z_): t = max(0, (r_ - .105) / .135); return z_ + .040 * t * t * math.sin(a) ** 2 - .012 * t * math.cos(a) ** 2     # lados levantados, adelante caída
def copa(a, r_, z_): return ala(a, r_, z_) if z_ < .07 else z_ - (.022 * max(0, 1 - abs(math.sin(a)) * r_ / .045) if r_ < .09 else 0)       # hendidura de la copa
o = torno('acc_sombrero', [(.095, .040), (.24, .040), (.243, .044), (.24, .048), (.17, .050), (.108, .054), (.104, .075), (.102, .12), (.096, .148), (.082, .160), (.055, .163), (.028, .160), (.008, .158)], 40, copa); a_hueso(o, 'Head')
# pañoleta al cuello
o = nuevo('acc_panoleta', bpy.ops.mesh.primitive_torus_add, major_radius=0.078, minor_radius=0.022, location=(0, -0.012, 1.545))
o.scale = (1.05, 1.08, 0.8); aplicar(o); liso(o); a_hueso(o, 'Neck')
# brazalete en el brazo izquierdo y parche en el derecho
def en_brazo(nombre, hueso, desde, hasta, t, radio, alto):
    p0 = arm.matrix_world @ arm.data.bones[hueso].head_local; p1 = arm.matrix_world @ arm.data.bones[hueso].tail_local
    c = p0.lerp(p1, t); d = (p1 - p0).normalized()
    o = nuevo(nombre, bpy.ops.mesh.primitive_cylinder_add, vertices=24, radius=radio, depth=alto, location=c, end_fill_type='NOTHING')
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = V((0, 0, 1)).rotation_difference(d); aplicar(o); liso(o); a_hueso(o, hueso); return o
en_brazo('acc_brazalete', 'LeftArm', 0, 1, 0.45, manga('LeftArm', .32, .58) + .003, 0.085)
en_brazo('acc_parche', 'RightArm', 0, 1, 0.36, manga('RightArm', .24, .48) + .003, 0.07)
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
    if p.z < 1.05 or p.z > 1.53 or peso(v, 'Arm', 'Hand') > 0.15 or peso(v, 'Shoulder') > 2 or (p.z > 1.40 and abs(p.x) < 0.085) or (p.z > 1.36 and abs(p.x) > .165): borrar.append(v); continue
    n = (m3 @ v.normal).normalized(); v.co = mwi @ (p + n * 0.016)
bmesh.ops.delete(bm, geom=borrar, context='VERTS')
# bolsillos, botones y tapas de la camisa no van en el chaleco; la placa es rígida: sin las arrugas de la tela
def piezas(bm_):
    vistos, res = set(), []
    for v0 in bm_.verts:
        if v0 in vistos: continue
        pila, comp = [v0], []; vistos.add(v0)
        while pila:
            x = pila.pop(); comp.append(x)
            for e_ in x.link_edges:
                y = e_.other_vert(x)
                if y not in vistos: vistos.add(y); pila.append(y)
        res.append(comp)
    return res
pz = sorted(piezas(bm), key=len); bmesh.ops.delete(bm, geom=[v for p_ in pz[:-1] for v in p_], context='VERTS')
for _ in range(10): bmesh.ops.smooth_vert(bm, verts=[v for v in bm.verts if not v.is_boundary], factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
bo_ = [v for v in bm.verts if v.is_boundary]
for v in bo_:
    if v.co.z < 1.13: v.co.z = 1.058      # borde de abajo parejo
for _ in range(5):                          # escote y sisas: curva limpia
    nu_ = {v: sum((e_.other_vert(v).co for e_ in v.link_edges if e_.is_boundary), V()) / max(1, sum(e_.is_boundary for e_ in v.link_edges)) for v in bo_ if v.co.z > 1.13}
    for v, q in nu_.items(): v.co = v.co.lerp(q, .5)
bm.normal_update()
for v in bm.verts: v.co += v.normal * 0.013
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
for n_ in ['acc_camiseta']: pass  # la camiseta viene del cuerpo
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
# ------------------------------------------------------------------ equipo propio de cada bando (lo que los distingue además del letrero)
def copia_piel(fuente, nombre, conservar, inflar, grosor=0.0):
    """copia una parte de la piel o la ropa (con sus pesos de esqueleto) y la infla: pelo, pasamontañas, guantes, botas"""
    src = bpy.data.objects[fuente]; o = src.copy(); o.data = src.data.copy(); bpy.context.scene.collection.objects.link(o); o.name = o.data.name = nombre
    o.data.materials.clear(); o.data.materials.append(bpy.data.materials.new(nombre))
    mw = o.matrix_world; mwi = mw.inverted(); m3 = mw.to_3x3(); nom = {g.index: g.name for g in o.vertex_groups}
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); dl = bm.verts.layers.deform.active; fuera = []
    for v in bm.verts:
        p = mw @ v.co; pesos = {nom.get(gi, ''): w for gi, w in v[dl].items()} if dl else {}
        if not conservar(p, pesos): fuera.append(v); continue
        v.co = mwi @ (p + (m3 @ v.normal).normalized() * inflar)
    bmesh.ops.delete(bm, geom=fuera, context='VERTS'); bm.to_mesh(o.data); bm.free()
    if grosor:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        so = o.modifiers.new('g', 'SOLIDIFY'); so.thickness = grosor; so.offset = 1
        bpy.ops.object.modifier_move_to_index(modifier='g', index=0); bpy.ops.object.modifier_apply(modifier='g')
    liso(o); return o
def peso_de(pesos, *claves): return sum(w for n, w in pesos.items() if any(k in n for k in claves))
# pelo corto (el avatar venía calvo): casquete sobre el cuero cabelludo; los cascos y gorras lo tapan
def pelo_borde(x, y, dz, mujer=False):   # la misma línea del pelo de pintar.py
    x = abs(x); lin = .066 + (.004 if not mujer else -.004) * math.cos(x * 60) - max(0, y - (EY + .004)) * .75 - max(0, x - .052) * .9; atras = dz + .055 - max(0, .012 - y) * 3.5
    return max(dz - lin, min(atras, (y + .015) * 3 + .001) if y > -.015 else -1)
pl = copia_piel('Wolf3D_Head', 'acc_pelo', lambda p, w: pelo_borde(p.x, p.y, p.z - EZ, G == 'm') > .008 and abs(p.x) < .080, 0.0)
bm = bmesh.new(); bm.from_mesh(pl.data); bm.normal_update()
for v in bm.verts: b_ = 0 if v.is_boundary else min(1, max(0, (pelo_borde(v.co.x, v.co.y, v.co.z - EZ, G == 'm') - .008) / .022)); v.co += v.normal * (-.0012 + .0105 * math.sqrt(b_) * (1 if v.co.z > EZ + .03 else .6) + .0012 * b_ * math.sin(v.co.x * 900 + v.co.y * 700))   # nace pegado a la piel y toma cuerpo arriba
bm.to_mesh(pl.data); bm.free()
# pasamontañas (GOES): toda la cabeza menos la ranura de los ojos
copia_piel('Wolf3D_Head', 'acc_pasamontanas', lambda p, w: not (p.y < EY + .03 and -.022 < p.z - EZ < .032 and abs(p.x) < 0.075), 0.005)
# guantes: las manos con 3 mm de tela encima
copia_piel('Wolf3D_Body', 'acc_guantes', lambda p, w: peso_de(w, 'Hand') > 0.35, 0.003)
def hueso_pos(h, t=0.0): b = arm.data.bones[h]; return (arm.matrix_world @ b.head_local).lerp(arm.matrix_world @ b.tail_local, t)
pantalon = [bpy.data.objects['Wolf3D_Outfit_Bottom'].matrix_world @ v.co for v in bpy.data.objects['Wolf3D_Outfit_Bottom'].data.vertices]
def frente_de(lista, x, z, r=0.03): c = [p.y for p in lista if abs(p.x - x) < r and abs(p.z - z) < r]; return min(c) if c else -0.1
# rodilleras
for lado, hueso in ((1, 'LeftLeg'), (-1, 'RightLeg')):
    k = hueso_pos(hueso); yf = frente_de(pantalon, k.x, k.z - 0.01)
    r = [caja('rod', (k.x, yf - 0.018, k.z - 0.01), (0.1, 0.03, 0.13), 0.012, 3), caja('rod_b', (k.x, yf - 0.005, k.z - 0.01), (0.115, 0.012, 0.045), 0.004)]
    unir(r, 'acc_rodilleras_' + ('i' if lado > 0 else 'd'), hueso)
bpy.ops.object.select_all(action='DESELECT')
for n in ('acc_rodilleras_i', 'acc_rodilleras_d'): bpy.data.objects[n].select_set(True)
# (se mantienen como dos objetos: cada uno sigue su pierna; en Unity ambos se activan con "acc_rodilleras")
# cinturón con dos bolsillos
ci_ = [v.co for v in bpy.data.objects['Wolf3D_Outfit_Top'].data.vertices if abs(v.co.z - 1.0) < .03 and abs(v.co.x) < .24]; cx_, cy_, yc_ = max(abs(p.x) for p in ci_) + .008, (max(p.y for p in ci_) - min(p.y for p in ci_)) / 2 + .008, (max(p.y for p in ci_) + min(p.y for p in ci_)) / 2
b = nuevo('acc_cinturon', bpy.ops.mesh.primitive_torus_add, major_radius=1, minor_radius=0.03, location=(0, yc_, 1.0)); b.scale = (cx_, cy_, 0.9); aplicar(b)
cin = [b, caja('cb1', (cx_ * .8, yc_ - cy_ * .66, 0.97), (0.06, 0.04, 0.08), 0.008), caja('cb2', (-cx_ * .8, yc_ - cy_ * .66, 0.97), (0.06, 0.04, 0.08), 0.008), caja('cb3', (0.0, yc_ + cy_ + .012, 0.97), (0.09, 0.04, 0.07), 0.008)]
unir(cin, 'acc_cinturon', 'Hips')
# pistolera en el muslo derecho (con la cacha de la pistola)
pm = hueso_pos('RightUpLeg', 0.30) + V((-0.045, 0, 0))
unir([caja('pis', (pm.x - 0.055, pm.y - 0.01, pm.z), (0.04, 0.09, 0.19), 0.01), caja('pis_c', (pm.x - 0.06, pm.y + 0.01, pm.z + 0.12), (0.03, 0.035, 0.07), 0.006),
      caja('pis_t', (pm.x - 0.02, pm.y, pm.z - 0.02), (0.03, 0.05, 0.03), 0.004)], 'acc_pistolera', 'RightUpLeg')
# machete en su vaina de cuero, colgado a la izquierda
mv = [caja('vaina', (cx_ + .035, 0.02, 0.73), (0.012, 0.07, 0.5), 0.006), caja('cacha', (cx_ + .035, 0.095, 1.031), (0.022, 0.03, 0.12), 0.008)]
for o in mv: o.rotation_euler = (math.radians(-14), 0, 0); aplicar(o)
unir(mv, 'acc_machete', 'Hips')
# radio en el pecho izquierdo con antena
yr = frente(0.1, 1.36) - 0.005
unir([caja('radio', (0.1, yr - 0.018, 1.36), (0.055, 0.032, 0.11), 0.006), caja('antena', (0.12, yr - 0.018, 1.5), (0.008, 0.008, 0.2), 0.002)], 'acc_radio', 'Spine2')
# letrero sobre el chaleco (EJÉRCITO, POLICÍA GOES, AUC, EPL, CARTEL DEL NORTE)
yl = frente(0, 1.33) - 0.012 - 0.022   # delante del bolsillo de administración
le = nuevo('acc_letrero', bpy.ops.mesh.primitive_plane_add, size=1, location=(0, yl, 1.335)); le.rotation_euler = (math.radians(90), 0, 0); le.scale = (0.17, 0.056, 1); aplicar(le)
a_hueso(le, 'Spine2')
# casco táctico del Ejército: carcasa, montura de visión nocturna y rieles laterales + gafas sobre el casco
def carcasa(nombre, esc, bajo, frente_alto):
    o = nuevo(nombre, bpy.ops.mesh.primitive_uv_sphere_add, segments=40, ring_count=20, radius=1, location=H + V((0, 0.012, 0.03))); o.scale = esc; aplicar(o)
    bmh = bmesh.new(); bmh.from_mesh(o.data); mwh = o.matrix_world
    bmesh.ops.delete(bmh, geom=[v for v in bmh.verts if (mwh @ v.co).z < H.z - bajo + max(0.0, -((mwh @ v.co).y - H.y)) * frente_alto], context='VERTS'); bmh.to_mesh(o.data); bmh.free()
    so = o.modifiers.new('g', 'SOLIDIFY'); so.thickness = 0.012; so.offset = 1; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='g'); liso(o); return o
ct = [carcasa('acc_casco_tactico', (0.128, 0.144, 0.12), 0.04, 0.6), caja('nvg', (0, H.y - 0.145, H.z + 0.075), (0.05, 0.015, 0.04), 0.004)]
for sx in (-1, 1): ct.append(caja('riel', (sx * 0.13, H.y + 0.005, H.z + 0.03), (0.01, 0.1, 0.022), 0.002))
unir(ct, 'acc_casco_tactico', 'Head')
g = nuevo('acc_gafas_casco', bpy.ops.mesh.primitive_torus_add, major_radius=1, minor_radius=0.008, location=H + V((0, 0.0, 0.075))); g.scale = (0.133, 0.15, 0.6); g.rotation_euler = (math.radians(-12), 0, 0); aplicar(g)
gl = [g] + [caja('lente', (sx * 0.042, H.y - 0.14, H.z + 0.1), (0.07, 0.03, 0.045), 0.01) for sx in (-1, 1)]
for o in gl[1:]: o.rotation_euler = (math.radians(-25), 0, 0); aplicar(o)
unir(gl, 'acc_gafas_casco', 'Head')
# casco GOES con protectores de oído (headset) + gafas tácticas
cg = [carcasa('acc_casco_goes', (0.128, 0.144, 0.12), 0.035, 0.6)]
for sx in (-1, 1):
    e = nuevo('oreja', bpy.ops.mesh.primitive_cylinder_add, vertices=20, radius=0.045, depth=0.04, location=(sx * 0.105, H.y + 0.01, H.z - 0.02)); e.rotation_euler = (0, math.radians(90), 0); aplicar(e); cg.append(e)
cg.append(caja('microf', (-0.08, H.y - 0.09, H.z - 0.07), (0.008, 0.09, 0.008), 0.002))
unir(cg, 'acc_casco_goes', 'Head')
ga = nuevo('acc_gafas', bpy.ops.mesh.primitive_cylinder_add, vertices=32, radius=1, depth=1, location=(0, H.y + 0.01, H.z + 0.035), end_fill_type='NOTHING'); ga.scale = (0.1, 0.13, 0.035); aplicar(ga)
bmg = bmesh.new(); bmg.from_mesh(ga.data); bmesh.ops.delete(bmg, geom=[v for v in bmg.verts if (ga.matrix_world @ v.co).y > H.y - 0.06], context='VERTS'); bmg.to_mesh(ga.data); bmg.free(); liso(ga); a_hueso(ga, 'Head')
# casco de piloto de la Fuerza Aérea con micrófono, y su visor oscuro
cp = [carcasa('acc_casco_piloto', (0.133, 0.15, 0.128), 0.1, 1.2), caja('boom', (0.07, H.y - 0.09, H.z - 0.075), (0.008, 0.1, 0.008), 0.002), caja('mic', (0.035, H.y - 0.14, H.z - 0.075), (0.03, 0.015, 0.015), 0.004)]
unir(cp, 'acc_casco_piloto', 'Head')
vi = nuevo('acc_visera_piloto', bpy.ops.mesh.primitive_cylinder_add, vertices=32, radius=1, depth=1, location=(0, H.y + 0.012, H.z + 0.045), end_fill_type='NOTHING'); vi.scale = (0.14, 0.158, 0.05); aplicar(vi)
bmv = bmesh.new(); bmv.from_mesh(vi.data); bmesh.ops.delete(bmv, geom=[v for v in bmv.verts if (vi.matrix_world @ v.co).y > H.y - 0.03], context='VERTS'); bmv.to_mesh(vi.data); bmv.free(); liso(vi); a_hueso(vi, 'Head')
# sombrero de selva (boonie) de las FARC
def alab(a, r_, z_): t = max(0, (r_ - .105) / .085); return z_ - .030 * t * (1 + .35 * math.sin(a * 3 + 1) + .3 * math.sin(a * 5)) + (.018 * t * math.sin(a) ** 2)
bo = torno('acc_boonie', [(.096, .036), (.188, .036), (.190, .040), (.186, .043), (.14, .045), (.111, .047), (.110, .062), (.112, .064), (.111, .084), (.108, .086), (.104, .118), (.096, .134), (.078, .141), (.04, .143), (.008, .143)], 36, lambda a, r_, z_: alab(a, r_, z_) if z_ < .046 else z_ + (.004 * math.sin(a * 4) if z_ > .1 else 0)); a_hueso(bo, 'Head')
# equipo guerrillero: equipo (morral grande) con cantimplora, y la cobija/plástico enrollado encima
yb2 = espalda(0, 1.25) + 0.004
eq = [caja('eq', (0, yb2 + 0.1, 1.16), (0.34, 0.2, 0.46), 0.05, 3), caja('eq_b', (0, yb2 + 0.205, 1.1), (0.22, 0.04, 0.2), 0.015)]
ca = nuevo('cantimplora', bpy.ops.mesh.primitive_cylinder_add, vertices=16, radius=0.045, depth=0.18, location=(0.2, yb2 + 0.1, 1.05)); eq.append(ca)
for sx in (-1, 1):
    pts = [(sx * 0.09, yb2 + 0.002, 1.34), (sx * 0.105, espalda(sx * 0.1, 1.44) + 0.004, 1.44), (sx * 0.11, 0.0, max(p.z for p in vs if abs(p.x - sx * 0.11) < 0.03) + 0.006),
           (sx * 0.105, frente(sx * 0.1, 1.42) - 0.004, 1.42), (sx * 0.1, frente(sx * 0.1, 1.3) - 0.006, 1.3)]
    bmc = bmesh.new(); anillos = []
    for k, q in enumerate(pts):
        q = V(q); d = (V(pts[min(k + 1, len(pts) - 1)]) - V(pts[max(k - 1, 0)])).normalized(); lado = V((1, 0, 0)); nrm = d.cross(lado).normalized()
        anillos.append([bmc.verts.new(q + lado * a + nrm * b) for a, b in ((-0.028, -0.007), (0.028, -0.007), (0.028, 0.007), (-0.028, 0.007))])
    for a, b in zip(anillos, anillos[1:]):
        for t in range(4): bmc.faces.new((a[t], a[(t + 1) % 4], b[(t + 1) % 4], b[t]))
    me = bpy.data.meshes.new('correa'); bmc.to_mesh(me); bmc.free(); oc = bpy.data.objects.new('correa', me); bpy.context.scene.collection.objects.link(oc); eq.append(oc)
unir(eq, 'acc_equipo', 'Spine2')
cb = nuevo('acc_cobija', bpy.ops.mesh.primitive_cylinder_add, vertices=20, radius=0.075, depth=0.46, location=(0, yb2 + 0.1, 1.45)); cb.rotation_euler = (0, math.radians(90), 0); aplicar(cb); liso(cb); a_hueso(cb, 'Spine2')
# barbuquejo de los cascos: cinta que sigue la cara por debajo de la mandíbula
from mathutils.bvhtree import BVHTree
bvc = BVHTree.FromObject(bpy.data.objects['Wolf3D_Head'], bpy.context.evaluated_depsgraph_get())
def barbuquejo(casco):
    pts = []; n_ = 22
    for k in range(n_ + 1):
        a = math.pi * k / n_; q = V((math.cos(a) * .10, EY + .036 - .022 * math.sin(a), EZ + .010 - .150 * math.sin(a) ** .8)); h_ = bvc.find_nearest(q); pts.append((h_[0] + h_[1] * .0035, h_[1]))
    bmc = bmesh.new(); an = []
    for k, (q, n1) in enumerate(pts): d = (pts[min(k + 1, n_)][0] - pts[max(k - 1, 0)][0]).normalized(); l_ = d.cross(n1).normalized(); an.append([bmc.verts.new(q + l_ * u + n1 * w) for u, w in ((-.0085, 0), (-.0085, .0025), (.0085, .0025), (.0085, 0))])
    for p_, q_ in zip(an, an[1:]):
        for t in range(3): bmc.faces.new((p_[t], p_[t + 1], q_[t + 1], q_[t]))
    bmesh.ops.recalc_face_normals(bmc, faces=bmc.faces); me = bpy.data.meshes.new('barb'); bmc.to_mesh(me); bmc.free(); me.materials.append(bpy.data.materials.new('b')); o_ = bpy.data.objects.new('barb', me); bpy.context.scene.collection.objects.link(o_)
    ca = bpy.data.objects[casco]; m_ = ca.matrix_world.copy(); ca.parent = None; ca.matrix_world = m_; bpy.ops.object.select_all(action='DESELECT'); o_.select_set(True); ca.select_set(True); bpy.context.view_layer.objects.active = ca; bpy.ops.object.join(); a_hueso(ca, 'Head')
for n_ in ('acc_casco_tactico', 'acc_casco_goes', 'acc_casco'): barbuquejo(n_)
# pañoleta: además del nudo al cuello, el triángulo que cae sobre el pecho
tri = nuevo('triangulo', bpy.ops.mesh.primitive_cone_add, vertices=3, radius1=0.1, radius2=0, depth=0.006, location=(0, frente(0, 1.47) - 0.012, 1.47)); tri.rotation_euler = (math.radians(78), 0, math.radians(-90)); aplicar(tri)
pan = bpy.data.objects['acc_panoleta']; mwp = pan.matrix_world.copy(); pan.parent = None; pan.matrix_world = mwp; bpy.ops.object.select_all(action='DESELECT'); tri.select_set(True); pan.select_set(True); bpy.context.view_layer.objects.active = pan; bpy.ops.object.join(); pan.name = 'acc_panoleta'; a_hueso(pan, 'Neck')
# arnés de piloto (FAC): tirantes sobre el pecho
ar = []
for sx in (-1, 1): ar.append(caja('tir', (sx * 0.08, frente(sx * 0.08, 1.3) - 0.006, 1.3), (0.035, 0.008, 0.36), 0.002))
ar.append(caja('pecho', (0, frente(0, 1.28) - 0.009, 1.28), (0.2, 0.008, 0.03), 0.002))
unir(ar, 'acc_arnes', 'Spine2')
# coordenadas de textura simples para los accesorios nuevos
for o in bpy.data.objects:
    if o.name.startswith('acc_') and not o.data.uv_layers:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); bpy.ops.object.mode_set(mode='OBJECT')
print('objetos:', sorted(o.name for o in bpy.data.objects))
# ------------------------------------------------------------------ peinados de mujer
if G == 'm':
    # trenza (cae desde la nuca) y el cuerpo sin barba
    tr = []
    for k in range(8):
        t = k / 7; c = V((0, 0.075 + 0.05 * math.sin(t * 1.4), 1.71 - t * 0.33)); r = 0.034 - 0.014 * t
        b = nuevo('tr%d' % k, bpy.ops.mesh.primitive_uv_sphere_add, segments=12, ring_count=8, radius=r, location=c + DC); b.scale = (1, 0.85, 1.35); aplicar(b); tr.append(b)
    lazo = nuevo('lazo', bpy.ops.mesh.primitive_torus_add, major_radius=0.02, minor_radius=0.007, location=V((0, 0.11, 1.37)) + DC); tr.append(lazo)
    unir(tr, 'acc_trenza', 'Head')
    # otros peinados (el juego elige uno por mujer): cola de caballo, moño y melena suelta
    co = []
    for k in range(9):
        t = k / 8; c = V((0, 0.088 + 0.045 * math.sin(t * 2.2) + 0.03 * t, 1.735 - t * 0.27)); r = 0.03 + 0.012 * math.sin(t * math.pi) - 0.016 * t
        b = nuevo('co%d' % k, bpy.ops.mesh.primitive_uv_sphere_add, segments=12, ring_count=8, radius=r, location=c + DC); b.scale = (1.15, 0.9, 1.5); aplicar(b); co.append(b)
    co.append(nuevo('liga', bpy.ops.mesh.primitive_torus_add, major_radius=0.022, minor_radius=0.007, location=V((0, 0.092, 1.73)) + DC, rotation=(math.radians(70), 0, 0)))
    unir(co, 'acc_peinado_cola', 'Head')
    mo = [nuevo('mono', bpy.ops.mesh.primitive_uv_sphere_add, segments=16, ring_count=10, radius=0.05, location=V((0, 0.098, 1.725)) + DC)]; mo[0].scale = (1.1, 0.8, 0.9); aplicar(mo[0])
    mo.append(nuevo('ligam', bpy.ops.mesh.primitive_torus_add, major_radius=0.04, minor_radius=0.006, location=V((0, 0.072, 1.725)) + DC, rotation=(math.radians(90), 0, 0)))
    unir(mo, 'acc_peinado_mono', 'Head')
    # melena: una capa de pelo que cubre la coronilla y cae por detrás y a los lados, dejando la cara libre
    me = bpy.data.meshes.new('acc_peinado_melena'); bm = bmesh.new(); filas, cols = 16, 18; grid = []
    for i in range(filas):
        z = 1.815 - i * (1.815 - 1.40) / (filas - 1); fila = []
        for j in range(cols):
            u = j / (cols - 1); tmax = math.radians(118 if z > 1.66 else 96); th = (u * 2 - 1) * tmax
            if z > 1.67: r = 0.096 * math.sqrt(max(0.0, 1 - ((z - 1.67) / 0.142) ** 2)) + 0.01
            else: r = 0.104 - (1.67 - z) * 0.05 + 0.03 * max(0.0, 1.5 - z) * 4  # se pega al cuello y se abre un poco en las puntas
            fondo = 1.45 + 0.05 * (abs(th) / tmax) ** 2 + 0.018 * math.sin(j * 2.7)  # puntas desiguales, más corto a los lados
            zb = max(z, fondo)
            fila.append(bm.verts.new((r * math.sin(th) * 1.02, r * math.cos(th) + 0.016 + DC.y, zb + DC.z)))
        grid.append(fila)
    for i in range(filas - 1):
        for j in range(cols - 1): bm.faces.new((grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002); bm.to_mesh(me); bm.free()
    mel = bpy.data.objects.new('acc_peinado_melena', me); bpy.context.scene.collection.objects.link(mel)
    bpy.ops.object.select_all(action='DESELECT'); mel.select_set(True); bpy.context.view_layer.objects.active = mel
    so = mel.modifiers.new('g', 'SOLIDIFY'); so.thickness = 0.012; bpy.ops.object.modifier_apply(modifier='g'); liso(mel); a_hueso(mel, 'Head')
    for o in bpy.data.objects:
        if (o.name == 'acc_trenza' or o.name.startswith('acc_peinado_')) and not o.data.uv_layers:
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); bpy.ops.object.mode_set(mode='OBJECT')
# ------------------------------------------------------------------ formas de la cabeza: cada persona del juego mezcla varias, así las caras cambian de verdad
F_ = np.load(BASE + '/formas_%s.npz' % G); OJO = {'EyeLeft': F_['ojoI'], 'EyeRight': F_['ojoD']}
for n_ in ('Wolf3D_Head', 'acc_pelo', 'acc_pasamontanas', 'EyeLeft', 'EyeRight'):
    o = bpy.data.objects[n_]; o.shape_key_add(name='Basis'); idx = None if n_ in OJO else np.array([x.value for x in o.data.attributes['mh'].data]); co = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', co)
    for k in F_.files:
        if k.startswith('ojo'): continue
        d = np.repeat(F_[k][OJO[n_]].mean(0)[None], len(o.data.vertices), 0) if idx is None else F_[k][idx]; sk = o.shape_key_add(name=k, from_mix=False); sk.data.foreach_set('co', (co + d.ravel()).astype(np.float32)); sk.value = 0
for o in bpy.data.objects:
    if o.type == 'MESH':
        for at in list(o.data.attributes):
            if at.name in ('mh', 'reposo'): o.data.attributes.remove(at)
# ------------------------------------------------------------------ huesos de ojos y mandíbula
# Unity busca ojos y mandíbula entre todo lo que cuelga de la cabeza: si no hay huesos propios toma la boina y la gorra como ojos y el avatar humanoide falla
bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); bpy.context.view_layer.objects.active = arm; inv_ = arm.matrix_world.inverted()
cen_ = {n: sum((bpy.data.objects[n].matrix_world @ v.co for v in bpy.data.objects[n].data.vertices), V()) / len(bpy.data.objects[n].data.vertices) for n in ('EyeLeft', 'EyeRight')}
bpy.ops.object.mode_set(mode='EDIT'); eb_ = arm.data.edit_bones; med_ = (cen_['EyeLeft'] + cen_['EyeRight']) / 2
for n_, c_ in (('LeftEye', cen_['EyeLeft']), ('RightEye', cen_['EyeRight']), ('Jaw', med_ + V((0, 0.045, -0.055)))):
    e_ = eb_.new(n_); e_.head = inv_ @ c_; e_.tail = inv_ @ (c_ + V((0, -0.03, 0))); e_.parent = eb_['Head']; e_.use_connect = False
bpy.ops.object.mode_set(mode='OBJECT')
for n_, h_ in (('EyeLeft', 'LeftEye'), ('EyeRight', 'RightEye')):
    o = bpy.data.objects[n_]; o.vertex_groups.clear(); o.vertex_groups.new(name=h_).add(list(range(len(o.data.vertices))), 1.0, 'REPLACE')
# unos vértices del mentón siguen un poquito a la mandíbula: Unity solo acepta como hueso el que mueve alguna malla
o = bpy.data.objects['Wolf3D_Head']; g_ = o.vertex_groups.new(name='Jaw'); ment_ = sorted(o.data.vertices, key=lambda v: (o.matrix_world @ v.co - (med_ + V((0, -0.01, -0.105)))).length)[:24]; g_.add([v.index for v in ment_], 0.03, 'REPLACE')

# ------------------------------------------------------------------ versión liviana para verlos de lejos
for n_, k in (('Wolf3D_Head', .16), ('Wolf3D_Body', .12), ('Wolf3D_Outfit_Top', .17), ('Wolf3D_Outfit_Bottom', .25), ('Wolf3D_Outfit_Footwear', .15)):
    o = bpy.data.objects[n_]; l_ = o.copy(); l_.data = o.data.copy(); bpy.context.scene.collection.objects.link(l_); l_.name = l_.data.name = n_ + '_LOD1'; l_.shape_key_clear() if l_.data.shape_keys else None
    bpy.ops.object.select_all(action='DESELECT'); l_.select_set(True); bpy.context.view_layer.objects.active = l_; md = l_.modifiers.new('d', 'DECIMATE'); md.ratio = k; bpy.ops.object.modifier_move_to_index(modifier='d', index=0); bpy.ops.object.modifier_apply(modifier='d')
print('triángulos:', {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'})
bpy.ops.wm.save_as_mainfile(filepath=OUT + '/final_%s.blend' % G)
bpy.ops.export_scene.fbx(filepath=OUT + ('/Humano.fbx' if G == 'h' else '/Humano_Mujer.fbx'), object_types={'ARMATURE', 'MESH'}, add_leaf_bones=False, apply_unit_scale=True, apply_scale_options='FBX_SCALE_ALL',
                         use_mesh_modifiers=False, mesh_smooth_type='FACE', path_mode='STRIP', embed_textures=False, bake_anim=False, use_armature_deform_only=False)
if G == 'm': sys.exit()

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
