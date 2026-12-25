// Formas reales para campamentos y casas de palma (antes eran cajas lisas): costales apilados, techos de palma por capas y lonas
// que cuelgan. También las texturas de tools/construccion: cada material de color recibe la suya según su nombre.
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public class ImportarObra : AssetPostprocessor
    {
        public override uint GetVersion() => 1;
        void OnPreprocessTexture()
        {
            if (!assetPath.Replace('\\', '/').StartsWith(Formas.DIR + "/")) return; var ti = (TextureImporter)assetImporter; ti.mipmapEnabled = true; ti.anisoLevel = 4; ti.wrapMode = TextureWrapMode.Repeat; ti.maxTextureSize = 1024;
            if (assetPath.EndsWith("_normal.png")) { ti.textureType = TextureImporterType.NormalMap; ti.maxTextureSize = 512; }
        }
    }
    public static class Formas
    {
        public const string DIR = "Assets/TEL/Construccion";
        // comienzo del nombre del material → textura, metros que cubre, relieve
        static readonly (string n, string t, float m, float r)[] TELAS = {
            ("paja", "palma", 1.5f, 1f), ("costal", "yute", 0.5f, 0.8f), ("carpa", "lona", 2.2f, 1f), ("toldo", "lona", 2f, 0.9f), ("morral", "lona", 0.9f, 0.8f), ("hamaca", "yute", 0.7f, 0.7f), ("cobija", "yute", 0.6f, 0.7f), ("colchon", "lona", 1.2f, 0.6f), ("cortina", "lona", 1.2f, 0.8f), ("mantel", "lona", 1.2f, 0.4f),
            ("plastico", "plastico", 1.8f, 1f), ("guadua", "guadua", 1f, 1f), ("tierra_pisada", "tierra", 2f, 1f), ("pared", "revoque", 3f, 0.8f), ("cal", "revoque", 3f, 0.8f), ("escuela", "revoque", 3f, 0.8f), ("muralla", "revoque", 4f, 1f), ("cielo_raso", "revoque", 3f, 0.4f), ("b_pared", "revoque", 3f, 0.8f),
            ("puerta", "tabla", 1f, 0.9f), ("madera", "tabla", 1f, 0.8f), ("b_madera", "tabla", 1f, 0.9f), ("cruz", "tabla", 1f, 0.8f), ("retablo", "tabla", 1.2f, 0.6f), ("quemado", "tabla", 1.4f, 1f), ("estante", "metal", 1.5f, 0.6f), ("torre", "metal", 1.5f, 0.7f), ("pozo", "metal", 1.8f, 0.7f), ("molino", "metal", 2.5f, 0.4f), ("nevera", "metal", 2f, 0.3f), ("baranda", "metal", 1.5f, 0.6f), ("zinc_quemado", "metal", 1.2f, 1f), ("senal_poste", "metal", 1.2f, 0.5f),
            ("baldosa", "baldosa", 1.6f, 0.8f), ("marmol", "baldosa", 2.4f, 0.3f) };
        public static void Vestir(Material m, string nombre, Color c)
        {
            foreach (var (n, t, met, rel) in TELAS)
            {
                if (!nombre.StartsWith(n)) continue; var b = AssetDatabase.LoadAssetAtPath<Texture2D>(DIR + "/" + t + ".jpg"); var no = AssetDatabase.LoadAssetAtPath<Texture2D>(DIR + "/" + t + "_normal.png"); if (!b) return;
                m.SetTexture("_BaseMap", b); m.SetTextureScale("_BaseMap", Vector2.one / met); m.SetColor("_BaseColor", new Color(Mathf.Min(1, c.r * 1.14f), Mathf.Min(1, c.g * 1.14f), Mathf.Min(1, c.b * 1.14f), 1)); // la textura oscurece un poco
                if (no) { m.SetTexture("_BumpMap", no); m.SetFloat("_BumpScale", rel); m.EnableKeyword("_NORMALMAP"); } if (t == "palma") { m.SetFloat("_Cull", 0); m.doubleSidedGI = true; } return; // las puntas de palma se ven por los dos lados
            }
        }
        class Malla
        {
            public readonly List<Vector3> v = new List<Vector3>(); public readonly List<Vector2> u = new List<Vector2>(); public readonly List<int> t = new List<int>();
            public int P(Vector3 p, float a, float b) { v.Add(p); u.Add(new Vector2(a, b)); return v.Count - 1; }
            public void Q(int a, int b, int c, int d) { t.Add(a); t.Add(b); t.Add(c); t.Add(a); t.Add(c); t.Add(d); }
            public Mesh Hacer(string n) { var m = new Mesh { name = n }; m.SetVertices(v); m.SetUVs(0, u); m.SetTriangles(t, 0); m.RecalculateNormals(); m.RecalculateTangents(); m.RecalculateBounds(); return m; }
        }
        static GameObject Pieza(Transform p, string n, Vector3 pos, Quaternion rot, Mesh m, Material mat) { var g = new GameObject(n); g.transform.SetParent(p, false); g.transform.localPosition = pos; g.transform.localRotation = rot; g.AddComponent<MeshFilter>().sharedMesh = m; g.AddComponent<MeshRenderer>().sharedMaterial = mat; return g; }

        // ------------------------------------------------------------------ costales
        static readonly Mesh[] muros = new Mesh[4];
        public static void Limpiar() { for (int i = 0; i < muros.Length; i++) muros[i] = null; }
        // un saco: caja muy redondeada, aplastada por el peso, con las puntas cosidas más delgadas
        static void Saco(Malla m, Vector3 c, Quaternion q, Vector3 h, System.Random R)
        {
            const int A = 6, B = 10; int i0 = m.v.Count; float A1() => (float)R.NextDouble() * 2 - 1; float panza = 1 + A1() * 0.08f, torc = A1() * 5; float du = (float)R.NextDouble(), dv = (float)R.NextDouble();
            float S(float x, float e) => Mathf.Sign(x) * Mathf.Pow(Mathf.Abs(x), e);
            for (int a = 0; a <= A; a++) for (int b = 0; b <= B; b++)
            {
                float la = -90 + 180f * a / A, lo = 360f * b / B; float cl = Mathf.Cos(la * Mathf.Deg2Rad), sl = Mathf.Sin(la * Mathf.Deg2Rad), co = Mathf.Cos(lo * Mathf.Deg2Rad), so = Mathf.Sin(lo * Mathf.Deg2Rad); float x = S(sl, 0.55f); float ap = Mathf.Lerp(1, 0.62f, Mathf.Pow(Mathf.Abs(x), 5));
                var p = new Vector3(x * h.x, S(cl, 0.45f) * S(so, 0.75f) * h.y * ap * panza, S(cl, 0.45f) * S(co, 0.6f) * h.z * ap); p.y -= (1 - x * x) * h.y * 0.10f; p = Quaternion.Euler(torc * x, 0, 0) * p; m.P(c + q * p, x * h.x + du, lo / 360f * (h.y + h.z) * 2.4f + dv);
            }
            for (int a = 0; a < A; a++) for (int b = 0; b < B; b++) { int k = i0 + a * (B + 1) + b; m.Q(k, k + B + 1, k + B + 2, k + 1); }
        }
        static Mesh Muro(int s)
        {
            if (muros[s]) return muros[s]; var R = new System.Random(40 + s); var m = new Malla(); float A1() => (float)R.NextDouble() * 2 - 1; const float L = 2.6f, sx = 0.30f, sy = 0.105f, sz = 0.2f;
            for (int f = 0; f < 4; f++)
            {
                float corr = f % 2 == 0 ? 0 : sx; for (float x = -L / 2 + sx + corr; x <= L / 2 - sx + 0.05f; x += sx * 1.82f) { if (f == 3 && R.NextDouble() < 0.28) continue; Saco(m, new Vector3(x + A1() * 0.02f, sy * 0.86f + f * sy * 1.66f + A1() * 0.008f, A1() * 0.025f), Quaternion.Euler(A1() * 3, A1() * 6, A1() * 3), new Vector3(sx, sy, sz), R); }
            }
            return muros[s] = m.Hacer("costales_" + s);
        }
        public static void Costales(Transform p, Vector3 pos, float rotY, Material m, System.Random R)
        {
            var g = Pieza(p, "costales", pos, Quaternion.Euler(0, rotY, 0), Muro(R.Next(4)), m); var b = g.AddComponent<BoxCollider>(); b.center = new Vector3(0, 0.35f, 0); b.size = new Vector3(2.6f, 0.7f, 0.42f);
        }

        // ------------------------------------------------------------------ techo de palma: hiladas montadas una sobre otra, con el borde disparejo
        public static void TechoPalma(Transform p, Vector3 centro, float ancho, float fondo, float alto, Material mat, float vuelo, System.Random R)
        {
            float mitad = ancho / 2 + vuelo, largo = Mathf.Sqrt(mitad * mitad + alto * alto), F = fondo + vuelo * 2; var m = new Malla(); int hil = Mathf.Max(4, Mathf.RoundToInt(largo / 0.38f)), seg = Mathf.Max(8, Mathf.RoundToInt(F / 0.14f)); float A1() => (float)R.NextDouble() * 2 - 1;
            foreach (int s in new[] { -1, 1 })
            {
                var baja = new Vector3(s * mitad, -alto, 0) / largo; var nor = new Vector3(s * alto, mitad, 0) / largo; var cumbre = new Vector3(0, alto, 0); Vector3 En(float d, float z, float e) => cumbre + baja * d + nor * e + Vector3.forward * z;
                for (int h = hil - 1; h >= 0; h--)
                {
                    float d0 = largo * h / hil - 0.06f, d1 = largo * (h + 1) / hil + (h == hil - 1 ? 0.16f : 0.07f), corr = (float)R.NextDouble(); int a = 0;
                    for (int i = 0; i <= seg; i++)
                    {
                        float z = -F / 2 + F * i / seg, dd = d1 + A1() * 0.055f, e1 = 0.085f + A1() * 0.02f, u = z / 1.5f + corr; int k = m.P(En(Mathf.Max(0, d0), z, 0.02f), u, -d0 / 1.5f); m.P(En((d0 + d1) / 2, z + A1() * 0.02f, 0.075f + A1() * 0.012f), u, -(d0 + d1) / 3f); m.P(En(dd, z + A1() * 0.03f, e1), u, -dd / 1.5f); m.P(En(dd - 0.05f, z, -0.03f), u, -dd / 1.5f - 0.05f);
                        if (i > 0) for (int j = 0; j < 3; j++) { if (s > 0) m.Q(a + j, k + j, k + j + 1, a + j + 1); else m.Q(a + j, a + j + 1, k + j + 1, k + j); } a = k;
                    }
                }
                // por debajo (se ve desde adentro)
                int q0 = m.P(En(0, -F / 2, -0.03f), 0, 0), q1 = m.P(En(0, F / 2, -0.03f), F / 1.5f, 0), q2 = m.P(En(largo, F / 2, -0.03f), F / 1.5f, -largo / 1.5f), q3 = m.P(En(largo, -F / 2, -0.03f), 0, -largo / 1.5f); if (s > 0) m.Q(q0, q3, q2, q1); else m.Q(q0, q1, q2, q3);
                var ch = new GameObject("techo_choque").transform; ch.SetParent(p, false); ch.localPosition = centro + new Vector3(s * mitad / 2, alto / 2, 0); ch.localRotation = Quaternion.Euler(0, 0, -s * Mathf.Atan2(alto, mitad) * Mathf.Rad2Deg); Obra.Bloque(ch, Vector3.zero, new Vector3(largo, 0.08f, F));
            }
            // caballete: un rollo de palma sobre la cumbre
            int an = 0; for (int i = 0; i <= seg; i++) { float z = -F / 2 - 0.05f + (F + 0.1f) * i / seg; int k = 0; for (int j = 0; j <= 6; j++) { float g = Mathf.Lerp(-75, 75, j / 6f) * Mathf.Deg2Rad, r = 0.24f + A1() * 0.015f; int id = m.P(new Vector3(Mathf.Sin(g) * r, alto - 0.08f + Mathf.Cos(g) * r, z), z / 1.5f, j * 0.09f); if (j == 0) k = id; } if (i > 0) for (int j = 0; j < 6; j++) m.Q(an + j, k + j, k + j + 1, an + j + 1); an = k; }
            Pieza(p, "techo_palma", centro, Quaternion.identity, m.Hacer("techo_palma"), mat);
        }

        // ------------------------------------------------------------------ carpa: paredes, techo a dos aguas y puerta abierta al frente (-z), con arrugas y la lona vista por los dos lados
        static void Pano(Malla m, int A, int B, System.Func<float, float, Vector3> f, Vector3 n, float s0)
        {
            Vector3 P(float u, float v) { var p = f(u, v); float b = Mathf.Min(1, Mathf.Min(Mathf.Min(u, 1 - u), Mathf.Min(v, 1 - v)) * 7), l = Vector3.Dot(p, new Vector3(1, 0, 1)); return p + n * (((Mathf.PerlinNoise(l * 1.6f + s0, p.y * 1.1f + s0) - 0.5f) * 0.11f + Mathf.Sin((l + p.y * 0.35f) * 9 + s0) * 0.008f) * b - 0.035f * b); }
            float ancho = Vector3.Distance(f(0, 0.5f), f(1, 0.5f)), alto = Vector3.Distance(f(0.5f, 0), f(0.5f, 1)); bool vira = Vector3.Dot(Vector3.Cross(f(0.5f, 0.6f) - f(0.5f, 0.5f), f(0.6f, 0.5f) - f(0.5f, 0.5f)), n) > 0;
            for (int c = 0; c < 2; c++)
            {
                int i0 = m.v.Count; for (int a = 0; a <= A; a++) for (int b = 0; b <= B; b++) { float u = a / (float)A, v = b / (float)B; m.P(P(u, v) - n * (c * 0.012f), u * ancho, v * alto); }
                for (int a = 0; a < A; a++) for (int b = 0; b < B; b++) { int k = i0 + a * (B + 1) + b; if (c == 0 == vira) m.Q(k, k + 1, k + B + 2, k + B + 1); else m.Q(k, k + B + 1, k + B + 2, k + 1); }
            }
        }
        public static void CarpaLona(Transform p, float A, float F, float al, float cu, float pu, Material mat, System.Random R)
        {
            var m = new Malla(); const float ab = -0.35f; float s0 = (float)R.NextDouble() * 40; float Techo(float x) => al + (cu - al) * (1 - Mathf.Abs(x) / (A / 2)); float h = A / 2, z = F / 2;
            foreach (int s in new[] { -1, 1 })
            {
                int ss = s; Pano(m, 16, 6, (u, v) => new Vector3(ss * h, Mathf.Lerp(ab, al, v), Mathf.Lerp(-z, z, u)), Vector3.right * s, s0 + s);                                                            // costados
                Pano(m, 6, 8, (u, v) => { float x = ss * Mathf.Lerp(pu / 2, h, u); return new Vector3(x, Mathf.Lerp(ab, Techo(x), v), -z); }, Vector3.back, s0 + 3 + s);                                   // frente, a cada lado de la puerta
                Pano(m, 4, 3, (u, v) => { float x = ss * Mathf.Lerp(0, pu / 2, u); return new Vector3(x, Mathf.Lerp(al, Techo(x), v), -z); }, Vector3.back, s0 + 6 + s);                                    // encima de la puerta
                Pano(m, 8, 8, (u, v) => { float x = ss * Mathf.Lerp(0, h, u); return new Vector3(x, Mathf.Lerp(ab, Techo(x), v), z); }, Vector3.forward, s0 + 9 + s);                                       // fondo
                float vu = 0.24f, pe = (cu - al) / h; var nt = new Vector3(s * (cu - al), h, 0).normalized;
                Pano(m, 18, 7, (u, v) => { float x = Mathf.Lerp(h + vu, 0, v); return new Vector3(ss * x, cu - pe * x + 0.045f - 0.05f * Mathf.Sin(v * Mathf.PI) * Mathf.Abs(Mathf.Sin(u * Mathf.PI * 2)), Mathf.Lerp(-z - 0.3f, z + 0.3f, u)); }, nt, s0 + 12 + s); // aguas del techo, con panza entre paral y paral
                float vh = 0.2f; Pano(m, 18, 1, (u, v) => new Vector3(ss * (h + vu + 0.004f), cu - pe * (h + vu) + 0.045f - (1 - v) * vh * (0.85f + 0.15f * Mathf.Sin(u * 60)), Mathf.Lerp(-z - 0.3f, z + 0.3f, u)), Vector3.right * s, s0 + 15); // faldón
                // choques
                var pa = new GameObject("pared_carpa").transform; pa.SetParent(p, false); Obra.Bloque(pa, new Vector3(s * h, al / 2, 0), new Vector3(0.08f, al, F)); Obra.Bloque(pa, new Vector3(s * (pu / 2 + h) / 2, al / 2, -z), new Vector3(h - pu / 2, al, 0.08f)); if (s > 0) { Obra.Bloque(pa, new Vector3(0, al / 2, z), new Vector3(A, al, 0.08f)); foreach (int k in new[] { -1, 1 }) Obra.Bloque(pa, new Vector3(0, (al + cu) / 2 - 0.1f, k * z), new Vector3(A * 0.5f, cu - al - 0.2f, 0.06f)); }
                float mi = h + vu, la = Mathf.Sqrt(mi * mi + pe * mi * pe * mi); var ch = new GameObject("techo_choque").transform; ch.SetParent(p, false); ch.localPosition = new Vector3(s * mi / 2, cu - pe * mi / 2, 0); ch.localRotation = Quaternion.Euler(0, 0, -s * Mathf.Atan(pe) * Mathf.Rad2Deg); Obra.Bloque(ch, Vector3.zero, new Vector3(la, 0.07f, F + 0.5f));
            }
            Pieza(p, "carpa", Vector3.zero, Quaternion.identity, m.Hacer("carpa"), mat);
        }

        // ------------------------------------------------------------------ lona o plástico amarrado de las cuatro puntas: hace panza, pliegues hacia las esquinas y borde caído
        public static void Lona(Transform p, Vector3 centro, float sx, float sz, float caida, Material mat, System.Random R)
        {
            const int A = 14, B = 16; var m = new Malla(); float f0 = (float)R.NextDouble() * 9, panza = 0.13f + (float)R.NextDouble() * 0.1f;
            for (int cara = 0; cara < 2; cara++)
            {
                int i0 = m.v.Count;
                for (int a = 0; a <= A; a++) for (int b = 0; b <= B; b++)
                {
                    float u = a / (float)A * 2 - 1, w = b / (float)B * 2 - 1, bo = Mathf.Max(Mathf.Abs(u), Mathf.Abs(w)), esq = Mathf.Abs(u * w); float y = -panza * (1 - u * u) * (1 - w * w); y -= (1 - esq) * bo * bo * 0.07f; // entre punta y punta el borde cuelga
                    float ang = Mathf.Atan2(Mathf.Abs(w) - 1.02f, Mathf.Abs(u) - 1.02f); y += Mathf.Sin(ang * 26 + f0) * 0.018f * Mathf.Clamp01(esq * 1.6f + 0.15f) + (Mathf.PerlinNoise(u * 2.3f + f0, w * 2.3f) - 0.5f) * 0.05f; if (bo > 0.93f) y -= 0.05f * (1 - esq);
                    m.P(new Vector3(u * sx / 2 * (1 - (1 - w * w) * 0.035f), y - cara * 0.006f, w * sz / 2 * (1 - (1 - u * u) * 0.035f)), (u + 1) * sx / 2, (w + 1) * sz / 2);
                }
                for (int a = 0; a < A; a++) for (int b = 0; b < B; b++) { int k = i0 + a * (B + 1) + b; if (cara == 0) m.Q(k, k + 1, k + B + 2, k + B + 1); else m.Q(k, k + B + 1, k + B + 2, k + 1); }
            }
            Pieza(p, "lona", centro, Quaternion.Euler(0, 0, caida), m.Hacer("lona"), mat);
        }
    }
}
