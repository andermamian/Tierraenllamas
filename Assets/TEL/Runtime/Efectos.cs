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

        // Fogonazo, polvo y sangre usan un solo sistema de partículas cada uno para todo el juego: en un tiroteo se crean cientos
        // por minuto y armar un objeto nuevo con su luz por cada bala es lo que más frenaba el juego.
        static ParticleSystem Fijo(ref ParticleSystem ps, string n, Material mat, int max, float gravedad)
        {
            if (ps) return ps; var go = new GameObject(n); ps = go.AddComponent<ParticleSystem>(); ps.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear); var m = ps.main; m.loop = true; m.playOnAwake = false; m.simulationSpace = ParticleSystemSimulationSpace.World; m.maxParticles = max; m.gravityModifier = gravedad;
            var em = ps.emission; em.enabled = false; var sh = ps.shape; sh.enabled = false; var co = ps.colorOverLifetime; co.enabled = true; var g = new Gradient(); g.SetKeys(new[] { new GradientColorKey(Color.white, 0), new GradientColorKey(Color.white, 1) }, new[] { new GradientAlphaKey(1, 0), new GradientAlphaKey(0.8f, 0.5f), new GradientAlphaKey(0, 1) }); co.color = g;
            var r = go.GetComponent<ParticleSystemRenderer>(); r.sharedMaterial = mat; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; r.receiveShadows = false; ps.Play(); return ps;
        }
        static ParticleSystem psFuego, psPolvo, psSangre;
        static float Lejos2(Vector3 p) { var c = Camera.main; return c ? (c.transform.position - p).sqrMagnitude : 0; }
        static void Soltar(ParticleSystem ps, Vector3 p, Vector3 dir, float abre, int n, float v0, float v1, float vida0, float vida1, float t0, float t1, Color c)
        {
            var e = new ParticleSystem.EmitParams { position = p, startColor = c }; var q = dir.sqrMagnitude < 1e-6f ? Quaternion.identity : Quaternion.LookRotation(dir); float ta = Mathf.Tan(abre * Mathf.Deg2Rad);
            for (int i = 0; i < n; i++) { var u = Random.insideUnitCircle * ta; e.velocity = q * new Vector3(u.x, u.y, 1).normalized * Random.Range(v0, v1); e.startLifetime = Random.Range(vida0, vida1); e.startSize = Random.Range(t0, t1); e.rotation = Random.Range(0, 360f); ps.Emit(e, 1); }
        }
        // dos luces fijas para los fogonazos cercanos; duran un parpadeo
        class LuzTiro : MonoBehaviour { public Light l; public float t; void Update() { t -= Time.deltaTime; if (t <= 0 && l.enabled) l.enabled = false; } }
        static readonly LuzTiro[] luces = new LuzTiro[2]; static int turno;
        public static void Fogonazo(Transform boca)
        {
            if (!boca) return; float d2 = Lejos2(boca.position); if (d2 > 160 * 160) return;
            Soltar(Fijo(ref psFuego, "fogonazos", M(ref matParticula, new Color(1f, 0.7f, 0.3f, 1), true), 160, 0), boca.position, boca.forward, 12, d2 > 40 * 40 ? 3 : 6, 1, 4, 0.045f, 0.06f, 0.12f, 0.28f, Color.white);
            if (d2 > 14 * 14 || Application.isMobilePlatform) return; turno = 1 - turno; var z = luces[turno];
            if (!z) { var go = new GameObject("luz_tiro"); z = luces[turno] = go.AddComponent<LuzTiro>(); z.l = go.AddComponent<Light>(); z.l.type = LightType.Point; z.l.color = new Color(1, 0.75f, 0.4f); z.l.range = 5; z.l.intensity = 3; z.l.shadows = LightShadows.None; }
            z.transform.position = boca.position; z.t = 0.045f; z.l.enabled = true;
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
        class Vaina : MonoBehaviour { bool sono; void OnDestroy() { vainasVivas--; } void OnCollisionEnter(Collision c) { if (sono) return; sono = true; Sfx.En(Sfx.Vaina(), transform.position, 0.3f, 12); } }
        static readonly Stack<Trazo> libres = new Stack<Trazo>();
        public static void Trazadora(Vector3 a, Vector3 b)
        {
            Trazo z = null; while (libres.Count > 0 && !z) z = libres.Pop(); // al cambiar de escena Unity borra las viejas
            if (!z) { var go = new GameObject("trazo"); var lr = go.AddComponent<LineRenderer>(); lr.sharedMaterial = M(ref matTrazo, new Color(1, 0.85f, 0.5f, 0.8f), true); lr.positionCount = 2; lr.widthMultiplier = 0.015f; lr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; lr.receiveShadows = false; z = go.AddComponent<Trazo>(); }
            z.Iniciar(Vector3.Lerp(a, b, 0.08f), b);
        }
        class Trazo : MonoBehaviour
        {
            Vector3 a, b; float t; LineRenderer lr;
            public void Iniciar(Vector3 a, Vector3 b) { this.a = a; this.b = b; t = 0; if (!lr) lr = GetComponent<LineRenderer>(); lr.SetPosition(0, a); lr.SetPosition(1, Vector3.Lerp(a, b, Random.Range(0.15f, 0.3f))); gameObject.SetActive(true); }
            void Update() { t += Time.deltaTime * 900 / Mathf.Max(1, Vector3.Distance(a, b)); if (t >= 1) { gameObject.SetActive(false); libres.Push(this); return; } var p = Vector3.Lerp(a, b, t); lr.SetPosition(0, p); lr.SetPosition(1, Vector3.Lerp(p, b, 0.12f)); }
        }
        public static void ImpactoSuelo(Vector3 p, Vector3 normal, bool tierra)
        {
            float d2 = Lejos2(p); if (d2 > 120 * 120) return;
            Soltar(Fijo(ref psPolvo, "polvo", M(ref matHumo, new Color(0.55f, 0.48f, 0.38f, 0.6f), false), 260, 0.6f), p, normal, 30, d2 > 40 * 40 ? 4 : 9, 0.5f, 3, 0.3f, 0.8f, 0.08f, 0.3f, tierra ? new Color(0.45f, 0.36f, 0.25f, 0.7f) : new Color(0.7f, 0.7f, 0.68f, 0.7f));
            if (d2 > 30 * 30) return;
            Sfx.En(Sfx.Impacto(), p, 0.4f, 30);
        }
        public static void Sangre(Vector3 p, Vector3 dir)
        {
            if (Lejos2(p) > 90 * 90) return; Soltar(Fijo(ref psSangre, "sangre", M(ref matSangre, new Color(0.45f, 0.02f, 0.02f, 0.9f), false), 200, 1.4f), p, dir == Vector3.zero ? Vector3.up : dir, 25, 14, 1, 4, 0.25f, 0.6f, 0.03f, 0.12f, Color.white);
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
