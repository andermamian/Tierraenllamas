# Genera las texturas de uniformes por bando sobre los mapas horneados del cuerpo nuevo (construir_humanos.py + pintar.py):
# camuflados (pixelado del Ejército, selvático guerrillero, tigre paramilitar), telas lisas, jeans,
# botas de cuero y pantaneras, brazaletes e insignias con texto. Conserva los pliegues y sombras de la tela original.
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HORNO = sys.argv[1] if len(sys.argv) > 1 else '/tmp/hg'   # carpeta de construir_humanos.py
OUT = sys.argv[2] if len(sys.argv) > 2 else 'Assets/TEL/Humanos/Texturas'
os.makedirs(OUT, exist_ok=True)
R = np.random.default_rng(7)
FUENTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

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

N = 1024
import runpy
_a = sys.argv; sys.argv = ['pintar.py', HORNO, OUT]; K = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pintar.py')); sys.argv = _a
g3 = K['guardar']; TE = K['TE']
comun = {
    'top_n': g3(TE['sup']['n'] * .5 + .5, 'top_normal.png'), 'bot_n': g3(TE['inf']['n'] * .5 + .5, 'bot_normal.png'), 'pie_n': g3(K['bota_n']() * .5 + .5, 'pie_normal.png'),
    'top_m': g3(K['mascara'](TE['sup']['ao'], .10), 'top_mascara.png'), 'bot_m': g3(K['mascara'](TE['inf']['ao'], .10), 'bot_mascara.png'),
    'pie_m': g3(K['mascara'](K['BA'], .42), 'pie_mascara.png'), 'pie_m_caucho': g3(K['mascara'](K['BA'], .70), 'pie_mascara_caucho.png'),
    'manos': K['manos'](), 'ojo': K['ojo'](), 'cara_n': g3(K['cara_normal']() * .5 + .5, 'cara_normal.png'),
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
    lim = .12 if id_ in ('Policia', 'GOES', 'FuerzaAerea', 'Sicario') else .5 if id_ in ('FARC', 'ELN', 'EPL', 'AUC') else .35   # barro y polvo
    t = g3(K['tela']('sup', top_pat, lim), id_ + '_superior.jpg'); b = g3(K['tela']('inf', bot_pat, lim), id_ + '_inferior.jpg'); p = g3(K['bota'](botas), id_ + '_botas.jpg')
    VARIANTES[id_] = {'nombre': nombre, 'barba': barba, 'materiales': {
        'Wolf3D_Outfit_Top': {'color': t, 'normal': comun['top_n'], 'mascara': comun['top_m']},
        'Wolf3D_Outfit_Bottom': {'color': b, 'normal': comun['bot_n'], 'mascara': comun['bot_m']},
        'Wolf3D_Outfit_Footwear': {'color': p, 'normal': comun['pie_n'], 'mascara': comun['pie_m_caucho'] if botas == 'caucho' else comun['pie_m']}},
        'accesorios': dict(accesorios, acc_camiseta=accesorios.get('acc_camiseta', {'tinte': camiseta}))}

ejer = pixelado(N, [(84, 92, 58), (118, 104, 70), (44, 46, 34), (150, 140, 104)], 11)
farc = selvatico(N, [(70, 84, 46), (96, 74, 46), (34, 34, 28), (112, 116, 74)], 21)
eln = selvatico(N, [(88, 92, 60), (62, 52, 38), (30, 30, 26), (122, 118, 82)], 31, 34)
auc = tigre(N, [(96, 104, 62), (32, 32, 26), (100, 82, 52)], 41)
# los mismos camuflados, en el espacio del cuerpo, para los uniformes
ejer3 = K['pixel']([(92, 98, 64), (120, 107, 74), (50, 52, 40), (150, 141, 108)], 11); farc3 = K['manchas']([(80, 92, 54), (98, 77, 50), (38, 38, 32), (118, 120, 80)], 21)
eln3 = K['manchas']([(98, 100, 68), (70, 59, 43), (36, 36, 31), (130, 126, 90)], 31, .062); wood3 = K['manchas']([(104, 103, 72), (66, 82, 50), (42, 38, 31), (124, 102, 70)], 61, .09); l3 = K['liso']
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

variante('Ejercito', 'Soldado del Ejército Nacional', ejer3, ejer3, 'cuero', dict({
    'acc_pelo': pelo, 'acc_casco_tactico': {'color': camo_ej}, 'acc_gafas_casco': {'tinte': (22, 24, 22)},
    'acc_chaleco': {'tinte': (96, 100, 70)}, 'acc_letrero': {'color': letrero('letrero_ejercito', 'EJÉRCITO', (150, 136, 100), (40, 34, 24))},
    'acc_portacargador': {'tinte': (92, 96, 66)}, 'acc_radio': {'tinte': (28, 28, 28)}, 'acc_cinturon': {'tinte': (80, 84, 58)},
    'acc_guantes': {'tinte': (70, 72, 54)}, 'acc_parche': {'color': parche_bandera('parche_ejercito', 'EJÉRCITO')}}, **dos('acc_rodilleras', {'color': camo_ej})), False)
variante('Policia', 'Policía Nacional', l3((74, 92, 58)), l3((74, 92, 58)), 'cuero', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (66, 82, 52)}, 'acc_chaleco': {'color': chaleco('chaleco_policia', (176, 214, 40), 'POLICÍA', (25, 40, 20), True)},
    'acc_radio': {'tinte': (25, 25, 25)}, 'acc_cinturon': {'tinte': (28, 28, 28)}, 'acc_pistolera': {'tinte': (24, 24, 24)},
    'acc_parche': {'color': parche_bandera('parche_policia', 'POLICÍA')}}, False)
