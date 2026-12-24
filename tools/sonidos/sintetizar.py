#!/usr/bin/env python3
# Efectos y ambientes del juego, sintetizados con modelos físicos sencillos (sin muestras de terceros):
#  - disparos por arma: chasquido supersónico, explosión de boca con la resonancia del cañón, golpe grave,
#    mecanismo, y cola de monte (reverberación + ecos en las lomas); versión lejana para los tiros de otros
#  - explosiones, impactos, vainas, pasos, truenos, motores y rotores en bucle
#  - ambientes en bucle: selva de día y de noche, noche seca, páramo, campo, costa, ciudad, viento y lluvia
# Uso: python3 tools/sonidos/sintetizar.py Assets/TEL/Resources/Sonidos
import os, subprocess, sys
import numpy as np, soundfile as sf
from scipy import signal

SR = 44100; R = np.random.default_rng(7)

def t_(n): return np.arange(n) / SR
def ruido(seg): return R.standard_normal(int(seg * SR))
def filt(x, tipo, f, orden=2):
    sos = signal.butter(orden, f, btype=tipo, fs=SR, output="sos"); return signal.sosfilt(sos, x)
def pico(x, f, q=4, g=2.0):
    b, a = signal.iirpeak(f, q, fs=SR); return x + (g - 1) * signal.lfilter(b, a, x)
def env(n, ataque, caida):
    t = t_(n); return np.minimum(1, t / max(ataque, 1e-5)) * np.exp(-t / max(caida, 1e-5))
def mezclar(dst, x, en, g=1.0):
    i = int(en * SR); j = min(len(dst), i + len(x))
    if j > i: dst[i:j] += x[:j - i] * g
def ir(rt, brillo, seg=None):
    """respuesta al impulso de un monte/valle: reflexiones tempranas + cola difusa que se oscurece"""
    seg = seg or rt * 1.2; n = int(seg * SR); t = t_(n)
    x = ruido(seg) * np.exp(-6.9 * t / rt)
    x = filt(x, "lowpass", brillo) * 0.6 + filt(x, "lowpass", brillo / 3) * 0.4
    x[0] = 1.0
    for d, g in [(0.011, 0.5), (0.023, 0.35), (0.041, 0.3), (0.067, 0.22)]: x[int(d * SR)] += g
    return x / np.abs(x).max()
def ecos(x, tiempos):
    y = np.zeros(len(x) + int(max(t for t, _ in tiempos) * SR) + 1); y[:len(x)] += x
    for t, g in tiempos: mezclar(y, filt(x, "lowpass", 1800), t, g)
    return y
