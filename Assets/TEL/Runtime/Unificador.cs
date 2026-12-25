// Junta las piezas quietas de casas, campamentos, vías y cercas en una sola malla por material y por zona de 24 m. Cada casa está
// hecha de cientos de cajas y cilindros: así se dibujan en unas pocas llamadas en vez de miles. Los choques no cambian.
// No toca lo que se mueve (aspas, balancines, semáforos), lo transparente, los letreros ni lo que se puede usar.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace TEL
{
    public class Unificador : MonoBehaviour
    {
        const float ZONA = 24, MENUDO = 0.42f; // lo menudo (platos, botellas, manijas) solo se dibuja cerca
        class Grupo { public readonly List<CombineInstance> c = new List<CombineInstance>(); public int vertices; }
        readonly List<(Renderer r, Vector3 c)> menudos = new List<(Renderer, Vector3)>(); float t;

        public static void Hacer()
        {
            var u = new GameObject("EscenarioUnido").AddComponent<Unificador>(); int antes = 0, despues = 0; var reloj = System.Diagnostics.Stopwatch.StartNew();
            var grupos = new Dictionary<(Material, int, int, bool, bool), Grupo>(); var apagar = new List<Renderer>();
            foreach (var nombre in new[] { "Construcciones", "Mundo" })
            {
                var raiz = GameObject.Find(nombre); if (!raiz) continue;
                foreach (var r in raiz.GetComponentsInChildren<MeshRenderer>(false))
                {
                    if (!r.enabled || !Sirve(r)) continue; var mf = r.GetComponent<MeshFilter>(); var m = mf.sharedMesh; var ms = r.sharedMaterials; var b = r.bounds; bool men = Mathf.Max(b.size.x, Mathf.Max(b.size.y, b.size.z)) < MENUDO;
                    bool sombra = r.shadowCastingMode != ShadowCastingMode.Off && !men; int x = Mathf.FloorToInt(b.center.x / ZONA), z = Mathf.FloorToInt(b.center.z / ZONA);
                    for (int s = 0; s < m.subMeshCount && s < ms.Length; s++)
                    {
                        var k = (ms[s], x, z, men, sombra); if (!grupos.TryGetValue(k, out var g)) grupos[k] = g = new Grupo();
                        g.c.Add(new CombineInstance { mesh = m, subMeshIndex = s, transform = r.localToWorldMatrix }); g.vertices += m.vertexCount;
                    }
                    apagar.Add(r);
                }
            }
            try
            {
                foreach (var kv in grupos)
                {
                    var malla = new Mesh { name = "zona" }; if (kv.Value.vertices > 65000) malla.indexFormat = IndexFormat.UInt32; malla.CombineMeshes(kv.Value.c.ToArray(), true, true, false); malla.RecalculateBounds();
                    var g = new GameObject(kv.Key.Item1.name); g.transform.SetParent(u.transform, false); g.AddComponent<MeshFilter>().sharedMesh = malla; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = kv.Key.Item1;
                    r.shadowCastingMode = kv.Key.Item5 ? ShadowCastingMode.On : ShadowCastingMode.Off; r.lightProbeUsage = LightProbeUsage.Off; r.reflectionProbeUsage = ReflectionProbeUsage.BlendProbes; malla.UploadMeshData(true);
                    if (kv.Key.Item4) u.menudos.Add((r, malla.bounds.center)); despues++;
                }
                foreach (var r in apagar) r.enabled = false; antes = apagar.Count;
                Debug.Log("Escenario unido: " + antes + " piezas → " + despues + " mallas en " + reloj.ElapsedMilliseconds + " ms");
            }
            catch (System.Exception e) { Debug.LogWarning("Unificador: se deja como estaba (" + e.Message + ")"); Destroy(u.gameObject); foreach (var r in apagar) if (r) r.enabled = true; }
        }
        static bool Sirve(MeshRenderer r)
        {
            var mf = r.GetComponent<MeshFilter>(); if (!mf || !mf.sharedMesh || !mf.sharedMesh.isReadable || mf.sharedMesh.vertexCount > 20000) return false; if (r.name == "Agua" || r.name == "Laguna" || r.name == "Extraccion") return false;
            var ms = r.sharedMaterials; if (ms.Length == 0) return false; foreach (var m in ms) if (!m || m.renderQueue >= 2900) return false;
            for (int s = 0; s < mf.sharedMesh.subMeshCount; s++) if (mf.sharedMesh.GetTopology(s) != MeshTopology.Triangles) return false;
            if (r.transform.localToWorldMatrix.determinant < 0) return false; // reflejadas: quedarían al revés
            for (var t = r.transform; t; t = t.parent)
            {
                if (t.name == "Horizonte") return false;
                if (t.GetComponent<Giro>() || t.GetComponent<Cabeceo>() || t.GetComponent<Semaforo>() || t.GetComponent<Interactuable>() || t.GetComponent<Vehiculo>() || t.GetComponent<Animator>() || t.GetComponent<LODGroup>()) return false;
                var rb = t.GetComponent<Rigidbody>(); if (rb && !rb.isKinematic) return false;
            }
            return true;
        }
        void Update()
        {
            t -= Time.unscaledDeltaTime; if (t > 0) return; t = 0.4f; var cam = Camera.main; if (!cam) return; var p = cam.transform.position; float lim = 46 * Mathf.Clamp(60 / cam.fieldOfView, 1, 3);
            foreach (var (r, c) in menudos) if (r) { bool ver = (c - p).sqrMagnitude < lim * lim; if (r.enabled != ver) r.enabled = ver; }
        }
    }
}
