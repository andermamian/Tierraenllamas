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
        public bool imagenNitida = true; // reescalado inteligente STP de Unity (parecido a DLSS, sirve en cualquier gráfica); apagado: FSR 1, más liviano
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
            go.AddComponent<Rendimiento>(); go.AddComponent<Musica>(); if (Application.isMobilePlatform) Screen.sleepTimeout = SleepTimeout.NeverSleep; // la pantalla no se apaga en los diálogos
            return I;
        }
        void Cargar() { var s = PlayerPrefs.GetString(KEY, ""); if (!string.IsNullOrEmpty(s)) { try { P = JsonUtility.FromJson<Partida>(s); } catch { P = new Partida(); } } }
        void OnApplicationPause(bool fuera) { if (fuera) { Guardar(); Entrada.Limpiar(); } } // al salir a otra app se guarda y se sueltan los botones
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
        public static void Oclusion(bool si)
        {
            if (!(GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a)) return;
            try
            {
                var campo = typeof(UniversalRenderPipelineAsset).GetField("m_RendererDataList", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance);
                if (campo != null && campo.GetValue(a) is ScriptableRendererData[] datos) foreach (var d in datos) if (d) foreach (var f in d.rendererFeatures) if (f && f.name == "SSAO") f.SetActive(si);
            }
            catch (System.Exception ex) { Debug.LogWarning("SSAO: " + ex.Message); }
        }
        public void AplicarCalidad()
        {
            int q = Mathf.Clamp(CalidadEfectiva, 0, 3);
            int n = QualitySettings.names.Length; QualitySettings.SetQualityLevel(Mathf.Clamp(Application.isMobilePlatform ? Mathf.Min(q, 1) : n - 1, 0, n - 1), true);
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a)
            {
                bool movil = Application.isMobilePlatform;
                // resolución interna reescalada con AMD FSR: casi igual de nítido y bastante más fluido
                a.renderScale = Rendimiento.escalaMax = new[] { 0.6f, 0.75f, 0.87f, 1f }[q] * (movil ? 0.9f : 1f);
                bool stp = !movil && P.imagenNitida && !Rendimiento.stpLento && STP.IsSupported(); a.upscalingFilter = stp ? UpscalingFilterSelection.STP : UpscalingFilterSelection.FSR; a.fsrOverrideSharpness = true; a.fsrSharpness = 0.8f;
                a.shadowDistance = new[] { 30f, 45f, 70f, 110f }[q];
                a.msaaSampleCount = movil ? new[] { 1, 1, 2, 2 }[q] : 1; // en PC el suavizado lo hace el TAA de la cámara
                a.shadowCascadeCount = new[] { 1, 1, 2, 3 }[q];
                bool integ = q <= 1 || GraficaIntegrada;
                a.mainLightShadowmapResolution = integ ? 1024 : 2048; a.maxAdditionalLightsCount = integ ? 2 : 4; // sombras más livianas y menos luces por objeto
                if (integ)
                {
                    // gráfica integrada: lo que más ancho de banda gasta (copias de la imagen y color HDR de 64 bits) se apaga;
                    // las sombras del sol se acortan (las hojas de cientos de árboles se dibujan otra vez para la sombra)
                    // el color HDR se queda, pero en 32 bits: pesa lo mismo que el normal y sin él el cielo salía quemado y el suelo negro
                    a.supportsCameraOpaqueTexture = false; a.supportsHDR = true; a.hdrColorBufferPrecision = HDRColorBufferPrecision._32Bits; a.supportsCameraDepthTexture = q >= 3; a.colorGradingLutSize = 32;
                    a.shadowDistance = Mathf.Min(a.shadowDistance, 30f); a.shadowCascadeCount = 1;
                    Rendimiento.escalaMax = Mathf.Min(a.renderScale, 0.85f); a.renderScale = Mathf.Min(a.renderScale, 0.75f); // empieza en 75 % y sube si sobra
                }
                Oclusion(q >= 3); // la oclusión ambiental: siempre en Ultra; en los demás la enciende Rendimiento si sobran FPS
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
                var pr = v.HasInstantiatedProfile() ? v.profile : v.sharedProfile; if (!pr) continue;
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
                var e = Json.D(Json.G(Json.D(Json.Parse(ta.text)), "endings")); var d = Json.D(Json.G(e, id)); if (d != null) return Bandos.Final(id, d);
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
        public static int nivelAhorro; static int q0 = 2; static float sombra0 = 70, lod0 = 1.4f;
        public static void Base(int q)
        {
            q0 = q; nivelAhorro = 0; nivelExtra = 0; sobra = 0;
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) sombra0 = a.shadowDistance;
            lod0 = QualitySettings.lodBias; Luces();
        }
        static void AplicarAhorro()
        {
            float k = 1 - 0.18f * nivelAhorro; // 0 → 100 %, 4 → 28 %
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) { a.shadowDistance = Mathf.Max(18, sombra0 * k); if (nivelAhorro >= 2) a.shadowCascadeCount = 1; }
            var t = Terrain.activeTerrain; if (t) { AjustarTerreno(t, q0); t.heightmapPixelError += nivelAhorro * 2; if (!Bosque.I) { t.treeDistance = Mathf.Max(70, t.treeDistance * k); t.detailObjectDistance = Mathf.Max(12, t.detailObjectDistance * k); } }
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
            float dA = new[] { 100f, 140f, 280f, 400f }[q] * (m ? 0.8f : 1), k = 1 - 0.18f * nivelAhorro; bool liv = q <= 1 || Juego.GraficaIntegrada;
            t.treeDistance = Bosque.I ? 0 : dA; t.detailObjectDistance = Bosque.I ? 0 : new[] { 20f, 35f, 60f, 90f }[q];
            // el bosque se dibuja en grupos (Bosque.cs): distancia, pasto y cuántos árboles van con todo el detalle
            Bosque.distancia = Mathf.Max(90, dA * k); Bosque.radioPasto = Mathf.Max(12, new[] { 14f, 22f, 32f, 42f }[q] * (m ? 0.75f : liv ? 0.9f : 1) * k); Bosque.densidad = Mathf.Max(0.35f, (m ? 0.6f : 1) * (1 - 0.13f * nivelAhorro)); Bosque.cercania = new[] { 0.55f, 0.75f, 1f, 1.5f }[q] * (m ? 0.7f : 1) * Mathf.Lerp(1, 0.6f, nivelAhorro / 4f); Bosque.rayos = q >= 1 && nivelAhorro < 3;
            t.detailObjectDensity = new[] { 0.3f, 0.6f, 1f, 1f }[q];
            t.heightmapPixelError = new[] { 12f, 8f, 5f, 3f }[q];
            t.basemapDistance = Mathf.Min(new[] { 50f, 80f, 150f, 250f }[q], liv ? 55 : 1000); // de lejos el suelo usa una sola textura ya mezclada: 7 capas con relieve son lo más caro en gráficas integradas
            t.treeMaximumFullLODCount = new[] { 30, 50, 150, 300 }[q];
        }
        void Update()
        {
            Medir(); tLuces -= Time.unscaledDeltaTime; if (tLuces <= 0) { tLuces = 0.5f; LucesCercanas(); }
            acum += Time.unscaledDeltaTime; cuadros++;
            if (acum < 0.5f) return;
            fps = cuadros / acum; acum = 0; cuadros = 0; if (Time.timeScale > 0) { VigilarSTP(); Mejoras(); }
            // siempre busca 60 FPS: primero baja la resolución interna (FSR la reescala), luego la escalera de ahorro
            if (Juego.I == null || !(GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) || Time.timeScale == 0) return;
            float minimo = fps < 30 ? 0.5f : Juego.I.P.calidad >= 0 ? Mathf.Min(escalaMax, 0.75f) : 0.5f; // si va muy lento, baja la resolución aunque la calidad esté puesta a mano
            if (fps < 50) { malos++; buenos = 0; } else if (fps > 58) { buenos++; malos = 0; } else { malos = 0; buenos = 0; }
            if (malos >= 2)
            {
                malos = 0;
                // si lo lento es el procesador, bajar la resolución no ayuda y solo se ve borroso: se recorta lo que se dibuja
                if (cpuPrincipal > 0 && cpuPrincipal > 780f / fps && nivelAhorro < 4 && a.renderScale <= 0.7f) { nivelAhorro++; AplicarAhorro(); }
                else if (a.renderScale > minimo + 0.01f) a.renderScale = Mathf.Max(minimo, a.renderScale - (fps < 30 ? 0.12f : 0.06f));
                else if (nivelAhorro < 4) { nivelAhorro++; AplicarAhorro(); }
            }
            else if (buenos >= 8)
            {
                buenos = 0;
                if (nivelAhorro > 0) { nivelAhorro--; AplicarAhorro(); }
                else if (a.renderScale < escalaMax) a.renderScale = Mathf.Min(escalaMax, a.renderScale + 0.05f);
            }
        }
        // el reescalado inteligente junta varios cuadros para sacar más detalle, pero le cuesta a la gráfica: si no da, se pasa solo a FSR
        public static bool stpLento; static int lentos;
        public static bool UsaSTP => GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset u && u.upscalingFilter == UpscalingFilterSelection.STP;
        static void VigilarSTP()
        {
            if (!UsaSTP || Mision.I == null || !Mision.I.enCurso) { lentos = 0; return; }
            bool culpaGrafica = cpuPrincipal <= 0 || cpuPrincipal < 600f / Mathf.Max(1, fps); lentos = fps < 32 && culpaGrafica ? lentos + 1 : 0; if (lentos < 12) return;
            lentos = 0; stpLento = true; if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a) a.upscalingFilter = UpscalingFilterSelection.FSR;
            Debug.Log("RENDIMIENTO imagen nítida (STP) apagada: la gráfica no alcanzaba"); HUD.I?.Aviso("Imagen rápida activada para que el juego vaya fluido (se cambia en Pausa)", 5);
        }
        // al revés del ahorro: si sobran FPS se encienden de a una mejoras de imagen, y la que haga caer el juego se apaga y no vuelve
        // 1 sombras más lejos · 2 sombras suaves · 3 oclusión (rincones oscuros bajo techos, costales y ropa)
        public static int nivelExtra; static int topeExtra = 3, sobra; static float extraDesde;
        static void Mejoras()
        {
            if (Application.isMobilePlatform || Mision.I == null || !Mision.I.enCurso || Juego.I == null || q0 == 0) return;
            if (nivelExtra > 0 && (fps < 50 || nivelAhorro > 0)) { if (Time.unscaledTime - extraDesde < 25) topeExtra = nivelExtra - 1; nivelExtra--; sobra = 0; PonerExtra(); return; }
            sobra = fps > 57 && nivelAhorro == 0 && (cpuPrincipal <= 0 || cpuDibujo < 12) ? sobra + 1 : 0; if (sobra < 14 || nivelExtra >= topeExtra) return; sobra = 0; nivelExtra++; extraDesde = Time.unscaledTime; PonerExtra();
        }
        static void PonerExtra()
        {
            if (!(GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a)) return; a.shadowDistance = Mathf.Max(sombra0, nivelExtra >= 1 ? 48 : 0); if (nivelExtra >= 1) escalaMax = Mathf.Max(escalaMax, 0.87f); if (nivelExtra >= 1) { a.shadowCascadeCount = Mathf.Max(a.shadowCascadeCount, 2); a.mainLightShadowmapResolution = 2048; } else if (Juego.GraficaIntegrada) { a.shadowCascadeCount = 1; a.mainLightShadowmapResolution = 1024; }
            var sol = RenderSettings.sun; if (sol && sol.shadows != LightShadows.None && Juego.GraficaIntegrada) sol.shadows = nivelExtra >= 2 ? LightShadows.Soft : LightShadows.Hard; Juego.Oclusion(nivelExtra >= 3 || q0 >= 3); Debug.Log("RENDIMIENTO mejoras de imagen: nivel " + nivelExtra);
        }
        static readonly FrameTiming[] tiempos = new FrameTiming[1]; static float cpuMs, gpuMs, cpuPrincipal, cpuDibujo; float tInforme = 20;
        void Medir()
        {
            if (Time.frameCount % 15 != 0) return; FrameTimingManager.CaptureFrameTimings(); if (FrameTimingManager.GetLatestTimings(1, tiempos) == 0) return;
            // cpuMainThreadFrameTime incluye la espera por la gráfica: se le resta para saber cuánto trabaja de verdad el procesador
            cpuMs = (float)tiempos[0].cpuFrameTime; gpuMs = (float)tiempos[0].gpuFrameTime; cpuPrincipal = Mathf.Max(0, (float)(tiempos[0].cpuMainThreadFrameTime - tiempos[0].cpuMainThreadPresentWaitTime)); cpuDibujo = (float)tiempos[0].cpuRenderThreadFrameTime;
            // cada 20 s queda una línea en el registro: con eso se sabe qué frena sin tener que adivinar
            if (Time.unscaledTime > tInforme) { tInforme = Time.unscaledTime + 20; Debug.Log("RENDIMIENTO " + fps.ToString("0") + " FPS · lógica " + cpuPrincipal.ToString("0.0") + " ms · dibujo " + cpuDibujo.ToString("0.0") + " ms · gráfica " + gpuMs.ToString("0.0") + " ms · árboles " + Bosque.dibujados + " en " + Bosque.llamadas + " llamadas · personas " + IA.Todos.Count + " · animales " + Animal.Todos.Count + (!Application.isMobilePlatform && SystemInfo.batteryStatus == BatteryStatus.Discharging ? " · CON BATERÍA (sin cargador)" : "") + " · ahorro " + nivelAhorro + " · mejoras " + nivelExtra + " · imagen " + (UsaSTP ? "STP" : "FSR")); }
        }
        void OnGUI()
        {
            if (Event.current.type != EventType.Repaint || Juego.I == null || !Juego.I.P.mostrarFps) return;
            var est = new GUIStyle(GUI.skin.label) { fontSize = Mathf.Max(14, Screen.height / 45) }; est.normal.textColor = fps >= 50 ? Color.green : fps >= 30 ? Color.yellow : Color.red;
            float esc = GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset a ? a.renderScale : 1;
            // tiempo de procesador y de gráfica por cuadro: dice qué es lo que frena (CPU = lógica/física, GPU = dibujo)
            string extra = cpuMs > 0 ? "  ·  lógica " + cpuPrincipal.ToString("0") + " ms  dibujo " + cpuDibujo.ToString("0") + " ms" + (gpuMs > 0 ? "  gráfica " + gpuMs.ToString("0") + " ms" : "") + "  ·  ahorro " + nivelAhorro : "";
            GUI.Label(new Rect(10, Screen.height - est.fontSize * 2.2f, 900, est.fontSize * 2), Mathf.RoundToInt(fps) + " FPS  ·  resolución " + Mathf.RoundToInt(esc * 100) + " % " + (UsaSTP ? "STP" : "FSR") + extra, est);
        }
    }
}
