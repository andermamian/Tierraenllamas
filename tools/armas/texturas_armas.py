"""Texturas finas para las armas y el pasto (todo hecho por código, sin fotos):
   acero fosfatado con rayones y desgaste suave, polímero de grano fino, madera laminada con veta, y mechón de pasto.
   python texturas_armas.py <Assets/TEL/Humanos/Texturas> <Assets/TEL/Arboles/Texturas>"""
import sys, numpy as np, cv2, math, os
import cairocffi as cairo
D, P = sys.argv[1:3]; N = 1024; R = np.random.default_rng(8)
def ruido(k, kx=None):
    a = R.random((k, kx or k), np.float32); a = np.concatenate([a, a[:1]], 0); a = np.concatenate([a, a[:, :1]], 1); h, w = a.shape
    y, x = np.mgrid[0:N, 0:N].astype(np.float32); return cv2.remap(a, x / N * (w - 1), y / N * (h - 1), cv2.INTER_CUBIC)
def guardar(n, rgb, alto, fuerza):
    if rgb.ndim == 2: rgb = np.repeat(rgb[..., None], 3, 2)
    cv2.imwrite(D + '/%s_base.jpg' % n, np.clip(rgb[..., ::-1] * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
    gx = (np.roll(alto, -1, 1) - np.roll(alto, 1, 1)) * fuerza; gy = (np.roll(alto, -1, 0) - np.roll(alto, 1, 0)) * fuerza; z = 1 / np.sqrt(gx * gx + gy * gy + 1)
    cv2.imwrite(D + '/%s_normal.png' % n, np.stack([z * .5 + .5, gy * z * .5 + .5, -gx * z * .5 + .5], -1)[..., :3].__mul__(255).astype(np.uint8))
def rayones(n, largo, gris):
    s = np.zeros((N, N), np.uint8)
    for _ in range(n):
        x, y = R.integers(0, N, 2); a = R.normal(0, .35) + (math.pi / 2 if R.random() < .15 else 0); l = R.exponential(largo) + 8
        cv2.line(s, (int(x), int(y)), (int(x + math.cos(a) * l), int(y + math.sin(a) * l)), int(R.uniform(.3, 1) * gris), 1, cv2.LINE_AA)
    return s.astype(np.float32) / 255
# acero: grano fino del fosfatado, manchas de aceite muy suaves, rayones claros finos y zonas gastadas
grano = cv2.GaussianBlur(R.random((N, N), np.float32), (0, 0), .8); ray = rayones(260, 60, 200); fino = rayones(900, 25, 110); mancha = ruido(5) * .6 + ruido(11) * .4; gasto = np.clip((ruido(7) * .6 + ruido(19) * .4 - .62) * 3.2, 0, 1)
v = .80 + (grano - .5) * .10 + (mancha - .5) * .16 + gasto * .30 + ray * .35 + fino * .16
guardar('arma_metal', np.stack([v * 1.0, v * 1.0, v * 1.02], -1), grano * .16 - ray * .5 - fino * .2, .9)
# polímero: puntico fino parejo
g2 = cv2.GaussianBlur(R.random((N, N), np.float32), (0, 0), 1.0); guardar('arma_polimero', .84 + (g2 - .5) * .12 + (ruido(9) - .5) * .08 + fino * .1, g2, 1.6)
# madera laminada: vetas largas (a lo largo de U), capas de color y poros
y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N; onda = (ruido(4, 3) - .5) * .05 + (ruido(12, 4) - .5) * .015; yy = y + onda
veta = .5 + .5 * np.sin(yy * 2 * math.pi * 22 + ruido(6, 3) * 5); capa = np.floor(((yy * 9) % 9)); tono = R.random(9).astype(np.float32)[np.clip(capa, 0, 8).astype(int)]
poro = cv2.GaussianBlur((R.random((N, N), np.float32) > .986).astype(np.float32), (0, 0), sigmaX=9, sigmaY=.7); poro /= poro.max(); hebra = cv2.GaussianBlur(R.random((N, N), np.float32), (0, 0), sigmaX=30, sigmaY=.8); hebra = (hebra - hebra.mean()) / hebra.std()
m = (.62 + veta * .13 + tono * .18 + hebra * .045 - poro * .35)[..., None]; col = np.array([.47, .245, .125]) * m + np.array([.05, .012, .0]) * veta[..., None]; col *= (1 - gasto * .22)[..., None]
alto_ = veta * .10 - poro * .5 + hebra * .03; guardar('arma_madera', np.transpose(col, (1, 0, 2)), alto_.T, 1.0)   # la veta va a lo largo del arma (V de la textura)
# mechón de pasto: hojas finas curvas, verdes de varios tonos y algunas secas
W, H, S = 512, 512, 1; sup = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(sup)
for i in range(74):
    f = i / 74; x0 = W * (.5 + R.normal(0, .17)); alto = H * R.uniform(.45, .97) * (1 - abs(x0 / W - .5) * .9); inc = (x0 / W - .5) * W * R.uniform(.3, 1.1) + R.normal(0, 38); w = R.uniform(4.5, 9)
    x0 = min(max(x0, 30), W - 30); x1 = min(max(x0 + inc, 8), W - 8); mx = x0 + (x1 - x0) * .3; seca = R.random() < .16; b = .55 + .45 * f
    pc = (np.array([.60, .52, .28]) if seca else np.array([R.uniform(.26, .42), R.uniform(.50, .64), R.uniform(.16, .24)])) * b; gr = cairo.LinearGradient(0, H, 0, H - alto); gr.add_color_stop_rgba(0, *(pc * .55), 1); gr.add_color_stop_rgba(.6, *pc, 1); gr.add_color_stop_rgba(1, *np.clip(pc * 1.25, 0, 1), 1)
    c.move_to(x0 - w, H); c.curve_to(mx - w * .8, H - alto * .45, mx - w * .3, H - alto * .75, x1, H - alto); c.curve_to(mx + w * .5, H - alto * .72, mx + w * .8, H - alto * .42, x0 + w, H); c.close_path(); c.set_source(gr); c.fill()
a = np.ndarray((H, W, 4), np.uint8, bytes(sup.get_data())).astype(np.float32) / 255; al = a[..., 3]; rgb = a[..., :3] / np.maximum(al[..., None], 1e-3)
fondo = cv2.GaussianBlur(a[..., :3], (0, 0), 14) / np.maximum(cv2.GaussianBlur(al, (0, 0), 14)[..., None], 1e-3); rgb = np.where(al[..., None] > .05, rgb, np.clip(fondo, 0, 1))
cv2.imwrite(P + '/pasto.png', (np.dstack([rgb, al]) * 255).clip(0, 255).astype(np.uint8)); print('texturas listas', {n: os.path.getsize(D + '/' + n) // 1024 for n in ('arma_metal_base.jpg', 'arma_madera_base.jpg', 'arma_metal_normal.png')})