def guardar(x, ruta, pico_=0.95, estereo=False):
    x = np.asarray(x, dtype=np.float64); m = np.abs(x).max()
    if m > 0: x = x / m * pico_
    wav = "/tmp/_sfx.wav"; sf.write(wav, x.astype(np.float32), SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-c:a", "libvorbis", "-q:a", "4" if estereo else "3", ruta], check=True)
def bucle(x, cruce=1.5):
    """cierra un bucle sin corte: la cola se funde con el principio"""
    F = int(cruce * SR); L = len(x) - F; y = x[:L].copy(); f = np.linspace(0, 1, F)
    if y.ndim == 2: f = f[:, None]
    y[:F] = y[:F] * f + x[L:] * (1 - f); return y

# ------------------------------------------------------------------ armas
# (resonancia del cañón Hz, cuerpo seg, potencia del grave, supersónica, nombre)
ARMAS = {"ak47": (420, 0.045, 1.0, True), "galil": (460, 0.042, 0.95, True), "m4a1": (560, 0.035, 0.8, True),
         "dragunov": (380, 0.06, 1.25, True), "m60": (360, 0.05, 1.15, True), "remington870": (260, 0.07, 1.4, False),
         "mini_uzi": (700, 0.03, 0.6, False), "beretta92": (650, 0.03, 0.55, False), "rpg7": (180, 0.12, 1.6, False)}
def disparo(arma, lejos=False, var=0):
    fr, cuerpo, grave, sup = ARMAS[arma]; R2 = np.random.default_rng(hash((arma, var)) % 2**32)
    n = int(0.6 * SR); x = np.zeros(n)
    blast = R2.standard_normal(n) * env(n, 0.0004, cuerpo)
    blast = pico(filt(blast, "bandpass", [90, 7500]), fr * (1 + R2.uniform(-0.05, 0.05)), 3, 3.0)
    x += blast
    tt = t_(n); x += np.sin(2 * np.pi * np.cumsum(np.linspace(130, 45, n)) / SR) * np.exp(-tt / (0.06 * grave)) * 0.9 * grave
    if sup:
        crack = R2.standard_normal(int(0.003 * SR)) * np.hanning(int(0.003 * SR)); mezclar(x, filt(crack, "highpass", 2500) * 2.2, 0)
    if arma in ("ak47", "galil", "m4a1", "m60", "dragunov"):
        mec = filt(R2.standard_normal(int(0.02 * SR)), "highpass", 3000) * env(int(0.02 * SR), 0.0002, 0.004) * 0.25; mezclar(x, mec, 0.055)
    if arma == "rpg7":
        silbido = filt(R2.standard_normal(int(1.2 * SR)), "bandpass", [900, 4000]) * env(int(1.2 * SR), 0.05, 0.5) * 0.5; mezclar(x, silbido, 0.05)
    if lejos:
        x = filt(x, "lowpass", 1400) * 0.8
        cola = signal.fftconvolve(x, ir(2.6, 1800))[:int(3.2 * SR)]
        y = ecos(cola * 0.9 + np.pad(x, (0, len(cola) - len(x))) * 0.6, [(0.45, 0.35), (1.1, 0.2)])
    else:
        cola = signal.fftconvolve(x, ir(1.6, 4500))[:int(2.0 * SR)]
        y = np.pad(x, (0, len(cola) - len(x))) + cola * 0.22
        y = ecos(y, [(0.38 + var * 0.05, 0.16), (0.9, 0.08)])
    y = y[:int((3.4 if lejos else 2.4) * SR)]; y *= np.minimum(1, np.linspace(len(y) / SR, 0, len(y)) / 0.4)
    return y

def explosion(var):
    R2 = np.random.default_rng(100 + var); n = int(4.5 * SR); tt = t_(n)
    x = filt(R2.standard_normal(n), "lowpass", 900) * env(n, 0.002, 0.35) * 1.4
    x += np.sin(2 * np.pi * np.cumsum(np.linspace(70, 28, n)) / SR) * np.exp(-tt / 0.5) * 1.3
    x += filt(R2.standard_normal(n), "highpass", 1500) * env(n, 0.001, 0.05) * 0.8
    deb = np.zeros(n)
    for _ in range(90): c = R2.uniform(0.15, 2.6); d = filt(R2.standard_normal(int(0.012 * SR)), "highpass", 2000) * np.hanning(int(0.012 * SR)); mezclar(deb, d, c, 0.25 * np.exp(-c))
    x += deb
    x = x + signal.fftconvolve(x, ir(3.2, 1500))[:n] * 0.35
    return ecos(x, [(0.7, 0.3), (1.6, 0.18)])[:n]

def trueno(var):
    R2 = np.random.default_rng(200 + var); n = int(7 * SR); tt = t_(n)
    x = filt(R2.standard_normal(n), "lowpass", 220) * (np.exp(-tt / 2.2) * (0.6 + 0.4 * np.abs(np.sin(tt * R2.uniform(2, 5)))))
    x += filt(R2.standard_normal(n), "bandpass", [300, 2500]) * env(n, 0.01, 0.25) * 0.5
    for _ in range(14): c = R2.uniform(0.05, 3.5); g = filt(R2.standard_normal(int(0.4 * SR)), "lowpass", 500) * env(int(0.4 * SR), 0.01, 0.15); mezclar(x, g, c, R2.uniform(0.3, 0.8))
    return x

def impacto(var):
    R2 = np.random.default_rng(300 + var); n = int(0.35 * SR)
    x = filt(R2.standard_normal(n), "bandpass", [300 + var * 200, 6000]) * env(n, 0.0003, 0.02 + var * 0.01)
    x += filt(R2.standard_normal(n), "lowpass", 800) * env(n, 0.001, 0.06) * 0.6
    for _ in range(6): c = R2.uniform(0.02, 0.2); mezclar(x, filt(R2.standard_normal(200), "highpass", 2500) * np.hanning(200), c, 0.2)
    return x

def vaina(var):
    n = int(0.6 * SR); tt = t_(n); x = np.zeros(n); f = 3800 + var * 450
    for k, (c, g) in enumerate([(0, 1), (0.11, 0.5), (0.19, 0.3), (0.25, 0.15)]):
        m = int(0.2 * SR); s = (np.sin(2 * np.pi * f * t_(m)) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t_(m))) * np.exp(-t_(m) / 0.04); mezclar(x, s, c, g)
    return x