variante('GOES', 'GOES - Grupo de Operaciones Especiales de la Policía', l3(oliva_oscuro), l3(oliva_oscuro), 'cuero', dict({
    'acc_casco_goes': {'tinte': (58, 62, 48)}, 'acc_pasamontanas': {'tinte': (44, 48, 38)}, 'acc_gafas': {'tinte': (18, 18, 20)},
    'acc_chaleco': {'tinte': (34, 36, 32)}, 'acc_letrero': {'color': letrero('letrero_goes', 'POLICÍA GOES', (60, 66, 44), (220, 205, 120))},
    'acc_portacargador': {'tinte': (34, 36, 32)}, 'acc_radio': {'tinte': (20, 20, 20)}, 'acc_cinturon': {'tinte': (30, 32, 28)},
    'acc_guantes': {'tinte': (30, 32, 28)}, 'acc_pistolera': {'tinte': (24, 24, 24)}, 'acc_parche': {'color': parche_bandera('parche_goes', 'GOES')}},
    **dos('acc_rodilleras', {'tinte': (40, 44, 36)})), False, (30, 32, 28))
variante('FuerzaAerea', 'Fuerza Aeroespacial Colombiana (piloto)', l3((98, 106, 80)), l3((98, 106, 80)), 'cafe', {
    'acc_casco_piloto': {'tinte': (92, 100, 74)}, 'acc_visera_piloto': {'tinte': (16, 16, 18)}, 'acc_chaleco': {'tinte': (96, 102, 74)},
    'acc_arnes': {'tinte': (70, 72, 58)}, 'acc_cinturon': {'tinte': (70, 72, 58)}, 'acc_guantes': {'tinte': (60, 56, 44)}, 'acc_radio': {'tinte': (30, 30, 30)},
    'acc_parche': {'color': parche_bandera('parche_fac', 'FUERZA AÉREA')}}, False, (80, 86, 66))
