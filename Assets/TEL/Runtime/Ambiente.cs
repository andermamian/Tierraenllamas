// Ambiente de cada escena según la misión: hora (amanecer, día, atardecer, noche) con su cielo HDRI real,
// sol y niebla; lluvia y tormenta con relámpagos. Más pequeños objetos vivos: fogatas, molinos y pozos.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

namespace TEL
{
    public class Ambiente : MonoBehaviour
    {
        public Material cieloDia, cieloAtardecer, cieloNoche, cieloNublado; public Light sol; public Color niebla = Color.gray; public float densidadNiebla = 0.012f;
        public static float NivelAgua = float.NegativeInfinity; // altura del agua de ríos y mar (para nadar)
        public static readonly List<(Vector3 c, float r)> Lagunas = new List<(Vector3, float)>();
        // altura del agua en un punto (río, mar o laguna)
        public static float Agua(Vector3 p) { float y = NivelAgua; foreach (var (c, r) in Lagunas) if ((p.x - c.x) * (p.x - c.x) + (p.z - c.z) * (p.z - c.z) < r * r) y = Mathf.Max(y, c.y); return y; }
        // con la cámara debajo del agua todo se ve turbio y verdoso
        static bool bajoAgua; static Color nieblaSeca, fondoSeco; static float densSeca; static CameraClearFlags cieloSeco;
        public static void BajoAgua(bool si, Camera cam)
        {
            if (si == bajoAgua) return; bajoAgua = si; if (si) { nieblaSeca = RenderSettings.fogColor; densSeca = RenderSettings.fogDensity; if (cam) { cieloSeco = cam.clearFlags; fondoSeco = cam.backgroundColor; } }
            var turbio = EsNoche ? new Color(0.02f, 0.05f, 0.06f) : new Color(0.13f, 0.24f, 0.2f); RenderSettings.fogColor = si ? turbio : nieblaSeca; RenderSettings.fogDensity = si ? 0.17f : densSeca; if (cam) { cam.clearFlags = si ? CameraClearFlags.SolidColor : cieloSeco; cam.backgroundColor = si ? turbio : fondoSeco; }
        }
        public static void Secar() { bajoAgua = false; Lagunas.Clear(); }
        public ReflectionProbe sonda; ParticleSystem lluvia; bool tormenta; float tRayo; float intensidadSol;

