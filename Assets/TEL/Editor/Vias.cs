// Carreteras del juego: una vía pavimentada (asfalto con línea amarilla y bordes blancos) que cruza la zona pasando por el
// caserío, y trochas destapadas que salen del caserío a los campamentos, la finca y la extracción. En la ciudad, calles
// pavimentadas en cuadrícula. El terreno se aplana debajo (cortes y rellenos con pendiente máxima), hay puentes donde
// cruzan el río (de concreto o de madera) y quedan marcadores "Via_..." para que los carros con IA las sigan.
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public class Via { public List<Vector3> p = new List<Vector3>(); public List<float> y = new List<float>(); public List<bool> puente = new List<bool>(); public bool pav; public float ancho; }

    public static class Vias
    {
        public static List<Via> Lista = new List<Via>();
        static float[,] dist; static byte[,] tipo; static float[,] anchoCel; static int res; static float tam, mitad;

        // ------------------------------------------------------------------ trazado
        static List<Vector3> Curva(List<Vector3> c, float paso = 1f)
        {
            var fino = new List<Vector3>();
            for (int i = 0; i < c.Count - 1; i++)
            {
                Vector3 p0 = c[Mathf.Max(0, i - 1)], p1 = c[i], p2 = c[i + 1], p3 = c[Mathf.Min(c.Count - 1, i + 2)];
                int n = Mathf.Max(2, Mathf.CeilToInt(Vector3.Distance(p1, p2) / 0.5f));
                for (int k = 0; k < n; k++) { float t = k / (float)n, t2 = t * t, t3 = t2 * t; fino.Add(0.5f * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)); }
            }
            fino.Add(c[c.Count - 1]);
            // remuestreo cada "paso" metros
            var r = new List<Vector3> { fino[0] }; float acum = 0;
            for (int i = 1; i < fino.Count; i++) { float d = Vector3.Distance(fino[i - 1], fino[i]); acum += d; while (acum >= paso) { acum -= paso; float t = 1 - acum / Mathf.Max(d, 1e-4f); r.Add(Vector3.Lerp(fino[i - 1], fino[i], t)); } }
            if (Vector3.Distance(r[r.Count - 1], fino[fino.Count - 1]) > 0.3f) r.Add(fino[fino.Count - 1]);
            return r;
        }
        // puntos intermedios con curvas suaves entre a y b (las trochas serpentean más)
        static void Tramo(List<Vector3> c, Vector3 a, Vector3 b, float zig, System.Random R)
        {
            float L = Vector3.Distance(a, b); int n = Mathf.Max(0, Mathf.FloorToInt(L / 28)); var dir = (b - a).normalized; var lado = new Vector3(-dir.z, 0, dir.x);
            for (int k = 1; k <= n; k++) { float t = k / (float)(n + 1); var q = Vector3.Lerp(a, b, t) + lado * (float)(R.NextDouble() * 2 - 1) * zig; q.x = Mathf.Clamp(q.x, -mitad + 25, mitad - 25); q.z = Mathf.Clamp(q.z, -mitad + 25, mitad - 25); c.Add(q); }
        }
        // entrada al caserío lejos de la iglesia (que está al norte de la plaza) y de la escuela (al occidente)
        static Vector3 Acceso(Vector3 cas, Vector3 hacia)
        {
            var d = hacia - cas; d.y = 0; float ang = Mathf.Atan2(d.x, d.z) * Mathf.Rad2Deg;
            if (Mathf.Abs(ang) < 42) ang = ang < 0 ? -42 : 42; if (ang < -70 && ang > -110) ang = ang > -90 ? -68 : -112;
            return cas + Quaternion.Euler(0, ang, 0) * Vector3.forward * 32;
        }

        public static void Trazar(Vector3 spawn, Vector3 caserio, List<Vector3> puestos, float radioPuesto, Vector3 extr, bool urbano, bool mar, System.Random R, float mitadMapa)
        {
            Lista.Clear(); mitad = mitadMapa;
            if (urbano)
            {
                float[] lineas = { -85, -51, -17, 17, 51, 85 };
                foreach (var c in lineas) { Agregar(new List<Vector3> { new Vector3(c, 0, -119), new Vector3(c, 0, 119) }, true, 7.5f, 2); Agregar(new List<Vector3> { new Vector3(-119, 0, c), new Vector3(119, 0, c) }, true, 7.5f, 2); }
                Agregar(new List<Vector3> { spawn + Vector3.right * 6, new Vector3(-119, 0, Mathf.Clamp(spawn.z, -119, 119)) }, true, 7.5f, 1);
                Agregar(new List<Vector3> { new Vector3(119, 0, Mathf.Clamp(extr.z, -119, 119)), extr - Vector3.right * 8 }, true, 7.5f, 1);
                return;
            }
            // carretera pavimentada: llega por el lado del spawn, cruza el caserío y sigue hacia la extracción
            var dirP = (caserio - spawn).normalized; var ladoS = new Vector3(-dirP.z, 0, dirP.x);
            var c1 = new List<Vector3> { spawn + ladoS * 14 - dirP * 6 };
            var a1 = Acceso(caserio, spawn); Tramo(c1, c1[0], a1, 6, R); c1.Add(a1); c1.Add(caserio);
            var a2 = Acceso(caserio, extr); c1.Add(a2); var fin = extr + new Vector3(-(extr - caserio).normalized.z, 0, (extr - caserio).normalized.x) * 15 - (extr - caserio).normalized * 4;
            if (mar) fin.x = Mathf.Min(fin.x, 72); Tramo(c1, a2, fin, 6, R); c1.Add(fin);
            Agregar(c1, true, 6.5f, 1);
            // trochas destapadas del caserío a cada campamento o finca
            foreach (var pu in puestos)
            {
                var d = (pu - caserio).normalized; var c = new List<Vector3> { caserio }; var a = Acceso(caserio, pu); c.Add(a);
                var finP = pu - d * radioPuesto * 0.8f; Tramo(c, a, finP, 9, R); c.Add(finP); Agregar(c, false, 4f, 1);
            }
            // trochas entre campamentos: cada uno se une con el más cercano (sin repetir parejas), de borde a borde
            var hechas = new HashSet<(int, int)>();
            for (int i = 0; i < puestos.Count; i++)
            {
                int mejor = -1; float md = 1e9f;
                for (int j = 0; j < puestos.Count; j++) { if (i == j) continue; float d = Vector3.Distance(puestos[i], puestos[j]); if (d < md) { md = d; mejor = j; } }
                if (mejor < 0 || md > 190) continue; var par = (Mathf.Min(i, mejor), Mathf.Max(i, mejor)); if (!hechas.Add(par)) continue;
                var A = puestos[par.Item1]; var B = puestos[par.Item2]; var dir = (B - A).normalized;
                var ini = A + dir * radioPuesto * 0.8f; var fin2 = B - dir * radioPuesto * 0.8f; var c = new List<Vector3> { ini };
                Tramo(c, ini, fin2, 10, R); c.Add(fin2); if (Vector3.Distance(ini, fin2) > 20) Agregar(c, false, 3.6f, 1);
            }
        }
        static void Agregar(List<Vector3> control, bool pav, float ancho, int _)
        {
            var v = new Via { pav = pav, ancho = ancho }; v.p = Curva(control); foreach (var q in v.p) { v.y.Add(0); v.puente.Add(false); } Lista.Add(v);
        }

        // ¿pasa una vía a menos de "margen" metros (de su borde) del punto? (para no poner casas encima)
        public static bool Cerca(Vector3 q, float margen)
        {
            foreach (var v in Lista) { float r = v.ancho / 2 + margen; r *= r; for (int i = 0; i < v.p.Count; i += 1) { float dx = v.p[i].x - q.x, dz = v.p[i].z - q.z; if (dx * dx + dz * dz < r) return true; } }
            return false;
        }

        // ------------------------------------------------------------------ terreno: perfil, aplanado, puentes
        public static void Aplanar(float[,] h, int resolucion, float tamano, float altoMax, float BASE, System.Func<float, float, float> H, System.Func<float, float, bool> enRio)
        {
            res = resolucion; tam = tamano; dist = new float[res, res]; tipo = new byte[res, res]; anchoCel = new float[res, res]; var hv = new float[res, res];
            for (int i = 0; i < res; i++) for (int j = 0; j < res; j++) dist[i, j] = 999;
            float celda = tam / (res - 1);
            foreach (var v in Lista)
            {
                int n = v.p.Count; var raw = new float[n];
                for (int i = 0; i < n; i++) { raw[i] = H(v.p[i].x, v.p[i].z); v.puente[i] = enRio(v.p[i].x, v.p[i].z); }
                var pu = (bool[])v.puente.ToArray().Clone(); for (int i = 0; i < n; i++) if (v.puente[i]) for (int k = -3; k <= 3; k++) { int q = i + k; if (q >= 0 && q < n) pu[q] = true; }
                for (int i = 0; i < n; i++) v.puente[i] = pu[i];
                // suavizado (ventana de ±12 m) y pendiente máxima del 14 %
                var y = new float[n];
                for (int i = 0; i < n; i++) { float s = 0, c = 0; for (int k = -12; k <= 12; k++) { int q = i + k; if (q < 0 || q >= n || v.puente[q]) continue; float w = 1 - Mathf.Abs(k) / 13f; s += raw[q] * w; c += w; } y[i] = c > 0 ? s / c : raw[i]; }
                for (int i = 1; i < n; i++) y[i] = Mathf.Clamp(y[i], y[i - 1] - 0.14f, y[i - 1] + 0.14f);
                for (int i = n - 2; i >= 0; i--) y[i] = Mathf.Clamp(y[i], y[i + 1] - 0.14f, y[i + 1] + 0.14f);
                // puentes: tablero recto entre las dos orillas, por encima del agua
                for (int i = 0; i < n; i++)
                {
                    if (!v.puente[i]) continue; int s0 = i; while (i < n && v.puente[i]) i++; int e0 = i - 1;
                    float ha = Mathf.Max(s0 > 0 ? y[s0 - 1] : y[s0], 1.4f), hb = Mathf.Max(e0 < n - 1 ? y[e0 + 1] : y[e0], 1.4f);
                    if (s0 > 0) for (int k = 1; k <= 10 && s0 - k >= 0; k++) y[s0 - k] = Mathf.Lerp(ha, y[s0 - k], k / 10f); // rampa de llegada
                    if (e0 < n - 1) for (int k = 1; k <= 10 && e0 + k < n; k++) y[e0 + k] = Mathf.Lerp(hb, y[e0 + k], k / 10f);
                    for (int k = s0; k <= e0; k++) y[k] = Mathf.Lerp(ha, hb, (k - s0) / Mathf.Max(1f, e0 - s0));
                }
                for (int i = 0; i < n; i++) v.y[i] = y[i];
                // estampar en la grilla de alturas
                float rad = v.ancho / 2 + 5; int rc = Mathf.CeilToInt(rad / celda);
                for (int i = 0; i < n; i++)
                {
                    if (v.puente[i]) continue; var p = v.p[i]; int cj = Mathf.RoundToInt((p.x + tam / 2) / celda), ci = Mathf.RoundToInt((p.z + tam / 2) / celda);
                    for (int a = ci - rc; a <= ci + rc; a++) for (int b = cj - rc; b <= cj + rc; b++)
                    {
                        if (a < 0 || b < 0 || a >= res || b >= res) continue; float x = b * celda - tam / 2, z = a * celda - tam / 2; float d = Mathf.Sqrt((x - p.x) * (x - p.x) + (z - p.z) * (z - p.z));
                        if (d < rad && d < dist[a, b] - (v.pav && tipo[a, b] == 1 ? 1.5f : 0)) { dist[a, b] = d; hv[a, b] = y[i]; tipo[a, b] = (byte)(v.pav ? 2 : 1); anchoCel[a, b] = v.ancho; }
                    }
                }
            }
            for (int i = 0; i < res; i++) for (int j = 0; j < res; j++)
            {
                if (dist[i, j] > 900) continue; float dentro = anchoCel[i, j] / 2 + 0.8f; float t = Mathf.SmoothStep(0, 1, (dist[i, j] - dentro) / 4.2f);
                float act = h[i, j] * altoMax - BASE; h[i, j] = Mathf.Clamp01((Mathf.Lerp(hv[i, j], act, t) + BASE) / altoMax);
            }
        }
        // para pintar el suelo y no poner árboles encima: 0 nada, 1 trocha, 2 pavimento; d = distancia al eje, a = ancho
        public static byte En(float x, float z, out float d, out float a)
        {
            d = 999; a = 0; if (dist == null) return 0;
            int j = Mathf.Clamp(Mathf.RoundToInt((x + tam / 2) / tam * (res - 1)), 0, res - 1), i = Mathf.Clamp(Mathf.RoundToInt((z + tam / 2) / tam * (res - 1)), 0, res - 1);
            d = dist[i, j]; a = anchoCel[i, j]; return d > 900 ? (byte)0 : tipo[i, j];
        }
        public static bool Libre(float x, float z, float margen) { var t = En(x, z, out float d, out float a); return t == 0 || d > a / 2 + margen; }

        // ------------------------------------------------------------------ mallas, puentes y marcadores
        static Material mAsfalto, mTierra, mConcreto, mTablas, mBaranda;
        static Material Mat(string nombre, Texture2D tex, float liso, bool recorte)
        {
            Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); string p = Configuracion.CONF + "/Basicos/" + nombre + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(p);
            if (!m) { m = new Material(Shader.Find("Universal Render Pipeline/Lit")); AssetDatabase.CreateAsset(m, p); }
            m.SetTexture("_BaseMap", tex); m.SetColor("_BaseColor", Color.white); m.SetFloat("_Smoothness", liso); m.SetFloat("_Metallic", 0); m.enableInstancing = true;
            if (recorte) { m.SetFloat("_AlphaClip", 1); m.EnableKeyword("_ALPHATEST_ON"); m.SetFloat("_Cutoff", 0.5f); m.renderQueue = (int)UnityEngine.Rendering.RenderQueue.AlphaTest; }
            EditorUtility.SetDirty(m); return m;
        }
        static Texture2D Tex(string nombre, int w, int hgt, System.Func<int, int, Color> f)
        {
            string p = Configuracion.CONF + "/Basicos/" + nombre + ".png"; var ya = AssetDatabase.LoadAssetAtPath<Texture2D>(p); if (ya) return ya;
            Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); var t = new Texture2D(w, hgt, TextureFormat.RGBA32, false); var px = new Color[w * hgt];
            for (int y = 0; y < hgt; y++) for (int x = 0; x < w; x++) px[y * w + x] = f(x, y);
            t.SetPixels(px); t.Apply(); System.IO.File.WriteAllBytes(System.IO.Path.Combine(System.IO.Path.GetDirectoryName(Application.dataPath), p), t.EncodeToPNG()); AssetDatabase.ImportAsset(p);
            var imp = (TextureImporter)AssetImporter.GetAtPath(p); imp.wrapModeU = TextureWrapMode.Clamp; imp.wrapModeV = TextureWrapMode.Repeat; imp.alphaIsTransparency = true; imp.anisoLevel = 4; imp.SaveAndReimport();
            return AssetDatabase.LoadAssetAtPath<Texture2D>(p);
        }
        static void Materiales()
        {
            // asfalto (256 × 512 = 7 m de ancho × 14 m de largo): grano, manchas de aceite, grietas, bordes blancos y línea amarilla discontinua
            var asf = Tex("via_asfalto", 256, 512, (x, y) =>
            {
                float u = x / 255f, v = y / 511f; float g = 0.2f + Mathf.PerlinNoise(x * 0.35f, y * 0.35f) * 0.07f + Mathf.PerlinNoise(x * 0.04f, y * 0.04f) * 0.06f + (Mathf.PerlinNoise(x * 1.7f, y * 1.7f) - 0.5f) * 0.05f;
                g -= Mathf.Max(0, Mathf.PerlinNoise(x * 0.02f + 30, y * 0.02f) - 0.65f) * 0.25f;                         // manchas de aceite
                if (Mathf.Abs(Mathf.PerlinNoise(x * 0.05f + 7, y * 0.05f) - 0.5f) < 0.008f) g -= 0.06f;                    // grietas
                var c = new Color(g, g, g * 1.04f);
                if ((u > 0.045f && u < 0.075f) || (u > 0.925f && u < 0.955f)) c = Color.Lerp(c, new Color(0.88f, 0.88f, 0.85f), 0.85f * (0.8f + Mathf.PerlinNoise(x, y * 0.3f) * 0.2f));
                if (Mathf.Abs(u - 0.5f) < 0.018f && v % 0.5f < 0.28f) c = Color.Lerp(c, new Color(0.92f, 0.72f, 0.1f), 0.85f);
                c.a = 1; return c;
            });
            // trocha: tierra con dos huellas de llantas, piedritas, pasto en el centro y bordes irregulares (recorte)
            var tie = Tex("via_tierra", 256, 512, (x, y) =>
            {
                float u = x / 255f; float n = Mathf.PerlinNoise(x * 0.08f, y * 0.08f), m = Mathf.PerlinNoise(x * 0.5f, y * 0.5f);
                var c = new Color(0.46f, 0.34f, 0.23f) * (0.8f + n * 0.35f + (m - 0.5f) * 0.15f);
                foreach (var h0 in new[] { 0.3f, 0.7f }) { float d = Mathf.Abs(u - h0); if (d < 0.07f) c *= 0.82f + d * 2; }
                if (Mathf.Abs(u - 0.5f) < 0.09f) c = Color.Lerp(c, new Color(0.3f, 0.4f, 0.18f), Mathf.Clamp01(Mathf.PerlinNoise(x * 0.15f, y * 0.15f) * 1.4f - 0.55f));
                if (Mathf.PerlinNoise(x * 0.9f + 50, y * 0.9f) > 0.78f) c = Color.Lerp(c, new Color(0.6f, 0.58f, 0.55f), 0.6f); // piedras
                float borde = Mathf.Min(u, 1 - u) / 0.14f + (Mathf.PerlinNoise(x * 0.2f, y * 0.12f) - 0.5f) * 0.9f;
                c.a = borde > 0.5f ? 1 : 0; return c;
            });
            var tab = Tex("via_tablas", 128, 256, (x, y) => { float t = (y % 32) / 32f; float g = 0.34f + Mathf.PerlinNoise(x * 0.05f, y * 0.6f) * 0.12f - (t < 0.06f ? 0.15f : 0); return new Color(g * 1.25f, g, g * 0.7f, 1); });
            var con = Tex("via_concreto", 128, 128, (x, y) => { float g = 0.55f + Mathf.PerlinNoise(x * 0.2f, y * 0.2f) * 0.1f + (Mathf.PerlinNoise(x * 1.5f, y * 1.5f) - 0.5f) * 0.06f; return new Color(g, g, g * 0.98f, 1); });
            mAsfalto = Mat("via_asfalto", asf, 0.28f, false); mTierra = Mat("via_tierra", tie, 0.05f, true); mTablas = Mat("via_tablas", tab, 0.15f, false); mConcreto = Mat("via_concreto", con, 0.1f, false);
            mBaranda = Obra.Basico("baranda", new Color(0.75f, 0.75f, 0.72f), 0.3f, 0.2f);
        }

        public static void Construir(Transform padre, Terrain T, System.Action<string, Vector3> Marca, float aguaY, Vector3 caserio, bool urbano, string municipio)
        {
            Materiales(); var g = new GameObject("Vias").transform; g.SetParent(padre, false);
            try { Senales.Poner(g, T, caserio, urbano, municipio); } catch (System.Exception e) { Debug.LogWarning("Señales: " + e.Message); }
            for (int k = 0; k < Lista.Count; k++)
            {
                var v = Lista[k]; int n = v.p.Count; if (n < 2) continue;
                // malla de la vía cada 2 m
                var vs = new List<Vector3>(); var uv = new List<Vector2>(); var tr = new List<int>(); float largo = 0;
                for (int i = 0; i < n; i += 2)
                {
                    int a = Mathf.Max(0, i - 2), b = Mathf.Min(n - 1, i + 2); var t = v.p[b] - v.p[a]; t.y = 0; t.Normalize(); var lado = new Vector3(t.z, 0, -t.x) * (v.ancho / 2);
                    if (i > 0) largo += Vector3.Distance(v.p[i], v.p[i - 2]);
                    foreach (var s in new[] { -1, 1 })
                    {
                        var q = v.p[i] + lado * s; q.y = v.puente[i] ? v.y[i] + 0.03f : T.SampleHeight(q) + T.transform.position.y + 0.06f;
                        vs.Add(q); uv.Add(new Vector2(s < 0 ? 0 : 1, largo / (v.pav ? 14f : 10f)));
                    }
                    int c = vs.Count; if (c >= 4) { tr.AddRange(new[] { c - 4, c - 2, c - 3, c - 3, c - 2, c - 1 }); }
                }
                var malla = new Mesh { indexFormat = vs.Count > 65000 ? UnityEngine.Rendering.IndexFormat.UInt32 : UnityEngine.Rendering.IndexFormat.UInt16 };
                malla.SetVertices(vs); malla.SetUVs(0, uv); malla.SetTriangles(tr, 0); malla.RecalculateNormals(); malla.RecalculateBounds();
                string ruta = Configuracion.ESCENAS + "/Vias"; Configuracion.Carpeta(ruta);
                var go = new GameObject((v.pav ? "Carretera_" : "Trocha_") + k); go.transform.SetParent(g, false); go.AddComponent<MeshFilter>().sharedMesh = malla;
                var mr = go.AddComponent<MeshRenderer>(); mr.sharedMaterial = v.pav ? mAsfalto : mTierra; mr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                string pm = ruta + "/" + EscenaActual + "_via" + k + ".asset"; AssetDatabase.DeleteAsset(pm); AssetDatabase.CreateAsset(malla, pm);
                // puentes
                for (int i = 0; i < n; i++)
                {
                    if (!v.puente[i]) continue; int s0 = i; while (i < n && v.puente[i]) i++; int e0 = i - 1; if (e0 - s0 < 3) continue;
                    Puente(g, v.p[s0], v.y[s0], v.p[e0], v.y[e0], v.ancho, v.pav, aguaY);
                }
                // marcadores para el tráfico cada 6 m
                for (int i = 0; i < n; i += 6) { var q = v.p[i]; q.y = v.puente[i] ? v.y[i] : T.SampleHeight(q) + T.transform.position.y; Marca("Via_" + k.ToString("00") + "_" + (v.pav ? "P" : "D") + "_" + (i / 6).ToString("000"), q); }
            }
        }
        public static string EscenaActual = "";
        static void Puente(Transform g, Vector3 a, float ya, Vector3 b, float yb, float ancho, bool pav, float aguaY)
        {
            a.y = ya; b.y = yb; var dir = b - a; float L = dir.magnitude + 2; var c = (a + b) / 2; var rot = Quaternion.LookRotation(dir.normalized);
            var p = new GameObject(pav ? "Puente" : "PuenteMadera").transform; p.SetParent(g, false); p.position = c; p.rotation = rot;
            var losa = GameObject.CreatePrimitive(PrimitiveType.Cube); losa.name = "Losa"; losa.transform.SetParent(p, false); losa.transform.localPosition = new Vector3(0, -0.25f, 0); losa.transform.localScale = new Vector3(ancho + 1.2f, 0.5f, L);
            losa.GetComponent<Renderer>().sharedMaterial = pav ? mConcreto : mTablas;
            float yAgua = Mathf.Min(aguaY - 2.5f, Mathf.Min(ya, yb) - 4);
            for (float z = -L / 2 + 2; z <= L / 2 - 2; z += pav ? 7 : 4)
                foreach (var sx in new[] { -1, 1 })
                {
                    var pil = GameObject.CreatePrimitive(pav ? PrimitiveType.Cube : PrimitiveType.Cylinder); // con choque: antes se nadaba a través pil.transform.SetParent(p, false);
                    float alto = (c.y - yAgua); pil.transform.localPosition = new Vector3(sx * (ancho / 2 - 0.3f), -alto / 2, z); pil.transform.localScale = pav ? new Vector3(0.6f, alto, 0.9f) : new Vector3(0.3f, alto / 2, 0.3f);
                    pil.GetComponent<Renderer>().sharedMaterial = pav ? mConcreto : mTablas;
                }
            foreach (var sx in new[] { -1, 1 })
            {
                var bar = GameObject.CreatePrimitive(PrimitiveType.Cube); bar.transform.SetParent(p, false); bar.transform.localPosition = new Vector3(sx * (ancho / 2 + 0.45f), 0.55f, 0); bar.transform.localScale = new Vector3(0.12f, 0.12f, L); bar.GetComponent<BoxCollider>().size = new Vector3(1, 1.3f / 0.12f, 1); /* la baranda ataja entera, no solo el tubo */ bar.GetComponent<Renderer>().sharedMaterial = pav ? mBaranda : mTablas;
                for (float z = -L / 2; z <= L / 2; z += 1.5f) { var po = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(po.GetComponent<Collider>()); po.transform.SetParent(p, false); po.transform.localPosition = new Vector3(sx * (ancho / 2 + 0.45f), 0.3f, z); po.transform.localScale = new Vector3(0.1f, 0.6f, 0.1f); po.GetComponent<Renderer>().sharedMaterial = pav ? mBaranda : mTablas; }
                if (pav) { var bord = GameObject.CreatePrimitive(PrimitiveType.Cube); bord.transform.SetParent(p, false); bord.transform.localPosition = new Vector3(sx * (ancho / 2 + 0.2f), 0.1f, 0); bord.transform.localScale = new Vector3(0.5f, 0.2f, L); bord.GetComponent<Renderer>().sharedMaterial = mConcreto; }
            }
        }
    }
}
