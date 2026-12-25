// Dibuja todos los árboles, cultivos, matas y pasto en grupos (GPU instancing). El terreno de Unity los dibujaba uno por uno
// (tronco, hojas y sombra de unas 3.500 matas): eso era lo que dejaba el juego en 18 FPS. Aquí cada especie es una sola llamada.
// Además pone alrededor de la cámara pasto en mechones y plantas bajas, la sombra de contacto al pie de cada tronco y los rayos
// de sol entre la copa. Los choques con los troncos los sigue haciendo el terreno. Si algo falla, vuelve el dibujo del terreno.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace TEL
{
    [DefaultExecutionOrder(500)]
    public class Bosque : MonoBehaviour
    {
        public static Bosque I; public static float distancia = 230, radioPasto = 30, densidad = 1, cercania = 1; public static bool rayos = true;
        public static int dibujados, llamadas;

        class Especie
        {
            public string nombre; public Mesh[] malla = new Mesh[2]; public Material[][] mats = new Material[2][]; public Matrix4x4[] loc = new Matrix4x4[2]; public float radio, alto, tronco; public bool baja, sombra;
            public readonly Matrix4x4[][] v = { new Matrix4x4[64], new Matrix4x4[64], new Matrix4x4[16] }; public readonly int[] n = new int[3];
            public void Meter(int l, in Matrix4x4 m) { if (n[l] == v[l].Length) System.Array.Resize(ref v[l], n[l] * 2); v[l][n[l]++] = m; }
        }
        readonly List<Especie> especies = new List<Especie>();
        // árboles y cultivos del terreno
        int na; Vector3[] centro; float[] rad; int[] esp; Matrix4x4[] m0, m1; Vector3[] pie; Vector3[] normal;
        // pasto y plantas bajas, ordenados por cuadros de 8 m
        const float CUADRO = 8; int nb; int[] inicio; Vector3 origen; Matrix4x4[] mp; int[] tipoP; float[] azar; Especie pasto; int nPlantas;
        Terrain ter; readonly Plane[] planos = new Plane[6]; Material matSombra, matRayo; Mesh cuad, tira;
        Matrix4x4[] sombras = new Matrix4x4[256]; int ns; readonly Matrix4x4[] mr = new Matrix4x4[24];

        public static void Crear(Terrain t)
        {
            if (I) Destroy(I.gameObject); I = null; if (!t || !SystemInfo.supportsInstancing) return;
            var b = new GameObject("Bosque").AddComponent<Bosque>(); b.ter = t;
            try { b.Preparar(); I = b; t.treeDistance = 0; t.detailObjectDistance = b.pasto != null ? 0 : t.detailObjectDistance; Debug.Log("Bosque: " + b.na + " árboles y cultivos, " + b.nb + " matas de suelo, " + b.especies.Count + " especies"); }
            catch (System.Exception e) { Debug.LogWarning("Bosque: se usa el dibujo del terreno (" + e.Message + ")"); Destroy(b.gameObject); I = null; }
        }
        void OnDestroy() { if (I == this) I = null; }

        void Preparar()
        {
            var td = ter.terrainData; var tam = td.size; var o = ter.transform.position; origen = o; var pr = td.treePrototypes; var de = new int[pr.Length];
            for (int i = 0; i < pr.Length; i++) { var e = Leer(pr[i].prefab); de[i] = e == null ? -1 : especies.Count; if (e != null) especies.Add(e); }
            // en las laderas el tronco se entierra lo que baja el suelo de un lado al otro: si no, la base queda en el aire
            var tronco = new float[pr.Length]; for (int i = 0; i < pr.Length; i++) { var cc = pr[i].prefab ? pr[i].prefab.GetComponent<CapsuleCollider>() : null; tronco[i] = cc ? cc.radius * 1.7f : 0.08f; }
            var ti = td.treeInstances; na = 0; centro = new Vector3[ti.Length]; rad = new float[ti.Length]; esp = new int[ti.Length]; m0 = new Matrix4x4[ti.Length]; m1 = new Matrix4x4[ti.Length]; pie = new Vector3[ti.Length]; normal = new Vector3[ti.Length];
            foreach (var t in ti)
            {
                int k = t.prototypeIndex < de.Length ? de[t.prototypeIndex] : -1; if (k < 0) continue; var e = especies[k]; var p = o + Vector3.Scale(t.position, tam);
                var no = td.GetInterpolatedNormal(t.position.x, t.position.z); float hunde = Mathf.Min(1.1f, tronco[t.prototypeIndex] * t.widthScale * Mathf.Sqrt(Mathf.Max(0, 1 - no.y * no.y)) / Mathf.Max(0.3f, no.y));
                var M = Matrix4x4.TRS(p - Vector3.up * hunde, Quaternion.Euler(0, t.rotation * Mathf.Rad2Deg, 0), new Vector3(t.widthScale, t.heightScale, t.widthScale)); float s = Mathf.Max(t.widthScale, t.heightScale);
                m0[na] = M * e.loc[0]; m1[na] = M * e.loc[1]; centro[na] = p + Vector3.up * e.alto * 0.5f * t.heightScale; rad[na] = e.radio * s; esp[na] = k; pie[na] = p; normal[na] = no; na++;
            }
            if (na == 0 && ti.Length > 0) throw new System.Exception("no se pudo leer ningún árbol");
            Suelo(td, o, tam);
            cuad = Cuad(); tira = Tira(); matSombra = Resources.Load<Material>("Sombreadores/SombraSuelo"); matRayo = Resources.Load<Material>("Sombreadores/RayoSol");
            if (matSombra && !matSombra.enableInstancing) matSombra = null; if (matRayo && !matRayo.enableInstancing) matRayo = null;
        }
        static Especie Leer(GameObject pf)
        {
            if (!pf) return null; var e = new Especie { nombre = pf.name }; string n = pf.name; Renderer a = null, b = null;
            var lg = pf.GetComponent<LODGroup>(); if (lg) { var l = lg.GetLODs(); if (l.Length > 0 && l[0].renderers.Length > 0) a = l[0].renderers[0]; if (l.Length > 1 && l[1].renderers.Length > 0) b = l[1].renderers[0]; }
            if (!a) a = pf.GetComponentInChildren<MeshRenderer>(); if (!a) return null; if (!b) b = a;
            var w = pf.transform.worldToLocalMatrix; int k = 0;
            foreach (var r in new[] { a, b })
            {
                var mf = r.GetComponent<MeshFilter>(); if (!mf || !mf.sharedMesh) return null; e.malla[k] = mf.sharedMesh; e.mats[k] = r.sharedMaterials; e.loc[k] = w * r.transform.localToWorldMatrix;
                foreach (var m in e.mats[k]) if (!m || !m.enableInstancing) return null; k++;
            }
            var bo = e.malla[0].bounds; var c = e.loc[0].MultiplyPoint3x4(bo.center); float esc = e.loc[0].lossyScale.x; e.radio = bo.extents.magnitude * esc; e.alto = Mathf.Max(0.2f, c.y * 2);
            e.baja = n.Contains("helecho") && !n.Contains("arbol_") && !n.EndsWith("helecho_arbol") || n.Contains("heliconia") || n.Contains("bromelia") || n.Contains("flores") || n.Contains("arbusto") || n.Contains("papa") || n.Contains("maiz") || n.Contains("coca");
            var cap = pf.GetComponent<CapsuleCollider>(); e.tronco = cap ? cap.radius : 0; e.sombra = a.shadowCastingMode != ShadowCastingMode.Off; return e;
        }

        // ------------------------------------------------------------------ suelo: pasto en mechones y plantas bajas
        void Suelo(TerrainData td, Vector3 o, Vector3 tam)
        {
            nb = 0; var mat = Resources.Load<Material>("Sombreadores/Pasto"); var dp = td.detailPrototypes; if (!mat || !mat.enableInstancing || dp.Length == 0) return;
            mat = new Material(mat); var c = dp[0].healthyColor; float gr = c.grayscale; c = Color.Lerp(new Color(gr, gr, gr), c, 0.6f); var tono = Color.Lerp(Color.white, c * 2f, 0.5f) * 0.92f; tono.a = 1; mat.SetColor("_BaseColor", tono);
            pasto = new Especie { nombre = "pasto", baja = true, radio = 0.6f, alto = 0.5f }; var mal = Mechon(); for (int k = 0; k < 2; k++) { pasto.malla[k] = mal; pasto.mats[k] = new[] { mat }; pasto.loc[k] = Matrix4x4.identity; }
            var bajas = new List<int>(); for (int i = 0; i < especies.Count; i++) { var n = especies[i].nombre; if (n.EndsWith("helecho") || n.EndsWith("bromelia") || n.EndsWith("flores") || n.EndsWith("arbusto") || n.EndsWith("heliconia")) bajas.Add(i); }
            int R = td.detailResolution; var det = td.GetDetailLayer(0, 0, R, R, 0); int lado = Mathf.CeilToInt(tam.x / CUADRO); var cubos = new List<int>[lado * lado]; var lm = new List<Matrix4x4>(); var lt = new List<int>(); var la = new List<float>();
            float altoP = Mathf.Lerp(dp[0].minHeight, dp[0].maxHeight, 0.5f); float agua = Ambiente.NivelAgua; var rnd = new System.Random(77); float A() => (float)rnd.NextDouble(); bool selva = bajas.Count > 0;
            int pasa = td.detailResolution > 300 ? 2 : 1;
            for (int z = 0; z < R; z += pasa) for (int x = 0; x < R; x += pasa)
            {
                int v = det[z, x]; if (v <= 0) continue; int cuantos = v >= 3 ? 2 : 1; if (selva && A() < 0.17f) cuantos = -1; // −1: una planta baja en vez de pasto
                for (int q = 0; q < Mathf.Abs(cuantos); q++)
                {
                    float u = (x + A()) / R, w = (z + A()) / R; float y = td.GetInterpolatedHeight(u, w) + o.y; if (y < agua + 0.15f) continue; var nor = td.GetInterpolatedNormal(u, w); if (nor.y < 0.72f) continue;
                    var p = new Vector3(o.x + u * tam.x, y - 0.02f, o.z + w * tam.z); var rot = Quaternion.Slerp(Quaternion.identity, Quaternion.FromToRotation(Vector3.up, nor), 0.7f) * Quaternion.Euler(0, A() * 360, 0); int t = -1; Matrix4x4 M;
                    if (cuantos < 0) { t = bajas[rnd.Next(bajas.Count)]; float s = Mathf.Lerp(0.35f, 0.75f, A()); M = Matrix4x4.TRS(p, rot, Vector3.one * s) * especies[t].loc[1]; }
                    else { float s = Mathf.Lerp(0.55f, 0.95f, A()); M = Matrix4x4.TRS(p, rot, new Vector3(s, altoP * Mathf.Lerp(0.65f, 1.35f, A()), s)); }
                    int cb = Mathf.Clamp((int)(w * tam.z / CUADRO), 0, lado - 1) * lado + Mathf.Clamp((int)(u * tam.x / CUADRO), 0, lado - 1); (cubos[cb] ?? (cubos[cb] = new List<int>())).Add(lm.Count); lm.Add(M); lt.Add(t); la.Add(A());
                }
            }
            nb = lm.Count; mp = new Matrix4x4[nb]; tipoP = new int[nb]; azar = new float[nb]; inicio = new int[lado * lado + 1]; int j = 0;
            for (int i = 0; i < cubos.Length; i++) { inicio[i] = j; if (cubos[i] != null) foreach (var q in cubos[i]) { mp[j] = lm[q]; tipoP[j] = lt[q]; azar[j] = la[q]; j++; } } inicio[cubos.Length] = j; nPlantas = lado;
        }
        // mechón de tres hojas cruzadas, dobladas hacia afuera; oscuro en la base y claro en la punta
        static Mesh Mechon()
        {
            var v = new List<Vector3>(); var n = new List<Vector3>(); var uv = new List<Vector2>(); var co = new List<Color>(); var t = new List<int>();
            for (int k = 0; k < 3; k++)
            {
                float a = k * 60 * Mathf.Deg2Rad; var d = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a)); var f = new Vector3(-d.z, 0, d.x) * (k == 1 ? -1 : 1); int b = v.Count;
                for (int j = 0; j < 3; j++) { float y = j / 2f; float dob = y * y * 0.22f; foreach (var s in new[] { -0.5f, 0.5f }) { v.Add(d * s * (1 + y * 0.15f) + Vector3.up * y + f * dob); n.Add((Vector3.up + f * 0.25f).normalized); uv.Add(new Vector2(s + 0.5f, y * 0.98f + 0.01f)); float o = Mathf.Lerp(0.35f, 1, y); co.Add(new Color(o, o, o, 1)); } }
                for (int j = 0; j < 2; j++) { int q = b + j * 2; t.AddRange(new[] { q, q + 2, q + 1, q + 1, q + 2, q + 3 }); }
            }
            var m = new Mesh { name = "mechon" }; m.SetVertices(v); m.SetNormals(n); m.SetUVs(0, uv); m.SetColors(co); m.SetTriangles(t, 0); m.RecalculateBounds(); return m;
        }
        static Mesh Cuad() { var m = new Mesh { name = "cuad" }; m.vertices = new[] { new Vector3(-1, 0, -1), new Vector3(1, 0, -1), new Vector3(-1, 0, 1), new Vector3(1, 0, 1) }; m.uv = new[] { Vector2.zero, Vector2.right, Vector2.up, Vector2.one }; m.normals = new[] { Vector3.up, Vector3.up, Vector3.up, Vector3.up }; m.triangles = new[] { 0, 2, 1, 1, 2, 3 }; m.RecalculateBounds(); return m; }
        static Mesh Tira() { var m = new Mesh { name = "tira" }; m.vertices = new[] { new Vector3(-0.5f, 0, 0), new Vector3(0.5f, 0, 0), new Vector3(-0.5f, 1, 0), new Vector3(0.5f, 1, 0) }; m.uv = new[] { Vector2.zero, Vector2.right, Vector2.up, Vector2.one }; m.triangles = new[] { 0, 2, 1, 1, 2, 3 }; m.bounds = new Bounds(Vector3.zero, Vector3.one * 60); return m; }

        // ------------------------------------------------------------------ cada cuadro
        bool fallo;
        void LateUpdate()
        {
            if (fallo) return; var cam = Camera.main; if (!cam) return;
            try { Dibujar(cam); }
            catch (System.Exception e) { fallo = true; Debug.LogWarning("Bosque: vuelve el dibujo del terreno (" + e.Message + ")"); if (ter) { ter.treeDistance = 180; ter.detailObjectDistance = 45; } if (I == this) I = null; }
        }
        bool Fuera(in Vector3 c, float r) { for (int i = 0; i < 6; i++) if (planos[i].GetDistanceToPoint(c) < -r) return true; return false; }
        void Dibujar(Camera cam)
        {
            GeometryUtility.CalculateFrustumPlanes(cam, planos); var ojo = cam.transform.position; foreach (var e in especies) e.n[0] = e.n[1] = e.n[2] = 0; ns = 0; dibujados = llamadas = 0;
            // con mira telescópica lo lejano se ve grande: usa el árbol detallado más lejos
            float zoom = Mathf.Clamp(Mathf.Tan(36 * Mathf.Deg2Rad) / Mathf.Tan(cam.fieldOfView * 0.5f * Mathf.Deg2Rad), 1, 3.5f), kc = cercania * zoom, dMax = distancia;
            for (int i = 0; i < na; i++)
            {
                var e = especies[esp[i]]; float dx = centro[i].x - ojo.x, dy = centro[i].y - ojo.y, dz = centro[i].z - ojo.z, d2 = dx * dx + dy * dy + dz * dz; float lejos = e.baja ? Mathf.Min(dMax, 62 * kc) : dMax; if (d2 > lejos * lejos) continue;
                bool fuera = Fuera(centro[i], rad[i]); if (fuera) { if (e.sombra && d2 < 26 * 26) e.Meter(2, m1[i]); continue; }
                float cerca = (e.baja ? 11 : 15 + e.alto * 1.5f) * kc; if (d2 < cerca * cerca) e.Meter(0, m0[i]); else e.Meter(1, m1[i]);
                if (d2 < 42 * 42 && matSombra && (e.tronco > 0 || e.baja))
                {
                    float r = e.tronco > 0 ? e.tronco * 2.6f + 0.45f : e.radio * 0.6f; if (ns == sombras.Length) System.Array.Resize(ref sombras, ns * 2);
                    sombras[ns++] = Matrix4x4.TRS(pie[i] + normal[i] * 0.03f, Quaternion.FromToRotation(Vector3.up, normal[i]), new Vector3(r, 1, r));
                }
            }
            if (nb > 0) Pasto(ojo);
            var bo = new Bounds(ojo, Vector3.one * (dMax * 2 + 60));
            foreach (var e in especies)
            {
                Pintar(e, 0, e.v[0], e.n[0], e.sombra ? ShadowCastingMode.On : ShadowCastingMode.Off, bo); Pintar(e, 1, e.v[1], e.n[1], ShadowCastingMode.Off, bo);
                Pintar(e, 1, e.v[2], e.n[2], ShadowCastingMode.ShadowsOnly, new Bounds(ojo, Vector3.one * 90));
            }
            if (pasto != null) { Pintar(pasto, 0, pasto.v[0], pasto.n[0], ShadowCastingMode.Off, new Bounds(ojo, Vector3.one * (radioPasto * 2 + 8))); pasto.n[0] = 0; }
            if (matSombra && ns > 0) { var rp = new RenderParams(matSombra) { worldBounds = new Bounds(ojo, Vector3.one * 100) }; for (int s = 0; s < ns; s += 500) { Graphics.RenderMeshInstanced(rp, cuad, 0, sombras, Mathf.Min(500, ns - s), s); llamadas++; } }
            Rayos(cam, ojo);
        }
        void Pasto(Vector3 ojo)
        {
            int lado = nPlantas; float R = radioPasto; int x0 = Mathf.Max(0, (int)((ojo.x - R - origen.x) / CUADRO)), x1 = Mathf.Min(lado - 1, (int)((ojo.x + R - origen.x) / CUADRO)), z0 = Mathf.Max(0, (int)((ojo.z - R - origen.z) / CUADRO)), z1 = Mathf.Min(lado - 1, (int)((ojo.z + R - origen.z) / CUADRO)); float R2 = R * R;
            for (int z = z0; z <= z1; z++) for (int x = x0; x <= x1; x++)
            {
                int k = z * lado + x, a = inicio[k], b = inicio[k + 1]; if (a == b) continue; var m = mp[a]; var c = new Vector3(origen.x + (x + 0.5f) * CUADRO, m.m13 + 0.3f, origen.z + (z + 0.5f) * CUADRO); if (Fuera(c, CUADRO * 0.95f)) continue;
                for (int i = a; i < b; i++)
                {
                    if (azar[i] > densidad) continue; float dx = mp[i].m03 - ojo.x, dz = mp[i].m23 - ojo.z, d2 = dx * dx + dz * dz; if (d2 > R2) continue;
                    // al final del radio los mechones se encogen hasta desaparecer: nunca aparecen de golpe
                    float f = Mathf.Clamp01((R - Mathf.Sqrt(d2)) / (R * 0.3f)); var q = mp[i]; if (f < 1) { q.m00 *= f; q.m10 *= f; q.m20 *= f; q.m01 *= f; q.m11 *= f; q.m21 *= f; q.m02 *= f; q.m12 *= f; q.m22 *= f; }
                    if (tipoP[i] < 0) pasto.Meter(0, q); else especies[tipoP[i]].Meter(1, q);
                }
            }
        }
        // ¿cuánto follaje hay entre dos puntos? 0 despejado; se usa para que las tomas de la presentación no queden detrás de un árbol
        public float Tapa(Vector3 a, Vector3 b)
        {
            var d = b - a; float l = d.magnitude; if (l < 0.01f) return 0; d /= l; float s = 0;
            for (int i = 0; i < na; i++)
            {
                var e = especies[esp[i]]; float r = Mathf.Min(rad[i] * 0.55f, 5); if (e.alto < 1.2f) continue; var v = centro[i] - a; float t = Mathf.Clamp(Vector3.Dot(v, d), 0, l); var q = v - d * t; float dy = Mathf.Abs(q.y); q.y = 0;
                float ra = dy < e.alto * 0.5f ? (e.alto > 6 && centro[i].y + e.alto * 0.1f > a.y + d.y * t ? e.tronco + 0.35f : r) : 0; if (ra > 0 && q.sqrMagnitude < ra * ra) s += t < 6 ? 1 : 0.5f; // de los altos, abajo solo estorba el tronco
            }
            return Mathf.Min(s, 3);
        }
        void Pintar(Especie e, int lod, Matrix4x4[] v, int n, ShadowCastingMode sombra, Bounds bo)
        {
            if (n == 0) return; if (sombra != ShadowCastingMode.ShadowsOnly) dibujados += n; var ms = e.mats[lod];
            for (int s = 0; s < ms.Length && s < e.malla[lod].subMeshCount; s++)
            {
                var rp = new RenderParams(ms[s]) { worldBounds = bo, shadowCastingMode = sombra, receiveShadows = true };
                for (int i = 0; i < n; i += 500) { Graphics.RenderMeshInstanced(rp, e.malla[lod], s, v, Mathf.Min(500, n - i), i); llamadas++; }
            }
        }
        // rayos de sol que bajan entre las copas: solo de día y con sol, en los árboles grandes que están a contraluz
        void Rayos(Camera cam, Vector3 ojo)
        {
            if (!matRayo || !rayos || Ambiente.fuerzaRayos <= 0.01f) return; var sol = RenderSettings.sun; if (!sol) return; var hs = -sol.transform.forward; if (hs.y < 0.12f) return;
            float contra = Mathf.Clamp01(Vector3.Dot(cam.transform.forward, new Vector3(hs.x, 0, hs.z).normalized) * 0.8f + 0.45f); if (contra < 0.05f) return; int n = 0; var rot = Quaternion.FromToRotation(Vector3.up, hs);
            for (int i = 0; i < na && n < mr.Length; i++)
            {
                var e = especies[esp[i]]; if (e.alto < 7) continue; float dx = pie[i].x - ojo.x, dz = pie[i].z - ojo.z, d2 = dx * dx + dz * dz; if (d2 < 7 * 7 || d2 > 48 * 48 || (i * 7919) % 5 > 1) continue;
                float a = i * 2.4f; var p = pie[i] + new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a)) * (e.tronco + 1.8f); float largo = Mathf.Min(e.alto * 0.95f, 15) / Mathf.Max(0.35f, hs.y); if (Fuera(p + hs * largo * 0.4f, largo * 0.5f)) continue;
                mr[n++] = Matrix4x4.TRS(p, rot, new Vector3(0.7f + (i % 5) * 0.28f, largo, 1));
            }
            if (n == 0) return; matRayo.SetFloat("_Fuerza", Ambiente.fuerzaRayos * contra); var rp = new RenderParams(matRayo) { worldBounds = new Bounds(ojo, Vector3.one * 130) }; Graphics.RenderMeshInstanced(rp, tira, 0, mr, n); llamadas++;
        }
    }
}