        public static bool EsNoche; public static float fuerzaRayos; // rayos de sol entre los árboles (Bosque.cs)
        public void Aplicar(string hora, string clima)
        {
            EsNoche = hora == "noche" || hora == "madrugada";
            bool nub = clima == "lluvia" || clima == "tormenta" || clima == "niebla";
            Material cielo = hora == "noche" ? cieloNoche : hora == "atardecer" || hora == "amanecer" ? cieloAtardecer : nub ? (cieloNublado ? cieloNublado : cieloDia) : cieloDia;
            if (!cielo) cielo = cieloDia; if (cielo) { if (Application.isPlaying) { cielo = new Material(cielo); if (hora != "noche" && !nub) cielo.SetFloat("_Exposure", 0.82f); } RenderSettings.skybox = cielo; }
            Color c; float inten; Vector3 rot;
            switch (hora)
            {
                case "amanecer": c = new Color(1f, 0.78f, 0.6f); inten = 1.15f; rot = new Vector3(9, 75, 0); break;
                case "atardecer": c = new Color(1f, 0.71f, 0.5f); inten = 1.2f; rot = new Vector3(11, 255, 0); break;
                case "noche": c = new Color(0.55f, 0.65f, 0.95f); inten = 0.16f; rot = new Vector3(40, 150, 0); break;
                default: c = new Color(1f, 0.95f, 0.86f); inten = 1.7f; rot = new Vector3(52, 35, 0); break;
            }
            if (nub) { inten *= 0.45f; c = Color.Lerp(c, new Color(0.8f, 0.85f, 0.9f), 0.5f); }
            if (sol) { sol.color = c; sol.intensity = inten; sol.transform.rotation = Quaternion.Euler(rot); sol.shadows = LightShadows.Soft; sol.shadowStrength = nub ? 0.55f : 0.9f; RenderSettings.sun = sol; }
            intensidadSol = inten;
            // luz de relleno en tres partes: azul del cielo por arriba, horizonte a los lados y el rebote cálido del suelo por debajo
            Color cs, ce, ct; bool baja = hora == "amanecer" || hora == "atardecer";
            if (EsNoche) { cs = new Color(0.075f, 0.095f, 0.17f); ce = new Color(0.045f, 0.06f, 0.1f); ct = new Color(0.02f, 0.024f, 0.035f); }
            else if (nub) { cs = new Color(0.58f, 0.63f, 0.68f); ce = new Color(0.5f, 0.53f, 0.55f); ct = new Color(0.2f, 0.19f, 0.16f); }
            else if (baja) { cs = new Color(0.44f, 0.46f, 0.6f); ce = new Color(0.5f, 0.45f, 0.44f); ct = new Color(0.17f, 0.14f, 0.11f); }
            else { cs = new Color(0.62f, 0.75f, 0.98f); ce = new Color(0.52f, 0.55f, 0.5f); ct = new Color(0.24f, 0.2f, 0.12f); }
            RenderSettings.ambientMode = AmbientMode.Trilight; RenderSettings.ambientSkyColor = cs.gamma; RenderSettings.ambientEquatorColor = ce.gamma; RenderSettings.ambientGroundColor = ct.gamma;
            Shader.SetGlobalVector("_TELCielo", new Vector4(cs.r, cs.g, cs.b, 1)); Shader.SetGlobalVector("_TELLado", new Vector4(ce.r, ce.g, ce.b, 1)); Shader.SetGlobalVector("_TELSuelo", new Vector4(ct.r, ct.g, ct.b, 1));
            fuerzaRayos = EsNoche || nub ? 0 : baja ? 1.25f : 0.7f; if (Application.isPlaying) Revelado(hora, nub);
            RenderSettings.fog = true; RenderSettings.fogMode = FogMode.ExponentialSquared;
            float dens = densidadNiebla * (clima == "niebla" ? 2.6f : clima == "lluvia" ? 1.7f : clima == "tormenta" ? 2f : 1f) * (hora == "noche" ? 1.2f : 1);
            RenderSettings.fogDensity = dens;
            Color nc = niebla; if (hora == "noche") nc = new Color(0.07f, 0.08f, 0.11f); else if (hora != "dia") nc = Color.Lerp(niebla, new Color(0.74f, 0.66f, 0.62f), 0.45f); if (nub) nc = Color.Lerp(nc, new Color(0.5f, 0.53f, 0.55f), 0.5f);
            RenderSettings.fogColor = nc;
            bool oscuro = hora == "noche" || hora == "atardecer" || hora == "amanecer" || clima == "tormenta";
            foreach (var l in FindObjectsByType<Light>(FindObjectsSortMode.None)) if (l.name == "luz_interior") l.enabled = oscuro;
            DynamicGI.UpdateEnvironment();
            if (sonda) { sonda.mode = ReflectionProbeMode.Realtime; sonda.refreshMode = ReflectionProbeRefreshMode.ViaScripting; sonda.RenderProbe(); }
            if (clima == "lluvia" || clima == "tormenta") Lluvia(clima == "tormenta");
            SonidoAmbiente(hora, clima);
        }
        // "revelado" de la imagen según la hora, como el color de una película: sombras con detalle, verdes vivos y tibio en las luces
        void Revelado(string hora, bool nub)
        {
            bool baja = hora == "amanecer" || hora == "atardecer";
            foreach (var v in FindObjectsByType<Volume>(FindObjectsSortMode.None))
            {
                if (!v.sharedProfile) continue; var p = v.profile; // copia: no toca el archivo
                if (p.TryGet<ColorAdjustments>(out var ca)) { ca.postExposure.Override(EsNoche ? 0.4f : nub ? 0.22f : 0.12f); ca.contrast.Override(nub ? 12 : 17); ca.saturation.Override(EsNoche ? -14 : nub ? -10 : -5); ca.colorFilter.Override(Color.white); }
                if (p.TryGet<Tonemapping>(out var tm)) tm.mode.Override(TonemappingMode.Neutral); // el modo ACES volvía neón los verdes y naranja la tierra
                if (p.TryGet<WhiteBalance>(out var wb)) { wb.temperature.Override(EsNoche ? -12 : baja ? 5 : nub ? -4 : 2); wb.tint.Override(0); }
                if (p.TryGet<ShadowsMidtonesHighlights>(out var sm)) { sm.shadows.Override(new Vector4(0.95f, 1f, 1.08f, 0.035f)); sm.midtones.Override(new Vector4(1.01f, 1.01f, 0.97f, 0.02f)); sm.highlights.Override(new Vector4(1.02f, 1.0f, 0.97f, 0)); }
                if (p.TryGet<Bloom>(out var bl)) { bl.threshold.Override(1.0f); bl.intensity.Override(EsNoche ? 0.9f : baja ? 0.75f : 0.45f); bl.scatter.Override(0.72f); }
                if (p.TryGet<Vignette>(out var vg)) vg.intensity.Override(0.2f);
            }
        }
        // fondo sonoro del lugar: selva, páramo, llano, costa, ciudad, desierto, de día o de noche
        void SonidoAmbiente(string hora, string clima)
        {
            var n = Juego.I ? Juego.I.nivelActual : null; string b = n != null ? n.bioma : "selva"; bool noche = hora == "noche";
            string pista = noche ? (b == "selva" || b == "pacifico" || b == "caribe" || b == "isla" || b == "llanos" ? "noche_selva" : "noche")
                : b == "selva" || b == "pacifico" ? "selva" : b == "paramo" || b == "andes" ? "paramo" : b == "caribe" || b == "isla" ? "costa" : b == "ciudad" ? "ciudad" : b == "desierto" ? "viento" : "campo";
            var clip = Sfx.Archivo("amb_" + pista); if (!clip) return;
            var a = new GameObject("SonidoAmbiente").AddComponent<AudioSource>(); a.clip = clip; a.loop = true; a.spatialBlend = 0; a.priority = 10;
            a.volume = (clima == "tormenta" ? 0.25f : 0.5f) * (Juego.I ? Juego.I.P.volumen : 1); a.time = Random.Range(0, clip.length * 0.9f); a.Play();
        }
        void Lluvia(bool fuerte)
        {
            tormenta = fuerte; var go = new GameObject("Lluvia"); lluvia = go.AddComponent<ParticleSystem>(); lluvia.Stop();
            var m = lluvia.main; m.loop = true; m.startLifetime = 0.9f; m.startSpeed = 24; m.startSize3D = true; m.startSizeX = 0.008f; m.startSizeY = 0.22f; m.startSizeZ = 0.008f; m.maxParticles = Application.isMobilePlatform ? 1000 : 3500; m.simulationSpace = ParticleSystemSimulationSpace.World; m.startColor = new Color(0.75f, 0.8f, 0.85f, 0.45f);
            var e = lluvia.emission; e.rateOverTime = (fuerte ? 1.5f : 1f) * (Application.isMobilePlatform ? 700 : 2200);
            var s = lluvia.shape; s.shapeType = ParticleSystemShapeType.Box; s.scale = new Vector3(36, 1, 36); go.transform.rotation = Quaternion.Euler(90, 0, 0);
            var r = go.GetComponent<ParticleSystemRenderer>(); r.renderMode = ParticleSystemRenderMode.Stretch; r.velocityScale = 0.012f; r.lengthScale = 1;
            var mat = new Material(Sombreadores.Particulas); mat.SetFloat("_Surface", 1); mat.color = new Color(0.75f, 0.8f, 0.85f, 0.22f); mat.renderQueue = 3000; r.sharedMaterial = mat;
            var col = lluvia.collision; col.enabled = false; col.type = ParticleSystemCollisionType.World; col.lifetimeLoss = 1; col.quality = ParticleSystemCollisionQuality.Low;
            lluvia.Play();
            var a = new GameObject("SonidoLluvia").AddComponent<AudioSource>(); var amb = Sfx.Archivo("amb_lluvia"); a.clip = amb ? amb : RuidoLluvia(); a.loop = true; a.volume = (fuerte ? 0.6f : 0.4f) * (Juego.I ? Juego.I.P.volumen : 1); a.spatialBlend = 0; a.Play();
        }
        static AudioClip RuidoLluvia()
        {
            int sr = 22050, n = sr * 4; var d = new float[n]; var R = new System.Random(3); float lp = 0;
            for (int i = 0; i < n; i++) { float x = (float)(R.NextDouble() * 2 - 1); lp += (x - lp) * 0.35f; d[i] = lp * 0.5f + (R.NextDouble() < 0.002 ? x : 0); }
            var c = AudioClip.Create("lluvia", n, 1, sr, false); c.SetData(d, 0); return c;
        }
        void Update()
        {
            var cam = Camera.main;
            if (lluvia && cam)
            {
                lluvia.transform.position = cam.transform.position + Vector3.up * 14 + cam.transform.forward * 8;
                // bajo techo no llueve (las gotas no chocan con nada para no gastar rendimiento)
                var em = lluvia.emission; bool techo = Physics.Raycast(cam.transform.position, Vector3.up, 15, ~0, QueryTriggerInteraction.Ignore); if (em.enabled == techo) em.enabled = !techo;
            }
            if (tormenta && sol)
            {
                tRayo -= Time.deltaTime;
                if (tRayo <= 0) { tRayo = Random.Range(6f, 16f); StartCoroutine(Rayo()); }
            }
        }
        System.Collections.IEnumerator Rayo()
        {
            float b = sol.intensity; sol.intensity = 3; yield return new WaitForSeconds(0.08f); sol.intensity = b; yield return new WaitForSeconds(0.12f); sol.intensity = 2.2f; yield return new WaitForSeconds(0.06f); sol.intensity = b;
            yield return new WaitForSeconds(Random.Range(0.6f, 2.5f)); if (Camera.main) Sfx.En(Sfx.Trueno(), Camera.main.transform.position + Random.onUnitSphere * 50, 0.9f, 500, Random.Range(0.85f, 1.05f));
        }
    }

