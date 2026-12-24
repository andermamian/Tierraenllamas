// Rocas escaneadas livianas: los modelos de Poly Haven traen hasta más de dos millones de triángulos cada uno. Aquí se reducen a
// unos miles (el detalle queda en su mapa de relieve), se guardan una sola vez y la misma malla sirve para ver y para chocar.
using System.Collections.Generic;
using System.Linq;
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public static class RocasLivianas
    {
        const int MAXIMO = 9000;
        static readonly Dictionary<string, Mesh> hechas = new Dictionary<string, Mesh>();

        // copia del modelo con sus mallas reducidas y choque exacto
        public static GameObject Crear(GameObject modelo, Transform padre)
        {
            var r = (GameObject)PrefabUtility.InstantiatePrefab(modelo, padre); PrefabUtility.UnpackPrefabInstance(r, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction); r.name = "Roca";
            foreach (var l in r.GetComponentsInChildren<LODGroup>(true)) Object.DestroyImmediate(l);
            var mfs = r.GetComponentsInChildren<MeshFilter>(true); bool conLOD = mfs.Any(m => m.name.ToUpperInvariant().Contains("LOD0"));
            foreach (var mf in mfs)
            {
                if (conLOD && !mf.name.ToUpperInvariant().Contains("LOD0")) { if (mf.gameObject != r && mf.transform.childCount == 0) Object.DestroyImmediate(mf.gameObject); else Object.DestroyImmediate(mf.GetComponent<Renderer>()); continue; }
                if (!mf.sharedMesh) continue; mf.sharedMesh = Liviana(mf.sharedMesh, modelo.name);
                foreach (var c in mf.GetComponents<Collider>()) Object.DestroyImmediate(c);
                var mc = mf.gameObject.AddComponent<MeshCollider>(); mc.sharedMesh = mf.sharedMesh;
            }
            return r;
        }
        static Mesh Liviana(Mesh src, string modelo)
        {
            long tri = 0; for (int s = 0; s < src.subMeshCount; s++) tri += src.GetIndexCount(s) / 3;
            if (tri <= MAXIMO) return src;
            string dir = Recursos.REAL + "/Prefabs/mallas"; Configuracion.Carpeta(dir); string nombre = new string((modelo + "_" + src.name).Select(c => char.IsLetterOrDigit(c) ? c : '_').ToArray()), ruta = dir + "/roca_" + nombre + ".asset";
            if (hechas.TryGetValue(ruta, out var ya) && ya) return ya; ya = AssetDatabase.LoadAssetAtPath<Mesh>(ruta); if (ya) { hechas[ruta] = ya; return ya; }
            var v = src.vertices; var uv = src.uv; if (uv == null || uv.Length != v.Length) uv = new Vector2[v.Length]; var t = new int[src.subMeshCount][]; for (int s = 0; s < t.Length; s++) t[s] = src.GetTriangles(s);
            List<Vector3> nv = null, nn = null; List<Vector2> nu = null; List<int>[] nt = null;
            for (float celdas = 48; celdas >= 6; celdas *= 0.8f) { Reducir(v, uv, t, celdas, out nv, out nn, out nu, out nt); if (nt.Sum(x => x.Count) / 3 <= MAXIMO) break; }
            var m = new Mesh { name = "roca_" + nombre }; if (nv.Count > 65000) m.indexFormat = UnityEngine.Rendering.IndexFormat.UInt32;
            m.SetVertices(nv); m.SetNormals(nn); m.SetUVs(0, nu); m.subMeshCount = nt.Length; for (int s = 0; s < nt.Length; s++) m.SetTriangles(nt[s], s); m.RecalculateTangents(); m.RecalculateBounds();
            AssetDatabase.CreateAsset(m, ruta); hechas[ruta] = m; Debug.Log("Roca liviana " + nombre + ": " + tri + " → " + nt.Sum(x => x.Count) / 3 + " triángulos"); return m;
        }
        // agrupa los vértices por celdas de una rejilla; en las costuras de la textura queda un vértice por cada lado, en el mismo sitio
        public static void Reducir(Vector3[] v, Vector2[] uv, int[][] tris, float celdas, out List<Vector3> nv, out List<Vector3> nn, out List<Vector2> nu, out List<int>[] nt)
        {
            Vector3 mn = v[0], mx = v[0]; foreach (var p in v) { mn = Vector3.Min(mn, p); mx = Vector3.Max(mx, p); }
            float lado = Mathf.Max(mx.x - mn.x, Mathf.Max(mx.y - mn.y, mx.z - mn.z)) / celdas; if (lado <= 0) lado = 1;
            var celda = new Dictionary<long, int>(); var suma = new List<Vector3>(); var cuenta = new List<int>(); var de = new int[v.Length];
            for (int i = 0; i < v.Length; i++)
            {
                long k = (long)((v[i].x - mn.x) / lado) * 73856093L * 4096 + (long)((v[i].y - mn.y) / lado) * 4096 + (long)((v[i].z - mn.z) / lado);
                if (!celda.TryGetValue(k, out int c)) { c = suma.Count; celda[k] = c; suma.Add(Vector3.zero); cuenta.Add(0); }
                suma[c] += v[i]; cuenta[c]++; de[i] = c;
            }
            for (int c = 0; c < suma.Count; c++) suma[c] /= cuenta[c];
            // vértice final = celda del espacio + zona de la textura
            var clave = new Dictionary<long, int>(); var final = new int[v.Length]; nv = new List<Vector3>(); nu = new List<Vector2>(); var cu = new List<int>(); var dc = new List<int>();
            for (int i = 0; i < v.Length; i++)
            {
                long k = (long)de[i] * 1048576L + ((long)Mathf.Floor(uv[i].x * 10) & 1023) * 1024L + ((long)Mathf.Floor(uv[i].y * 10) & 1023);
                if (!clave.TryGetValue(k, out int f)) { f = nv.Count; clave[k] = f; nv.Add(suma[de[i]]); nu.Add(Vector2.zero); cu.Add(0); dc.Add(de[i]); }
                nu[f] += uv[i]; cu[f]++; final[i] = f;
            }
            for (int f = 0; f < nv.Count; f++) nu[f] /= cu[f];
            var nor = new Vector3[suma.Count]; nt = new List<int>[tris.Length];
            for (int s = 0; s < tris.Length; s++)
            {
                nt[s] = new List<int>(); var t = tris[s]; var vistos = new HashSet<(int, int, int)>();
                for (int j = 0; j + 2 < t.Length; j += 3)
                {
                    int a = de[t[j]], b = de[t[j + 1]], c = de[t[j + 2]]; var n = Vector3.Cross(v[t[j + 1]] - v[t[j]], v[t[j + 2]] - v[t[j]]); nor[a] += n; nor[b] += n; nor[c] += n;
                    if (a == b || b == c || a == c) continue;
                    var id = a < b && a < c ? (a, b, c) : b < c ? (b, c, a) : (c, a, b); if (!vistos.Add(id)) continue; // misma cara repetida
                    nt[s].Add(final[t[j]]); nt[s].Add(final[t[j + 1]]); nt[s].Add(final[t[j + 2]]);
                }
            }
            nn = new List<Vector3>(nv.Count); for (int f = 0; f < nv.Count; f++) { var q = nor[dc[f]]; nn.Add(q.sqrMagnitude > 0 ? q.normalized : Vector3.up); }
        }
    }
}
