// Estado global del juego: partida guardada (bando, nombre, dificultad, honor, humanidad, reputación con cada facción,
// misiones completadas, finales descubiertos), calidad gráfica (Baja, Media, Alta, Ultra o automática) y cambio de escenas.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;
using UnityEngine.SceneManagement;

namespace TEL
{
    [System.Serializable] public class ValorFaccion { public string k; public float v; }

    [System.Serializable]
    public class Partida
    {
        public bool iniciada; public string rol = "guerrillero", nombre = "Ceniza"; public int dificultad = 1;
        // bando y aspecto que eligió el jugador (Ejército, Policía, GOES, Fuerza Aérea, FARC, ELN, EPL, AUC, Cartel del Norte)
        public string bando = ""; public bool mujer; public int tonoPiel = 2;
        public int honor = 50, hum = 50; public List<string> completadas = new List<string>(); public List<string> diario = new List<string>();
        public List<string> elecciones = new List<string>(); // "ID:indice"
        public List<ValorFaccion> fac = new List<ValorFaccion>(); public List<string> finales = new List<string>();
        public bool primeraPersona = true, municionInfinita = true, disparoAuto = true, mostrarFps, verControles; public float volumen = 0.8f, volVoces = 1f, volMusica = 0.6f, sensibilidad = 1f;
        public int calidad = -1; // -1 automática; 0 baja, 1 media, 2 alta, 3 ultra
    }

    public class Juego : MonoBehaviour
    {
        public static Juego I;
        public Partida P = new Partida();
        public Nivel nivelActual; public string modActual;
        const string KEY = "TierraEnLlamas_Unity_v1";
        public static readonly string[] CALIDADES = { "Baja", "Media", "Alta", "Ultra" };

        public static Juego Asegurar()
        {
            if (I) return I;
            var go = new GameObject("Juego"); DontDestroyOnLoad(go); I = go.AddComponent<Juego>(); I.Cargar(); Datos.Iniciar(); I.AplicarCalidad();
            go.AddComponent<Rendimiento>(); go.AddComponent<Musica>();
            return I;
        }
        void Cargar() { var s = PlayerPrefs.GetString(KEY, ""); if (!string.IsNullOrEmpty(s)) { try { P = JsonUtility.FromJson<Partida>(s); } catch { P = new Partida(); } } }
        public void Guardar() { PlayerPrefs.SetString(KEY, JsonUtility.ToJson(P)); PlayerPrefs.Save(); }

