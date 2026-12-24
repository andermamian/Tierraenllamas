// Efectos visuales: fogonazo, trazadoras, chispas e impactos en el suelo, sangre (partículas, manchas y charcos),
// explosiones con humo y llamas. Todo con partículas y luces URP, sin texturas externas obligatorias.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public static class Efectos
    {
        static Material matParticula, matSangre, matHumo, matTrazo, matDecal;
        static Material M(ref Material m, Color c, bool aditivo)
        {
            if (m) return m;
            var sh = Sombreadores.Particulas;
            m = new Material(sh); m.color = c;
            m.SetFloat("_Surface", 1); m.SetFloat("_Blend", aditivo ? 2 : 0);
            m.SetInt("_SrcBlend", (int)UnityEngine.Rendering.BlendMode.SrcAlpha); m.SetInt("_DstBlend", (int)(aditivo ? UnityEngine.Rendering.BlendMode.One : UnityEngine.Rendering.BlendMode.OneMinusSrcAlpha));
            m.SetInt("_ZWrite", 0); m.renderQueue = 3000; m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
            var tex = Resources.Load<Texture2D>("Efectos/particula"); m.mainTexture = tex ? tex : Suave(); return m;
        }
        static Texture2D suave;
        static Texture2D Suave()
        {
            if (suave) return suave; int n = 64; suave = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { float d = Vector2.Distance(new Vector2(x, y), new Vector2(n / 2f, n / 2f)) / (n / 2f); float a = Mathf.Clamp01(1 - d); a *= a; suave.SetPixel(x, y, new Color(1, 1, 1, a)); }
            suave.Apply(); return suave;
        }
        static ParticleSystem Sistema(string n, Vector3 pos, Quaternion rot, Material mat, float vida)
        {
            var go = new GameObject(n); go.transform.SetPositionAndRotation(pos, rot); var ps = go.AddComponent<ParticleSystem>(); ps.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
            var main = ps.main; main.loop = false; main.playOnAwake = false; main.duration = 0.2f; main.simulationSpace = ParticleSystemSimulationSpace.World; main.maxParticles = 200;
            var r = go.GetComponent<ParticleSystemRenderer>(); r.sharedMaterial = mat; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            var em = ps.emission; em.rateOverTime = 0; Object.Destroy(go, vida); return ps;
        }
        static void Rafaga(ParticleSystem ps, int n) { var em = ps.emission; em.SetBursts(new[] { new ParticleSystem.Burst(0, (short)n) }); ps.Play(); }

        public static void Fogonazo(Transform boca)
        {
            if (!boca) return;
            var ps = Sistema("fogonazo", boca.position, boca.rotation, M(ref matParticula, new Color(1f, 0.7f, 0.3f, 1), true), 0.3f);
            ps.transform.SetParent(boca, true);
            var main = ps.main; main.startLifetime = 0.05f; main.startSpeed = new ParticleSystem.MinMaxCurve(1, 4); main.startSize = new ParticleSystem.MinMaxCurve(0.12f, 0.28f);
            var sh = ps.shape; sh.shapeType = ParticleSystemShapeType.Cone; sh.angle = 12; sh.radius = 0.01f; Rafaga(ps, 6);
            var luz = new GameObject("luz").AddComponent<Light>(); luz.transform.SetParent(ps.transform, false); luz.type = LightType.Point; luz.color = new Color(1, 0.75f, 0.4f); luz.range = 6; luz.intensity = 3; luz.shadows = LightShadows.None;
        }
        // vaina de bronce que sale expulsada a la derecha del arma y rebota en el suelo
        static Mesh mallaVaina; static Material matVaina; static int vainasVivas;
        public static void Casquillo(Vector3 p, Vector3 derecha, bool jugador)
        {
            if (vainasVivas > (Application.isMobilePlatform ? 6 : 24) || (!jugador && Random.value < 0.5f)) return;
            if (!mallaVaina) { var c = GameObject.CreatePrimitive(PrimitiveType.Cylinder); mallaVaina = c.GetComponent<MeshFilter>().sharedMesh; Object.Destroy(c); }
            if (!matVaina) { matVaina = new Material(Sombreadores.Lit); matVaina.color = new Color(0.78f, 0.58f, 0.25f); matVaina.SetFloat("_Metallic", 1); matVaina.SetFloat("_Smoothness", 0.7f); }
            var g = new GameObject("vaina"); g.transform.position = p; g.transform.rotation = Random.rotation; g.transform.localScale = new Vector3(0.011f, 0.022f, 0.011f);
            g.AddComponent<MeshFilter>().sharedMesh = mallaVaina; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = matVaina; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            g.AddComponent<CapsuleCollider>().radius = 0.5f; var rb = g.AddComponent<Rigidbody>(); rb.mass = 0.01f;
            rb.linearVelocity = derecha * Random.Range(2.5f, 4f) + Vector3.up * Random.Range(1.5f, 2.5f); rb.angularVelocity = Random.insideUnitSphere * 25;
            vainasVivas++; g.AddComponent<Vaina>(); Object.Destroy(g, 2.5f);
        }
        class Vaina : MonoBehaviour { bool sono; void OnDestroy() { vainasVivas--; } void OnCollisionEnter(Collision c) { if (sono) return; sono = true; Sfx.En(Sfx.Clic("vaina", 3400, 0.03f, 0.25f), transform.position, 0.25f, 12); } }
        public static void Trazadora(Vector3 a, Vector3 b)
        {
            var go = new GameObject("trazo"); var lr = go.AddComponent<LineRenderer>(); lr.sharedMaterial = M(ref matTrazo, new Color(1, 0.85f, 0.5f, 0.8f), true);
            lr.positionCount = 2; Vector3 ini = Vector3.Lerp(a, b, 0.08f); lr.SetPosition(0, ini); lr.SetPosition(1, Vector3.Lerp(ini, b, Random.Range(0.15f, 0.3f))); lr.widthMultiplier = 0.015f; lr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            go.AddComponent<Trazo>().Iniciar(ini, b); Object.Destroy(go, 0.25f);
        }
        class Trazo : MonoBehaviour
        {
            Vector3 a, b; float t; LineRenderer lr;
            public void Iniciar(Vector3 a, Vector3 b) { this.a = a; this.b = b; lr = GetComponent<LineRenderer>(); }
            void Update() { t += Time.deltaTime * 900 / Mathf.Max(1, Vector3.Distance(a, b)); var p = Vector3.Lerp(a, b, t); lr.SetPosition(0, p); lr.SetPosition(1, Vector3.Lerp(p, b, 0.12f)); if (t >= 1) Destroy(gameObject); }
        }
        public static void ImpactoSuelo(Vector3 p, Vector3 normal, bool tierra)
        {
            var ps = Sistema("polvo", p, Quaternion.LookRotation(normal), M(ref matHumo, new Color(0.55f, 0.48f, 0.38f, 0.6f), false), 1.5f);
            var main = ps.main; main.startLifetime = new ParticleSystem.MinMaxCurve(0.3f, 0.8f); main.startSpeed = new ParticleSystem.MinMaxCurve(0.5f, 3); main.startSize = new ParticleSystem.MinMaxCurve(0.08f, 0.3f); main.gravityModifier = 0.6f;
            main.startColor = tierra ? new Color(0.45f, 0.36f, 0.25f, 0.7f) : new Color(0.7f, 0.7f, 0.68f, 0.7f);
            var sh = ps.shape; sh.shapeType = ParticleSystemShapeType.Cone; sh.angle = 30; sh.radius = 0.02f; Rafaga(ps, 10);
            Sfx.En(Sfx.Impacto(), p, 0.4f, 30);
        }
        public static void Sangre(Vector3 p, Vector3 dir)
        {
            var ps = Sistema("sangre", p, Quaternion.LookRotation(dir == Vector3.zero ? Vector3.up : dir), M(ref matSangre, new Color(0.45f, 0.02f, 0.02f, 0.9f), false), 1.5f);
            var main = ps.main; main.startLifetime = new ParticleSystem.MinMaxCurve(0.25f, 0.6f); main.startSpeed = new ParticleSystem.MinMaxCurve(1, 4); main.startSize = new ParticleSystem.MinMaxCurve(0.03f, 0.12f); main.gravityModifier = 1.4f;
            var sh = ps.shape; sh.shapeType = ParticleSystemShapeType.Cone; sh.angle = 25; sh.radius = 0.02f; Rafaga(ps, 18);
        }
        static readonly Queue<GameObject> manchas = new Queue<GameObject>();
        static Material Decal() { if (matDecal) return matDecal; matDecal = M(ref matDecal, new Color(0.28f, 0.01f, 0.01f, 0.85f), false); return matDecal; }
        public static void Mancha(Vector3 p, float tam)
        {
            if (!Physics.Raycast(p + Vector3.up * 0.5f, Vector3.down, out var h, 3, ~0, QueryTriggerInteraction.Ignore)) return;
            var q = GameObject.CreatePrimitive(PrimitiveType.Quad); Object.Destroy(q.GetComponent<Collider>()); q.name = "mancha";
            q.transform.position = h.point + h.normal * 0.015f; q.transform.rotation = Quaternion.LookRotation(-h.normal) * Quaternion.Euler(0, 0, Random.Range(0, 360));
            q.transform.localScale = Vector3.one * tam * Random.Range(0.6f, 1.2f); var r = q.GetComponent<Renderer>(); r.sharedMaterial = Decal(); r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            manchas.Enqueue(q); while (manchas.Count > 80) { var v = manchas.Dequeue(); if (v) Object.Destroy(v); }
        }
        public static void Charco(Vector3 p) { var go = new GameObject("charco"); go.AddComponent<Crecer>().p = p; }
        class Crecer : MonoBehaviour
        {
            public Vector3 p; GameObject q; float t;
            void Start() { Mancha(p, 0.2f); q = manchas.Count > 0 ? manchas.ToArray()[manchas.Count - 1] : null; }
            void Update() { t += Time.deltaTime; if (q) q.transform.localScale = Vector3.one * Mathf.Lerp(0.2f, 1.6f, Mathf.Sqrt(Mathf.Clamp01(t / 12))); if (t > 12) Destroy(gameObject); }
        }
        public static void Explosion(Vector3 p, float radio, float dano, Salud autor)
        {
            var fuego = Sistema("fuego", p, Quaternion.identity, M(ref matParticula, new Color(1, 0.6f, 0.2f, 1), true), 3);
            var m = fuego.main; m.startLifetime = new ParticleSystem.MinMaxCurve(0.3f, 0.8f); m.startSpeed = new ParticleSystem.MinMaxCurve(3, 12); m.startSize = new ParticleSystem.MinMaxCurve(0.8f, 2.5f);
            var sh = fuego.shape; sh.shapeType = ParticleSystemShapeType.Sphere; sh.radius = 0.5f; Rafaga(fuego, 40);
            var humo = Sistema("humo", p, Quaternion.identity, M(ref matHumo, new Color(0.3f, 0.3f, 0.3f, 0.6f), false), 8);
            var mh = humo.main; mh.startLifetime = new ParticleSystem.MinMaxCurve(2, 5); mh.startSpeed = new ParticleSystem.MinMaxCurve(1, 4); mh.startSize = new ParticleSystem.MinMaxCurve(2, 5); mh.startColor = new Color(0.22f, 0.21f, 0.2f, 0.7f); mh.gravityModifier = -0.08f;
            var sh2 = humo.shape; sh2.shapeType = ParticleSystemShapeType.Sphere; sh2.radius = 1; Rafaga(humo, 25);
            var luz = new GameObject("luz").AddComponent<Light>(); luz.transform.position = p + Vector3.up; luz.type = LightType.Point; luz.color = new Color(1, 0.6f, 0.3f); luz.range = radio * 3; luz.intensity = 8; Object.Destroy(luz.gameObject, 0.25f);
            Sfx.En(Sfx.Explosion(), p, 1.4f, 300);
            Mancha(p, radio * 0.8f);
            foreach (var c in Physics.OverlapSphere(p, radio, ~0, QueryTriggerInteraction.Ignore))
            {
                var s = c.GetComponentInParent<Salud>(); float d = Vector3.Distance(p, c.transform.position);
                if (s && s.vivo) s.Herir(dano * (1 - d / radio), p, c.transform.position + Vector3.up, false, autor);
                var rb = c.attachedRigidbody; if (rb && !rb.isKinematic) rb.AddExplosionForce(900, p, radio, 1.2f);
            }
            var jj = Jugador.I; if (jj) jj.Sacudir(Mathf.Clamp01(1 - Vector3.Distance(p, jj.transform.position) / (radio * 4)) * 1.2f);
        }
    }
}
