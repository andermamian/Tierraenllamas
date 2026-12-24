# Genera las texturas de uniformes por bando a partir del avatar realista (hombre.glb):
# camuflados (pixelado del Ejército, selvático guerrillero, tigre paramilitar), telas lisas, jeans,
# botas de cuero y pantaneras, brazaletes e insignias con texto. Conserva los pliegues y sombras de la tela original.
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ORIG = sys.argv[1] if len(sys.argv) > 1 else '/tmp/hum/orig'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'Assets/TEL/Humanos/Texturas'
os.makedirs(OUT, exist_ok=True)
R = np.random.default_rng(7)
FUENTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def cargar(n): return np.asarray(Image.open(os.path.join(ORIG, n)).convert('RGBA')).astype(np.float32) / 255
def ruido(n, celda, semilla, estirar=1.0):
    g = np.random.default_rng(semilla).random((max(2, int(n / celda / estirar)), max(2, int(n / celda))))
    return np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC)).astype(np.float32) / 255
def colores(c): return np.array(c, np.float32) / 255

def selvatico(n, pal, semilla, celda=40):   # camuflado de manchas (tipo woodland)
    out = np.zeros((n, n, 3), np.float32) + colores(pal[0])
    for i, c in enumerate(pal[1:]):
        m = ruido(n, celda * (1.0 - 0.15 * i), semilla + i * 11) + ruido(n, celda / 3, semilla + 50 + i) * 0.25
        out[m > (0.62 + 0.03 * i)] = colores(c)
    return out
def pixelado(n, pal, semilla, bloque=7):     # camuflado digital (pixelado) del Ejército de Colombia
    out = np.zeros((n, n, 3), np.float32) + colores(pal[0])
    for i, c in enumerate(pal[1:]):
        g = ruido(n // bloque, 6, semilla + i * 7) + np.random.default_rng(semilla + i).random((n // bloque, n // bloque)) * 0.25
        m = np.asarray(Image.fromarray((g / g.max() * 255).astype(np.uint8)).resize((n, n), Image.NEAREST)) / 255
        out[m > (0.62 + 0.04 * i)] = colores(c)
    return out
def tigre(n, pal, semilla):                  # rayas de tigre (paramilitares)
    out = np.zeros((n, n, 3), np.float32) + colores(pal[0])
    a = ruido(n, 18, semilla, estirar=4.0); b = ruido(n, 10, semilla + 3, estirar=5.0)
    out[np.abs(a - 0.5) < 0.07] = colores(pal[1]); out[np.abs(b - 0.45) < 0.05] = colores(pal[2])
    return out
def liso(n, c, semilla, textura=0.06):
    return np.clip(colores(c)[None, None, :] * (1 + (ruido(n, 6, semilla) - 0.5) * textura * 2)[..., None], 0, 1)
def jean(n, semilla):
    base = liso(n, (58, 78, 115), semilla, 0.08); hilo = (np.sin(np.arange(n)[None, :] * 1.7 + np.arange(n)[:, None] * 1.7) * 0.04)[..., None]
    return np.clip(base + hilo, 0, 1)

def aplicar(orig, patron, oscuro=0.55, claro=1.3):
    lum = orig[..., :3] @ np.array([0.3, 0.59, 0.11], np.float32); mask = orig[..., 3] > 0.05
    media = lum[mask].mean() if mask.any() else 0.5
    sombra = np.clip(lum / max(media, 1e-3), oscuro, claro)[..., None]
    rgb = np.clip(patron * sombra, 0, 1)
    return np.concatenate([rgb, orig[..., 3:4]], -1)
def guardar(arr, nombre, jpg=True):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8), 'RGBA' if arr.shape[-1] == 4 else 'RGB')
    if jpg: im.convert('RGB').save(os.path.join(OUT, nombre + '.jpg'), quality=88)
    else: im.save(os.path.join(OUT, nombre + '.png'))
    return 'Texturas/' + nombre + ('.jpg' if jpg else '.png')

top = cargar('outfit-wedding-01-v2-m-top-D.png'); bot = cargar('outfit-wedding-01-v2-m-bottom-D.png'); pie = cargar('outfit-wedding-01-v2-m-footwear-D.png')
N = top.shape[0]

