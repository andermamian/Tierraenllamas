#!/usr/bin/env python3
# Compone la música del juego (MIDI) y la interpreta con FluidSynth + FluidR3_GM, en bucles sin cortes:
#   menu        bambuco (guitarra, tiple, flauta) — melancólico, en mi menor
#   exploracion currulao suave (marimba de chonta, bombo, guasá, flauta y cuerdas lejanas)
#   combate     6/8 tenso (tambora, cuerdas en ostinato, metales, timbales)
#   final       pasillo lento (piano y cuerdas)
#   libre       cumbia (acordeón, guacharaca, bajo, caja)
# Uso: python3 tools/musica/componer.py <carpeta_salida>   (requiere mido, numpy, soundfile, fluidsynth, ffmpeg)
import os, random, subprocess, sys
import mido, numpy as np, soundfile as sf

SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"; SR = 44100; TPB = 480
NOTAS = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}

def acorde(nombre):
    """'Em' -> (raíz, [intervalos])"""
    r = nombre[:2] if len(nombre) > 1 and nombre[1] in "#b" else nombre[:1]; resto = nombre[len(r):]
    iv = {"": [0, 4, 7], "m": [0, 3, 7], "7": [0, 4, 7, 10], "m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11], "dim": [0, 3, 6], "sus4": [0, 5, 7]}[resto]
    return NOTAS[r], iv

class Pieza:
    def __init__(s, bpm): s.bpm = bpm; s.ev = []; s.prog = {}
    def instr(s, canal, programa): s.prog[canal] = programa
    def nota(s, canal, t, dur, alto, vel):
        if alto < 0 or alto > 127: return
        vel = int(max(1, min(127, vel + random.randint(-6, 6)))); t += random.uniform(-0.012, 0.012) if canal != 9 else random.uniform(-0.006, 0.006)
        s.ev.append((max(0, t), 1, canal, alto, vel)); s.ev.append((max(0, t) + max(0.05, dur), 0, canal, alto, 0))
    def cc(s, canal, t, num, val): s.ev.append((t, 2, canal, num, val))
    def midi(s, ruta):
        mf = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(s.bpm)))
        for c, p in s.prog.items():
            if c != 9: tr.append(mido.Message("program_change", channel=c, program=p))
            tr.append(mido.Message("control_change", channel=c, control=91, value=70))  # reverberación
        ahora = 0
        for t, tipo, c, a, v in sorted(s.ev, key=lambda e: (e[0], e[1])):
            tk = int(round(t * TPB)); d = max(0, tk - ahora); ahora = tk
            if tipo == 2: tr.append(mido.Message("control_change", channel=c, control=a, value=v, time=d))
            else: tr.append(mido.Message("note_on" if tipo else "note_off", channel=c, note=a, velocity=v, time=d))
        mf.save(ruta)

def tonos(raiz, iv, desde, hasta):
    return [n for n in range(desde, hasta + 1) if (n - raiz) % 12 in [i % 12 for i in iv]]

def melodia(p, canal, inicio, compases, acordes, escala_raiz, escala, ritmos, base=72, vel=80, semilla=1, rango=(64, 86)):
    """Frases de 4 compases: el motivo de los compases 1-2 se repite variado en 3-4. Notas del acorde en tiempos fuertes."""
    R = random.Random(semilla); esc = [n for n in range(rango[0], rango[1] + 1) if (n - escala_raiz) % 12 in escala]
    actual = min(esc, key=lambda n: abs(n - base)); motivo = None
    for b in range(compases):
        raiz, iv = acorde(acordes[b % len(acordes)]); ct = tonos(raiz, iv, rango[0], rango[1])
        if b % 4 in (0, 1) or motivo is None: rit = R.choice(ritmos); motivo = rit if b % 4 == 0 else motivo
        else: rit = motivo if R.random() < 0.7 else R.choice(ritmos)
        for k, (t, d) in enumerate(rit):
            fuerte = abs(t - round(t)) < 1e-6 and int(round(t)) % 2 == 0
            if fuerte or k == len(rit) - 1:
                cand = sorted(ct, key=lambda n: abs(n - actual) + R.random() * 3)[:3]; actual = R.choice(cand)
            else:
                i = min(range(len(esc)), key=lambda i: abs(esc[i] - actual)); paso = R.choice([-1, 1, 1, -2, 2]) if actual > base - 4 else R.choice([1, 2])
                if actual > base + 7: paso = -abs(paso)
                actual = esc[max(0, min(len(esc) - 1, i + paso))]
            if b % 4 == 3 and k == len(rit) - 1: d = max(d, 1.5)  # cierre de frase
            p.nota(canal, inicio + b * BEATS[0] + t, d * 0.95, actual, vel + (8 if fuerte else 0))

