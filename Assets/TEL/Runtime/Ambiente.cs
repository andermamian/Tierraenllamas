// Ambiente de cada escena según la misión: hora (amanecer, día, atardecer, noche) con su cielo HDRI real,
// sol y niebla; lluvia y tormenta con relámpagos. Más pequeños objetos vivos: fogatas, molinos y pozos.
using UnityEngine;
using UnityEngine.Rendering;

namespace TEL
{
    public class Ambiente : MonoBehaviour
    {
        public Material cieloDia, cieloAtardecer, cieloNoche, cieloNublado; public Light sol; public Color niebla = Color.gray; public float densidadNiebla = 0.012f;
        public static float NivelAgua = float.NegativeInfinity; // altura del agua de ríos y mar (para nadar)
        public ReflectionProbe sonda; ParticleSystem lluvia; bool tormenta; float tRayo; float intensidadSol;

        public static bool EsNoche;
        public void Aplicar(string hora, string clima)
        {
            EsNoche = hora == "noche" || hora == "madrugada";
            bool nub = clima == "lluvia" || clima == "tormenta" || clima == "niebla";
            Material cielo = hora == "noche" ? cieloNoche : hora == "atardecer" || hora == "amanecer" ? cieloAtardecer : nub ? (cieloNublado ? cieloNublado : cieloDia) : cieloDia;
            if (!cielo) cielo = cieloDia; if (cielo) RenderSettings.skybox = cielo;
            Color c; float inten; Vector3 rot;
            switch (hora)
            {
                case "amanecer": c = new Color(1f, 0.68f, 0.45f); inten = 0.9f; rot = new Vector3(9, 75, 0); break;
                case "atardecer": c = new Color(1f, 0.6f, 0.38f); inten = 1.0f; rot = new Vector3(11, 255, 0); break;
                case "noche": c = new Color(0.55f, 0.65f, 0.95f); inten = 0.16f; rot = new Vector3(40, 150, 0); break;
                default: c = new Color(1f, 0.95f, 0.86f); inten = 1.7f; rot = new Vector3(52, 35, 0); break;
            }
            if (nub) { inten *= 0.45f; c = Color.Lerp(c, new Color(0.8f, 0.85f, 0.9f), 0.5f); }
            if (sol) { sol.color = c; sol.intensity = inten; sol.transform.rotation = Quaternion.Euler(rot); sol.shadows = LightShadows.Soft; sol.shadowStrength = nub ? 0.55f : 0.9f; RenderSettings.sun = sol; }
            intensidadSol = inten;
            RenderSettings.ambientMode = AmbientMode.Skybox; RenderSettings.ambientIntensity = hora == "noche" ? 0.5f : 1f;
            RenderSettings.fog = true; RenderSettings.fogMode = FogMode.ExponentialSquared;
            float dens = densidadNiebla * (clima == "niebla" ? 2.6f : clima == "lluvia" ? 1.7f : clima == "tormenta" ? 2f : 1f) * (hora == "noche" ? 1.2f : 1);
            RenderSettings.fogDensity = dens;
            Color nc = niebla; if (hora == "noche") nc = new Color(0.07f, 0.08f, 0.11f); else if (hora != "dia") nc = Color.Lerp(niebla, new Color(0.8f, 0.55f, 0.4f), 0.35f); if (nub) nc = Color.Lerp(nc, new Color(0.5f, 0.53f, 0.55f), 0.5f);
            RenderSettings.fogColor = nc;
            bool oscuro = hora == "noche" || hora == "atardecer" || hora == "amanecer" || clima == "tormenta";
            foreach (var l in FindObjectsByType<Light>(FindObjectsSortMode.None)) if (l.name == "luz_interior") l.enabled = oscuro;
            DynamicGI.UpdateEnvironment();
            if (sonda) { sonda.mode = ReflectionProbeMode.Realtime; sonda.refreshMode = ReflectionProbeRefreshMode.ViaScripting; sonda.RenderProbe(); }
            if (clima == "lluvia" || clima == "tormenta") Lluvia(clima == "tormenta");
            SonidoAmbiente(hora, clima);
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
