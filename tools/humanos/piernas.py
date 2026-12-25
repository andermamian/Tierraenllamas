"""Ángulos exactos de las piernas en cada movimiento, para que el juego los ponga directo en los huesos.
La conversión humanoide de Unity dejaba las rodillas casi rectas; con esta tabla cadera, rodilla, tobillo y dedos quedan
igual que en la captura de movimiento. Un juego de datos por cuerpo (hombre y mujer tienen huesos distintos).
   python piernas.py <mov_hombre.fbx> <mov_mujer.fbx> <movimiento.json> <salida .bytes>"""
import sys, json, struct, math, bpy
from mathutils import Quaternion, Vector, Matrix
H, M, JS, SAL = sys.argv[1:5]; N = 24; VEL = json.load(open(JS))
HUESOS = [l + n for l in ('Left', 'Right') for n in ('UpLeg', 'Leg', 'Foot', 'ToeBase')]
esp = lambda q: (q.x, -q.y, -q.z, q.w)          # Blender/FBX → Unity: el eje X va al revés
b = bytearray(); cad = lambda s: struct.pack('<B', len(s)) + s.encode(); f4 = lambda v: struct.pack('<%df' % len(v), *v)
def salto(arm):
    """en el aire: muslos adelante y rodillas recogidas, una pierna más que la otra"""
    for n, a in (('LeftUpLeg', -52), ('LeftLeg', 78), ('LeftFoot', 22), ('RightUpLeg', -20), ('RightLeg', 62), ('RightFoot', 30)):
        bo = arm.data.bones[n]; R = bo.matrix_local.to_3x3(); arm.pose.bones[n].rotation_mode = 'QUATERNION'; q = Quaternion(Vector((1, 0, 0)), math.radians(a)).to_matrix(); arm.pose.bones[n].rotation_quaternion = (R.inverted() @ q @ R).to_quaternion()
for arch in (H, M):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=arch); s = bpy.context.scene; arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]; esc = arm.matrix_world.to_scale()[0]
    rep = [arm.data.bones[n] for n in HUESOS]
    for r in rep: b += f4(esp((r.parent.matrix_local.inverted() @ r.matrix_local).to_quaternion()))
    b += f4([arm.data.bones['Hips'].head_local.z * esc]); acs = sorted(bpy.data.actions, key=lambda a: a.name); b += struct.pack('<B', len(acs) + 1)
    for ac in acs:
        nom = ac.name.split('|')[-1]; arm.animation_data_create(); arm.animation_data.action = ac; f0, f1 = ac.frame_range; b += cad(nom) + f4([VEL.get(nom, {}).get('vel', 0) * (-1 if nom.startswith('Atras') else 1)]) + struct.pack('<B', N); ant = [None] * 8
        for k in range(N):
            f = f0 + (f1 - f0) * k / N; s.frame_set(int(f), subframe=f - int(f)); b += f4([arm.pose.bones['Hips'].head.z * esc])
            for i, n in enumerate(HUESOS):
                q = arm.pose.bones[n].matrix_basis.to_quaternion()
                if ant[i] and q.dot(ant[i]) < 0: q.negate()
                ant[i] = q.copy(); b += f4(esp(q))
    arm.animation_data.action = None
    for pb in arm.pose.bones: pb.matrix_basis = Matrix()
    salto(arm); bpy.context.view_layer.update(); b += cad('Salto') + f4([0]) + struct.pack('<B', 1) + f4([arm.data.bones['Hips'].head_local.z * esc])
    for n in HUESOS: b += f4(esp(arm.pose.bones[n].matrix_basis.to_quaternion()))
    v = lambda a_, c_: arm.pose.bones[c_].head - arm.pose.bones[a_].head
    print('cuerpo', arch.split('/')[-1], 'huesos ok, escala', round(esc, 3), 'salto rodillas', [round(math.degrees(v(l + 'UpLeg', l + 'Leg').angle(v(l + 'Leg', l + 'Foot')))) for l in ('Left', 'Right')], 'muslo adelante', round(v('LeftUpLeg', 'LeftLeg').y, 2))
open(SAL, 'wb').write(b); print('tabla de piernas:', len(b), 'bytes')
