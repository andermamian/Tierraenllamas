#!/usr/bin/env python3
# Genera las voces del juego con acento colombiano (y el acento vecino más parecido para Caribe, Pacífico,
# Llanos y Nariño) usando las voces neuronales de Microsoft Edge (paquete edge-tts). Necesita internet solo
# mientras genera. Guarda los audios en Assets/TEL/Resources/VozCO; el juego los usa antes que las voces viejas.
#
#   python3 -m venv ~/venv_voces && ~/venv_voces/bin/pip install edge-tts
#   ~/venv_voces/bin/python tools/voces/voces_colombia.py            (todo)
#   ~/venv_voces/bin/python tools/voces/voces_colombia.py dialogos   (solo órdenes y conversaciones)
#   ~/venv_voces/bin/python tools/voces/voces_colombia.py historia   (solo la historia)
#   ~/venv_voces/bin/python tools/voces/voces_colombia.py bandos     (solo los discursos y misiones de cada bando)
#
# Si se corta, vuelve a correrlo: sigue donde iba (no repite los audios que ya existen).
import asyncio, json, os, re, sys, time

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SALIDA = os.path.join(RAIZ, "Assets", "TEL", "Resources", "VozCO")
DIALOGOS = os.path.join(RAIZ, "Assets", "TEL", "Resources", "Datos", "dialogos.json")
HISTORIA = os.path.join(RAIZ, "tools", "voces", "lines.json")

# (voz, velocidad, tono)
H, M = "es-CO-GonzaloNeural", "es-CO-SalomeNeural"
FAMILIAS = {
    "co": {"h0": (H, "+0%", "+0Hz"), "h1": (H, "-5%", "-14Hz"), "m0": (M, "+0%", "+0Hz")},
    "pa": {"h0": ("es-PA-RobertoNeural", "+0%", "+0Hz"), "h1": ("es-PA-RobertoNeural", "-5%", "-14Hz"), "m0": ("es-PA-MargaritaNeural", "+0%", "+0Hz")},
    "do": {"h0": ("es-DO-EmilioNeural", "+0%", "+0Hz"), "h1": ("es-DO-EmilioNeural", "-5%", "-14Hz"), "m0": ("es-DO-RamonaNeural", "+0%", "+0Hz")},
    "ve": {"h0": ("es-VE-SebastianNeural", "+0%", "+0Hz"), "h1": ("es-VE-SebastianNeural", "-5%", "-14Hz"), "m0": ("es-VE-PaolaNeural", "+0%", "+0Hz")},
    "ec": {"h0": ("es-EC-LuisNeural", "+0%", "+0Hz"), "h1": ("es-EC-LuisNeural", "-5%", "-14Hz"), "m0": ("es-EC-AndreaNeural", "+0%", "+0Hz")},
}
RESPALDO = {"h": H, "m": M}
# ritmo de cada región (el paisa y el santandereano hablan más rápido, el caucano y el pastuso más despacio)
RITMO = {"paisa": 6, "rolo": -3, "santandereano": 8, "costeno": 4, "valluno": 4, "opita": 0, "caucano": -6, "pastuso": -6, "pacifico": -2, "llanero": 2, "amazonico": -3}
REPARTO = {
    "Narrador": (H, "-10%", "-6Hz"), "Ceniza": (H, "+0%", "+0Hz"), "JUGADOR_G": (H, "+0%", "+0Hz"), "JUGADOR_S": (H, "+3%", "+6Hz"),
    "Comandante Araña": (H, "-6%", "-12Hz"), "Marcos": (H, "+8%", "+10Hz"), "Taita Uriel": ("es-EC-LuisNeural", "-18%", "-8Hz"),
    "Dra. Inés": (M, "+0%", "+0Hz"), "Profe Yolanda": (M, "-4%", "-6Hz"), "Capitana Restrepo": (M, "+4%", "-4Hz"),
    "Coronel Vargas": (H, "-8%", "-16Hz"), "Don Aurelio": (H, "-12%", "-10Hz"), "Buitre Salcedo": ("es-PA-RobertoNeural", "+0%", "-10Hz"),
    "Senador Vélez": (H, "-3%", "-4Hz"), "Lucía": (M, "+5%", "+12Hz"), "Sargento Ortega": ("es-VE-SebastianNeural", "+0%", "-8Hz"),
    "Pecas Rojas": (H, "+12%", "+8Hz"),
    # jefes y ayudantes de cada bando (tools/voces/bandos_src.py)
    "Intendente Ramírez": (H, "-5%", "-10Hz"), "Patrullera Suárez": (M, "+4%", "+2Hz"), "Capitán Cárdenas": (H, "+2%", "-14Hz"), "Operador Lince": (H, "-3%", "+4Hz"),
    "Mayor Duarte": (H, "-7%", "-4Hz"), "Teniente Abril": (M, "+6%", "+6Hz"), "Comandante Páramo": ("es-VE-SebastianNeural", "-8%", "-12Hz"), "Yesid": ("es-VE-SebastianNeural", "+6%", "+10Hz"),
    "Comandante Roble": (H, "-12%", "-14Hz"), "Mireya": (M, "+2%", "-6Hz"), "Comandante Zarpa": ("es-PA-RobertoNeural", "-6%", "-16Hz"), "Alias Cuervo": ("es-PA-RobertoNeural", "+6%", "+4Hz"),
    "El Patrón Norte": (H, "-9%", "-18Hz"), "Chucho": (H, "+10%", "+12Hz"),
}