    public class Fogata : MonoBehaviour
    {
        Light luz; float b;
        void Start()
        {
            luz = new GameObject("luz").AddComponent<Light>(); luz.transform.SetParent(transform, false); luz.transform.localPosition = Vector3.up * 0.6f; luz.type = LightType.Point; luz.color = new Color(1, 0.55f, 0.25f); luz.range = 9; luz.intensity = b = 2.2f; luz.shadows = LightShadows.None;
            var ps = gameObject.AddComponent<ParticleSystem>(); ps.Stop(); var m = ps.main; m.startLifetime = new ParticleSystem.MinMaxCurve(0.5f, 1f); m.startSpeed = new ParticleSystem.MinMaxCurve(0.6f, 1.4f); m.startSize = new ParticleSystem.MinMaxCurve(0.25f, 0.6f); m.startColor = new Color(1, 0.55f, 0.2f, 0.9f); m.simulationSpace = ParticleSystemSimulationSpace.World;
            var e = ps.emission; e.rateOverTime = 26; var s = ps.shape; s.shapeType = ParticleSystemShapeType.Circle; s.radius = 0.3f; s.rotation = new Vector3(-90, 0, 0);
            var sz = ps.sizeOverLifetime; sz.enabled = true; sz.size = new ParticleSystem.MinMaxCurve(1, AnimationCurve.Linear(0, 1, 1, 0));
            var mat = new Material(Sombreadores.Particulas); mat.SetFloat("_Surface", 1); mat.SetFloat("_Blend", 2); mat.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha); mat.SetInt("_DstBlend", (int)BlendMode.One); mat.SetInt("_ZWrite", 0); mat.renderQueue = 3000; mat.EnableKeyword("_SURFACE_TYPE_TRANSPARENT"); mat.color = new Color(1, 0.6f, 0.25f, 1);
            GetComponent<ParticleSystemRenderer>().sharedMaterial = mat; ps.Play();
        }
        float tCerca;
        void Update()
        {
            if (!luz) return;
            tCerca -= Time.deltaTime; if (tCerca <= 0) { tCerca = 0.5f; var c = Camera.main; luz.enabled = c && (c.transform.position - transform.position).sqrMagnitude < 35 * 35; } // la luz de la fogata solo cerca
            if (luz.enabled) luz.intensity = b * (0.8f + Mathf.PerlinNoise(Time.time * 6, 0) * 0.4f);
        }
    }
    public class Giro : MonoBehaviour { public Vector3 eje = Vector3.forward; public float grados = 40; void Update() { transform.Rotate(eje, grados * Time.deltaTime, Space.Self); } }
    public class Cabeceo : MonoBehaviour { public float amplitud = 18, velocidad = 1.2f; Quaternion b; void Start() { b = transform.localRotation; } void Update() { transform.localRotation = b * Quaternion.Euler(Mathf.Sin(Time.time * velocidad) * amplitud, 0, 0); } }
}
