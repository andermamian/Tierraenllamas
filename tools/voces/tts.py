import sherpa_onnx, sys, time, wave, numpy as np
V='/tmp/voices/vits-piper-'
_cache={}
def tts(name):
    if name in _cache: return _cache[name]
    d=V+name
    cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f'{d}/{name}.onnx',tokens=f'{d}/tokens.txt',data_dir=f'{d}/espeak-ng-data'),num_threads=2,provider='cpu'),max_num_sentences=2)
    t=sherpa_onnx.OfflineTts(cfg); _cache[name]=t; return t
def gen(name, text, sid=0, speed=1.0, out='/tmp/x.wav'):
    a=tts(name).generate(text, sid=sid, speed=speed)
    x=np.clip(np.asarray(a.samples,dtype=np.float32),-1,1); sr=int(a.sample_rate)
    with wave.open(out,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype('<i2').tobytes())
    return len(x)/sr
if __name__=='__main__':
    for n,sid in [('es_MX-ald-medium',0),('es_MX-claude-high',0),('es_ES-davefx-medium',0),('es_ES-sharvard-medium',0),('es_ES-sharvard-medium',1),('es_AR-daniela-high',0),('es_ES-carlfm-x_low',0)]:
        t=time.time(); d=gen(n,'Muchachos, la selva no perdona. Recojan todo y nos vamos antes de que amanezca.',sid,1.0,f'/tmp/vozgen/s_{n}_{sid}.wav'); print(n,sid,round(d,2),'s audio',round(time.time()-t,2),'s')