def clave(quien, texto):
    # igual que Voces.Clave en el juego (FNV-1a sobre UTF-16, en base 36)
    h = 0x811c9dc5
    b = (quien + "|" + texto).encode("utf-16-le")
    for i in range(0, len(b), 2):
        h ^= b[i] | (b[i + 1] << 8); h = (h * 0x01000193) & 0xffffffff
    d = "0123456789abcdefghijklmnopqrstuvwxyz"; s = ""
    while h: s = d[h % 36] + s; h //= 36
    return s or "0"

def limpiar(t):
    t = t.replace("“", "").replace("”", "").replace('"', "").replace("Cnel.", "Coronel").replace("Dra.", "Doctora").replace("—", ", ").replace("…", "...")
    t = re.sub(r"\(([^)]*)\)", "", t)
    t = re.sub(r"¡\s*(?:Ceniza|\{nombre\})\s*!\s*", "", t)
    t = re.sub(r"(soldado|Soldadito|cabo|Cabo)\s+\{nombre\}", r"\1", t)
    t = re.sub(r"\s*,?\s*(?:Ceniza|\{nombre\})\s*,?\s*", " ", t)
    t = re.sub(r"\s+([,.!?])", r"\1", t); t = re.sub(r"\s{2,}", " ", t).strip(" ,")
    if t and t[0].islower(): t = t[0].upper() + t[1:]
    return t

def mas(rate, extra):
    v = int(rate.replace("%", "")) + extra
    return ("+" if v >= 0 else "") + str(v) + "%"

