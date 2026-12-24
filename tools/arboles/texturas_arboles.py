#!/usr/bin/env python3
# Texturas de árboles y plantas, dibujadas por código (sin fotos de terceros):
# ramitos de hoja ancha, hojitas, agujas de pino, frondas de palma, abanico de moriche, hoja de plátano, hojas de
# guadua, hoja peluda de frailejón, hoja de maíz; cortezas (normal y de palma), guadua con nudos, cactus y tronco de
# frailejón. Las hojas son verde neutro con transparencia; Unity les da el tono de cada especie.
# Uso: python3 tools/arboles/texturas_arboles.py Assets/TEL/Arboles/Texturas
import math, os, sys
import numpy as np, cv2, cairocffi as cairo

OUT = sys.argv[1] if len(sys.argv) > 1 else "Assets/TEL/Arboles/Texturas"; os.makedirs(OUT, exist_ok=True)
R = np.random.default_rng(11)

def lienzo(w, h):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h); c = cairo.Context(s); return s, c
def guardar_png(s, nombre):
    a = np.frombuffer(s.get_data(), np.uint8).reshape(s.get_height(), s.get_width(), 4).copy()
    al = a[:, :, 3:4].astype(np.float32) / 255.0; rgb = a[:, :, :3].astype(np.float32)
    rgb = np.where(al > 0, rgb / np.maximum(al, 1e-3), 0)  # cairo guarda premultiplicado
    # el color se extiende bajo lo transparente (evita bordes negros al filtrar/mipmaps)
    m = (a[:, :, 3] > 8).astype(np.uint8); rgb8 = np.clip(rgb, 0, 255).astype(np.uint8)
    rel = cv2.inpaint(rgb8, (1 - m) * 255, 3, cv2.INPAINT_TELEA) if m.mean() < 0.98 else rgb8
    rgb8 = np.where(m[:, :, None] > 0, rgb8, rel)
    cv2.imwrite(os.path.join(OUT, nombre + ".png"), np.dstack([rgb8, a[:, :, 3]]))
def verde(k=0.0):
    b = R.uniform(-0.06, 0.06) + k; return (0.36 + b, 0.55 + b, 0.24 + b * 0.5)

def hoja(c, x, y, ang, largo, ancho, color, nervio=True, punta=0.5):
    c.save(); c.translate(x, y); c.rotate(ang)
    c.move_to(0, 0); c.curve_to(largo * 0.25, -ancho, largo * 0.7, -ancho * 0.8, largo, 0); c.curve_to(largo * 0.7, ancho * 0.8, largo * 0.25, ancho, 0, 0)
    g = cairo.LinearGradient(0, -ancho, 0, ancho); r, gg, b = color
    g.add_color_stop_rgba(0, r * 0.85, gg * 0.85, b * 0.85, 1); g.add_color_stop_rgba(0.5, r * 1.1, gg * 1.1, b * 1.05, 1); g.add_color_stop_rgba(1, r * 0.75, gg * 0.75, b * 0.75, 1)
    c.set_source(g); c.fill_preserve(); c.set_source_rgba(r * 0.5, gg * 0.5, b * 0.5, 0.5); c.set_line_width(max(0.6, ancho * 0.04)); c.stroke()
    if nervio:
        c.set_source_rgba(r * 1.35, gg * 1.3, b * 1.2, 0.55); c.set_line_width(max(0.6, ancho * 0.07)); c.move_to(0, 0); c.line_to(largo * 0.95, 0); c.stroke()
        c.set_line_width(max(0.4, ancho * 0.03))
        for t in np.linspace(0.15, 0.8, 6):
            for s in (-1, 1): c.move_to(largo * t, 0); c.line_to(largo * (t + 0.12), s * ancho * 0.6); c.stroke()
    c.restore()

def tallo(c, pts, ancho, color=(0.35, 0.3, 0.18)):
    c.set_source_rgba(*color, 1); c.set_line_width(ancho); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.stroke()

# ---- ramito de hoja ancha (selva, urbano, cafeto): tallo que se ramifica con hojas alternas
def ramito(nombre, n_hojas, largo_hoja, ancho_hoja, tam=512, oscuro=0.0):
    s, c = lienzo(tam, tam)
    for k in range(3):
        x0, y0 = tam * 0.5, tam * 0.98; ang = -math.pi / 2 + (k - 1) * 0.5; pts = [(x0, y0)]; L = tam * 0.85
        for i in range(10): ang += R.uniform(-0.12, 0.12); x0 += math.cos(ang) * L / 10; y0 += math.sin(ang) * L / 10; pts.append((x0, y0))
        tallo(c, pts, tam * 0.012)
        for i in range(2, len(pts)):
            for s_ in (-1, 1):
                if R.random() < 0.85:
                    px, py = pts[i]; a = math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) + s_ * R.uniform(0.6, 1.1)
                    hoja(c, px, py, a, largo_hoja * R.uniform(0.75, 1.15) * tam, ancho_hoja * R.uniform(0.8, 1.1) * tam, verde(-oscuro))
    guardar_png(s, nombre)