variante('FARC', 'Guerrillero de las FARC-EP', farc3, farc3, 'caucho', {
    'acc_pelo': pelo, 'acc_boonie': {'color': camo_farc}, 'acc_brazalete': {'color': brazalete('brazalete_farc', [(252, 209, 22), (0, 56, 147), (206, 17, 38)], 'FARC-EP', (255, 255, 255))},
    'acc_portacargador': {'tinte': (84, 86, 58)}, 'acc_equipo': {'tinte': (92, 90, 62)}, 'acc_cobija': {'tinte': (30, 32, 30)},
    'acc_botas_caucho': {'tinte': (22, 22, 22)}, 'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, True, (52, 56, 40))
variante('ELN', 'Guerrillero del ELN', eln3, eln3, 'caucho', {
    'acc_pelo': pelo, 'acc_panoleta': {'color': brazalete('panoleta_eln', [(170, 20, 22), (20, 20, 20)], 'ELN', (255, 255, 255))},
    'acc_brazalete': {'color': brazalete('brazalete_eln', [(170, 20, 22), (20, 20, 20)], 'ELN', (255, 255, 255))},
    'acc_portacargador': {'tinte': (80, 82, 56)}, 'acc_equipo': {'tinte': (86, 84, 58)}, 'acc_cobija': {'tinte': (28, 28, 28)},
    'acc_botas_caucho': {'tinte': (22, 22, 22)}, 'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, False, (60, 62, 44))
variante('EPL', 'Guerrillero del EPL', l3((96, 104, 68)), farc3, 'caucho', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (70, 78, 50)}, 'acc_brazalete': {'color': brazalete('brazalete_epl', [(190, 24, 24)], 'EPL', (255, 255, 255))},
    'acc_chaleco': {'tinte': (34, 34, 34)}, 'acc_letrero': {'color': letrero('letrero_epl', 'EPL ★', (30, 30, 30), (235, 235, 235))},
    'acc_equipo': {'tinte': (92, 90, 62)}, 'acc_cobija': {'tinte': (30, 30, 30)}, 'acc_botas_caucho': {'tinte': (22, 22, 22)},
    'acc_machete': {'tinte': (110, 70, 40)}, 'acc_cinturon': {'tinte': (70, 72, 50)}}, False)
variante('AUC', 'Paramilitar de las AUC', l3((44, 44, 45)), wood3, 'cuero', {
    'acc_pelo': pelo, 'acc_gorra': {'tinte': (30, 30, 30)}, 'acc_brazalete': {'color': brazalete('brazalete_auc', [(64, 72, 44)], 'AUC', (240, 240, 240))},
    'acc_chaleco': {'tinte': (120, 112, 84)}, 'acc_letrero': {'color': letrero('letrero_auc', 'AUC', (96, 90, 64), (35, 32, 24), aguila=True)},
    'acc_portacargador': {'tinte': (110, 104, 78)}, 'acc_radio': {'tinte': (25, 25, 25)}, 'acc_machete': {'tinte': (100, 66, 40)},
    'acc_cinturon': {'tinte': (60, 50, 36)}}, True, (34, 34, 34))
variante('Sicario', 'Sicario del Cartel del Norte', l3((30, 36, 54)), K['jean']((52, 62, 84)), 'tenis', {
    'acc_pelo': pelo, 'acc_chaleco': {'tinte': (86, 90, 62)}, 'acc_letrero': {'color': letrero('letrero_cartel', 'CARTEL DEL NORTE', (74, 78, 54), (210, 200, 160))},
    'acc_portacargador': {'tinte': (86, 90, 62)}, 'acc_panoleta': {'tinte': (60, 60, 64)}, 'acc_guantes': {'tinte': (26, 26, 26)},
    'acc_pistolera': {'tinte': (60, 40, 26)}}, False, (40, 42, 46))
variante('Civil', 'Campesino', l3((215, 210, 195)), l3((104, 88, 66)), 'caucho', {'acc_pelo': pelo, 'acc_sombrero': {'tinte': (206, 186, 136)}}, True, (200, 195, 180))

# seis caras de hombre y seis de mujer: (cejas: grosor, altura, arco) y rasgos pintados; la forma cambia además con las formas de la cabeza
ca = K['cara']
ca('cara_h0.jpg', False, (.0042,), barba=.75); ca('cara_h1.jpg', False, (.0045, -.001), barba=.35, bigote=1); ca('cara_h2.jpg', False, (.0036, .0005), barba=.12, rapado=.95)
ca('cara_h3.jpg', False, (.0048, -.0012, .7), barba=1.35, bigote=.75, candado=.6); ca('cara_h4.jpg', False, (.0044, 0, .6), barba=.5, candado=1, cicatriz=True); ca('cara_h5.jpg', False, (.0044, -.0015, .8), barba=.7, bigote=.6, cano=1, edad=1)
ca('cara_m0.jpg', True, (.0030, .0005, 1.1)); ca('cara_m1.jpg', True, (.0030, .0014, 1.4), ojos_del=1, labios=(186, 104, 98), rubor=.08); ca('cara_m2.jpg', True, (.0031, .001, 1.3), ojos_del=.6, labios=(166, 44, 48))
ca('cara_m3.jpg', True, (.0028, .0004, 1.0), pecas=1); ca('cara_m4.jpg', True, (.0029, 0, .9), edad=.85, cano=.7); ca('cara_m5.jpg', True, (.0033, .0008, 1.2), ojos_del=.8, labios=(134, 52, 62), lunar=(.031, -.058), sombra=(120, 84, 86))
comun['piel_color'] = [1, 1, 1]
json.dump({'nota': 'Generado por tools/humanos/texturas.py', 'comun': comun, 'variantes': VARIANTES}, open(os.path.join(os.path.dirname(OUT.rstrip('/')), 'humanos.json'), 'w'), ensure_ascii=False, indent=1)
print('listo', len(VARIANTES))
