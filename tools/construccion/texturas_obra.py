"""Texturas de casas y campamentos hechas por código (claras y neutras: el juego las tiñe con el color de cada pieza).
Cada una se repite sin costuras y trae su relieve.   python texturas_obra.py <Assets/TEL/Construccion>"""
import sys, math, numpy as np, cv2
O = sys.argv[1]; N = 1024; R = np.random.default_rng(21); y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N; TAU = 2 * math.pi
def ruido(ky, kx=None):
    kx = kx or ky; a = R.random((ky, kx), np.float32); a = np.pad(a, ((1, 2), (1, 2)), mode='wrap'); return cv2.remap(a, x * kx + 1, y * ky + 1, cv2.INTER_CUBIC)
def fbm(k, o=4): return sum(ruido(k * 2 ** i) * .5 ** i for i in range(o)) / sum(.5 ** i for i in range(o))
def g(a, s, sy=None):
    p = 128; return cv2.GaussianBlur(np.pad(a.astype(np.float32), p, mode='wrap'), (0, 0), s, sigmaY=sy or s)[p:-p, p:-p]
def norm(a): return (a - a.min()) / (a.max() - a.min() + 1e-6)
def guardar(n, c, alto, fuerza, tam=1024):
    if c.ndim == 2: c = np.repeat(c[..., None], 3, 2)
    cv2.imwrite(f'{O}/{n}.jpg', cv2.resize(np.clip(c[..., ::-1] * 255, 0, 255).astype(np.uint8), (tam, tam), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 90])
    gx = (np.roll(alto, -1, 1) - np.roll(alto, 1, 1)) * fuerza; gy = (np.roll(alto, -1, 0) - np.roll(alto, 1, 0)) * fuerza; z = 1 / np.sqrt(gx ** 2 + gy ** 2 + 1); m = np.stack([z * .5 + .5, gy * z * .5 + .5, -gx * z * .5 + .5], -1)
    cv2.imwrite(f'{O}/{n}_normal.png', cv2.resize((m * 255).astype(np.uint8), (512, 512), interpolation=cv2.INTER_AREA))
def curvas(n, largo, ancho, dirh, var, pas=14):
    """hebras alargadas (paja, fibras): devuelve tono y altura; se dibujan dando la vuelta a los bordes"""
    t = np.zeros((N, N), np.float32); a = np.zeros((N, N), np.float32)
    for i in range(n):
        px, py = R.random(2) * N; an = dirh + R.normal(0, var); L = largo * R.uniform(.6, 1.3); w = max(1, int(ancho * R.uniform(.6, 1.5))); to = R.uniform(.35, 1); cu = R.normal(0, .25); pts = [(px + math.cos(an + cu * s / pas) * L * s / pas, py + math.sin(an + cu * s / pas) * L * s / pas) for s in range(pas + 1)]
        for dx in (-N, 0, N):
            for dy in (-N, 0, N):
                q = np.array([(u + dx, v + dy) for u, v in pts]); 
                if q[:, 0].max() < 0 or q[:, 0].min() > N or q[:, 1].max() < 0 or q[:, 1].min() > N: continue
                q = q.astype(np.int32).reshape(-1, 1, 2); cv2.polylines(t, [q], False, to * .55, w + 2, cv2.LINE_AA); cv2.polylines(t, [q], False, to, w, cv2.LINE_AA); cv2.polylines(a, [q], False, .25 + .75 * i / n, w, cv2.LINE_AA)
    return t, a
