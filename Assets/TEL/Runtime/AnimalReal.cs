// Pone en el juego los animales esculpidos (tools/fauna): carga el modelo de Resources/Fauna, le da uno de sus colores,
// dos niveles de detalle y el cuerpo que se mueve solo (CuerpoAnimal). Si falta el modelo, Fauna.cs usa el sencillo de antes.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public static class AnimalReal
    {
        // boca: punto del hocico o del pico en reposo; radio, largo, alto y z: cápsula que recibe los disparos
        class Dato { public string[] colores; public Vector3 boca; public float radio, largo, y, z; public bool chico; }
        static readonly Dictionary<string, Dato> datos = new Dictionary<string, Dato>
        {
            ["Vaca"] = new Dato { colores = new[] { "blanca", "parda", "pintada", "roja" }, boca = new Vector3(0, 1.076f, 1.351f), radio = 0.36f, largo = 2.0f, y = 1.0f, z = 0.02f },
            ["Caballo"] = new Dato { colores = new[] { "castano", "alazan", "tordillo" }, boca = new Vector3(0, 1.336f, 1.341f), radio = 0.32f, largo = 1.9f, y = 1.12f, z = 0.05f },
            ["Perro"] = new Dato { colores = new[] { "cafe", "negro", "mono", "pinto" }, boca = new Vector3(0, 0.533f, 0.515f), radio = 0.13f, largo = 0.85f, y = 0.42f, z = 0.05f, chico = true },
            ["Cerdo"] = new Dato { colores = new[] { "rosado", "negro", "pintado" }, boca = new Vector3(0, 0.376f, 0.765f), radio = 0.24f, largo = 1.3f, y = 0.45f, z = 0.1f },
            ["Chiguiro"] = new Dato { colores = new[] { "cafe" }, boca = new Vector3(0, 0.428f, 0.640f), radio = 0.2f, largo = 1.05f, y = 0.38f, z = 0.08f, chico = true },
            ["Gallina"] = new Dato { colores = new[] { "roja", "blanca", "negra", "pinta" }, boca = new Vector3(0, 0.372f, 0.18f), radio = 0.12f, largo = 0.34f, y = 0.24f, z = -0.02f, chico = true },
            ["Garza"] = new Dato { colores = new[] { "blanca" }, boca = new Vector3(0, 0.865f, 0.3f), radio = 0.14f, largo = 0.5f, y = 0.55f, z = -0.03f, chico = true },
            ["Gallinazo"] = new Dato { colores = new[] { "negro" }, chico = true }, ["Guacamaya"] = new Dato { colores = new[] { "roja", "azul" }, chico = true }, ["GarzaVuelo"] = new Dato { colores = new[] { "blanca" }, chico = true },
        };
        static readonly Dictionary<string, Material> mats = new Dictionary<string, Material>();
        // el paso de configuración deja los materiales hechos; si no están, se arman aquí con la misma textura
        static Material Mat(string n, string color, bool brillo)
        {
            string k = n + "_" + color + (brillo ? "_brillo" : ""); if (mats.TryGetValue(k, out var m) && m) return m; m = Resources.Load<Material>("Fauna/Materiales/" + k);
            if (!m) { m = new Material(Sombreadores.Lit); m.SetTexture("_BaseMap", Resources.Load<Texture2D>("Fauna/" + n + "_" + color)); m.SetColor("_BaseColor", Color.white); m.SetFloat("_Metallic", 0); m.SetFloat("_Smoothness", brillo ? 0.88f : 0.18f); m.enableInstancing = true; }
            return mats[k] = m;
        }
        // modelo colocado dentro de «padre», ya con color y niveles de detalle; null si no está
        public static Transform Poner(string n, Transform padre, bool sombra)
        {
            var pf = Resources.Load<GameObject>("Fauna/" + n); if (!pf || !datos.TryGetValue(n, out var d)) return null; var go = Object.Instantiate(pf, padre, false); go.name = "modelo";
            foreach (var an in go.GetComponentsInChildren<Animator>()) Object.Destroy(an);
            string color = d.colores[Random.Range(0, d.colores.Length)]; Renderer r0 = null, r1 = null;
            foreach (var r in go.GetComponentsInChildren<Renderer>(true))
            {
                var ms = r.sharedMaterials; for (int i = 0; i < ms.Length; i++) ms[i] = Mat(n, color, ms[i] ? ms[i].name.StartsWith("brillo") : i == 1); r.sharedMaterials = ms;
                bool lejos = r.name.EndsWith("LOD1"); if (lejos) r1 = r; else r0 = r; r.shadowCastingMode = sombra && !lejos ? UnityEngine.Rendering.ShadowCastingMode.On : UnityEngine.Rendering.ShadowCastingMode.Off;
                // la caja con la que Unity decide si se ve incluye la cabeza abajo, el galope y el animal caído
                if (r is SkinnedMeshRenderer s) { var b = s.localBounds; b.Expand(b.size.magnitude * 0.35f); s.localBounds = b; s.updateWhenOffscreen = false; s.skinnedMotionVectors = false; }
            }
            if (r0 && r1) { var g = go.GetComponentInChildren<LODGroup>(); if (!g) g = go.AddComponent<LODGroup>(); /* Unity a veces lo crea solo por el nombre _LOD0 */ g.SetLODs(new[] { new LOD(d.chico ? 0.10f : 0.16f, new[] { r0 }), new LOD(d.chico ? 0.006f : 0.010f, new[] { r1 }) }); g.RecalculateBounds(); }
            return go.transform;
        }
        // animal de tierra completo: modelo, cápsula y cuerpo que se mueve; null si no se pudo
        public static CuerpoAnimal Armar(Animal a)
        {
            string n = a.especie.ToString(); if (!datos.TryGetValue(n, out var d)) return null; var mo = Poner(n, a.transform, !d.chico || a.especie == Especie.Perro); if (!mo) return null;
            var c = CuerpoAnimal.Para(a.transform, d.boca, Random.Range(0f, 10f)); if (c == null) { mo.gameObject.SetActive(false); Object.Destroy(mo.gameObject); Debug.LogWarning("Fauna: el modelo de " + n + " no trae el esqueleto completo"); return null; }
            var col = a.gameObject.AddComponent<CapsuleCollider>(); col.direction = 2; col.radius = d.radio; col.height = d.largo; col.center = new Vector3(0, d.y, d.z); return c;
        }
    }

    // ave en vuelo con alas de dos tramos: la punta va un poco atrasada, como en un ala de verdad
    public class AveVolando
    {
        readonly Transform raiz; readonly Transform[] alas = new Transform[4]; readonly Quaternion[] q0 = new Quaternion[4]; readonly float fase;
        AveVolando(Transform r) { raiz = r; fase = Random.Range(0, 6.28f); }
        public static AveVolando Crear(string especie, Transform ave)
        {
            var mo = AnimalReal.Poner(especie, ave, false); if (!mo) return null; var v = new AveVolando(ave);
            foreach (var t in mo.GetComponentsInChildren<Transform>()) { int i = System.Array.IndexOf(new[] { "alaD1", "alaD2", "alaI1", "alaI2" }, t.name); if (i >= 0) { v.alas[i] = t; v.q0[i] = Quaternion.Inverse(ave.rotation) * t.rotation; } }
            foreach (var a in v.alas) if (!a) { mo.gameObject.SetActive(false); Object.Destroy(mo.gameObject); return null; }
            return v;
        }
        // hz: aletazos por segundo; amplitud y ángulo de reposo en grados
        public void Batir(float t, float hz, float amplitud, float reposo)
        {
            if (!raiz) return; float w = t * hz * Mathf.PI * 2 + fase, a = reposo + Mathf.Sin(w) * amplitud, b = a + Mathf.Sin(w - 1.1f) * amplitud * 0.65f + reposo * 0.3f;
            for (int i = 0; i < 4; i++) { float g = (i % 2 == 0 ? a : b) * (i < 2 ? 1 : -1); alas[i].rotation = raiz.rotation * Quaternion.AngleAxis(g, Vector3.forward) * q0[i]; }
        }
    }

    // mariposas de verdad: cuatro clases (morpho azul, monarca, amarilla y blanca) con alas que baten, vuelan a saltos y se posan
    public class Mariposas : MonoBehaviour
    {
        struct Una { public Vector3 p, meta; public float ang, fase, tam, tPosa, tMeta; public int clase; }
        Una[] u; Mesh malla; Vector3[] v; static Material mat; const float LEJOS = 16;
        public static void Crear(int n)
        {
            var go = new GameObject("Mariposas"); var m = go.AddComponent<Mariposas>(); m.u = new Una[n]; m.v = new Vector3[n * 8]; var uv = new Vector2[n * 8]; var tr = new int[n * 24];
            for (int i = 0; i < n; i++)
            {
                m.u[i] = new Una { p = new Vector3(0, -9999, 0), ang = Random.Range(0, 360f), fase = Random.Range(0, 9f), clase = i % 4 }; m.u[i].tam = m.u[i].clase == 0 ? 0.075f : Random.Range(0.035f, 0.055f);
                for (int s = 0; s < 2; s++)
                {
                    int b = i * 8 + s * 4, k = i * 24 + s * 12; float x = (m.u[i].clase % 2) * 0.5f, y = m.u[i].clase / 2 * 0.5f; uv[b] = new Vector2(x + 0.005f, y + 0.005f); uv[b + 1] = new Vector2(x + 0.495f, y + 0.005f); uv[b + 2] = new Vector2(x + 0.495f, y + 0.495f); uv[b + 3] = new Vector2(x + 0.005f, y + 0.495f);
                    int[] q = { 0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2 }; for (int j = 0; j < 12; j++) tr[k + j] = b + q[j]; // se ven por los dos lados
                }
            }
            m.malla = new Mesh { name = "mariposas" }; m.malla.MarkDynamic(); m.malla.vertices = m.v; m.malla.uv = uv; m.malla.triangles = tr; go.AddComponent<MeshFilter>().sharedMesh = m.malla; var r = go.AddComponent<MeshRenderer>(); r.sharedMaterial = Material(); r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; r.receiveShadows = false;
        }
        void OnDestroy() { if (malla) Destroy(malla); }
        void Update()
        {
            var j = Jugador.I; if (!j) return; var c = j.transform.position; float dt = Time.deltaTime, t = Time.time; var ter = Terrain.activeTerrain; float Suelo(Vector3 p) => ter ? ter.SampleHeight(p) + ter.transform.position.y : c.y;
            for (int i = 0; i < u.Length; i++)
            {
                var a = u[i]; var d = a.p - c; d.y = 0;
                if (d.sqrMagnitude > LEJOS * LEJOS || a.p.y < -9000) { var o = Random.insideUnitCircle.normalized * Random.Range(5f, 13f); a.p = c + new Vector3(o.x, 0, o.y); a.p.y = Suelo(a.p) + Random.Range(0.6f, 1.8f); a.tMeta = 0; }
                a.tMeta -= dt; a.tPosa -= dt; bool posada = a.tPosa > 0;
                if (a.tMeta <= 0 && !posada) { var o = Random.insideUnitCircle * 5; a.meta = a.p + new Vector3(o.x, 0, o.y); bool baja = Random.value < 0.25f; a.meta.y = Suelo(a.meta) + (baja ? 0.28f : Random.Range(0.6f, 2.1f)); a.tMeta = Random.Range(1f, 2.6f); if (baja && (a.p - a.meta).sqrMagnitude < 4) a.tPosa = Random.Range(2f, 5f); }
                float ala;
                if (posada) ala = 62 + Mathf.Sin(t * 2.2f + a.fase) * 20;
                else
                {
                    var g = a.meta - a.p; float rumbo = Mathf.Atan2(g.x, g.z) * Mathf.Rad2Deg; a.ang = Mathf.MoveTowardsAngle(a.ang, rumbo + Mathf.Sin(t * 3.1f + a.fase * 7) * 55, dt * 260); float hz = a.clase == 0 ? 7 : 11, golpe = Mathf.Sin(t * hz * 6.283f + a.fase);
                    a.p += Quaternion.Euler(0, a.ang, 0) * Vector3.forward * (a.clase == 0 ? 1.7f : 1.1f) * dt + Vector3.up * (Mathf.Clamp(g.y, -0.7f, 0.7f) - golpe * 0.55f + Mathf.Sin(t * 5.3f + a.fase * 3) * 0.45f) * dt; ala = 12 + golpe * 62;
                }
                var q = Quaternion.Euler(posada ? 0 : -18, a.ang, 0); float L = a.tam * Mathf.Cos(ala * Mathf.Deg2Rad), H = a.tam * Mathf.Sin(ala * Mathf.Deg2Rad), z = a.tam * 0.95f; int b = i * 8; // cada ala gira sobre el cuerpo
                for (int s = 0; s < 2; s++) { float x = s == 0 ? 1 : -1; v[b + s * 4] = a.p + q * new Vector3(0, 0, -z); v[b + s * 4 + 1] = a.p + q * new Vector3(L * x, H, -z); v[b + s * 4 + 2] = a.p + q * new Vector3(L * x, H, z); v[b + s * 4 + 3] = a.p + q * new Vector3(0, 0, z); }
                u[i] = a;
            }
            malla.vertices = v; malla.bounds = new Bounds(c, Vector3.one * (LEJOS * 2 + 4));
        }
        static Material Material()
        {
            if (mat) return mat; var bm = Resources.Load<Material>("Sombreadores/Particulas"); mat = bm ? new Material(bm) : new Material(Sombreadores.Particulas); mat.color = new Color(0.86f, 0.86f, 0.86f, 1); mat.SetTexture("_BaseMap", Alas()); return mat;
        }
        // media mariposa por clase: x = 0 en el cuerpo y 1 en la punta; y = 0 atrás y 1 adelante
        static Texture2D Alas()
        {
            const int n = 256, h = n / 2; var t = new Texture2D(n, n, TextureFormat.RGBA32, true) { wrapMode = TextureWrapMode.Clamp, anisoLevel = 2 }; var px = new Color[n * n];
            Color[] fondo = { new Color(0.10f, 0.42f, 0.95f), new Color(0.92f, 0.42f, 0.06f), new Color(0.96f, 0.82f, 0.18f), new Color(0.93f, 0.93f, 0.88f) }, borde = { new Color(0.03f, 0.03f, 0.05f), new Color(0.05f, 0.03f, 0.02f), new Color(0.30f, 0.20f, 0.05f), new Color(0.25f, 0.25f, 0.24f) }; float[] ancho = { 0.30f, 0.20f, 0.10f, 0.09f }, vena = { 0.25f, 0.95f, 0.15f, 0.2f };
            for (int cl = 0; cl < 4; cl++) for (int y = 0; y < h; y++) for (int x = 0; x < h; x++)
            {
                float a = (x + 0.5f) / h, b = (y + 0.5f) / h; float Hoja(float cx, float cy, float rx, float ry, float g) { float c = Mathf.Cos(g), s = Mathf.Sin(g), dx = a - cx, dy = b - cy, ux = (dx * c + dy * s) / rx, uy = (-dx * s + dy * c) / ry; return 1 - Mathf.Pow(Mathf.Pow(Mathf.Abs(ux), 2.4f) + Mathf.Pow(Mathf.Abs(uy), 2.4f), 1 / 2.4f); }
                float d = Mathf.Max(Hoja(0.46f, 0.68f, 0.50f, 0.22f, 0.40f), Hoja(0.36f, 0.30f, 0.38f, 0.27f, -0.35f)), cuerpo = a < 0.045f && b > 0.2f && b < 0.86f ? 1 : 0; float alfa = Mathf.Clamp01(Mathf.Max(d * 22, cuerpo));
                float ang = Mathf.Atan2(b - 0.52f, a + 0.02f), v1 = Mathf.Abs(Mathf.Repeat(ang * 3.6f, 1) - 0.5f) * 2, ve = Mathf.SmoothStep(0, 1, Mathf.InverseLerp(0.90f, 0.99f, v1)) * vena[cl], bo = 1 - Mathf.SmoothStep(0, 1, Mathf.InverseLerp(ancho[cl] * 0.6f, ancho[cl], d)); var c0 = fondo[cl] * Mathf.Lerp(0.72f, 1.12f, Mathf.Clamp01(a * 1.3f)); var c1 = Color.Lerp(c0, borde[cl], Mathf.Max(bo, ve));
                float pu = Mathf.Repeat(ang * 7, 1) - 0.5f; if (cl < 2 && d > 0.04f && d < 0.10f && Mathf.Abs(pu) < 0.18f) c1 = new Color(0.92f, 0.92f, 0.88f); if (cuerpo > 0) c1 = new Color(0.07f, 0.06f, 0.05f); c1.a = alfa; px[(cl / 2 * h + y) * n + cl % 2 * h + x] = c1;
            }
            t.SetPixels(px); t.Apply(true); return t;
        }
    }
}
