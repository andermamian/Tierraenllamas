// Mapa para guiarse: se dibuja al empezar la misión a partir del terreno real (relieve sombreado, selva, potreros,
// caminos, ríos y mar, casas y campamentos). Minimapa redondo en la esquina y mapa grande con la tecla M o el botón MAPA.
// Marca al jugador (flecha), el objetivo, la extracción, los aliados, los civiles y los enemigos que ya fueron vistos.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

namespace TEL
{
    public class Mapa : MonoBehaviour
    {
        public static Mapa I;
        Texture2D tex; Vector3 origen; float tam = 300; RectTransform mini, grande, iconosMini, iconosGrande; RawImage imgMini, imgGrande; bool abierto;
        const float RADIO_MINI = 70; // metros que muestra el minimapa
        readonly Dictionary<object, Image> marcasMini = new Dictionary<object, Image>(), marcasGrande = new Dictionary<object, Image>();
        readonly Dictionary<IA, float> vistos = new Dictionary<IA, float>();
        // una pista de la gente: el enemigo queda marcado en el mapa unos segundos
        public void Revelar(IA ia, float segundos) { if (ia) vistos[ia] = Time.time + segundos - 8; }
        static Sprite punto, flecha, aro;

        public void Ocultar(bool si) { if (mini) mini.gameObject.SetActive(!si); if (si && grande) grande.gameObject.SetActive(false); var r = mini ? mini.parent : null; if (r) foreach (Transform h in r) if (h.name.StartsWith("Minimapa") || h.name == "BordeMini") h.gameObject.SetActive(!si); }
        public static void Crear(RectTransform raiz) { marcaJugador = null; var go = new GameObject("Mapa"); I = go.AddComponent<Mapa>(); I.Construir(raiz); }
        void OnDestroy() { if (I == this) I = null; }