BEATS = [3]

# ------------------------------------------------------------------ menú: bambuco
def bambuco():
    random.seed(11); p = Pieza(84); BEATS[0] = 3
    p.instr(0, 24); p.instr(1, 25); p.instr(2, 73); p.instr(3, 42); p.instr(4, 48)
    A = ["Em", "Em", "Am", "B7", "Em", "D", "G", "B7"]; B = ["C", "D", "G", "Em", "Am", "B7", "Em", "Em"]
    prog = A + B + A + B; n = len(prog)
    for b, ch in enumerate(prog):
        t0 = b * 3; raiz, iv = acorde(ch); graves = tonos(raiz, iv, 40, 55); medios = tonos(raiz, iv, 52, 67)
        # guitarra: bajo y arpegio en corcheas
        p.nota(0, t0, 1.4, graves[0], 78)
        for k, i in enumerate([0, 1, 2, 1, 3, 2]):
            if k: p.nota(0, t0 + k * 0.5, 0.6, medios[i % len(medios)], 58)
        # tiple: rasgueo de bambuco (silencio en el 1, golpes en 2-3 y 5-6) en registro agudo
        altos = tonos(raiz, iv, 62, 76)[:4]
        for k, v in [(1, 52), (2, 60), (4, 50), (5, 62)]:
            for j, a in enumerate(altos): p.nota(1, t0 + k * 0.5 + j * 0.018, 0.3, a, v - 8)
        if 16 <= b < 32 or b >= 48: p.nota(3, t0, 3, graves[0] + 12, 44)  # chelo en la segunda parte
    melodia(p, 2, 0, n, prog, 4, [0, 2, 3, 5, 7, 8, 10, 11], [[(0, 1), (1, 0.5), (1.5, 0.5), (2, 1)], [(0, 1.5), (1.5, 0.5), (2, 1)], [(0.5, 0.5), (1, 0.5), (1.5, 0.5), (2, 1)], [(0, 2), (2, 0.5), (2.5, 0.5)]], base=76, vel=72, semilla=5, rango=(64, 88))
    return p, n * 3

# ------------------------------------------------------------------ exploración: currulao suave
def currulao():
    random.seed(21); p = Pieza(96); BEATS[0] = 3
    p.instr(0, 12); p.instr(1, 49); p.instr(2, 73); p.instr(3, 32); p.instr(9, 0)
    prog = ["Am", "Am", "G", "G", "F", "F", "Em", "Em"] * 6; n = len(prog)
    for b, ch in enumerate(prog):
        t0 = b * 3; raiz, iv = acorde(ch); m = tonos(raiz, iv, 57, 79)
        figura = [0, 2, 1, 3, 2, 4] if b % 2 == 0 else [4, 2, 3, 1, 2, 0]
        for k, i in enumerate(figura):
            if random.random() < 0.85: p.nota(0, t0 + k * 0.5, 0.45, m[i % len(m)], 56 if k % 3 == 0 else 44)
        if b % 2 == 0: p.nota(1, t0, 6, tonos(raiz, iv, 52, 64)[0], 34); p.nota(1, t0, 6, tonos(raiz, iv, 59, 71)[1], 30)
        if b % 2 == 0: p.nota(3, t0, 5.5, tonos(raiz, iv, 33, 45)[0], 50)
        if b >= 8:
            if b % 2 == 0: p.nota(9, t0, 0.3, 36, 58)                      # bombo
            for k in range(6): p.nota(9, t0 + k * 0.5, 0.1, 70, 26 + (12 if k % 3 == 0 else 0))  # guasá (maracas)
    for f in range(4, n, 8):                                                 # frases de flauta lejanas
        if f + 4 <= n: melodia(p, 2, f * 3, 4, prog[f:f + 4], 9, [0, 2, 3, 5, 7, 8, 10], [[(0, 1.5), (1.5, 0.5), (2, 1)], [(0, 2), (2, 1)], [(0.5, 1), (1.5, 1.5)]], base=72, vel=56, semilla=f, rango=(64, 81))
    return p, n * 3