        // ------------------------------------------------------------------ calidad gráfica
        // en automático: las gráficas integradas (Radeon de los Ryzen, Intel) van en "Medio" aunque reporten mucha memoria compartida
        public static bool GraficaIntegrada
        {
            get
            {
                string n = (SystemInfo.graphicsDeviceName + " " + SystemInfo.graphicsDeviceVendor).ToLowerInvariant();
                bool dedicada = n.Contains("nvidia") || n.Contains("geforce") || n.Contains("rtx") || n.Contains(" rx ") || n.Contains("radeon rx") || n.Contains("arc a");
                return !dedicada && (n.Contains("radeon graphics") || n.Contains("radeonsi") || n.Contains("vega") || n.Contains("renoir") || n.Contains("cezanne") || n.Contains("barcelo") || n.Contains("rembrandt") || n.Contains("phoenix") || n.Contains("lucienne") || n.Contains("intel") || n.Contains("llvmpipe") || n.Contains("integrated"));
            }
        }
        public int CalidadEfectiva => P.calidad >= 0 ? P.calidad : (Application.isMobilePlatform ? 1 : GraficaIntegrada ? 1 : (SystemInfo.graphicsMemorySize >= 3000 ? 3 : 2));
        public void AplicarCalidad()
        {
            int q = Mathf.Clamp(CalidadEfectiva, 0, 3);
            int n = QualitySettings.names.Length; QualitySettings.SetQualityLevel(Mathf.Clamp(Application.isMobilePlatform ? Mathf.Min(q, 1) : n - 1, 0, n - 1), true);
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a)
            {
                bool movil = Application.isMobilePlatform;
                // resolución interna reescalada con AMD FSR: casi igual de nítido y bastante más fluido
                a.renderScale = Rendimiento.escalaMax = new[] { 0.6f, 0.75f, 0.87f, 1f }[q] * (movil ? 0.9f : 1f);
                a.upscalingFilter = UpscalingFilterSelection.FSR; a.fsrOverrideSharpness = true; a.fsrSharpness = 0.8f;
                a.shadowDistance = new[] { 30f, 45f, 70f, 110f }[q];
                a.msaaSampleCount = movil ? new[] { 1, 1, 2, 2 }[q] : 1; // en PC el suavizado lo hace el TAA de la cámara
                a.shadowCascadeCount = new[] { 1, 1, 2, 3 }[q];
                bool integ = q <= 1 || GraficaIntegrada;
                a.mainLightShadowmapResolution = integ ? 1024 : 2048; a.maxAdditionalLightsCount = integ ? 2 : 4; // sombras más livianas y menos luces por objeto
                if (integ)
                {
                    // gráfica integrada: lo que más ancho de banda gasta (copias de la imagen y color HDR de 64 bits) se apaga;
                    // las sombras del sol se acortan (las hojas de cientos de árboles se dibujan otra vez para la sombra)
                    a.supportsCameraOpaqueTexture = false; a.supportsHDR = false;
                    a.shadowDistance = Mathf.Min(a.shadowDistance, 30f); a.shadowCascadeCount = 1;
                    a.renderScale = Rendimiento.escalaMax = Mathf.Min(a.renderScale, 0.7f);
                }
                // la oclusión ambiental (SSAO) es lo más caro en gráficas integradas: solo en Ultra
                try
                {
                    var campo = typeof(UniversalRenderPipelineAsset).GetField("m_RendererDataList", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance);
                    if (campo != null && campo.GetValue(a) is ScriptableRendererData[] datos) foreach (var d in datos) if (d) foreach (var f in d.rendererFeatures) if (f && f.name == "SSAO") f.SetActive(q >= 3);
                }
                catch (System.Exception ex) { Debug.LogWarning("SSAO: " + ex.Message); }
            }
            QualitySettings.lodBias = new[] { 0.6f, 0.9f, 1.4f, 2f }[q];
            QualitySettings.vSyncCount = 0; Application.targetFrameRate = 60; // sin VSync: no cae de golpe de 60 a 30 cuadros
            Time.maximumDeltaTime = 0.1f; Physics.autoSyncTransforms = false; Physics.reuseCollisionCallbacks = true; // si un cuadro tarda, la física no se pone a recuperar de golpe (eso hacía caer más los FPS)
            bool liviano = q <= 1 || GraficaIntegrada;
            foreach (var l in Object.FindObjectsByType<Light>(FindObjectsSortMode.None)) if (l.type == LightType.Directional && l.shadows != LightShadows.None) l.shadows = liviano ? LightShadows.Hard : LightShadows.Soft; // sombra dura: la mitad de costo
            if (liviano) QualitySettings.lodBias = Mathf.Min(QualitySettings.lodBias, 0.75f); // los árboles pasan antes a su versión simple
            // suavizado: TAA solo en gráficas dedicadas; en integradas y celular FXAA, que casi no cuesta
            foreach (var c in Camera.allCameras) { var ucd = c.GetUniversalAdditionalCameraData(); if (ucd) ucd.antialiasing = liviano ? AntialiasingMode.FastApproximateAntialiasing : AntialiasingMode.TemporalAntiAliasing; if (c.farClipPlane > 300) c.farClipPlane = liviano ? 600 : 900; } // la niebla tapa lo lejano igual
            // efectos de pantalla caros apagados en calidad baja y media (el resto del aspecto se mantiene)
            foreach (var v in Object.FindObjectsByType<Volume>(FindObjectsSortMode.None))
            {
                var pr = v.sharedProfile; if (!pr) continue;
                if (pr.TryGet<FilmGrain>(out var fg)) fg.active = !liviano; if (pr.TryGet<ChromaticAberration>(out var ab)) ab.active = !liviano;
                if (pr.TryGet<Bloom>(out var bl)) { bl.highQualityFiltering.Override(!liviano); bl.maxIterations.Override(liviano ? 4 : 6); }
            }
            AudioListener.volume = P.volumen;
            var t = Terrain.activeTerrain; if (t) Rendimiento.AjustarTerreno(t, q);
            Rendimiento.Base(q);
        }