def hojitas(nombre, tam=512):  # hojas pequeñas compuestas (trupillo, coca, guayacán)
    s, c = lienzo(tam, tam)
    for k in range(9):
        x0, y0 = R.uniform(0.1, 0.9) * tam, R.uniform(0.1, 0.9) * tam; a0 = R.uniform(0, 2 * math.pi); L = tam * R.uniform(0.25, 0.4)
        x1, y1 = x0 + math.cos(a0) * L, y0 + math.sin(a0) * L; tallo(c, [(x0, y0), (x1, y1)], 2.5)
        for t in np.linspace(0.05, 1, 12):
            for s_ in (-1, 1): hoja(c, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, a0 + s_ * 1.2, tam * 0.06, tam * 0.022, verde(0.02), nervio=False)
    guardar_png(s, nombre)

def agujas(nombre, tam=512):
    s, c = lienzo(tam, tam)
    for k in range(5):
        x0, y0 = tam * 0.5 + R.uniform(-60, 60), tam * 0.98; a0 = -math.pi / 2 + R.uniform(-0.5, 0.5); L = tam * 0.8
        x1, y1 = x0 + math.cos(a0) * L, y0 + math.sin(a0) * L; tallo(c, [(x0, y0), (x1, y1)], 3)
        for t in np.linspace(0.05, 1, 70):
            px, py = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            for s_ in (-1, 1):
                a = a0 + s_ * R.uniform(0.5, 0.9); l = tam * R.uniform(0.07, 0.11); g = verde(-0.08)
                c.set_source_rgba(*g, 1); c.set_line_width(1.6); c.move_to(px, py); c.line_to(px + math.cos(a) * l, py + math.sin(a) * l); c.stroke()
    guardar_png(s, nombre)

def fronda(nombre, ancho=256, alto=1024, foliolo=0.42, caida=0.15, seco=0.0):
    """hoja pinnada de palma: raquis vertical con foliolos a ambos lados (la base abajo de la imagen)"""
    s, c = lienzo(ancho, alto); x = ancho / 2
    tallo(c, [(x, alto), (x, 0)], 5, (0.45, 0.42, 0.25))
    for t in np.linspace(0.02, 0.98, 70):
        y = alto * (1 - t); l = ancho * foliolo * math.sin(math.pi * min(1, t * 1.1 + 0.05)) + 6
        for s_ in (-1, 1):
            a = -math.pi / 2 + s_ * (math.pi / 2 - 0.35 - caida * t); col = verde(-0.02) if R.random() > seco else (0.55, 0.5, 0.3)
            hoja(c, x, y, a, l, 9, col, nervio=False)
    guardar_png(s, nombre)

def abanico(nombre, tam=512):
    s, c = lienzo(tam, tam); cx, cy = tam / 2, tam * 0.95
    for a in np.linspace(-math.pi * 0.95, -math.pi * 0.05, 44):
        hoja(c, cx, cy, a, tam * R.uniform(0.82, 0.92), 8, verde(), nervio=False)
    tallo(c, [(cx, tam), (cx, cy)], 8, (0.45, 0.42, 0.25)); guardar_png(s, nombre)

def platano(nombre, ancho=256, alto=1024):
    s, c = lienzo(ancho, alto); x = ancho / 2; r, g, b = (0.38, 0.6, 0.26)
    c.move_to(x, alto); c.curve_to(ancho * 0.02, alto * 0.75, ancho * 0.02, alto * 0.15, x, 0); c.curve_to(ancho * 0.98, alto * 0.15, ancho * 0.98, alto * 0.75, x, alto)
    gr = cairo.LinearGradient(0, 0, ancho, 0); gr.add_color_stop_rgba(0, r * 0.8, g * 0.8, b * 0.8, 1); gr.add_color_stop_rgba(0.5, r * 1.1, g * 1.1, b, 1); gr.add_color_stop_rgba(1, r * 0.8, g * 0.8, b * 0.8, 1)
    c.set_source(gr); c.fill_preserve(); c.clip()
    c.set_source_rgba(0.7, 0.75, 0.4, 0.7); c.set_line_width(7); c.move_to(x, alto); c.line_to(x, 0); c.stroke()
    c.set_line_width(1.2); c.set_source_rgba(0.25, 0.4, 0.15, 0.45)
    for y in range(8, alto, 9): c.move_to(x, y); c.line_to(4, y - 40); c.move_to(x, y); c.line_to(ancho - 4, y - 40); c.stroke()
    c.set_operator(cairo.OPERATOR_CLEAR)  # rasgaduras del viento
    for k in range(9):
        y = R.uniform(0.1, 0.9) * alto; lado = R.choice([-1, 1]); c.move_to(x + lado * 6, y); c.line_to(x + lado * ancho * 0.6, y - 30); c.set_line_width(2.2); c.stroke()
    guardar_png(s, nombre)

