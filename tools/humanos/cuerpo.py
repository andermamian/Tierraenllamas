"""Postura exacta de todo el cuerpo en cada movimiento (cadera, espalda, brazos, piernas y dedos), para que el juego la ponga
directo en los huesos sin pasar por la conversión humanoide de Unity, que torcía la cadera y enderezaba las rodillas.
   python cuerpo.py <mov_hombre.fbx> <mov_mujer.fbx> <movimiento.json> <salida .bytes> [esqueleto.json para las pruebas]"""
import sys, json, struct, math, bpy
from mathutils import Quaternion, Vector, Matrix
H, M, JS, SAL = sys.argv[1:5]; N = 24; VEL = json.load(open(JS)); LADOS = ('Left', 'Right')
CUERPO = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'] + [l + n for l in LADOS for n in ('Shoulder', 'Arm', 'ForeArm', 'Hand')] + [l + n for l in LADOS for n in ('UpLeg', 'Leg', 'Foot', 'ToeBase')]
DEDOS = [l + 'Hand' + d + str(k) for l in LADOS for d in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky') for k in (1, 2, 3)]
esp = lambda q: (q.x, -q.y, -q.z, q.w)          # Blender/FBX → Unity: el eje X va al revés
uni = lambda v: (-v.x, v.z, -v.y)
b = bytearray(); cad = lambda s: struct.pack('<B', len(s)) + s.encode(); f4 = lambda v: struct.pack('<%df' % len(v), *v); prueba = {}
def salto(arm):
    """en el aire: muslos adelante y rodillas recogidas, una pierna más que la otra; brazos abiertos para el equilibrio"""
    for n, a, e in (('LeftUpLeg', -52, 0), ('LeftLeg', 78, 0), ('LeftFoot', 22, 0), ('RightUpLeg', -20, 0), ('RightLeg', 62, 0), ('RightFoot', 30, 0), ('Spine', 8, 0), ('LeftForeArm', -50, 0), ('RightForeArm', -50, 0), ('LeftArm', -12, 0), ('RightArm', 20, 0)):
        bo = arm.data.bones[n]; R = bo.matrix_local.to_3x3(); arm.pose.bones[n].rotation_mode = 'QUATERNION'; q = Quaternion(Vector((1, 0, 0)), math.radians(a)).to_matrix(); arm.pose.bones[n].rotation_quaternion = (R.inverted() @ q @ R).to_quaternion()
for sexo, arch in zip('hm', (H, M)):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=arch); s = bpy.context.scene; arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][0]; B = arm.data.bones; assert abs(arm.matrix_world.to_scale()[0] - 1) < 1e-3
    loc = lambda r: r.parent.matrix_local.inverted() @ r.matrix_local if r.parent else r.matrix_local
    for n in CUERPO + DEDOS: b += f4(esp(loc(B[n]).to_quaternion()))
    b += f4(uni(B['Hips'].head_local)); prueba[sexo] = [[n, B[n].parent.name if B[n].parent else '', [-loc(B[n]).translation.x, *loc(B[n]).translation.yz], esp(loc(B[n]).to_quaternion())] for n in CUERPO + DEDOS]
    acs = sorted(bpy.data.actions, key=lambda a: a.name); arm.animation_data_create(); q0 = [a for a in acs if a.name.endswith('Caminar') and 'Agachado' not in a.name][0]; arm.animation_data.action = q0; s.frame_set(0)
    for n in DEDOS: b += f4(esp(arm.pose.bones[n].matrix_basis.to_quaternion()))
    b += struct.pack('<B', len(acs) + 1)
    sube = 0
    def cuadro(ant):
        global b; b += f4(uni(arm.pose.bones['Hips'].head + Vector((0, 0, sube))))
        for i, n in enumerate(CUERPO):
            q = arm.pose.bones[n].matrix_basis.to_quaternion()
            if ant[i] and q.dot(ant[i]) < 0: q.negate()
            ant[i] = q.copy(); b += f4(esp(q))
    for ac in acs:
        nom = ac.name.split('|')[-1]; arm.animation_data.action = ac; f0, f1 = ac.frame_range; d = VEL.get(nom, {}); b += cad(nom) + f4([d.get('vel', 0) * (-1 if nom.startswith('Atras') else 1), d.get('dur', 3)]) + struct.pack('<B', N); ant = [None] * 22
        if nom == 'Agachado_Quieto': s.frame_set(int(f0)); sube = B['LeftFoot'].head_local.z - arm.pose.bones['LeftFoot'].head.z   # la bota de adelante apoyada justo en el piso
        else: sube = 0
        for k in range(N): f = f0 + (f1 - f0) * k / N; s.frame_set(int(f), subframe=f - int(f)); cuadro(ant)
    arm.animation_data.action = None; sube = 0
    for pb in arm.pose.bones: pb.matrix_basis = Matrix()
    salto(arm); bpy.context.view_layer.update(); b += cad('Salto') + f4([0, 1]) + struct.pack('<B', 1); cuadro([None] * 22)
open(SAL, 'wb').write(b); print('tabla del cuerpo:', len(b), 'bytes')
if len(sys.argv) > 5: json.dump(prueba, open(sys.argv[5], 'w'))
