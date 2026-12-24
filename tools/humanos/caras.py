"""Caras distintas para hombres y mujeres a partir de la textura de cabeza original (1024x1024).
Hombres: cejas gruesas, sombra de barba (barba de tres días, bigote o afeitado) y cejas más bajas.
Mujeres: cejas finas y arqueadas, delineador, pestañas, sombra de ojos, rubor y labios de color.
El tono de piel lo pone el juego (cada persona distinta), por eso la textura queda clara y neutra.
Uso: python3 tools/humanos/caras.py [carpeta_orig] [carpeta_salida]"""
import os, sys
import cv2, numpy as np

ORIG = sys.argv[1] if len(sys.argv) > 1 else '/tmp/hum/orig'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '../../Assets/TEL/Humanos/Texturas')
R = np.random.default_rng(7)
base = cv2.imread(os.path.join(ORIG, 'baseColor.001.png'), cv2.IMREAD_COLOR)  # BGR
H, W = base.shape[:2]

# puntos de la cara en la textura (píxeles en 1024)
CEJA = [((362, 262), (484, 314)), ((542, 262), (666, 314))]
OJO = [(410, 322), (612, 322)]
LABIOS = (510, 497)

# 1) quitar las cejas originales (para dibujar las nuevas)
mask = np.zeros((H, W), np.uint8)
for (x0, y0), (x1, y1) in CEJA:
    roi = base[y0:y1, x0:x1].astype(np.int16); piel = base[y0 - 12, (x0 + x1) // 2].astype(np.int16)
    d = np.abs(roi - piel).sum(2); mask[y0:y1, x0:x1] = (d > 45).astype(np.uint8) * 255
mask = cv2.dilate(mask, np.ones((5, 5), np.uint8))
for c in OJO: cv2.ellipse(mask, (c[0], c[1] + 4), (42, 13), 0, 0, 360, 0, -1)  # sin tocar los párpados
limpia = cv2.inpaint(base, mask, 9, cv2.INPAINT_TELEA)
limpia = cv2.GaussianBlur(limpia, (0, 0), 0.6)

def mezclar(img, color, alfa):
    a = alfa[..., None].astype(np.float32)
    return (img.astype(np.float32) * (1 - a) + np.array(color, np.float32) * a).clip(0, 255).astype(np.uint8)

def ceja(img, lado, grueso, arco, color, alfa_max, cola=1.0, densidad=1.6, trazo=3):
    """ceja hecha de pelitos: lado 0 izquierda (en la textura), 1 derecha"""
    (x0, y0), (x1, y1) = CEJA[lado]; x0 += 6; x1 -= 6; y1 -= 8; cx = (x0 + x1) / 2; capa = np.zeros((H, W), np.float32)
    interno, externo = (x1, x0) if lado == 0 else (x0, x1)
    n = int(abs(x1 - x0) * densidad)
    for k in range(n):
        t = k / (n - 1)                                     # 0 = junto a la nariz, 1 = cola
        x = interno + (externo - interno) * t
        y = y1 - 10 - arco * np.sin(np.pi * min(1, t * 1.15)) - 4 * t
        g = grueso * (1 - 0.65 * t ** 1.5) * (0.7 + 0.3 * (1 - t))
        if t > cola: break
        for _ in range(2):
            yy = y + R.uniform(-g / 2, g / 2); ang = (-0.5 if lado == 0 else 0.5) * (0.6 + 0.6 * t) + R.normal(0, 0.12)
            l = R.uniform(5, 9); dx = np.cos(ang) * l * (1 if lado == 1 else -1); dy = -abs(np.sin(ang)) * l * 0.6
            cv2.line(capa, (int(x * 4), int(yy * 4)), (int((x + dx) * 4), int((yy + dy) * 4)), 1.0, trazo, cv2.LINE_AA, 2)
    capa = cv2.GaussianBlur(capa, (0, 0), 0.7) * alfa_max
    return mezclar(img, color, np.clip(capa, 0, 1))

def barba(img, densidad, bigote, color=(38, 42, 48)):
    """sombra de barba: mandíbula, mentón, bigote y patillas; puntitos de pelo"""
    zona = np.zeros((H, W), np.float32)
    cv2.ellipse(zona, (510, 575), (150, 95), 0, 0, 180, 1, -1)              # mandíbula y mentón
    cv2.ellipse(zona, (510, 470), (95, 28), 0, 0, 360, bigote, -1)            # bigote
    cv2.ellipse(zona, (355, 470), (18, 70), 0, 0, 360, 0.5, -1); cv2.ellipse(zona, (665, 470), (18, 70), 0, 0, 360, 0.5, -1)  # patillas
    cv2.ellipse(zona, LABIOS, (88, 26), 0, 0, 360, 0, -1)                     # sin pelo en los labios
    zona = cv2.GaussianBlur(zona, (0, 0), 10)
    puntos = (R.random((H, W)) < 0.5).astype(np.float32); puntos = cv2.GaussianBlur(puntos, (0, 0), 0.8)
    alfa = zona * densidad * (0.55 + 0.45 * puntos)
    return mezclar(img, color, np.clip(alfa, 0, 1))

def ojos_mujer(img, delineado, sombra_col, sombra_a):
    capa = np.zeros((H, W), np.float32); somb = np.zeros((H, W), np.float32)
    for lado, (cx, cy) in enumerate(OJO):
        s = -1 if lado == 0 else 1  # el rabito del delineado va hacia afuera
        pts = [(cx - 36 * s * -1 if False else cx + s * x, cy - 12 + 0.012 * x * x) for x in range(-38, 39, 2)]
        pts = [(cx + x, cy - 13 + 0.009 * x * x) for x in range(-36, 37, 2)]
        p = np.array([(int(a * 4), int(b * 4)) for a, b in pts], np.int32)
        cv2.polylines(capa, [p], False, 1.0, max(1, int(4 * delineado)), cv2.LINE_AA, 2)
        ex = cx + 37 * s; cv2.line(capa, (int(ex * 4), int((cy - 2) * 4)), (int((ex + 9 * s) * 4), int((cy - 9) * 4)), 1.0, max(1, int(3 * delineado)), cv2.LINE_AA, 2)  # rabito
        for x in range(-30, 31, 6):                                                    # pestañas
            y = cy - 13 + 0.009 * x * x; l = 6 + 3 * (1 - abs(x) / 32)
            cv2.line(capa, (int((cx + x) * 4), int(y * 4)), (int((cx + x * 1.12) * 4), int((y - l * 0.8) * 4)), 0.8, 2, cv2.LINE_AA, 2)
        cv2.ellipse(somb, (cx, cy - 16), (44, 16), 0, 180, 360, 1, -1)
    img = mezclar(img, sombra_col, np.clip(cv2.GaussianBlur(somb, (0, 0), 7) * sombra_a, 0, 1))
    return mezclar(img, (25, 20, 22), np.clip(cv2.GaussianBlur(capa, (0, 0), 0.6), 0, 1))

def labios(img, color, fuerza):
    """los labios se detectan por ser más rojos que la piel alrededor; se tiñen y se les pone brillo"""
    x0, y0 = LABIOS[0] - 100, LABIOS[1] - 40; roi = img[y0:y0 + 80, x0:x0 + 200].astype(np.float32)
    rojo = roi[..., 2] - (roi[..., 1] + roi[..., 0]) / 2; m = np.clip((rojo - np.percentile(rojo, 55)) / 25, 0, 1)
    zona = np.zeros((H, W), np.float32); zona[y0:y0 + 80, x0:x0 + 200] = m
    elip = np.zeros((H, W), np.float32); cv2.ellipse(elip, LABIOS, (84, 26), 0, 0, 360, 1, -1); zona = cv2.GaussianBlur(zona * elip, (0, 0), 1.5)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32); tinte = np.zeros_like(img); tinte[:] = color
    th = cv2.cvtColor(tinte, cv2.COLOR_BGR2HSV).astype(np.float32)
    mezcla = hsv.copy(); mezcla[..., 0] = th[..., 0]; mezcla[..., 1] = np.maximum(hsv[..., 1], th[..., 1] * 0.9); mezcla[..., 2] = hsv[..., 2] * 0.92
    col = cv2.cvtColor(mezcla.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
    out = (img.astype(np.float32) * (1 - zona[..., None] * fuerza) + col.astype(np.float32) * zona[..., None] * fuerza)
    brillo = np.zeros((H, W), np.float32); cv2.ellipse(brillo, (LABIOS[0] + 8, LABIOS[1] + 10), (30, 5), 0, 0, 360, 1, -1)
    out += cv2.GaussianBlur(brillo, (0, 0), 4)[..., None] * 45 * fuerza
    return out.clip(0, 255).astype(np.uint8)

def rubor(img, color, a):
    z = np.zeros((H, W), np.float32)
    for cx in (395, 625): cv2.ellipse(z, (cx, 425), (48, 32), 0, 0, 360, 1, -1)
    return mezclar(img, color, cv2.GaussianBlur(z, (0, 0), 16) * a)

def sombra_ceja(img, a):
    """los hombres tienen la frente más marcada sobre los ojos"""
    z = np.zeros((H, W), np.float32)
    for (x0, y0), (x1, y1) in CEJA: cv2.ellipse(z, ((x0 + x1) // 2, y1 + 6), ((x1 - x0) // 2 + 8, 10), 0, 0, 360, 1, -1)
    return mezclar(img, (60, 70, 95), cv2.GaussianBlur(z, (0, 0), 8) * a)

def arrugas(img, a):
    """frente, patas de gallo, surcos de la nariz a la boca y ojeras (gente mayor)"""
    capa = np.zeros((H, W), np.float32)
    for k in range(3):  # frente
        y = 252 - k * 11; pts = np.array([(int((x) * 4), int((y + 4 * np.sin((x - 380) / 40) + R.normal(0, 1)) * 4)) for x in range(390, 632, 6)], np.int32); cv2.polylines(capa, [pts], False, 0.45, 3, cv2.LINE_AA, 2)
    for lado, (cx, cy) in enumerate(OJO):  # patas de gallo
        s = -1 if lado == 0 else 1
        for k in range(3): cv2.line(capa, (int((cx + s * 48) * 4), int((cy - 6 + k * 7) * 4)), (int((cx + s * 66) * 4), int((cy - 12 + k * 12) * 4)), 0.5, 2, cv2.LINE_AA, 2)
        cv2.ellipse(capa, (cx, cy + 18), (26, 7), 0, 10, 170, 0.5, 3, cv2.LINE_AA)  # ojeras
    surco = np.zeros((H, W), np.float32)
    for s in (-1, 1): cv2.line(surco, (LABIOS[0] + s * 38, 438), (LABIOS[0] + s * 62, 500), 1.0, 6, cv2.LINE_AA)  # surcos nasogenianos
    capa = cv2.GaussianBlur(capa, (0, 0), 1.6) * a + cv2.GaussianBlur(surco, (0, 0), 5) * a * 0.5
    return mezclar(img, (60, 75, 110), np.clip(capa, 0, 1))
def canas(img, zona_cejas=True):
    """cejas y barba con canas: aclara los pelos oscuros"""
    g = img.astype(np.float32); osc = np.clip((110 - g.mean(2)) / 70, 0, 1); z = np.zeros((H, W), np.float32)
    for (x0, y0), (x1, y1) in CEJA: z[y0:y1 + 6, x0:x1] = 1
    cv2.ellipse(z, (510, 575), (175, 110), 0, 0, 180, 1, -1); cv2.ellipse(z, (510, 470), (90, 24), 0, 0, 360, 1, -1); cv2.ellipse(z, (510, 432), (60, 22), 0, 0, 360, 0, -1); cv2.ellipse(z, LABIOS, (88, 26), 0, 0, 360, 0, -1)
    if not zona_cejas: z[:] = 0
    for (x0, y0), (x1, y1) in CEJA: z[y0:y1 + 6, x0:x1] = 1
    z = cv2.GaussianBlur(z, (0, 0), 3) * osc * 0.55
    return mezclar(img, (165, 165, 160), z)
def pecas(img, n, a):
    capa = np.zeros((H, W), np.float32)
    for _ in range(n):
        x = R.normal(510, 70); y = R.normal(400, 28)
        if abs(x - 510) < 18 and y > 430: continue
        cv2.circle(capa, (int(x * 4), int(y * 4)), int(R.uniform(1.2, 2.6) * 4), float(R.uniform(0.5, 1)), -1, cv2.LINE_AA, 2)
    return mezclar(img, (60, 95, 150), cv2.GaussianBlur(capa, (0, 0), 0.8) * a)
def lunar(img, x, y, r=4):
    capa = np.zeros((H, W), np.float32); cv2.circle(capa, (x * 4, y * 4), r * 4, 1, -1, cv2.LINE_AA, 2); return mezclar(img, (35, 45, 70), cv2.GaussianBlur(capa, (0, 0), 1) * 0.9)
def cicatriz(img, x0, y0, x1, y1):
    capa = np.zeros((H, W), np.float32); cv2.line(capa, (x0 * 4, y0 * 4), (x1 * 4, y1 * 4), 1, 16, cv2.LINE_AA, 2); capa = cv2.GaussianBlur(capa, (0, 0), 1.5)
    img = mezclar(img, (150, 165, 205), capa * 0.6)
    borde = cv2.GaussianBlur(capa, (0, 0), 3) - capa; return mezclar(img, (70, 80, 120), np.clip(borde * 2, 0, 1) * 0.5)
def chivera(img, d):
    """candado: bigote y barba solo alrededor de la boca y el mentón"""
    zona = np.zeros((H, W), np.float32); cv2.ellipse(zona, (510, 470), (80, 24), 0, 0, 360, 1, -1); cv2.ellipse(zona, (510, 560), (55, 60), 0, 0, 360, 1, -1)
    cv2.ellipse(zona, LABIOS, (86, 26), 0, 0, 360, 0, -1); zona = cv2.GaussianBlur(zona, (0, 0), 6)
    puntos = cv2.GaussianBlur((R.random((H, W)) < 0.55).astype(np.float32), (0, 0), 0.8)
    return mezclar(img, (32, 36, 42), np.clip(zona * d * (0.5 + 0.5 * puntos), 0, 1))

PELO = (30, 36, 44)  # castaño oscuro (BGR)
os.makedirs(OUT, exist_ok=True)
# hombres: 0 barba de tres días, 1 bigote y barba, 2 afeitado
for k, (dens, big, grueso, arco) in enumerate([(0.6, 1.0, 13, 6), (0.75, 1.4, 15, 4), (0.28, 0.6, 12, 7)]):
    img = sombra_ceja(limpia, 0.35)
    for lado in (0, 1): img = ceja(img, lado, grueso, arco, PELO, 0.9)
    img = barba(img, dens, big)
    img = labios(img, (95, 105, 150), 0.25)  # labios naturales, menos rojos
    cv2.imwrite(os.path.join(OUT, 'cara_h%d.jpg' % k), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
# más hombres: 3 barba cerrada, 4 candado con cicatriz en la ceja, 5 señor mayor con canas y arrugas
def hombre(k, f):
    img = sombra_ceja(limpia, 0.35)
    for lado in (0, 1): img = ceja(img, lado, 14, 5, PELO, 0.9)
    img = labios(f(img), (95, 105, 150), 0.25); cv2.imwrite(os.path.join(OUT, 'cara_h%d.jpg' % k), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
hombre(3, lambda im: barba(barba(im, 0.95, 1.5), 0.5, 1.2, (25, 28, 32)))
hombre(4, lambda im: cicatriz(chivera(barba(im, 0.18, 0.3), 1.0), 586, 262, 606, 312))
hombre(5, lambda im: canas(arrugas(barba(im, 0.45, 0.9), 0.75)))
# mujeres: 0 natural, 1 delineado y labios rosados, 2 labios rojos
for k, (deli, somb, lab, labf, rub) in enumerate([(0.55, 0.18, (115, 100, 205), 0.75, 0.22), (0.85, 0.3, (130, 80, 220), 0.9, 0.28), (0.7, 0.22, (45, 35, 185), 0.85, 0.22)]):
    img = limpia.copy()
    for lado in (0, 1): img = ceja(img, lado, 5, 17, PELO, 0.8, cola=0.95, densidad=0.9, trazo=2)
    img = ojos_mujer(img, deli, (70, 80, 120) if k != 1 else (110, 80, 95), somb)
    img = labios(img, lab, labf)
    img = rubor(img, (110, 110, 215), rub)
    # piel más lisa (sin sombra de barba de la textura original)
    lisa = cv2.bilateralFilter(img, 9, 25, 9); z = np.zeros((H, W), np.float32); cv2.ellipse(z, (510, 540), (200, 140), 0, 0, 360, 1, -1); z = cv2.GaussianBlur(z, (0, 0), 20)
    img = mezclar(img, (0, 0, 0), z * 0) if False else (img * (1 - z[..., None]) + lisa * z[..., None]).astype(np.uint8)
    cv2.imwrite(os.path.join(OUT, 'cara_m%d.jpg' % k), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
# más mujeres: 3 con pecas, 4 señora mayor, 5 con lunar y labios color vino
def mujer(k, deli, somb, lab, labf, rub, extra):
    img = limpia.copy()
    for lado in (0, 1): img = ceja(img, lado, 5, 17, PELO, 0.8, cola=0.95, densidad=0.9, trazo=2)
    if deli > 0: img = ojos_mujer(img, deli, (70, 80, 120), somb)
    img = rubor(labios(img, lab, labf), (110, 110, 215), rub); img = extra(img)
    lisa = cv2.bilateralFilter(img, 9, 25, 9); z = np.zeros((H, W), np.float32); cv2.ellipse(z, (510, 540), (200, 140), 0, 0, 360, 1, -1); z = cv2.GaussianBlur(z, (0, 0), 20)
    img = (img * (1 - z[..., None]) + lisa * z[..., None]).astype(np.uint8); cv2.imwrite(os.path.join(OUT, 'cara_m%d.jpg' % k), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
mujer(3, 0.4, 0.1, (115, 110, 195), 0.5, 0.2, lambda im: pecas(im, 160, 0.55))
mujer(4, 0.3, 0.12, (110, 100, 170), 0.45, 0.12, lambda im: canas(arrugas(im, 0.6)))
mujer(5, 0.9, 0.28, (60, 40, 120), 0.9, 0.2, lambda im: lunar(im, 575, 470))
print('caras listas en', OUT)
