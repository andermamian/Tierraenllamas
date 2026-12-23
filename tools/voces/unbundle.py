# Extrae los mp3 de los paquetes .bin (para regenerar solo las líneas nuevas)
import json, struct, sys, os
VOZ = sys.argv[1] if len(sys.argv) > 1 else 'web/assets/voz'
for b in ['guerrilla', 'soldado', 'combate', 'memoria']:
    p = f'{VOZ}/{b}.bin'
    if not os.path.exists(p): continue
    d = open(p, 'rb').read(); n = struct.unpack('<I', d[:4])[0]; head = json.loads(d[4:4 + n]); base = 4 + n
    for k, (o, l) in head.items(): open(f'{VOZ}/{k}.mp3', 'wb').write(d[base + o: base + o + l])
    print(b, len(head))