# mapas normales y de rugosidad compartidos (se copian y se arma la máscara URP: G oclusión, A suavidad)
def mascara(n_rough, nombre, suavidad_extra=0.0):
    r = np.asarray(Image.open(os.path.join(ORIG, n_rough)).convert('RGB')).astype(np.float32) / 255
    rough = r[..., 1]; m = np.zeros(r.shape[:2] + (4,), np.float32); m[..., 1] = 1; m[..., 2] = 0.5; m[..., 3] = np.clip(1 - rough + suavidad_extra, 0, 1)
    return guardar(m, nombre, False)
comun = {
    'top_n': guardar(np.asarray(Image.open(os.path.join(ORIG, 'outfit-wedding-02-v2-m-top-N.png')).convert('RGB')) / 255.0, 'top_normal', False),
    'bot_n': guardar(np.asarray(Image.open(os.path.join(ORIG, 'outfit-wedding-02-v2-m-bottom-N.png')).convert('RGB')) / 255.0, 'bot_normal', False),
    'pie_n': guardar(np.asarray(Image.open(os.path.join(ORIG, 'outfit-wedding-02-v2-m-footwear-N.png')).convert('RGB')) / 255.0, 'pie_normal', False),
    'top_m': mascara('outfit-wedding-02-v2-m-top-M-outfit-wedding-02-v2-m-top-R.png', 'top_mascara'),
    'bot_m': mascara('outfit-wedding-02-v2-m-bottom-M-outfit-wedding-02-v2-m-bottom-R.png', 'bot_mascara'),
    'pie_m': mascara('outfit-wedding-02-v2-m-footwear-R.png', 'pie_mascara'),
    'pie_m_caucho': mascara('outfit-wedding-02-v2-m-footwear-R.png', 'pie_mascara_caucho', 0.45),
    'piel': guardar(cargar('baseColor.001.png'), 'piel'),
    'piel_n': guardar(np.asarray(Image.open(os.path.join(ORIG, 'body-athletic-m-N.png')).convert('RGB')) / 255.0, 'cuerpo_normal', False),
    'barba_n': guardar(np.asarray(Image.open(os.path.join(ORIG, 'beard-26-N.png')).convert('RGB')) / 255.0, 'barba_normal', False),
    'dientes': guardar(cargar('Wolf3D_Teeth.png'), 'dientes'), 'ojo': guardar(cargar('baseColor.png'), 'ojo'),
}

# ---- brazaletes, parches y chalecos con texto
def texto(img, t, xy, tam, color, centro=True):
    d = ImageDraw.Draw(img); f = ImageFont.truetype(FUENTE, tam)
    bb = d.textbbox((0, 0), t, font=f); w, h = bb[2] - bb[0], bb[3] - bb[1]
    x, y = (xy[0] - w / 2, xy[1] - h / 2 - bb[1]) if centro else xy
    d.text((x, y), t, font=f, fill=color)
def brazalete(nombre, franjas, t, color_texto):
    img = Image.new('RGB', (512, 128)); d = ImageDraw.Draw(img); h = 128 / len(franjas)
    for i, c in enumerate(franjas): d.rectangle([0, i * h, 512, (i + 1) * h], fill=c)
    for cx in (128, 384): texto(img, t, (cx, 64), 50 if len(t) < 6 else 40, color_texto)
    img = img.filter(ImageFilter.GaussianBlur(0.6)); img.save(os.path.join(OUT, nombre + '.png')); return 'Texturas/' + nombre + '.png'
def chaleco(nombre, fondo, t, color_texto, reflectivo=False, ruido_tela=0.08):
    arr = liso(512, fondo, 99, ruido_tela); img = Image.fromarray((arr * 255).astype(np.uint8)); d = ImageDraw.Draw(img)
    if reflectivo:
        for y in (300, 360): d.rectangle([0, y, 512, y + 22], fill=(200, 200, 200))
    for cx in (0, 256, 512): texto(img, t, (cx, 190), 58 if len(t) < 6 else 46, color_texto)
    img.save(os.path.join(OUT, nombre + '.png')); return 'Texturas/' + nombre + '.png'