        // ------------------------------------------------------------------ reputación con las facciones y finales
        public float Fac(string k) { var f = P.fac.Find(x => x.k == k); return f != null ? f.v : 0; }
        public void SumarFac(string k, float d) { var f = P.fac.Find(x => x.k == k); if (f == null) P.fac.Add(f = new ValorFaccion { k = k }); f.v = Mathf.Clamp(f.v + d, 0, 100); }
        public void IniciarFacciones(string rol)
        {
            P.fac.Clear(); var r = Json.D(Json.G(Datos.Roles, rol == "soldado" ? "soldado" : "guerrillero"));
            var sf = Json.D(Json.G(r, "startFactions")); if (sf != null) foreach (var kv in sf) P.fac.Add(new ValorFaccion { k = kv.Key, v = (float)(double)kv.Value });
        }
        // El final depende de la decisión en Bogotá y de lo que hiciste en todo el camino (honor, humanidad, facciones)
        public string ElegirFinal(Nivel final)
        {
            bool sol = P.rol == "soldado"; string pref = null;
            var el = P.elecciones.Find(x => x.StartsWith(final.id + ":"));
            if (el != null && final.eleccion != null) { int i = int.Parse(el.Substring(el.IndexOf(':') + 1)); if (i < final.eleccion.opciones.Count) pref = final.eleccion.opciones[i].final; }
            bool Cumple(string id)
            {
                switch (id)
                {
                    case "la_paz_imperfecta": case "sold_verdad": return P.hum >= 60 && P.honor >= 50;
                    case "el_hombre_del_estado": return Fac("FuerzaNacional") >= 60 && P.honor >= 45;
                    case "sold_uniforme": return Fac("FuerzaNacional") >= 65 && P.honor >= 45;
                    case "la_selva_lo_reclamo": return Fac("FrenteAmazonico") >= 65 && P.hum < 60;
                    case "sold_venganza": return P.hum < 55;
                    case "el_senor_del_norte": return Fac("CartelDelNorte") >= 55 && P.honor < 45;
                    case "sold_precio": return Fac("CartelDelNorte") >= 50 && P.honor < 45;
                    default: return true;
                }
            }
            string[] orden = sol ? new[] { "sold_verdad", "sold_uniforme", "sold_venganza", "sold_precio", "sold_ceniza" } : new[] { "la_paz_imperfecta", "el_hombre_del_estado", "la_selva_lo_reclamo", "el_senor_del_norte", "la_ceniza" };
            string fin = pref != null && Cumple(pref) ? pref : (pref != null ? orden[orden.Length - 1] : System.Array.Find(orden, Cumple));
            if (!P.finales.Contains(fin)) P.finales.Add(fin); Guardar(); return fin;
        }
        public static Dictionary<string, object> DatosFinal(string id)
        {
            foreach (var arch in new[] { "endings", "endings_soldado" })
            {
                var ta = Resources.Load<TextAsset>("Datos/" + arch); if (!ta) continue;
                var e = Json.D(Json.G(Json.D(Json.Parse(ta.text)), "endings")); var d = Json.D(Json.G(e, id)); if (d != null) return d;
            }
            return null;
        }

