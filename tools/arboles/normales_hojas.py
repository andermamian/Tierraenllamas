"""Mapas de normales para las hojas (venas y bordes con relieve) a partir de sus texturas PNG.
Uso: python3 tools/arboles/normales_hojas.py [carpeta_texturas]"""
import os, sys, cv2, numpy as np
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "../../Assets/TEL/Arboles/Texturas")
for f in sorted(os.listdir(D)):
    if not f.endswith(".png") or f.endswith("_normal.png"): continue
    img = cv2.imread(os.path.join(D, f), cv2.IMREAD_UNCHANGED)
    if img is None or img.shape[2] < 4: continue
    a = img[..., 3].astype(np.float32) / 255; g = cv2.cvtColor(img[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    h = cv2.GaussianBlur(g * 0.6 + cv2.GaussianBlur(a, (0, 0), 2.5) * 0.4, (0, 0), 1.2)   # venas claras + abombado hacia el borde de la hoja
    dx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3); dy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3); k = 2.2
    n = np.dstack([-dx * k, dy * k, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    out = ((n * 0.5 + 0.5) * 255).clip(0, 255).astype(np.uint8)
    cv2.imwrite(os.path.join(D, f[:-4] + "_normal.png"), cv2.cvtColor(out, cv2.COLOR_RGB2BGR))
    print("normal", f)