def trabajos(que):
    T = []  # (archivo, texto, voz, rate, pitch)
    if que in ("todo", "dialogos"):
        D = json.load(open(DIALOGOS, encoding="utf-8"))
        fam = D["familias"]; mujeres = set(D["conVozMujer"])
        def voz_armada(b): return ["co"] if b in ("ejercito", "policia") else sorted(set(fam.values()))
        for b, cats in D["combate"].items():
            for cat, lineas in cats.items():
                for t in lineas:
                    for f in voz_armada(b):
                        for g in (["h0", "h1", "m0"] if b in mujeres else ["h0", "h1"]):
                            v, r, p = FAMILIAS[f][g]; T.append((clave("DLG|" + f + "|" + g, t), t, v, r, p))
        for b, charlas in D["charlas"].items():
            for c in charlas:
                for _, t in c:
                    for f in voz_armada(b):
                        for g in (["h0", "h1", "m0"] if b in mujeres else ["h0", "h1"]):
                            v, r, p = FAMILIAS[f][g]; T.append((clave("DLG|" + f + "|" + g, t), t, v, r, p))
        for lado, lineas in D["radio"].items():
            for t in lineas: T.append((clave("DLG|radio|" + lado, t), t, H, "+4%", "-6Hz" if lado == "g" else "+0Hz"))
        for reg, d in D["civiles"].items():
            F = FAMILIAS[fam[reg]]; rit = RITMO.get(reg, 0)
            voces = {"h": (F["h0"][0], mas("+0%", rit), "+0Hz"), "h2": (F["h0"][0], mas("-4%", rit), "-12Hz"),
                     "m": (F["m0"][0], mas("+0%", rit), "+0Hz"), "m2": (F["m0"][0], mas("-3%", rit), "+8Hz")}
            for t in d["saludo_s"] + d["saludo_g"] + d["miedo"] + d.get("pista_s", []) + d.get("pista_g", []) + D["rescate"] + D.get("nada", []):
                for g in ("h", "m"): v, r, p = voces[g]; T.append((clave("DLG|" + reg + "|" + g, t), t, v, r, p))
            for c in d["charlas"]:
                for g, t in c: v, r, p = voces[g]; T.append((clave("DLG|" + reg + "|" + g, t), t, v, r, p))
    if que in ("todo", "historia"):
        for L in json.load(open(HISTORIA, encoding="utf-8")):
            if L["spk"].startswith("BARK_"): continue
            v, r, p = REPARTO.get(L["spk"], REPARTO["Narrador"])
            T.append((clave(L["spk"], L["text"]), L["text"], v, r, p))
    if que in ("todo", "historia", "bandos"):
        # discursos, misiones y dilemas de los 9 bandos, y la radio de cada uno
        J = json.load(open(os.path.join(os.path.dirname(DIALOGOS), "bandos.json"), encoding="utf-8"))
        def linea(q, t): v, r, p = REPARTO.get(q, REPARTO["Narrador"]); T.append((clave(q, t), t, v, r, p))
        for t in J["lugares"].values(): linea("Narrador", t)
        for b in J["bandos"].values():
            for c in b["discursos"]:
                for t in c: linea(b["jefe"], t)
            for m in b["misiones"].values(): linea(b["jefe"], m["jefe"]); linea(b["ayudante"], m["ayudante"]); linea(b["jefe"], m["cierre"])
            for t in b["radio"]: T.append((clave("DLG|radio|" + ("s" if b["dilemas"] == "legal" else "g"), t), t, H, "+4%", "-6Hz"))
            if not b["historia"]:
                linea(b["ayudante"], J["final_texto"])
                for d in J["dilemas"][b["dilemas"]]: linea(b[d["quien"]], d["text"])
    vistos, U = set(), []
    for x in T:
        if x[0] not in vistos: vistos.add(x[0]); U.append(x)
    return U

async def main():
    try:
        import edge_tts
    except ImportError:
        print("Falta edge-tts. Instálalo con:\n  python3 -m venv ~/venv_voces && ~/venv_voces/bin/pip install edge-tts"); return
    que = sys.argv[1] if len(sys.argv) > 1 else "todo"
    os.makedirs(SALIDA, exist_ok=True)
    T = [t for t in trabajos(que) if not os.path.exists(os.path.join(SALIDA, t[0] + ".mp3"))]
    print(f"Audios por generar: {len(T)}  (carpeta {SALIDA})", flush=True)
    sem = asyncio.Semaphore(6); hechos = 0; fallos = []; t0 = time.time()
    async def uno(k, texto, voz, rate, pitch):
        nonlocal hechos
        texto = limpiar(texto); dst = os.path.join(SALIDA, k + ".mp3"); tmp = dst + ".tmp"
        if not texto: return
        async with sem:
            for intento in range(4):
                try:
                    v = voz if intento < 2 else (RESPALDO["m"] if any(n in voz for n in ("Salome", "Margarita", "Ramona", "Paola", "Andrea")) else RESPALDO["h"])
                    await edge_tts.Communicate(texto, v, rate=rate, pitch=pitch).save(tmp)
                    if os.path.getsize(tmp) > 500: os.replace(tmp, dst); break
                except Exception as e:
                    if intento == 3: fallos.append((k, texto, str(e)[:80]))
                    await asyncio.sleep(1.5 * (intento + 1))
            hechos += 1
            if hechos % 50 == 0 or hechos == len(T):
                el = time.time() - t0; print(f"  {hechos}/{len(T)}  ({el/60:.1f} min, faltan ~{el/hechos*(len(T)-hechos)/60:.1f} min)", flush=True)
    await asyncio.gather(*(uno(*t) for t in T))
    for f in os.listdir(SALIDA):
        if f.endswith(".tmp"): os.remove(os.path.join(SALIDA, f))
    print(f"Listo. Audios en VozCO: {len([f for f in os.listdir(SALIDA) if f.endswith('.mp3')])}. Fallaron: {len(fallos)}")
    for k, t, e in fallos[:10]: print("  falló:", t[:60], "→", e)
    if fallos: print("Vuelve a correr el script para reintentar los que fallaron.")

if __name__ == "__main__":
    asyncio.run(main())