def parche_bandera(nombre, t):
    img = Image.new('RGB', (256, 192), (60, 70, 40)); d = ImageDraw.Draw(img)
    d.rectangle([28, 20, 228, 70], fill=(252, 209, 22)); d.rectangle([28, 70, 228, 95], fill=(0, 56, 147)); d.rectangle([28, 95, 228, 120], fill=(206, 17, 38))
    texto(img, t, (128, 158), 30, (230, 225, 200)); img.save(os.path.join(OUT, nombre + '.png')); return 'Texturas/' + nombre + '.png'

def camo_tex(nombre, arr): return guardar(arr, nombre)

VARIANTES = {}
def variante(id_, nombre, top_pat, bot_pat, botas, accesorios, barba, camiseta=(86, 94, 62)):
    t = guardar(aplicar(top, top_pat, 0.78, 1.15), id_ + '_superior'); b = guardar(aplicar(bot, bot_pat, 0.7, 1.2), id_ + '_inferior')
    color_bota = {'cuero': (38, 30, 24), 'caucho': (18, 18, 18), 'tenis': (215, 215, 210), 'cafe': (78, 58, 38)}[botas]
    p = guardar(aplicar(pie, liso(N, color_bota, 5, 0.04), 0.5, 1.6), id_ + '_botas')
    VARIANTES[id_] = {'nombre': nombre, 'barba': barba, 'materiales': {
        'Wolf3D_Outfit_Top': {'color': t, 'normal': comun['top_n'], 'mascara': comun['top_m']},
        'Wolf3D_Outfit_Bottom': {'color': b, 'normal': comun['bot_n'], 'mascara': comun['bot_m']},
        'Wolf3D_Outfit_Footwear': {'color': p, 'normal': comun['pie_n'], 'mascara': comun['pie_m_caucho'] if botas == 'caucho' else comun['pie_m']}},
        'accesorios': dict(accesorios, acc_camiseta=accesorios.get('acc_camiseta', {'tinte': camiseta}))}

ejer = pixelado(N, [(84, 92, 58), (118, 104, 70), (44, 46, 34), (150, 140, 104)], 11)
farc = selvatico(N, [(70, 84, 46), (96, 74, 46), (34, 34, 28), (112, 116, 74)], 21)
eln = selvatico(N, [(88, 92, 60), (62, 52, 38), (30, 30, 26), (122, 118, 82)], 31, 34)
auc = tigre(N, [(96, 104, 62), (32, 32, 26), (100, 82, 52)], 41)
camo_ej = camo_tex('camo_ejercito', ejer[:512, :512]); camo_farc = camo_tex('camo_farc', farc[:512, :512]); camo_eln = camo_tex('camo_eln', eln[:512, :512]); camo_auc = camo_tex('camo_auc', auc[:512, :512])
olivo = (88, 96, 62)

def letrero(nombre, t, fondo, color_texto, aguila=False):
    img = Image.new('RGB', (512, 160), fondo); d = ImageDraw.Draw(img)
    for k in range(0, 512, 9): d.point([(k, 6), (k, 153)], fill=tuple(max(0, c - 40) for c in fondo))  # costura
    if aguila:  # silueta sencilla de un águila en vuelo
        cx, cy = 80, 80; d.polygon([(cx - 60, cy - 10), (cx - 10, cy + 5), (cx, cy - 25), (cx + 10, cy + 5), (cx + 60, cy - 10), (cx + 15, cy + 25), (cx, cy + 50), (cx - 15, cy + 25)], fill=color_texto)
        texto(img, t, (320, 80), 70, color_texto)
    else: texto(img, t, (256, 80), 64 if len(t) < 10 else 42, color_texto)
    img = img.filter(ImageFilter.GaussianBlur(0.5)); img.save(os.path.join(OUT, nombre + '.png')); return 'Texturas/' + nombre + '.png'
def pelo_tex():
    n = 512; base = liso(n, (34, 26, 20), 21, 0.25); y, x = np.mgrid[0:n, 0:n]
    hebras = (np.sin(x * 0.9 + ruido(n, 20, 22) * 30) * 0.5 + 0.5)[..., None] * 0.18
    return guardar(np.clip(base * (0.85 + hebras), 0, 1), 'pelo')