# ------------------------------------------------------------------ combate: 6/8 con tambora
def combate():
    random.seed(31); p = Pieza(150); BEATS[0] = 3
    p.instr(0, 48); p.instr(1, 43); p.instr(2, 61); p.instr(3, 47); p.instr(4, 48); p.instr(9, 0)
    prog = ["Dm", "Dm", "Bb", "C", "Dm", "Dm", "Gm", "A"] * 6; n = len(prog)
    ost = [0, 0, 3, 0, 5, 3]
    for b, ch in enumerate(prog):
        t0 = b * 3; raiz, iv = acorde(ch); fuerte = b >= 16
        base = tonos(raiz, iv, 50, 62)[0]
        for k, s in enumerate(ost): p.nota(0, t0 + k * 0.5, 0.32, base + s, 70 if k % 3 == 0 else 56)
        p.nota(1, t0, 1.4, tonos(raiz, iv, 28, 40)[0], 82); p.nota(1, t0 + 1.5, 1.4, tonos(raiz, iv, 28, 40)[0], 70)
        # tambora: golpe grave en 1 y 4, aro en los demás; guacharaca y maracas
        p.nota(9, t0, 0.2, 41, 96); p.nota(9, t0 + 1.5, 0.2, 43, 84)
        for k in (1, 2, 4, 5): p.nota(9, t0 + k * 0.5, 0.1, 37, 44 + random.randint(0, 14))
        for k in range(6): p.nota(9, t0 + k * 0.5, 0.1, 70, 30 + (14 if k % 3 == 0 else 0))
        if b % 2 == 0: p.nota(9, t0, 0.2, 36, 90)
        if b % 8 == 7: [p.nota(9, t0 + 1.5 + k * 0.25, 0.1, [50, 48, 47, 45, 43, 41][k], 70 + k * 4) for k in range(6)]
        if b % 4 == 0: p.nota(3, t0, 1, tonos(raiz, iv, 38, 50)[0], 90 if fuerte else 70)
        if fuerte and b % 2 == 0:
            for a in tonos(raiz, iv, 55, 67)[:3]: p.nota(2, t0, 0.6, a, 76); p.nota(2, t0 + 1.5, 0.4, a, 64)
    melodia(p, 4, 24 * 3, n - 24, prog[24:], 2, [0, 2, 3, 5, 7, 8, 9, 10], [[(0, 1.5), (1.5, 0.5), (2, 1)], [(0, 0.5), (0.5, 0.5), (1, 0.5), (1.5, 1.5)], [(0, 3)]], base=74, vel=82, semilla=7, rango=(67, 86))
    return p, n * 3

# ------------------------------------------------------------------ final: pasillo lento
def pasillo():
    random.seed(41); p = Pieza(66); BEATS[0] = 3
    p.instr(0, 0); p.instr(1, 0); p.instr(2, 49)
    prog = ["D", "D", "Bm", "Bm", "G", "A", "D", "A7", "Bm", "F#m", "G", "D", "Em", "A7", "D", "D"] * 2; n = len(prog)
    for b, ch in enumerate(prog):
        t0 = b * 3; raiz, iv = acorde(ch)
        p.nota(0, t0, 1, tonos(raiz, iv, 38, 50)[0], 66)
        c = tonos(raiz, iv, 54, 66)[:3]
        for a in c: p.nota(0, t0 + 1.25, 0.6, a, 46); p.nota(0, t0 + 2, 0.8, a, 50)   # el acorde del pasillo, un poco tarde
        if b >= 8: p.nota(2, t0, 3, tonos(raiz, iv, 57, 69)[0], 34)
    melodia(p, 1, 0, n, prog, 2, [0, 2, 4, 5, 7, 9, 11], [[(0, 1.5), (1.5, 0.5), (2, 1)], [(0, 1), (1, 1), (2, 1)], [(0, 2), (2, 1)], [(0, 0.5), (0.5, 0.5), (1, 2)]], base=74, vel=70, semilla=9, rango=(66, 88))
    return p, n * 3