        // ------------------------------------------------------------------ escenas
        public void Jugar(Nivel n, string mod = null)
        {
            nivelActual = n; modActual = mod;
            var escena = n.id; // cada nivel u operación tiene su escena generada (Assets/TEL/Escenas)
            if (!Application.CanStreamedLevelBeLoaded(escena)) escena = Datos.Codigo(n.id);
            if (!Application.CanStreamedLevelBeLoaded(escena)) { Debug.LogError("No existe la escena " + n.id + ". Genera los departamentos en el menú Tierra en Llamas → 3."); return; }
            StartCoroutine(Cargar(escena, n));
        }
        System.Collections.IEnumerator Cargar(string escena, Nivel n)
        {
            var c = UI.Lienzo("Cargando", 200); DontDestroyOnLoad(c.gameObject);
            UI.Panel(c.transform, "Fondo", Vector2.zero, Vector2.one, Color.black);
            var t = UI.Texto(c.transform, "Cargando " + n.dept + "...", 40, TextAnchor.MiddleCenter, UI.Acento, Vector2.zero, Vector2.one);
            UI.Texto(c.transform, n.titulo, 24, TextAnchor.UpperCenter, UI.Claro, new Vector2(0.1f, 0.3f), new Vector2(0.9f, 0.42f));
            yield return null; yield return null;
            var op = SceneManager.LoadSceneAsync(escena);
            while (!op.isDone) { t.text = "Cargando " + n.dept + "...  " + Mathf.RoundToInt(op.progress / 0.9f * 100) + " %"; yield return null; }
            yield return null; yield return null; Destroy(c.gameObject);
        }
        public void VolverAlMenu() { nivelActual = null; modActual = null; Time.timeScale = 1; SceneManager.LoadScene("Menu"); }
        public void Completar(Nivel n) { if (!P.completadas.Contains(n.id)) P.completadas.Add(n.id); Guardar(); }
        public void AplicarOpcion(Nivel n, int idx)
        {
            var o = n.eleccion.opciones[idx]; P.honor = Mathf.Clamp(P.honor + o.honor, 0, 100); P.hum = Mathf.Clamp(P.hum + o.hum, 0, 100);
            foreach (var kv in o.fac) SumarFac(kv.Key, kv.Value);
            if (!string.IsNullOrEmpty(o.nota)) P.diario.Add(n.dept + ": " + o.nota);
            P.elecciones.RemoveAll(x => x.StartsWith(n.id + ":")); P.elecciones.Add(n.id + ":" + idx); modActual = o.mod; Guardar();
        }
        public bool Disponible(List<Nivel> camp, int i) => i == 0 || P.completadas.Contains(camp[i - 1].id);
        public string ConNombre(string t) => t.Replace("{nombre}", P.nombre).Replace("Ceniza", P.nombre);
    }

    // Rendimiento: resolución dinámica para sostener 60 cuadros por segundo, contador de FPS y ajuste del terreno.
    public class Rendimiento : MonoBehaviour
    {
        public static float fps = 60, escalaMax = 1; float acum, t; int cuadros, malos, buenos;
        // escalera de ahorro: si aun con la resolución mínima no llega a ~45 FPS, recorta sombras, distancia de árboles y pasto,
        // detalle a lo lejos y efectos; cuando sobra, lo devuelve. Nunca sube por encima de la calidad elegida.
        public static int nivelAhorro; static int q0 = 2; static float sombra0 = 70, arboles0 = 280, pasto0 = 60, lod0 = 1.4f;
        public static void Base(int q)
        {
            q0 = q; nivelAhorro = 0;
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) sombra0 = a.shadowDistance;
            var t = Terrain.activeTerrain; if (t) { arboles0 = t.treeDistance; pasto0 = t.detailObjectDistance; }
            lod0 = QualitySettings.lodBias; Luces();
        }
        static void AplicarAhorro()
        {
            float k = 1 - 0.18f * nivelAhorro; // 0 → 100 %, 4 → 28 %
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) { a.shadowDistance = Mathf.Max(18, sombra0 * k); if (nivelAhorro >= 2) a.shadowCascadeCount = 1; }
            var t = Terrain.activeTerrain; if (t) { t.treeDistance = Mathf.Max(70, arboles0 * k); t.detailObjectDistance = Mathf.Max(12, pasto0 * k); t.treeMaximumFullLODCount = nivelAhorro >= 3 ? 20 : 50; t.heightmapPixelError = 5 + nivelAhorro * 2; t.detailObjectDensity = Mathf.Max(0.3f, 1 - nivelAhorro * 0.15f); }
            QualitySettings.lodBias = Mathf.Max(0.5f, lod0 * k);
        }
        // luces de casas, tiendas e iglesias: solo se prenden las 2 más cercanas a la cámara (las luces son lo más caro en gráficas integradas)
        static readonly System.Collections.Generic.List<Light> lucesInt = new System.Collections.Generic.List<Light>(); static float tLuces;
        static void Luces()
        {
            lucesInt.Clear();
            foreach (var l in Object.FindObjectsByType<Light>(FindObjectsSortMode.None)) if (l.type == LightType.Point && (l.name == "luz_interior" || l.name == "luz_local" || l.name == "luz_iglesia")) { lucesInt.Add(l); l.enabled = false; }
        }
        static void LucesCercanas()
        {
            var cam = Camera.main; if (!cam || lucesInt.Count == 0) return; var p = cam.transform.position; Light a = null, b = null; float da = 22 * 22, db = 22 * 22;
            foreach (var l in lucesInt) { if (!l) continue; float d = (l.transform.position - p).sqrMagnitude; if (d < da) { db = da; b = a; da = d; a = l; } else if (d < db) { db = d; b = l; } }
            foreach (var l in lucesInt) if (l) l.enabled = l == a || (l == b && nivelAhorro < 2);
        }
        public static void AjustarTerreno(Terrain t, int q)
        {
            bool m = Application.isMobilePlatform;
            t.treeDistance = new[] { 100f, 140f, 280f, 400f }[q] * (m ? 0.8f : 1);
            t.detailObjectDistance = new[] { 20f, 35f, 60f, 90f }[q];
            t.detailObjectDensity = new[] { 0.3f, 0.6f, 1f, 1f }[q];
            t.heightmapPixelError = new[] { 12f, 8f, 5f, 3f }[q];
            t.basemapDistance = new[] { 50f, 80f, 150f, 250f }[q];
            t.treeMaximumFullLODCount = new[] { 30, 50, 150, 300 }[q];
        }
        void Update()
        {
            tLuces -= Time.unscaledDeltaTime; if (tLuces <= 0) { tLuces = 0.5f; LucesCercanas(); }
            acum += Time.unscaledDeltaTime; cuadros++;
            if (acum < 0.5f) return;
            fps = cuadros / acum; acum = 0; cuadros = 0;
            // siempre busca 60 FPS: primero baja la resolución interna (FSR la reescala), luego la escalera de ahorro
            if (Juego.I == null || !(GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) || Time.timeScale == 0) return;
            float minimo = fps < 30 ? 0.5f : Juego.I.P.calidad >= 0 ? Mathf.Min(escalaMax, 0.75f) : 0.5f; // si va muy lento, baja la resolución aunque la calidad esté puesta a mano
            if (fps < 50) { malos++; buenos = 0; } else if (fps > 58) { buenos++; malos = 0; } else { malos = 0; buenos = 0; }
            if (malos >= 2)
            {
                malos = 0;
                if (a.renderScale > minimo + 0.01f) a.renderScale = Mathf.Max(minimo, a.renderScale - (fps < 30 ? 0.12f : 0.06f));
                else if (nivelAhorro < 4) { nivelAhorro++; AplicarAhorro(); }
            }
            else if (buenos >= 8)
            {
                buenos = 0;
                if (nivelAhorro > 0) { nivelAhorro--; AplicarAhorro(); }
                else if (a.renderScale < escalaMax) a.renderScale = Mathf.Min(escalaMax, a.renderScale + 0.05f);
            }
        }
        static readonly FrameTiming[] tiempos = new FrameTiming[1]; static float cpuMs, gpuMs;
        void OnGUI()
        {
            if (Juego.I == null || !Juego.I.P.mostrarFps) return;
            var est = new GUIStyle(GUI.skin.label) { fontSize = Mathf.Max(14, Screen.height / 45) }; est.normal.textColor = fps >= 50 ? Color.green : fps >= 30 ? Color.yellow : Color.red;
            float esc = GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a ? a.renderScale : 1;
            // tiempo de procesador y de gráfica por cuadro: dice qué es lo que frena (CPU = lógica/física, GPU = dibujo)
            if (Time.frameCount % 15 == 0) { FrameTimingManager.CaptureFrameTimings(); if (FrameTimingManager.GetLatestTimings(1, tiempos) > 0) { cpuMs = (float)tiempos[0].cpuFrameTime; gpuMs = (float)tiempos[0].gpuFrameTime; } }
            string extra = cpuMs > 0 ? "  ·  CPU " + cpuMs.ToString("0") + " ms" + (gpuMs > 0 ? "  GPU " + gpuMs.ToString("0") + " ms" : "") + "  ·  ahorro " + nivelAhorro : "";
            GUI.Label(new Rect(10, Screen.height - est.fontSize * 2.2f, 900, est.fontSize * 2), Mathf.RoundToInt(fps) + " FPS  ·  resolución " + Mathf.RoundToInt(esc * 100) + " %" + extra, est);
        }
    }
}
