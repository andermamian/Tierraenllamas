import json, os, subprocess, sys, re, wave
sys.path.insert(0,'/tmp/vozgen'); import tts
OUT='/home/claude/tierraenllamas/web/assets/voz'; os.makedirs(OUT, exist_ok=True)
ald,dave,shar,claude,dani,carl='es_MX-ald-medium','es_ES-davefx-medium','es_ES-sharvard-medium','es_MX-claude-high','es_AR-daniela-high','es_ES-carlfm-x_low'
# (voz, sid, velocidad, semitonos)
CAST={'Narrador':(dave,0,0.92,-1),'Ceniza':(ald,0,1.0,0),'JUGADOR_G':(ald,0,1.0,0),'JUGADOR_S':(shar,0,1.0,1),
 'Comandante Araña':(dave,0,0.95,-3),'Marcos':(ald,0,1.08,2),'Taita Uriel':(carl,0,0.85,-2),'Dra. Inés':(claude,0,1.0,0),
 'Profe Yolanda':(dani,0,0.95,-1),'Capitana Restrepo':(shar,1,1.05,-1),'Coronel Vargas':(shar,0,0.95,-3),'Don Aurelio':(ald,0,0.9,-3),
 'Buitre Salcedo':(shar,0,1.0,-4),'Senador Vélez':(dave,0,0.95,1),'Lucía':(dani,0,1.05,2),'Sargento Ortega':(ald,0,0.95,-4),'Pecas Rojas':(dave,0,1.12,3)}
BARKV={'ejercito':[(ald,0,1.15,0),(dave,0,1.15,-2),(shar,0,1.15,2)],'guerrilla':[(ald,0,1.15,1),(dave,0,1.15,-3),(shar,0,1.15,0)],
 'paramilitar':[(shar,0,1.15,-2),(ald,0,1.15,-1),(dave,0,1.15,1)],'sicario':[(ald,0,1.2,2),(dave,0,1.2,0),(shar,0,1.2,3)],
 'policia':[(shar,0,1.1,0),(ald,0,1.1,-2)],'civil':[(claude,0,1.15,1),(dani,0,1.15,2),(ald,0,1.15,0),(shar,1,1.15,0)],
 'jugador_g':[(ald,0,1.1,0)],'jugador_s':[(shar,0,1.1,1)],
 'civil_g':[(ald,0,1.0,-2),(claude,0,1.0,0),(dani,0,1.0,-1),(dave,0,0.95,-3)],'civil_s':[(ald,0,1.0,-2),(claude,0,1.0,0),(dani,0,1.0,-1),(dave,0,0.95,-3)],
 'patrulla_g':[(shar,0,1.1,-1),(ald,0,1.1,-2)],'patrulla_s':[(shar,0,1.0,-1),(ald,0,1.0,-2)],'radio_g':[(dave,0,1.0,-3)],'radio_s':[(shar,0,1.0,-2)]}
def norm(t):
    t=t.replace('“','').replace('”','').replace('"','').replace('Cnel.','Coronel').replace('Dra.','Doctora').replace('L. Ríos','Lucía Ríos').replace('L.R.','ele erre').replace('E. Vélez','Eduardo Vélez').replace('—',', ').replace('…','...')
    t=re.sub(r'\(([^)]*)\)','',t)
    # el nombre del jugador lo pone el usuario: la voz lo omite (el texto en pantalla sí lo muestra)
    t=re.sub(r'¡\s*(?:Ceniza|\{nombre\})\s*!\s*','',t)
    t=re.sub(r'(soldado|Soldadito|cabo|Cabo)\s+\{nombre\}',r'\1',t)
    t=re.sub(r'\s*,?\s*“?(?:Ceniza|\{nombre\})”?\s*,?\s*',' ',t)
    t=re.sub(r'\s+([,.!?…])',r'\1',t); t=re.sub(r'\s{2,}',' ',t).strip(' ,')
    if t and t[0].islower(): t=t[0].upper()+t[1:]
    return t.strip()
def render(v, text, dst):
    name,sid,speed,semi=v; tmp='/tmp/vozgen/_t.wav'
    d=tts.gen(name, norm(text), sid, speed, tmp)
    f=2**(semi/12); sr=wave.open(tmp).getframerate()
    af=f'asetrate={int(sr*f)},aresample=22050,atempo={1/f:.4f},highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,volume=1.6' if semi else 'aresample=22050,highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,volume=1.6'
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af',af,'-ac','1','-ar','22050','-b:a','40k',dst],check=True)
    return d
lines=json.load(open('/tmp/vozgen/lines.json'))
idx={}
for i,L in enumerate(lines):
    k=L['key']; spk=L['spk']
    if spk.startswith('BARK_'):
        grp=spk[5:]; vs=BARKV[grp]; n=0
        for j,v in enumerate(vs):
            dst=f'{OUT}/{k}_{j}.mp3'
            if not os.path.exists(dst): render(v, L['text'], dst)
            n+=1
        idx[k]={'n':n}
    else:
        v=CAST.get(spk) or CAST['Narrador']
        dst=f'{OUT}/{k}.mp3'
        if not os.path.exists(dst): render(v, L['text'], dst)
        idx[k]={'n':1} if not L.get('fx') else {'n':1,'fx':L['fx']}
    if i%50==0: print(i,len(lines),flush=True)
json.dump(idx, open(f'{OUT}/index.json','w'), separators=(',',':'))
print('done', len(idx))