def guadua_hojas(nombre, tam=512):
    s, c = lienzo(tam, tam)
    for k in range(7):
        x0, y0 = R.uniform(0.2, 0.8) * tam, tam; a0 = -math.pi / 2 + R.uniform(-0.6, 0.6); L = tam * 0.9
        x1, y1 = x0 + math.cos(a0) * L, y0 + math.sin(a0) * L; tallo(c, [(x0, y0), (x1, y1)], 2, (0.45, 0.48, 0.2))
        for t in np.linspace(0.1, 1, 16):
            for s_ in (-1, 1): hoja(c, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, a0 + s_ * R.uniform(0.5, 0.9), tam * 0.16, tam * 0.018, verde(0.04), nervio=False)
    guardar_png(s, nombre)

def frailejon(nombre, ancho=256, alto=512):  # hoja lanceolada cubierta de pelos plateados
    s, c = lienzo(ancho, alto); hoja(c, ancho / 2, alto, -math.pi / 2, alto * 0.98, ancho * 0.22, (0.62, 0.66, 0.5), nervio=False)
    c.set_line_width(0.8)
    for k in range(2500):
        x, y = R.uniform(0.25, 0.75) * ancho, R.uniform(0.02, 1) * alto
        c.set_source_rgba(0.9, 0.92, 0.85, 0.25); c.move_to(x, y); c.line_to(x + R.uniform(-3, 3), y + R.uniform(-3, 3)); c.stroke()
    guardar_png(s, nombre)

def maiz(nombre, ancho=128, alto=1024):
    s, c = lienzo(ancho, alto); x = ancho / 2
    c.move_to(x - 14, alto); c.curve_to(x - 26, alto * 0.6, x - 10, alto * 0.2, x, 0); c.curve_to(x + 10, alto * 0.2, x + 26, alto * 0.6, x + 14, alto)
    c.set_source_rgba(0.42, 0.62, 0.25, 1); c.fill(); c.set_source_rgba(0.7, 0.78, 0.45, 0.6); c.set_line_width(3); c.move_to(x, alto); c.line_to(x, 0); c.stroke()
    guardar_png(s, nombre)

