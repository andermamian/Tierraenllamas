# Empaqueta los mp3 de assets/voz en 4 paquetes (.bin): cabecera uint32 + JSON {archivo:[offset,len]} + datos.
import json, os, struct, sys
VOZ = sys.argv[1] if len(sys.argv) > 1 else 'web/assets/voz'
lines = json.load(open('/tmp/vozgen/lines.json')) if len(sys.argv) < 3 else json.load(open(sys.argv[2]))
idx = json.load(open(f'{VOZ}/index.json'))
group = {'g': 'guerrilla', 's': 'soldado', 'bark': 'combate', 'op': 'memoria', 'fin': 'memoria'}
packs = {}
for L in lines:
    b = group[L['ctx']]; k = L['key']; e = idx[k]; e['b'] = b
    files = [f'{k}.mp3'] if not L['spk'].startswith('BARK_') else [f'{k}_{j}.mp3' for j in range(e['n'])]
    for f in files: packs.setdefault(b, []).append(f)
for b, files in packs.items():
    head, blobs, off = {}, [], 0
    for f in dict.fromkeys(files):
        d = open(f'{VOZ}/{f}', 'rb').read(); head[f[:-4]] = [off, len(d)]; blobs.append(d); off += len(d)
    hj = json.dumps(head, separators=(',', ':')).encode()
    with open(f'{VOZ}/{b}.bin', 'wb') as o: o.write(struct.pack('<I', len(hj))); o.write(hj); [o.write(x) for x in blobs]
    print(b, len(head), round(os.path.getsize(f'{VOZ}/{b}.bin') / 1e6, 2), 'MB')
json.dump(idx, open(f'{VOZ}/index.json', 'w'), separators=(',', ':'))
for f in os.listdir(VOZ):
    if f.endswith('.mp3'): os.remove(f'{VOZ}/{f}')