def paso(var, suelo):
    R2 = np.random.default_rng(400 + var + (50 if suelo == "duro" else 0)); n = int(0.3 * SR)
    if suelo == "duro": x = filt(R2.standard_normal(n), "bandpass", [400, 5000]) * env(n, 0.001, 0.025) + filt(R2.standard_normal(n), "lowpass", 300) * env(n, 0.002, 0.03) * 0.8
    else:
        x = filt(R2.standard_normal(n), "lowpass", 900) * env(n, 0.006, 0.05) * 0.9
        cr = filt(R2.standard_normal(n), "highpass", 2500) * env(n, 0.01, 0.07) * (R2.random(n) > 0.97) * 1.5; x += cr  # hojas y ramitas
    return x

def motor(tipo):
    seg = 4.0; n = int(seg * SR); tt = t_(n); x = np.zeros(n)
    if tipo == "rotor":
        golpe = np.zeros(n); per = 1 / 21.0
        m = int(0.022 * SR); pulso = filt(R.standard_normal(m), "lowpass", 900) * env(m, 0.0015, 0.006) + np.sin(2 * np.pi * 85 * t_(m)) * env(m, 0.001, 0.008)
        for k in range(int(seg / per) + 2): mezclar(golpe, pulso, k * per, 1)
        x = golpe * 1.6 + filt(R.standard_normal(n), "lowpass", 400) * 0.25 + filt(R.standard_normal(n), "bandpass", [2500, 6000]) * 0.04 + np.sin(2 * np.pi * 105 * tt) * 0.12  # turbina
        x += np.sin(2 * np.pi * 2400 * tt) * 0.03
    elif tipo == "helice":
        x = np.sign(np.sin(2 * np.pi * 88 * tt)) * 0.3 + np.sin(2 * np.pi * 44 * tt) * 0.5; x = filt(x, "lowpass", 900) + filt(R.standard_normal(n), "lowpass", 2500) * 0.25
    else:
        f = 42 if tipo == "carro" else 62; cil = 4 if tipo == "carro" else 1
        ph = 2 * np.pi * f * tt; x = sum(np.sin(ph * h) / h for h in range(1, 9)) * (1 + 0.3 * np.sin(ph / cil))
        x = filt(x, "lowpass", 1200 if tipo == "carro" else 2200) + filt(R.standard_normal(n), "bandpass", [300, 3000]) * 0.08
    return bucle(np.concatenate([x, x[:int(0.5 * SR)]]), 0.5)

# ------------------------------------------------------------------ ambientes (estéreo)
def pajaro(R2, especie):
    if especie == 0:   # silbido que sube y baja
        d = R2.uniform(0.3, 0.7); n = int(d * SR); tt = t_(n); f = R2.uniform(2200, 3400) + 600 * np.sin(np.pi * tt / d)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** 2
    if especie == 1:   # trino
        d = R2.uniform(0.6, 1.2); n = int(d * SR); tt = t_(n); f = R2.uniform(3500, 4800)
        return np.sin(2 * np.pi * f * tt + 3 * np.sin(2 * np.pi * 9 * tt)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * R2.uniform(14, 22) * tt))) * np.hanning(n)
    if especie == 2:   # dos notas graves (paloma)
        y = np.zeros(int(1.4 * SR))
        for c, f in [(0, 520), (0.5, 470), (0.85, 470)]:
            m = int(0.35 * SR); mezclar(y, np.sin(2 * np.pi * f * t_(m)) * np.hanning(m) * 0.8, c)
        return y
    d = R2.uniform(0.08, 0.15); n = int(d * SR); tt = t_(n)  # chip corto, repetido
    s = np.sin(2 * np.pi * np.cumsum(np.linspace(5200, 3600, n)) / SR) * np.hanning(n); y = np.zeros(int(1.0 * SR))
    for k in range(R2.integers(3, 7)): mezclar(y, s, k * R2.uniform(0.12, 0.18))
    return y

def capa_eventos(seg, gen, cada, R2, ganancia=1.0, lp=None):
    n = int(seg * SR); izq = np.zeros(n); der = np.zeros(n); c = R2.uniform(0, cada)
    while c < seg - 2:
        s = gen(R2); pan = R2.uniform(0.1, 0.9); g = ganancia * R2.uniform(0.4, 1.0)
        if lp: s = filt(s, "lowpass", lp)
        mezclar(izq, s, c, g * (1 - pan)); mezclar(der, s, c, g * pan); c += R2.exponential(cada)
    return np.stack([izq, der], 1)