# ---- cortezas (opacas, 512x1024: el alto da la vuelta a lo largo del tronco)
def ruido(w, h, escala):
    r = R.random((h // escala + 2, w // escala + 2)).astype(np.float32); return cv2.resize(r, (w, h), interpolation=cv2.INTER_CUBIC)
def normal_de(alto, fuerza):
    gx = cv2.Sobel(alto, cv2.CV_32F, 1, 0, ksize=3) * fuerza; gy = cv2.Sobel(alto, cv2.CV_32F, 0, 1, ksize=3) * fuerza
    n = np.dstack([-gx, -gy, np.ones_like(alto)]); n /= np.linalg.norm(n, axis=2, keepdims=True); return ((n * 0.5 + 0.5) * 255).astype(np.uint8)[:, :, ::-1]
def corteza(nombre, base, w=512, h=1024, tipo="surcos"):
    if tipo == "surcos":   # fisuras verticales que se cruzan
        def placas(ex, ey):
            r = cv2.resize(R.random((h // ey + 2, w // ex + 2)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC); return 1 - np.abs(r - 0.5) * 2
        alto = placas(14, 90) * 0.6 + placas(6, 40) * 0.3 + ruido(w, h, 4) * 0.1
        alto = np.clip((alto - 0.25) * 1.6, 0, 1); alto = cv2.GaussianBlur(alto, (0, 0), 0.8)
    elif tipo == "anillos":  # palma: anillos de las hojas caídas
        y = np.arange(h, dtype=np.float32)[:, None]; alto = (np.abs(np.sin(y / h * math.pi * 26)) ** 0.4) * 0.7 + ruido(w, h, 16) * 0.3; alto = np.repeat(alto[:, :1], w, 1) * 0.8 + ruido(w, h, 8) * 0.2
    elif tipo == "guadua":
        y = np.arange(h, dtype=np.float32)[:, None]; nudo = np.exp(-((y % (h / 3)) - 10) ** 2 / 30); alto = np.repeat(nudo, w, 1) + ruido(w, h, 24) * 0.15
    elif tipo == "cactus":
        x = np.arange(w, dtype=np.float32)[None, :]; alto = np.repeat(np.abs(np.sin(x / w * math.pi * 10)), h, 0) + ruido(w, h, 12) * 0.15
    else:  # frailejón: falda de hojas secas
        alto = cv2.resize(R.random((h // 20, w // 6)).astype(np.float32), (w, h), interpolation=cv2.INTER_LINEAR); alto = cv2.GaussianBlur(alto, (0, 0), 1)
    col = np.dstack([np.full((h, w), c, np.float32) for c in base[::-1]]) * (0.55 + 0.6 * alto[:, :, None]) * (0.9 + 0.2 * ruido(w, h, 64)[:, :, None])
    if tipo == "guadua": col = col * (1 - 0.35 * nudo[:, :, None] * np.ones((1, w, 1)))
    cv2.imwrite(os.path.join(OUT, nombre + ".jpg"), np.clip(col * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 90])
    cv2.imwrite(os.path.join(OUT, nombre + "_normal.png"), normal_de(alto, 4.0))

def heliconia(nombre, ancho=256, alto=512):  # inflorescencia en zigzag de brácteas rojas con punta amarilla
    s, c = lienzo(ancho, alto); x = ancho / 2; tallo(c, [(x, alto), (x, 0)], 6, (0.3, 0.45, 0.2))
    for k in range(9):
        y = alto * (0.92 - k * 0.1); lado = 1 if k % 2 == 0 else -1
        c.move_to(x, y); c.curve_to(x + lado * ancho * 0.45, y - 10, x + lado * ancho * 0.42, y - 40, x + lado * 6, y - 52); c.close_path()
        g = cairo.LinearGradient(x, y, x + lado * ancho * 0.4, y - 40); g.add_color_stop_rgba(0, 0.75, 0.08, 0.05, 1); g.add_color_stop_rgba(0.75, 0.88, 0.15, 0.08, 1); g.add_color_stop_rgba(1, 0.95, 0.8, 0.15, 1)
        c.set_source(g); c.fill()
    guardar_png(s, nombre)
def flores(nombre, tam=512):  # matorral con flores (cayena, buganvilia, flor de mayo)
    s, c = lienzo(tam, tam)
    for k in range(70): hoja(c, R.uniform(0.1, 0.9) * tam, R.uniform(0.15, 0.95) * tam, R.uniform(0, 6.28), tam * 0.08, tam * 0.03, verde(-0.05), nervio=False)
    paleta = [(0.9, 0.12, 0.3), (0.95, 0.8, 0.15), (0.85, 0.3, 0.75), (1, 1, 1), (0.95, 0.45, 0.1)]
    for k in range(45):
        cx, cy = R.uniform(0.1, 0.9) * tam, R.uniform(0.1, 0.85) * tam; col = paleta[R.integers(len(paleta))]; r = R.uniform(7, 13)
        for p in range(5):
            a = p * 2 * math.pi / 5; c.set_source_rgba(*col, 1); c.arc(cx + math.cos(a) * r * 0.7, cy + math.sin(a) * r * 0.7, r * 0.6, 0, 6.29); c.fill()
        c.set_source_rgba(0.95, 0.85, 0.2, 1); c.arc(cx, cy, r * 0.3, 0, 6.29); c.fill()
    guardar_png(s, nombre)
heliconia("heliconia_flor"); flores("flores")
ramito("hojas_ancha", 1, 0.17, 0.05); ramito("hojas_cafeto", 1, 0.12, 0.045, oscuro=0.1); hojitas("hojas_pequenas"); agujas("agujas")
fronda("fronda"); abanico("abanico"); platano("platano"); guadua_hojas("hojas_guadua"); frailejon("frailejon"); maiz("hoja_maiz")
corteza("corteza", (0.38, 0.31, 0.24)); corteza("corteza_clara", (0.62, 0.58, 0.5)); corteza("corteza_palma", (0.5, 0.45, 0.38), tipo="anillos")
corteza("corteza_cera", (0.82, 0.8, 0.74), tipo="anillos"); corteza("guadua", (0.55, 0.6, 0.25), tipo="guadua"); corteza("cactus", (0.32, 0.47, 0.27), tipo="cactus"); corteza("tronco_frailejon", (0.42, 0.36, 0.26), tipo="falda")
print("texturas de árboles listas:", len(os.listdir(OUT)))
