#!/usr/bin/env python3
# Texturas del equipo táctico (generadas, sin fotos de terceros):
#   chaleco_base.jpg / chaleco_normal.png  cordura con cintas MOLLE cosidas (1 unidad de UV = 40 cm)
#   lona_base.jpg / lona_normal.png        lona de mochila y bolsillos
# Son claras y neutras: Unity las tiñe con el color de cada bando.
import sys, numpy as np, cv2
OUT = sys.argv[1] if len(sys.argv) > 1 else "Assets/TEL/Humanos/Texturas"
N = 1024; R = np.random.default_rng(5)
def ruido(escala):
    r = R.random((N // escala + 2, N // escala + 2)).astype(np.float32); return cv2.resize(r, (N, N), interpolation=cv2.INTER_CUBIC)
def tejido(paso):
    y, x = np.mgrid[0:N, 0:N].astype(np.float32)
    return (np.sin(x * 2 * np.pi / paso) * np.sin(y * 2 * np.pi / paso) * 0.5 + 0.5)
def normal_de(alto, fuerza):
    gx = cv2.Sobel(alto, cv2.CV_32F, 1, 0, ksize=3) * fuerza; gy = cv2.Sobel(alto, cv2.CV_32F, 0, 1, ksize=3) * fuerza
    n = np.dstack([-gx, -gy, np.ones_like(alto)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    return ((n * 0.5 + 0.5) * 255).astype(np.uint8)[:, :, ::-1]  # BGR para OpenCV
def guardar(nombre, color, alto, fuerza):
    c = np.clip(color * 255, 0, 255).astype(np.uint8); cv2.imwrite(f"{OUT}/{nombre}_base.jpg", cv2.cvtColor(c, cv2.COLOR_GRAY2BGR) if c.ndim == 2 else c, [cv2.IMWRITE_JPEG_QUALITY, 90])
    cv2.imwrite(f"{OUT}/{nombre}_normal.png", normal_de(alto, fuerza))
# --- chaleco: cordura + filas de cinta MOLLE (2,5 cm de cinta cada 5 cm) con costuras verticales cada 3,8 cm
px = N / 0.40                                     # píxeles por metro
y, x = np.mgrid[0:N, 0:N].astype(np.float32)
periodo, ancho = 0.05 * px, 0.025 * px
fila = ((y % periodo) < ancho).astype(np.float32); fila = cv2.GaussianBlur(fila, (0, 0), 1.2)
costura = (((x % (0.038 * px)) < 3) & ((y % periodo) < ancho)).astype(np.float32)
base = 0.80 + (tejido(4) - 0.5) * 0.06 + (ruido(64) - 0.5) * 0.08 + (ruido(8) - 0.5) * 0.04
color = base - fila * 0.07 - costura * 0.10 + (tejido(3) - 0.5) * fila * 0.05
alto = tejido(4) * 0.15 + fila * 1.0 - costura * 0.6 + ruido(16) * 0.1
guardar("chaleco", color, cv2.GaussianBlur(alto, (0, 0), 0.8), 3.0)
# --- lona: tejido más grueso, desgaste y manchas
color = 0.78 + (tejido(6) - 0.5) * 0.08 + (ruido(48) - 0.5) * 0.12 + (ruido(6) - 0.5) * 0.05
alto = tejido(6) * 0.5 + ruido(12) * 0.2
guardar("lona", color, alto, 2.0)
# --- armas: pavonado con rayones finos y desgaste, y polímero granulado
y, x = np.mgrid[0:N, 0:N].astype(np.float32)
rayas = np.zeros((N, N), np.float32)
for k in range(260):
    x0, y0 = R.integers(0, N, 2); ang = R.uniform(0, np.pi); l = R.integers(10, 90)
    cv2.line(rayas, (int(x0), int(y0)), (int(x0 + np.cos(ang) * l), int(y0 + np.sin(ang) * l)), float(R.uniform(0.3, 1.0)), 1, cv2.LINE_AA)
desgaste = np.clip((ruido(24) - 0.62) * 3, 0, 1)
color = 0.85 + (ruido(64) - 0.5) * 0.12 + rayas * 0.25 + desgaste * 0.35
guardar("arma_metal", color, cv2.GaussianBlur(ruido(4) * 0.2 - rayas * 0.6, (0, 0), 0.6), 2.0)
grano = (R.random((N, N)).astype(np.float32)); grano = cv2.GaussianBlur(grano, (0, 0), 1.1)
guardar("arma_polimero", 0.85 + (grano - 0.5) * 0.15 + (ruido(48) - 0.5) * 0.06, grano, 4.0)
print("texturas de equipo listas")