def insectos(seg, R2, nivel=1.0, bandas=((4500, 5200), (6100, 6900), (7800, 8600))):
    n = int(seg * SR); tt = t_(n); y = np.zeros((n, 2))
    for k, b in enumerate(bandas):
        for ch in range(2):
            x = filt(R2.standard_normal(n), "bandpass", list(b), 4) * (0.6 + 0.4 * np.sin(2 * np.pi * R2.uniform(30, 90) * tt)) * (0.7 + 0.3 * np.sin(2 * np.pi * tt / R2.uniform(6, 14) + R2.uniform(0, 6)))
            y[:, ch] += x * nivel * (0.5 if k else 0.8)
    return y

def grillos(seg, R2):
    n = int(seg * SR); y = np.zeros((n, 2))
    for g in range(7):
        f = R2.uniform(3800, 5200); per = R2.uniform(0.45, 0.8); pan = R2.uniform(0, 1); amp = R2.uniform(0.2, 0.6); c = R2.uniform(0, per)
        m = int(0.12 * SR); tt = t_(m); chirp = np.sin(2 * np.pi * f * tt) * (np.sin(2 * np.pi * 32 * tt) > 0) * np.hanning(m)
        while c < seg - 1: mezclar(y[:, 0], chirp, c, amp * (1 - pan)); mezclar(y[:, 1], chirp, c, amp * pan); c += per
    return y

def ranas(R2):
    f = R2.uniform(380, 900); d = R2.uniform(0.2, 0.45); n = int(d * SR); tt = t_(n)
    s = sum(np.sin(2 * np.pi * f * h * tt) / h for h in (1, 2, 3)) * (np.sin(2 * np.pi * R2.uniform(18, 32) * tt) > 0) * np.hanning(n)
    y = np.zeros(int(1.6 * SR))
    for k in range(R2.integers(1, 4)): mezclar(y, s, k * R2.uniform(0.4, 0.6))
    return y

def viento(seg, R2, nivel=1.0, brillo=500):
    n = int(seg * SR); g = signal.resample(R2.uniform(0.3, 1.0, int(seg / 2) + 2), n)
    y = np.stack([filt(R2.standard_normal(n), "lowpass", brillo) * g, filt(R2.standard_normal(n), "lowpass", brillo) * g[::-1]], 1)
    silbo = filt(R2.standard_normal(n), "bandpass", [700, 1100], 4) * np.maximum(0, g - 0.75) * 2
    return (y + silbo[:, None] * 0.5) * nivel

def olas(seg, R2):
    n = int(seg * SR); y = np.zeros((n, 2)); c = 0
    while c < seg:
        p = R2.uniform(7, 10); m = int(p * SR); tt = t_(m); e = np.where(tt < 2.2, (tt / 2.2) ** 2, np.exp(-(tt - 2.2) / 1.6))
        x = filt(R2.standard_normal(m), "lowpass", 1100) * e + filt(R2.standard_normal(m), "highpass", 3000) * e * (tt > 2.2) * 0.3
        pan = R2.uniform(0.3, 0.7); mezclar(y[:, 0], x, c, 1 - pan); mezclar(y[:, 1], x, c, pan); c += p * R2.uniform(0.55, 0.8)
    return y

def lluvia(seg, R2):
    n = int(seg * SR); y = np.stack([filt(R2.standard_normal(n), "bandpass", [500, 9000]) for _ in range(2)], 1) * 0.5
    y += np.stack([filt(R2.standard_normal(n), "lowpass", 300) for _ in range(2)], 1) * 0.4
    gotas = (R2.random((n, 2)) > 0.9993) * R2.standard_normal((n, 2)) * 3; y += np.stack([filt(gotas[:, k], "bandpass", [1500, 6000]) for k in range(2)], 1)
    return y