# palma seca: hojas largas que caen (V de la textura = hacia abajo del techo), oscuras entre hoja y hoja
t, a = curvas(2600, 330, 5, math.pi / 2, .10); m = fbm(5); guardar('palma', np.stack([(.42 + t * .62) * (0.82 + m * .3), (.40 + t * .57) * (.82 + m * .3), (.36 + t * .46) * (.84 + m * .24)], -1), g(a, .8), 2.4)
# yute: tejido grueso con hilos disparejos y mugre
P = 64; hx = np.sin(x * TAU * P); hy = np.sin(y * TAU * P); tr = np.where(np.sin(x * TAU * P / 2) * np.sin(y * TAU * P / 2) > 0, np.abs(hx) ** .5, np.abs(hy) ** .5); hil = ruido(P * 2, 6) * .5 + ruido(6, P * 2) * .5; m = fbm(4); guardar('yute', (.56 + tr * .26 + (hil - .5) * .35) * (.74 + m * .45), tr * .5 + hil * .3, 1.8)
# lona de carpa: tejido fino, arrugas suaves, costuras y manchas de lluvia
f = np.abs(np.sin(x * TAU * 128)) * .5 + np.abs(np.sin(y * TAU * 128)) * .5; ar = g(np.abs(fbm(4) - .5) * 2, 3); ar2 = np.abs(fbm(9, 3) - .5) * 2; cos = np.exp(-((np.abs(y - .5) - 0) / .004) ** 2); m = fbm(3); guardar('lona', (.80 + (f - .5) * .10 + (m - .5) * .30 - cos * .25) * (.9 + ar * .16), ar * 7 + ar2 * 2.5 + f * .06 - cos * .6, 2.6)
# plástico: pliegues filudos y polvo
p1 = 1 - np.abs(fbm(5, 4) - .5) * 5; p2 = 1 - np.abs(fbm(11, 3) - .5) * 5; pl = np.clip(p1, 0, 1) ** 2 + np.clip(p2, 0, 1) ** 2 * .4; po = fbm(6); guardar('plastico', .72 + np.clip(po - .45, 0, 1) * .8 + pl * .10, g(pl, 1.6) * 3.4, 2.4)
# guadua: cañas verticales con nudos y vetas
K = 10; u = x * K; ca = np.floor(u).astype(int) % K; r = u % 1 - .5; bulto = np.sqrt(np.clip(1 - (r * 2) ** 2, 0, 1)); des = R.random(K).astype(np.float32)[ca]; to = R.random(K).astype(np.float32)[ca]; ny = (y * 3 + des) % 1; nudo = np.exp(-((ny - .5) / .012) ** 2); anil = np.exp(-((ny - .53) / .02) ** 2); ve = g(R.random((N, N)), 1.0, 26); ve = norm(ve)
guardar('guadua', (.62 + to * .24 + (ve - .5) * .22 + anil * .14 - nudo * .34) * (.42 + bulto * .62), bulto * 9 + nudo * 1.5 + ve * .2, 1.1)
# tierra pisada: terrones, piedritas y huellas de humedad
c = fbm(6, 6); pi = g((R.random((N, N)) > .9993).astype(np.float32), 3.2); pi = pi / pi.max(); h = fbm(3); gr = fbm(40, 3); guardar('tierra', (.58 + (c - .5) * .55 + pi * .22 + (gr - .5) * .25) * (.8 + h * .35), c * 2.4 + pi * 1.8 + gr * .9, 2.2)
# revoque: pared pintada a mano, con chorreaduras, grietas finas y desconchados
b = fbm(10, 5); br = norm(g(R.random((N, N)), 9, 1.6)); gri = np.clip(1 - np.abs(fbm(5, 5) - .5) * 60, 0, 1) * (fbm(3) > .52); de = np.clip((fbm(7, 5) - .675) * 16, 0, 1); ch = norm(g(R.random((N, N)), 2.2, 60)); hu = fbm(2, 3); guardar('revoque', (.88 + (b - .5) * .14 + (br - .5) * .07 - gri * .3 - np.clip(ch - .56, 0, 1) * .55) * (.86 + hu * .22) * (1 - de * .26), b * .9 + br * .5 - gri * 1.1 - de * 1.3, 1.7)
# tabla: vetas a lo largo de V, uniones entre tablas, clavos
T = 6; ta = np.floor(x * T).astype(int); bo = np.abs((x * T) % 1 - .5) * 2; un = np.clip((bo - .955) * 26, 0, 1); to = R.random(T).astype(np.float32)[ta]; on = (ruido(3, 12) - .5) * .5 + to * 3; v = .5 + .5 * np.sin((x * 46 + on + ruido(4, 6) * 1.6) * TAU); hb = norm(g(R.random((N, N)), .8, 34)); guardar('tabla', (.62 + to * .2 + v * .1 + (hb - .5) * .34) * (1 - un * .75), v * .25 + hb * .7 - un * 3, 1.7)
# metal pintado: piel de pintura, óxido en puntos y rayones
ox = np.clip((fbm(9, 5) - .665) * 9, 0, 1); pin = fbm(60, 2); base = .84 + (pin - .5) * .06 + (fbm(4) - .5) * .14; guardar('metal', np.stack([base * (1 - ox * .45), base * (1 - ox * .66), base * (1 - ox * .78)], -1), pin * .25 - ox * .8, 1.2)
# baldosa: cuadros de cemento con junta, desgaste y tonos distintos
Q = 4; cx, cy = np.floor(x * Q).astype(int), np.floor(y * Q).astype(int); bo = np.maximum(np.abs((x * Q) % 1 - .5), np.abs((y * Q) % 1 - .5)) * 2; ju = np.clip((bo - .965) * 45, 0, 1); to = R.random((Q, Q)).astype(np.float32)[cy, cx]; m = fbm(8, 5); guardar('baldosa', (.80 + to * .13 + (m - .5) * .24) * (1 - ju * .5), m * .3 - ju * 2.2, 1.6)
print('texturas de obra listas')