pelo = {'color': pelo_tex()}
camo_wood = camo_tex('camo_woodland', selvatico(N, [(98, 98, 66), (60, 76, 44), (36, 32, 26), (118, 96, 64)], 61)[:512, :512])
oliva_oscuro = (40, 44, 36)
def dos(n, v): return {n + '_i': v, n + '_d': v}

variante('Ejercito', 'Soldado del Ejército Nacional', ejer, ejer, 'cuero', dict({
    'acc_pelo': pelo, 'acc_casco_tactico': {'color': camo_ej}, 'acc_gafas_casco': {'tinte': (22, 24, 22)},
    'acc_chaleco': {'tinte': (96, 100, 70)}, 'acc_letrero': {'color': letrero('letrero_ejercito', 'EJÉRCITO', (150, 136, 100), (40, 34, 24))},
    'acc_portacargador': {'tinte': (92, 96, 66)}, 'acc_radio': {'tinte': (28, 28, 28)}, 'acc_cinturon': {'tinte': (80, 84, 58)},
    'acc_guantes': {'tinte': (70, 72, 54)}, 'acc_parche': {'color': parche_bandera('parche_ejercito', 'EJÉRCITO')}}, **dos('acc_rodilleras', {'color': camo_ej})), False)
variante('Policia', 'Policía Nacional', liso(N, (74, 92, 58), 3), liso(N, (74, 92, 58), 4), 'cuero', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (66, 82, 52)}, 'acc_chaleco': {'color': chaleco('chaleco_policia', (176, 214, 40), 'POLICÍA', (25, 40, 20), True)},
    'acc_radio': {'tinte': (25, 25, 25)}, 'acc_cinturon': {'tinte': (28, 28, 28)}, 'acc_pistolera': {'tinte': (24, 24, 24)},
    'acc_parche': {'color': parche_bandera('parche_policia', 'POLICÍA')}}, False)
variante('GOES', 'GOES - Grupo de Operaciones Especiales de la Policía', liso(N, oliva_oscuro, 5, 0.1), liso(N, oliva_oscuro, 6, 0.1), 'cuero', dict({
    'acc_casco_goes': {'tinte': (58, 62, 48)}, 'acc_pasamontanas': {'tinte': (44, 48, 38)}, 'acc_gafas': {'tinte': (18, 18, 20)},
    'acc_chaleco': {'tinte': (34, 36, 32)}, 'acc_letrero': {'color': letrero('letrero_goes', 'POLICÍA GOES', (60, 66, 44), (220, 205, 120))},
    'acc_portacargador': {'tinte': (34, 36, 32)}, 'acc_radio': {'tinte': (20, 20, 20)}, 'acc_cinturon': {'tinte': (30, 32, 28)},
    'acc_guantes': {'tinte': (30, 32, 28)}, 'acc_pistolera': {'tinte': (24, 24, 24)}, 'acc_parche': {'color': parche_bandera('parche_goes', 'GOES')}},
    **dos('acc_rodilleras', {'tinte': (40, 44, 36)})), False, (30, 32, 28))
variante('FuerzaAerea', 'Fuerza Aeroespacial Colombiana (piloto)', liso(N, (98, 106, 80), 7), liso(N, (98, 106, 80), 8), 'cafe', {
    'acc_casco_piloto': {'tinte': (92, 100, 74)}, 'acc_visera_piloto': {'tinte': (16, 16, 18)}, 'acc_chaleco': {'tinte': (96, 102, 74)},
    'acc_arnes': {'tinte': (70, 72, 58)}, 'acc_cinturon': {'tinte': (70, 72, 58)}, 'acc_guantes': {'tinte': (60, 56, 44)}, 'acc_radio': {'tinte': (30, 30, 30)},
    'acc_parche': {'color': parche_bandera('parche_fac', 'FUERZA AÉREA')}}, False, (80, 86, 66))