def ciudad(seg, R2):
    n = int(seg * SR); y = np.stack([filt(R2.standard_normal(n), "lowpass", 180) for _ in range(2)], 1) * 0.8
    def carro(R2):
        d = R2.uniform(3, 6); m = int(d * SR); tt = t_(m); f = np.linspace(R2.uniform(90, 120), R2.uniform(60, 80), m)
        mot = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in range(1, 6)); x = filt(mot, "lowpass", 900) * 0.4 + filt(R2.standard_normal(m), "bandpass", [200, 1800]) * 0.6
        return x * np.exp(-((tt - d / 2) / (d / 5)) ** 2)
    def pito(R2):
        m = int(R2.uniform(0.25, 0.6) * SR); tt = t_(m); f = R2.choice([380, 440, 500])
        return filt(np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + np.sign(np.sin(2 * np.pi * f * 1.26 * tt)) * 0.5, "lowpass", 1500) * np.hanning(m)
    def perro(R2):
        y2 = np.zeros(int(1.5 * SR))
        for k in range(R2.integers(1, 4)):
            m = int(0.14 * SR); b = pico(filt(R2.standard_normal(m), "bandpass", [400, 2200]), 900, 3, 4) * env(m, 0.005, 0.05); mezclar(y2, b, k * 0.3)
        return y2
    y += capa_eventos(seg, carro, 4.0, R2, 0.9); y += capa_eventos(seg, pito, 12, R2, 0.25, lp=1200); y += capa_eventos(seg, perro, 14, R2, 0.3, lp=2500)
    return y

def ambiente(nombre, seg=48):
    R2 = np.random.default_rng(abs(hash(nombre)) % 2**32)
    if nombre == "selva":
        y = insectos(seg, R2, 0.2) + viento(seg, R2, 0.25, 600) + capa_eventos(seg, lambda r: pajaro(r, r.integers(0, 4)), 1.6, R2, 0.5)
        mono = lambda r: filt(r.standard_normal(int(2.5 * SR)), "bandpass", [150, 600]) * env(int(2.5 * SR), 0.4, 0.8) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * t_(int(2.5 * SR))))
        y += capa_eventos(seg, mono, 30, R2, 0.35, lp=700)  # monos aulladores lejanos
    elif nombre == "noche_selva": y = grillos(seg, R2) * 0.6 + insectos(seg, R2, 0.25) + capa_eventos(seg, ranas, 0.8, R2, 0.5)
    elif nombre == "noche": y = grillos(seg, R2) * 0.8 + viento(seg, R2, 0.3, 400) + capa_eventos(seg, ranas, 3, R2, 0.25)
    elif nombre == "paramo": y = viento(seg, R2, 1.0, 700) + capa_eventos(seg, lambda r: pajaro(r, 0), 9, R2, 0.25)
    elif nombre == "campo": y = insectos(seg, R2, 0.15) + viento(seg, R2, 0.35, 500) + capa_eventos(seg, lambda r: pajaro(r, r.integers(0, 4)), 2.5, R2, 0.45)
    elif nombre == "costa": y = olas(seg, R2) + viento(seg, R2, 0.4, 800) + capa_eventos(seg, lambda r: pajaro(r, 3), 10, R2, 0.2)
    elif nombre == "ciudad": y = ciudad(seg, R2) + capa_eventos(seg, lambda r: pajaro(r, 3), 8, R2, 0.15)
    elif nombre == "viento": y = viento(seg, R2, 1.2, 900)
    elif nombre == "lluvia": y = lluvia(seg, R2)
    return bucle(y, 2.0)

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "Assets/TEL/Resources/Sonidos"; os.makedirs(out, exist_ok=True)
    for a in ARMAS:
        for v in range(2): guardar(disparo(a, False, v), f"{out}/disparo_{a}_{v}.ogg")
        guardar(disparo(a, True, 0), f"{out}/disparo_{a}_lejos.ogg")
    for v in range(2): guardar(explosion(v), f"{out}/explosion_{v}.ogg"); guardar(trueno(v), f"{out}/trueno_{v}.ogg")
    for v in range(3): guardar(impacto(v), f"{out}/impacto_{v}.ogg"); guardar(vaina(v), f"{out}/vaina_{v}.ogg")
    for v in range(4): guardar(paso(v, "blando"), f"{out}/paso_blando_{v}.ogg", 0.7); guardar(paso(v, "duro"), f"{out}/paso_duro_{v}.ogg", 0.7)
    for m in ("carro", "moto", "rotor", "helice"): guardar(motor(m), f"{out}/motor_{m}.ogg", 0.8)
    for a in ("selva", "noche_selva", "noche", "paramo", "campo", "costa", "ciudad", "viento", "lluvia"):
        guardar(ambiente(a), f"{out}/amb_{a}.ogg", 0.8, True); print("ambiente", a, flush=True)
    print("listo", len(os.listdir(out)))