        void Construir(RectTransform raiz)
        {
            Dibujar();
            // minimapa redondo arriba a la derecha
            var marco = UI.Panel(raiz, "Minimapa", new Vector2(1, 1), new Vector2(1, 1), new Color(0, 0, 0, 0.55f)); mini = marco.rectTransform; mini.sizeDelta = new Vector2(230, 230); mini.anchoredPosition = new Vector2(-135, -135); marco.sprite = Circulo();
            var mascara = marco.gameObject.AddComponent<Mask>(); mascara.showMaskGraphic = true;
            imgMini = new GameObject("Terreno", typeof(RectTransform)).AddComponent<RawImage>(); imgMini.transform.SetParent(mini, false); var ri = (RectTransform)imgMini.transform; ri.anchorMin = Vector2.zero; ri.anchorMax = Vector2.one; ri.offsetMin = ri.offsetMax = Vector2.zero; imgMini.texture = tex; imgMini.raycastTarget = false;
            iconosMini = UI.Rect(mini, "Iconos", Vector2.zero, Vector2.one);
            var borde = UI.Panel(raiz, "BordeMini", new Vector2(1, 1), new Vector2(1, 1), new Color(0.86f, 0.55f, 0.18f, 0.9f)); borde.sprite = Aro(); borde.rectTransform.sizeDelta = new Vector2(238, 238); borde.rectTransform.anchoredPosition = mini.anchoredPosition; borde.raycastTarget = false;
            UI.Texto(borde.transform, "N", 18, TextAnchor.UpperCenter, Color.white, new Vector2(0.4f, 0.9f), new Vector2(0.6f, 1.05f), default, default, FontStyle.Bold);
            // mapa grande
            var fondo = UI.Panel(raiz, "MapaGrande", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0.82f)); grande = fondo.rectTransform;
            var cuadro = UI.Rect(grande, "Cuadro", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f)); cuadro.sizeDelta = new Vector2(760, 760);
            imgGrande = new GameObject("Terreno", typeof(RectTransform)).AddComponent<RawImage>(); imgGrande.transform.SetParent(cuadro, false); var rg = (RectTransform)imgGrande.transform; rg.anchorMin = Vector2.zero; rg.anchorMax = Vector2.one; rg.offsetMin = rg.offsetMax = Vector2.zero; imgGrande.texture = tex;
            iconosGrande = UI.Rect(cuadro, "Iconos", Vector2.zero, Vector2.one);
            var nivel = Juego.I ? Juego.I.nivelActual : null;
            UI.Texto(grande, nivel != null ? nivel.dept + " — " + nivel.titulo : "Mapa", 28, TextAnchor.UpperCenter, UI.Acento, new Vector2(0, 0.93f), new Vector2(1, 1), default, default, FontStyle.Bold);
            UI.Texto(grande, "<color=#ffd23c>●</color> Objetivo   <color=#4cff7a>●</color> Extracción   <color=#4cc3ff>●</color> Aliados   <color=#ff4c4c>●</color> Enemigos vistos   <color=#ffffff>●</color> Civiles   <color=#e6c89a>■</color> Construcciones",
                18, TextAnchor.LowerCenter, Color.white, new Vector2(0, 0), new Vector2(1, 0.06f));
            UI.Boton(grande, "Cerrar (M)", Alternar, new Vector2(0.86f, 0.92f), new Vector2(0.98f, 0.98f), default, default, 20);
            UI.Texto(grande, "Toca o haz clic en el mapa para marcar un punto · clic derecho (o tocar la marca) para quitarla", 17, TextAnchor.UpperCenter, UI.Claro, new Vector2(0, 0.885f), new Vector2(1, 0.93f));
            tMarca = UI.Texto(raiz, "", 18, TextAnchor.UpperCenter, new Color(0.95f, 0.5f, 1f), new Vector2(1, 1), new Vector2(1, 1), new Vector2(-250, -285), new Vector2(-20, -255), FontStyle.Bold);
            // nombres de los lugares
            var marcas = GameObject.Find("TEL_Marcadores");
            if (marcas)
            {
                string muni = nivel != null && Datos.Municipios.TryGetValue(Datos.Codigo(nivel.id), out var mm) ? mm[0] : null;
                foreach (Transform t in marcas.transform)
                {
                    if (t.name == "Defender" && !string.IsNullOrEmpty(muni)) Etiqueta(t.position, muni);
                    else if (t.name == "Extraccion") Etiqueta(t.position + new Vector3(0, 0, -12), "Extracción");
                }
            }
            grande.gameObject.SetActive(false);
        }
        void Etiqueta(Vector3 p, string t)
        {
            var x = UI.Texto(iconosGrande, t, 18, TextAnchor.MiddleCenter, Color.white, Vector2.zero, Vector2.zero, default, default, FontStyle.Bold);
            var r = x.rectTransform; r.sizeDelta = new Vector2(220, 30); var uv = AUV(p); r.anchorMin = r.anchorMax = uv; r.anchoredPosition = new Vector2(0, 22);
        }
        public void Alternar()
        {
            abierto = !abierto; grande.gameObject.SetActive(abierto);
            if (!Entrada.Tactil) { Cursor.lockState = abierto ? CursorLockMode.None : CursorLockMode.Locked; Cursor.visible = abierto; } // con el mapa abierto se puede usar el ratón
        }
        // ------------------------------------------------------------------ marca del jugador (como un GPS): en los dos mapas, en el HUD y en el mundo
        public static Vector3? marcaJugador; Text tMarca; GameObject haz;
        public void Marcar(Vector3? p)
        {
            marcaJugador = p; if (haz) Destroy(haz); if (!p.HasValue) return;
            var q = p.Value; var t = Terrain.activeTerrain; if (t) q.y = t.SampleHeight(q) + t.transform.position.y; marcaJugador = q;
            haz = GameObject.CreatePrimitive(PrimitiveType.Cylinder); Destroy(haz.GetComponent<Collider>()); haz.name = "MarcaJugador"; haz.transform.position = q + Vector3.up * 30; haz.transform.localScale = new Vector3(0.5f, 30, 0.5f);
            var m = new Material(Sombreadores.Particulas); m.color = new Color(0.95f, 0.45f, 1f, 0.35f); var r = haz.GetComponent<Renderer>(); r.sharedMaterial = m; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            Sfx.Plano(Sfx.Archivo("ui_clic"), 0.6f);
        }
        void ClicEnMapa()
        {
            if (!abierto) return; Vector2 pantalla; bool quitar = false;
            var raton = UnityEngine.InputSystem.Mouse.current; var toque = UnityEngine.InputSystem.Touchscreen.current;
            if (raton != null && raton.leftButton.wasPressedThisFrame) pantalla = raton.position.ReadValue();
            else if (raton != null && raton.rightButton.wasPressedThisFrame) { Marcar(null); return; }
            else if (toque != null && toque.primaryTouch.press.wasPressedThisFrame) pantalla = toque.primaryTouch.position.ReadValue();
            else return;
            var rt = imgGrande.rectTransform; if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(rt, pantalla, null, out var local) || !rt.rect.Contains(local)) return;
            var n = Rect.PointToNormalized(rt.rect, local); var uvr = imgGrande.uvRect; var uv = new Vector2(uvr.x + n.x * uvr.width, uvr.y + n.y * uvr.height);
            var w = new Vector3(origen.x + uv.x * tam, 0, origen.z + uv.y * tam);
            if (marcaJugador.HasValue) { var d = marcaJugador.Value - w; d.y = 0; quitar = d.magnitude < tam * 0.025f; } // tocar la marca la quita
            Marcar(quitar ? (Vector3?)null : w);
        }
        Vector2 AUV(Vector3 p) => new Vector2((p.x - origen.x) / tam, (p.z - origen.z) / tam);

        // ------------------------------------------------------------------ dibujo del mapa a partir del terreno
        void Dibujar()
        {
            int N = Application.isMobilePlatform ? 256 : 512; tex = new Texture2D(N, N, TextureFormat.RGB24, false); tex.wrapMode = TextureWrapMode.Clamp;
            var px = new Color[N * N]; var t = Terrain.activeTerrain;
            if (!t) { for (int i = 0; i < px.Length; i++) px[i] = new Color(0.3f, 0.35f, 0.25f); tex.SetPixels(px); tex.Apply(); origen = new Vector3(-150, 0, -150); return; }
            var td = t.terrainData; origen = t.transform.position; tam = td.size.x;
            var capas = td.terrainLayers; var colCapa = new Color[capas.Length];
            for (int k = 0; k < capas.Length; k++)
            {
                string n = capas[k] ? capas[k].name.ToLower() : "";
                colCapa[k] = n.Contains("selva") ? new Color(0.2f, 0.33f, 0.15f) : n.Contains("pasto") ? new Color(0.38f, 0.5f, 0.24f) : n.Contains("barro") ? new Color(0.45f, 0.36f, 0.24f) : n.Contains("roca") ? new Color(0.5f, 0.5f, 0.48f)
                    : n.Contains("arena") ? new Color(0.82f, 0.74f, 0.55f) : n.Contains("asfalto") ? new Color(0.3f, 0.3f, 0.32f) : n.Contains("tierra") ? new Color(0.62f, 0.42f, 0.28f) : new Color(0.4f, 0.45f, 0.3f);
            }
            int ar = td.alphamapResolution; var al = td.GetAlphamaps(0, 0, ar, ar); int L = al.GetLength(2);
            var agua = GameObject.Find("Agua"); float nivelAgua = agua ? agua.transform.position.y : -999;
            for (int y = 0; y < N; y++) for (int x = 0; x < N; x++)
            {
                float u = (x + 0.5f) / N, v = (y + 0.5f) / N; int ai = Mathf.Min(ar - 1, (int)(v * ar)), aj = Mathf.Min(ar - 1, (int)(u * ar));
                Color c = Color.black; for (int k = 0; k < L; k++) c += colCapa[k] * al[ai, aj, k];
                float h = td.GetInterpolatedHeight(u, v) + origen.y; Vector3 nrm = td.GetInterpolatedNormal(u, v);
                float sombra = Mathf.Clamp01(Vector3.Dot(nrm, new Vector3(-0.5f, 0.75f, 0.45f).normalized)); c *= 0.55f + 0.6f * sombra;
                if (h < nivelAgua - 0.1f) c = Color.Lerp(new Color(0.15f, 0.35f, 0.55f), new Color(0.1f, 0.22f, 0.4f), Mathf.Clamp01((nivelAgua - h) / 6));
                px[y * N + x] = c;
            }
            // árboles: puntos verdes oscuros
            foreach (var ti in td.treeInstances) { int x = (int)(ti.position.x * N), y = (int)(ti.position.z * N); if (x < 1 || y < 1 || x >= N - 1 || y >= N - 1) continue; px[y * N + x] *= 0.72f; px[y * N + x].g *= 1.08f; }
            // construcciones
            var obras = GameObject.Find("Construcciones");
            if (obras) foreach (var r in obras.GetComponentsInChildren<Renderer>())
            {
                var b = r.bounds; if (b.size.x > 40 || b.size.z > 40 || b.size.y < 0.5f) continue;
                int x0 = (int)((b.min.x - origen.x) / tam * N), x1 = (int)((b.max.x - origen.x) / tam * N), y0 = (int)((b.min.z - origen.z) / tam * N), y1 = (int)((b.max.z - origen.z) / tam * N);
                for (int y = Mathf.Max(0, y0); y <= Mathf.Min(N - 1, y1); y++) for (int x = Mathf.Max(0, x0); x <= Mathf.Min(N - 1, x1); x++) px[y * N + x] = new Color(0.9f, 0.78f, 0.6f);
            }
            // carreteras (gris con borde claro) y trochas (café), para guiarse como en un GPS
            // dos pasadas: primero todos los bordes y luego el relleno (en una sola, cada tramo pintaba su borde encima del anterior)
            for (int pasada = 0; pasada < 2; pasada++) foreach (var r in Trafico.Rutas)
            {
                if (pasada == 0 && !r.pav) continue;
                float ancho = Mathf.Max(1.5f, (r.pav ? 7f : 4f) / tam * N * 0.5f); Color col = r.pav ? new Color(0.25f, 0.25f, 0.27f) : new Color(0.62f, 0.45f, 0.28f);
                for (int i = 0; i < r.p.Count - 1; i++) for (float f = 0; f < 1; f += 0.2f)
                {
                    var q = Vector3.Lerp(r.p[i], r.p[i + 1], f); float cx = (q.x - origen.x) / tam * N, cy = (q.z - origen.z) / tam * N; int ra = Mathf.CeilToInt(ancho + 1);
                    for (int y = (int)cy - ra; y <= (int)cy + ra; y++) for (int x = (int)cx - ra; x <= (int)cx + ra; x++)
                    { if (x < 0 || y < 0 || x >= N || y >= N) continue; float d = Vector2.Distance(new Vector2(x, y), new Vector2(cx, cy)); if (d <= (pasada == 0 ? ancho + 0.9f : ancho)) px[y * N + x] = pasada == 0 ? new Color(0.8f, 0.8f, 0.78f) : col; }
                }
            }
            tex.SetPixels(px); tex.Apply();
        }

        // ------------------------------------------------------------------ marcas
        Image Marca(Dictionary<object, Image> dic, RectTransform padre, object clave, Sprite s, Color c, float tam)
        {
            if (!dic.TryGetValue(clave, out var im) || !im) { im = new GameObject("marca", typeof(RectTransform)).AddComponent<Image>(); im.transform.SetParent(padre, false); im.raycastTarget = false; dic[clave] = im; }
            if (im.sprite != s) im.sprite = s; if (im.color != c) im.color = c; var sd = new Vector2(tam, tam); if (im.rectTransform.sizeDelta != sd) im.rectTransform.sizeDelta = sd;
            if (!im.gameObject.activeSelf) im.gameObject.SetActive(true); usadas.Add(im); return im;
        }
        void Poner(Image im, Vector3 p, bool enMini, Vector3 centro)
        {
            var r = im.rectTransform;
            if (enMini)
            {
                Vector2 d = new Vector2(p.x - centro.x, p.z - centro.z) / RADIO_MINI; bool fuera = d.magnitude > 0.95f; if (fuera) d = d.normalized * 0.95f;
                r.anchorMin = r.anchorMax = new Vector2(0.5f, 0.5f) + d * 0.5f; r.anchoredPosition = Vector2.zero; im.color = new Color(im.color.r, im.color.g, im.color.b, fuera ? 0.6f : 1);
            }
            else { r.anchorMin = r.anchorMax = AUV(p); r.anchoredPosition = Vector2.zero; }
        }
        void Update()
        {
            if (Entrada.Mapa) Alternar();
            ClicEnMapa();
            var j = Jugador.I; if (!j) return; Vector3 pj = j.transform.position;
            // el minimapa muestra un cuadro de 2×RADIO alrededor del jugador (norte arriba)
            float k = RADIO_MINI * 2 / tam; var uv = AUV(pj); imgMini.uvRect = new Rect(uv.x - k / 2, uv.y - k / 2, k, k);
            // las marcas se recalculan 20 veces por segundo (antes en cada cuadro) y solo se prende/apaga lo que cambia:
            // así el lienzo de la interfaz no se reconstruye entero en cada cuadro
            tMarcas -= Time.unscaledDeltaTime; if (tMarcas > 0) return; tMarcas = 0.05f; usadas.Clear();
            float giro = j.cam ? j.cam.transform.eulerAngles.y : j.transform.eulerAngles.y;
            void Ambos(object clave, Vector3 p, Sprite s, Color c, float t, float rot = 0)
            {
                var a = Marca(marcasMini, iconosMini, clave, s, c, t); Poner(a, p, true, pj); a.rectTransform.localEulerAngles = new Vector3(0, 0, -rot);
                if (abierto) { var b = Marca(marcasGrande, iconosGrande, clave, s, c, t * 1.3f); Poner(b, p, false, pj); b.rectTransform.localEulerAngles = new Vector3(0, 0, -rot); }
            }
            var m = Mision.I;
            if (m != null && m.destino.HasValue) Ambos("objetivo", m.destino.Value, Punto(), new Color(1f, 0.82f, 0.2f), 16);
            if (!exT && Time.time > tBuscarEx) { tBuscarEx = Time.time + 2; var exGo = GameObject.Find("TEL_Marcadores/Extraccion"); if (exGo) exT = exGo.transform; }
            if (exT) Ambos("extraccion", exT.position, Punto(), new Color(0.3f, 1f, 0.48f), 14);
            foreach (var ia in IA.Todos)
            {
                if (!ia || !ia.salud.vivo) continue; Vector3 p = ia.transform.position; float d = (p - pj).sqrMagnitude;
                if (ia.rol == RolIA.Aliado) Ambos(ia, p, Punto(), new Color(0.3f, 0.76f, 1f), 9);
                else if (ia.rol == RolIA.Civil || ia.rol == RolIA.Rehen) { if (d < 3600) Ambos(ia, p, Punto(), ia.rol == RolIA.Rehen ? new Color(1f, 0.82f, 0.2f) : Color.white, 7); }
                else
                {
                    // un enemigo aparece cuando lo ves de cerca, cuando dispara o cuando te ataca (y se borra a los 8 s)
                    if (d < 625 || ia.alerta && d < 3600 && Visible(j, ia)) vistos[ia] = Time.time;
                    if (vistos.TryGetValue(ia, out float tv) && Time.time - tv < 8) Ambos(ia, p, Punto(), new Color(1f, 0.3f, 0.3f), 9);
                }
            }
            // vehículos libres (cuadros): verde los de tierra, celeste los aéreos; los de la ley con 5 estrellas en rojo
            foreach (var v in Vehiculo.Todos) { if (!v || v.destruido || v == j.vehiculo) continue; Ambos(v, v.transform.position, Cuadro(), v.enemigoIA ? new Color(1f, 0.25f, 0.2f) : v.Aereo ? new Color(0.55f, 0.85f, 1f) : new Color(0.6f, 0.95f, 0.5f), v.Aereo ? 12 : 9, v.transform.eulerAngles.y); }
            if (marcaJugador.HasValue)
            {
                var mp = marcaJugador.Value; Ambos("marcaJ", mp, Punto(), new Color(0.95f, 0.45f, 1f), 15); var dm = mp - pj; dm.y = 0;
                if (tMarca) tMarca.text = dm.magnitude < 8 ? "Llegaste a la marca" : "◆ Marca: " + Mathf.RoundToInt(dm.magnitude) + " m";
                if (dm.magnitude < 8 && haz) { Destroy(haz, 2); }
            }
            else if (tMarca && tMarca.text != "") tMarca.text = "";
            Ambos("jugador", pj, Flecha(), Color.white, 20, giro);
            foreach (var kv in marcasMini) if (kv.Value && !usadas.Contains(kv.Value) && kv.Value.gameObject.activeSelf) kv.Value.gameObject.SetActive(false);
            foreach (var kv in marcasGrande) if (kv.Value && !usadas.Contains(kv.Value) && kv.Value.gameObject.activeSelf) kv.Value.gameObject.SetActive(false);
        }
        float tMarcas, tBuscarEx; Transform exT; readonly HashSet<Image> usadas = new HashSet<Image>();
        static bool Visible(Jugador j, IA ia)
        {
            if (!j.cam) return false; Vector3 a = j.cam.transform.position, b = ia.transform.position + Vector3.up * 1.4f;
            if (Vector3.Angle(j.cam.transform.forward, b - a) > 60) return false;
            if (!Physics.Linecast(a, b, out var h, ~0, QueryTriggerInteraction.Ignore)) return true;
            return h.collider.GetComponentInParent<IA>() == ia;
        }
        // ------------------------------------------------------------------ dibujos de las marcas
        static Sprite Circulo() { return Punto(); }
        static Sprite cuadro;
        static Sprite Cuadro()
        {
            if (cuadro) return cuadro; int n = 32; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { bool borde = x < 4 || y < 4 || x >= n - 4 || y >= n - 4; bool dentro = x > 8 && x < n - 9 && y > 6 && y < n - 7; t.SetPixel(x, y, new Color(1, 1, 1, borde ? 1 : dentro ? 0.55f : 0.2f)); }
            t.Apply(); return cuadro = Sprite.Create(t, new Rect(0, 0, n, n), new Vector2(0.5f, 0.5f));
        }
        static Sprite Punto()
        {
            if (punto) return punto; int n = 64; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { float d = Vector2.Distance(new Vector2(x, y), new Vector2(n / 2f - 0.5f, n / 2f - 0.5f)) / (n / 2f); t.SetPixel(x, y, new Color(1, 1, 1, Mathf.Clamp01((1 - d) * 12))); }
            t.Apply(); return punto = Sprite.Create(t, new Rect(0, 0, n, n), new Vector2(0.5f, 0.5f));
        }
        static Sprite Aro()
        {
            if (aro) return aro; int n = 128; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { float d = Vector2.Distance(new Vector2(x, y), new Vector2(n / 2f - 0.5f, n / 2f - 0.5f)) / (n / 2f); t.SetPixel(x, y, new Color(1, 1, 1, d > 0.94f && d < 1f ? 1 : 0)); }
            t.Apply(); return aro = Sprite.Create(t, new Rect(0, 0, n, n), new Vector2(0.5f, 0.5f));
        }
        static Sprite Flecha()
        {
            if (flecha) return flecha; int n = 64; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++)
            {
                float u = (x - n / 2f) / (n / 2f), v = (y - n / 2f) / (n / 2f); // punta hacia arriba (+v)
                bool dentro = v < 0.9f && v > -0.8f && Mathf.Abs(u) < (0.9f - v) * 0.5f && !(v < -0.35f && Mathf.Abs(u) < (-0.35f - v) * 0.9f);
                t.SetPixel(x, y, dentro ? Color.white : new Color(1, 1, 1, 0));
            }
            t.Apply(); return flecha = Sprite.Create(t, new Rect(0, 0, n, n), new Vector2(0.5f, 0.5f));
        }
    }
}