variante('FARC', 'Guerrillero de las FARC-EP', farc, farc, 'caucho', {
    'acc_pelo': pelo, 'acc_boonie': {'color': camo_farc}, 'acc_brazalete': {'color': brazalete('brazalete_farc', [(252, 209, 22), (0, 56, 147), (206, 17, 38)], 'FARC-EP', (255, 255, 255))},
    'acc_portacargador': {'tinte': (84, 86, 58)}, 'acc_equipo': {'tinte': (92, 90, 62)}, 'acc_cobija': {'tinte': (30, 32, 30)},
    'acc_botas_caucho': {'tinte': (22, 22, 22)}, 'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, True, (52, 56, 40))
variante('ELN', 'Guerrillero del ELN', eln, eln, 'caucho', {
    'acc_pelo': pelo, 'acc_panoleta': {'color': brazalete('panoleta_eln', [(170, 20, 22), (20, 20, 20)], 'ELN', (255, 255, 255))},
    'acc_brazalete': {'color': brazalete('brazalete_eln', [(170, 20, 22), (20, 20, 20)], 'ELN', (255, 255, 255))},
    'acc_portacargador': {'tinte': (80, 82, 56)}, 'acc_equipo': {'tinte': (86, 84, 58)}, 'acc_cobija': {'tinte': (28, 28, 28)},
    'acc_botas_caucho': {'tinte': (22, 22, 22)}, 'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, False, (60, 62, 44))
variante('EPL', 'Guerrillero del EPL', liso(N, olivo, 9, 0.12), farc, 'caucho', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (70, 78, 50)}, 'acc_brazalete': {'color': brazalete('brazalete_epl', [(190, 24, 24)], 'EPL', (255, 255, 255))},
    'acc_chaleco': {'tinte': (34, 34, 34)}, 'acc_letrero': {'color': letrero('letrero_epl', 'EPL ★', (30, 30, 30), (235, 235, 235))},
    'acc_equipo': {'tinte': (92, 90, 62)}, 'acc_cobija': {'tinte': (30, 30, 30)}, 'acc_botas_caucho': {'tinte': (22, 22, 22)},
    'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, False)
variante('AUC', 'Paramilitar de las AUC', liso(N, (34, 34, 34), 11, 0.1), selvatico(N, [(98, 98, 66), (60, 76, 44), (36, 32, 26), (118, 96, 64)], 61), 'cuero', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (30, 30, 30)}, 'acc_brazalete': {'color': brazalete('brazalete_auc', [(64, 72, 44)], 'AUC', (240, 240, 240))},
    'acc_chaleco': {'tinte': (120, 112, 84)}, 'acc_letrero': {'color': letrero('letrero_auc', 'AUC', (96, 90, 64), (35, 32, 24), aguila=True)},
    'acc_portacargador': {'tinte': (110, 104, 78)}, 'acc_radio': {'tinte': (25, 25, 25)}, 'acc_machete': {'tinte': (100, 66, 40)},
    'acc_cinturon': {'tinte': (60, 50, 36)}}, True, (34, 34, 34))
variante('Sicario', 'Sicario del Cartel del Norte', liso(N, (30, 36, 54), 12, 0.1), liso(N, (44, 46, 52), 13, 0.12), 'tenis', {
    'acc_pelo': pelo, 'acc_chaleco': {'tinte': (86, 90, 62)}, 'acc_letrero': {'color': letrero('letrero_cartel', 'CARTEL DEL NORTE', (74, 78, 54), (210, 200, 160))},
    'acc_portacargador': {'tinte': (86, 90, 62)}, 'acc_panoleta': {'tinte': (60, 60, 64)}, 'acc_guantes': {'tinte': (26, 26, 26)},
    'acc_pistolera': {'tinte': (60, 40, 26)}}, False, (40, 42, 46))
variante('Civil', 'Campesino', liso(N, (215, 210, 195), 14, 0.08), liso(N, (104, 88, 66), 15), 'caucho', {'acc_pelo': pelo, 'acc_sombrero': {'tinte': (206, 186, 136)}}, True, (200, 195, 180))

piel = np.asarray(Image.open(os.path.join(ORIG, 'baseColor.001.png')).convert('RGB')).astype(np.float32)[600:700, 400:600].reshape(-1, 3).mean(0)
comun['piel_color'] = [round(float(x) / 255, 3) for x in piel]
json.dump({'nota': 'Generado por tools/humanos/texturas.py', 'comun': comun, 'variantes': VARIANTES}, open(os.path.join(os.path.dirname(OUT.rstrip('/')), 'humanos.json'), 'w'), ensure_ascii=False, indent=1)
print('listo', len(VARIANTES))