# ------------------------------------------------------------------ libre: cumbia
def cumbia():
    random.seed(51); p = Pieza(96); BEATS[0] = 4
    p.instr(0, 21); p.instr(1, 33); p.instr(2, 21); p.instr(9, 0)
    prog = ["G", "D", "D", "G", "C", "G", "D", "G"] * 6; n = len(prog)
    for b, ch in enumerate(prog):
        t0 = b * 4; raiz, iv = acorde(ch); g = tonos(raiz, iv, 36, 50)
        for k, (t, i) in enumerate([(0, 0), (1, 2), (2, 0), (3, 1)]): p.nota(1, t0 + t, 0.8, g[i % len(g)], 84 if k % 2 == 0 else 70)
        for t in (0.5, 1.5, 2.5, 3.5):
            for a in tonos(raiz, iv, 60, 72)[:3]: p.nota(0, t0 + t, 0.3, a, 48)
        for t in range(4):
            p.nota(9, t0 + t, 0.4, 74, 50); p.nota(9, t0 + t + 0.5, 0.2, 73, 40); p.nota(9, t0 + t + 0.75, 0.2, 73, 36)  # guacharaca
            p.nota(9, t0 + t + 0.5, 0.1, 63, 54); p.nota(9, t0 + t, 0.1, 64, 40)                                          # caja (congas)
            p.nota(9, t0 + t, 0.1, 70, 30); p.nota(9, t0 + t + 0.5, 0.1, 70, 26)
        if b % 2 == 0: p.nota(9, t0, 0.2, 36, 72)
    melodia(p, 2, 8 * 4, n - 8, prog[8:], 7, [0, 2, 4, 5, 7, 9, 11], [[(0, 1), (1, 0.5), (1.5, 0.5), (2, 1), (3, 1)], [(0.5, 0.5), (1, 0.5), (1.5, 0.5), (2, 2)], [(0, 1.5), (1.5, 0.5), (2, 0.5), (2.5, 0.5), (3, 1)]], base=74, vel=74, semilla=3, rango=(67, 86))
    return p, n * 4

def interpretar(nombre, pieza, beats, salida):
    mid = f"/tmp/musica_{nombre}.mid"; wav = f"/tmp/musica_{nombre}.wav"
    cola = 6.0  # segundos extra para la reverberación, que se mezclan al inicio para que el bucle no corte
    pieza.ev.append((beats + cola * pieza.bpm / 60, 2, 0, 7, 100)); pieza.midi(mid)
    subprocess.run(["fluidsynth", "-ni", "-g", "0.55", "-r", str(SR), "-F", wav, SF2, mid], check=True, capture_output=True)
    a, sr = sf.read(wav, dtype="float32"); L = int(round(beats * 60 / pieza.bpm * SR))
    if len(a) < L: a = np.pad(a, ((0, L - len(a)), (0, 0)))
    bucle = a[:L].copy(); t = a[L:L + int(cola * SR)]; bucle[:len(t)] += t
    rms = float(np.sqrt(np.mean(bucle ** 2))); bucle *= min(0.11 / max(rms, 1e-6), 0.92 / max(1e-6, float(np.abs(bucle).max())))
    sf.write(wav, bucle, SR)
    dst = os.path.join(salida, nombre + ".ogg")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-ar", str(SR), "-c:a", "libvorbis", "-q:a", "3", dst], check=True)
    print(nombre, f"{L / SR:.0f} s", os.path.getsize(dst) // 1024, "KB", flush=True)

if __name__ == "__main__":
    salida = sys.argv[1] if len(sys.argv) > 1 else "Assets/TEL/Resources/Musica"; os.makedirs(salida, exist_ok=True)
    que = sys.argv[2:] or ["menu", "exploracion", "combate", "final", "libre"]
    for nombre, f in [("menu", bambuco), ("exploracion", currulao), ("combate", combate), ("final", pasillo), ("libre", cumbia)]:
        if nombre in que: p, b = f(); interpretar(nombre, p, b, salida)
