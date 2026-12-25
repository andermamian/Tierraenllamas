// Construcciones con materiales reales: casas de ladrillo, bahareque y madera con techo de zinc o teja,
// palafitos del Pacífico, malocas, iglesias, escuelas, edificios, campamentos guerrilleros (cambuches, caletas,
// trincheras, fogón), bases militares, letreros de los municipios, placas de memoria y árboles propios.
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public static class Obra
    {
        const string BAS = Configuracion.CONF + "/Basicos", PREF = Recursos.REAL + "/Prefabs";
        static readonly Dictionary<string, Material> mats = new Dictionary<string, Material>();
        public static Material Basico(string nombre, Color c, float liso = 0.2f, float metal = 0, bool hojas = false)
        {
            if (mats.TryGetValue(nombre, out var m) && m) return m;
            Configuracion.Carpeta(BAS); string p = BAS + "/" + nombre + ".mat"; m = AssetDatabase.LoadAssetAtPath<Material>(p);
            if (!m) { m = new Material(Shader.Find("Universal Render Pipeline/Lit")); AssetDatabase.CreateAsset(m, p); }
            m.SetColor("_BaseColor", c); m.SetFloat("_Smoothness", liso); m.SetFloat("_Metallic", metal); m.enableInstancing = true; if (!hojas && c.a > 0.99f) Formas.Vestir(m, nombre, c);
            if (c.a < 0.99f) { m.SetFloat("_Surface", 1); m.SetFloat("_Blend", 0); m.SetOverrideTag("RenderType", "Transparent"); m.SetFloat("_SrcBlend", (float)UnityEngine.Rendering.BlendMode.SrcAlpha); m.SetFloat("_DstBlend", (float)UnityEngine.Rendering.BlendMode.OneMinusSrcAlpha); m.SetFloat("_ZWrite", 0); m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT"); m.renderQueue = (int)UnityEngine.Rendering.RenderQueue.Transparent; }
            if (hojas) { m.SetTexture("_BaseMap", Hoja()); m.SetFloat("_AlphaClip", 1); m.EnableKeyword("_ALPHATEST_ON"); m.SetFloat("_Cutoff", 0.4f); m.SetFloat("_Cull", 0); m.doubleSidedGI = true; }
            EditorUtility.SetDirty(m); mats[nombre] = m; return m;
        }
        // material real descargado, o uno de color si aún no se descargaron los recursos
        public static Material Real(string ranura, Color respaldo, float liso = 0.15f)
        {
            var m = Recursos.Mat(ranura); if (m) return m; return Basico("b_" + ranura, respaldo, liso, ranura == "zinc" ? 0.6f : 0);
        }
        public static void Limpiar() { mats.Clear(); cajas.Clear(); Formas.Limpiar(); }

        // ------------------------------------------------------------------ texturas generadas (hojas, pasto)
        static Texture2D hoja, pasto;
        public static Texture2D Hoja()
        {
            if (hoja) return hoja; string p = BAS + "/hoja.png"; hoja = AssetDatabase.LoadAssetAtPath<Texture2D>(p); if (hoja) return hoja;
            int n = 256; var t = new Texture2D(n, n, TextureFormat.RGBA32, false); var px = new Color32[n * n]; var R = new System.Random(5);
            for (int i = 0; i < 70; i++)
            {
                float cx = (float)R.NextDouble() * n, cy = (float)R.NextDouble() * n, ang = (float)R.NextDouble() * Mathf.PI, lx = 10 + (float)R.NextDouble() * 18, ly = lx * 0.38f; float tono = 0.7f + (float)R.NextDouble() * 0.3f;
                float ca = Mathf.Cos(ang), sa = Mathf.Sin(ang);
                for (int y = (int)(cy - lx); y < cy + lx; y++) for (int x = (int)(cx - lx); x < cx + lx; x++)
                {
                    if (x < 0 || y < 0 || x >= n || y >= n) continue; float dx = x - cx, dy = y - cy; float u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
                    if ((u * u) / (lx * lx) + (v * v) / (ly * ly) > 1) continue; float vena = Mathf.Abs(v) < 0.8f ? 0.8f : 1;
                    byte g = (byte)(200 * tono * vena); px[y * n + x] = new Color32((byte)(g * 0.55f), g, (byte)(g * 0.35f), 255);
                }
            }
            t.SetPixels32(px); t.Apply(); Configuracion.Carpeta(BAS); System.IO.File.WriteAllBytes(System.IO.Path.Combine(System.IO.Path.GetDirectoryName(Application.dataPath), p), t.EncodeToPNG()); AssetDatabase.ImportAsset(p);
            var ti = (TextureImporter)AssetImporter.GetAtPath(p); ti.alphaIsTransparency = true; ti.mipmapEnabled = true; ti.SaveAndReimport();
            return hoja = AssetDatabase.LoadAssetAtPath<Texture2D>(p);
        }
        public static Texture2D Pasto()
        {
            if (pasto) return pasto; string p = BAS + "/pasto.png"; pasto = AssetDatabase.LoadAssetAtPath<Texture2D>(p); if (pasto) return pasto;
            int w = 128, h = 128; var t = new Texture2D(w, h, TextureFormat.RGBA32, false); var px = new Color32[w * h]; var R = new System.Random(9);
            for (int i = 0; i < 46; i++)
            {
                float x0 = (float)R.NextDouble() * w, alto = h * (0.5f + (float)R.NextDouble() * 0.5f), curva = ((float)R.NextDouble() - 0.5f) * 30, ancho = 2 + (float)R.NextDouble() * 3;
                for (int y = 0; y < alto; y++) { float k = y / alto; float x = x0 + curva * k * k; float a = ancho * (1 - k); for (int xx = (int)(x - a); xx <= x + a; xx++) { if (xx < 0 || xx >= w) continue; byte g = (byte)(120 + 110 * k); px[y * w + xx] = new Color32((byte)(g * 0.7f), g, (byte)(g * 0.4f), 255); } }
            }
            t.SetPixels32(px); t.Apply(); System.IO.File.WriteAllBytes(System.IO.Path.Combine(System.IO.Path.GetDirectoryName(Application.dataPath), p), t.EncodeToPNG()); AssetDatabase.ImportAsset(p);
            var ti = (TextureImporter)AssetImporter.GetAtPath(p); ti.alphaIsTransparency = true; ti.wrapMode = TextureWrapMode.Clamp; ti.SaveAndReimport();
            return pasto = AssetDatabase.LoadAssetAtPath<Texture2D>(p);
        }

        // ------------------------------------------------------------------ piezas
        static readonly Dictionary<Vector3, Mesh> cajas = new Dictionary<Vector3, Mesh>();
        // caja con coordenadas de textura en metros (la textura no se estira)
        static Mesh MallaCaja(Vector3 s)
        {
            s = new Vector3(Mathf.Round(s.x * 100) / 100, Mathf.Round(s.y * 100) / 100, Mathf.Round(s.z * 100) / 100);
            if (cajas.TryGetValue(s, out var m) && m) return m;
            m = new Mesh { name = "caja" }; var v = new List<Vector3>(); var uv = new List<Vector2>(); var n = new List<Vector3>(); var tr = new List<int>();
            Vector3 h = s / 2;
            void Cara(Vector3 normal, Vector3 u, Vector3 w, float du, float dw)
            {
                int b = v.Count; Vector3 c = Vector3.Scale(normal, h);
                v.Add(c - u * du / 2 - w * dw / 2); v.Add(c + u * du / 2 - w * dw / 2); v.Add(c + u * du / 2 + w * dw / 2); v.Add(c - u * du / 2 + w * dw / 2);
                uv.Add(new Vector2(0, 0)); uv.Add(new Vector2(du, 0)); uv.Add(new Vector2(du, dw)); uv.Add(new Vector2(0, dw));
                for (int i = 0; i < 4; i++) n.Add(normal); tr.AddRange(new[] { b, b + 2, b + 1, b, b + 3, b + 2 });
            }
            Cara(Vector3.forward, Vector3.left, Vector3.up, s.x, s.y); Cara(Vector3.back, Vector3.right, Vector3.up, s.x, s.y);
            Cara(Vector3.right, Vector3.forward, Vector3.up, s.z, s.y); Cara(Vector3.left, Vector3.back, Vector3.up, s.z, s.y);
            Cara(Vector3.up, Vector3.right, Vector3.forward, s.x, s.z); Cara(Vector3.down, Vector3.right, Vector3.back, s.x, s.z);
            m.SetVertices(v); m.SetUVs(0, uv); m.SetNormals(n); m.SetTriangles(tr, 0); m.RecalculateTangents(); m.RecalculateBounds(); cajas[s] = m; return m;
        }
        public static GameObject Caja(Transform p, Vector3 centro, Vector3 tam, Material m, float rotY = 0, bool colision = true, float rotX = 0, float rotZ = 0)
        {
            var g = new GameObject("caja"); g.transform.SetParent(p, false); g.transform.localPosition = centro; g.transform.localRotation = Quaternion.Euler(rotX, rotY, rotZ);
            g.AddComponent<MeshFilter>().sharedMesh = MallaCaja(tam); g.AddComponent<MeshRenderer>().sharedMaterial = m;
            if (colision) g.AddComponent<BoxCollider>().size = tam; GameObjectUtility.SetStaticEditorFlags(g, StaticEditorFlags.ReflectionProbeStatic); return g;
        }
        public static GameObject Cil(Transform p, Vector3 base_, float radio, float alto, Material m, bool colision = true, Vector3 rot = default)
        {
            var g = GameObject.CreatePrimitive(PrimitiveType.Cylinder); g.name = "cilindro"; g.transform.SetParent(p, false); g.transform.localRotation = Quaternion.Euler(rot);
            g.transform.localPosition = base_ + g.transform.localRotation * Vector3.up * alto / 2; g.transform.localScale = new Vector3(radio * 2, alto / 2, radio * 2);
            g.GetComponent<Renderer>().sharedMaterial = m; if (!colision) Object.DestroyImmediate(g.GetComponent<Collider>()); else if (alto < radio * 5) Convexo(g); GameObjectUtility.SetStaticEditorFlags(g, StaticEditorFlags.ReflectionProbeStatic); return g;
        }
        public static GameObject Esfera(Transform p, Vector3 c, Vector3 esc, Material m, bool colision = false)
        {
            var g = GameObject.CreatePrimitive(PrimitiveType.Sphere); g.transform.SetParent(p, false); g.transform.localPosition = c; g.transform.localScale = esc; g.GetComponent<Renderer>().sharedMaterial = m;
            if (!colision) Object.DestroyImmediate(g.GetComponent<Collider>()); else if (Mathf.Abs(esc.x - esc.y) > 0.01f || Mathf.Abs(esc.x - esc.z) > 0.01f) Convexo(g); return g;
        }
        // choque con la forma real: la cápsula o la esfera que pone Unity no coincide con piezas achatadas (se atravesaban o
        // había paredes invisibles)
        public static void Convexo(GameObject g) { var mf = g.GetComponent<MeshFilter>(); if (!mf || !mf.sharedMesh) return; foreach (var c in g.GetComponents<Collider>()) Object.DestroyImmediate(c); var mc = g.AddComponent<MeshCollider>(); mc.sharedMesh = mf.sharedMesh; mc.convex = true; }
        public static void Bloque(Transform t, Vector3 centro, Vector3 tam) { var b = t.gameObject.AddComponent<BoxCollider>(); b.center = centro; b.size = tam; }
        public static void Techo(Transform p, Vector3 centro, float ancho, float fondo, float alto, Material m, float vuelo = 0.5f)
        {
            float mitad = ancho / 2 + vuelo; float largo = Mathf.Sqrt(mitad * mitad + alto * alto); float ang = Mathf.Atan2(alto, mitad) * Mathf.Rad2Deg;
            Caja(p, centro + new Vector3(-mitad / 2, alto / 2, 0), new Vector3(largo, 0.08f, fondo + vuelo * 2), m, 0, true, 0, ang);
            Caja(p, centro + new Vector3(mitad / 2, alto / 2, 0), new Vector3(largo, 0.08f, fondo + vuelo * 2), m, 0, true, 0, -ang);
        }
        public static TextMesh Texto(Transform p, Vector3 pos, float rotY, string t, float tam, Color c)
        {
            var g = new GameObject("texto"); g.transform.SetParent(p, false); g.transform.localPosition = pos; g.transform.localRotation = Quaternion.Euler(0, rotY, 0);
            var tm = g.AddComponent<TextMesh>(); tm.text = t; tm.characterSize = tam; tm.fontSize = 64; tm.anchor = TextAnchor.MiddleCenter; tm.alignment = TextAlignment.Center; tm.color = c;
            var f = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf"); tm.font = f; g.GetComponent<MeshRenderer>().sharedMaterial = f.material; return tm;
        }
        static string Ajustar(string s, int ancho)
        {
            var sb = new System.Text.StringBuilder(); int col = 0;
            foreach (var w in s.Split(' ')) { if (col + w.Length > ancho && col > 0) { sb.Append('\n'); col = 0; } sb.Append(w).Append(' '); col += w.Length + 1; }
            return sb.ToString().TrimEnd();
        }

        // ------------------------------------------------------------------ construcciones
        static readonly Color CLadrillo = new Color(0.62f, 0.32f, 0.22f), CPared = new Color(0.86f, 0.82f, 0.72f), CMadera = new Color(0.42f, 0.29f, 0.18f), CZinc = new Color(0.55f, 0.56f, 0.55f), CTeja = new Color(0.62f, 0.27f, 0.17f);
        public static Transform Grupo(Transform p, string n, Vector3 pos, float rotY = 0) { var g = new GameObject(n).transform; g.SetParent(p, false); g.localPosition = pos; g.localRotation = Quaternion.Euler(0, rotY, 0); return g; }

        public static Transform Casa(Transform p, Vector3 pos, float rotY, float ancho, float fondo, string estilo, System.Random R)
        {
            var g = Grupo(p, "Casa_" + estilo, pos, rotY); float alto = 2.8f; if (R.NextDouble() < 0.35) PuntoBotin(g, new Vector3(0, estilo == "palafito" ? 1.9f : 0.1f, 0));
            bool quemada = estilo == "quemada"; bool palafito = estilo == "palafito"; float y0 = palafito ? 1.8f : 0;
            Material muro = quemada ? Basico("quemado", new Color(0.12f, 0.1f, 0.09f), 0.05f) : estilo == "ladrillo" ? Real("ladrillo", CLadrillo) : estilo == "madera" || palafito ? Real("madera", CMadera) : Real("pared", CPared);
            if (estilo == "pared") { var colores = new[] { new Color(0.9f, 0.85f, 0.7f), new Color(0.55f, 0.75f, 0.8f), new Color(0.85f, 0.6f, 0.5f), new Color(0.7f, 0.82f, 0.6f), new Color(0.95f, 0.8f, 0.45f) }; var c = colores[R.Next(colores.Length)]; muro = Basico("pared_" + ColorUtility.ToHtmlStringRGB(c), c, 0.1f); var rp = Recursos.Mat("pared"); if (rp) { var mm = Basico("pared_tex_" + ColorUtility.ToHtmlStringRGB(c), c, 0.1f); mm.SetTexture("_BaseMap", rp.GetTexture("_BaseMap")); mm.SetTextureScale("_BaseMap", rp.GetTextureScale("_BaseMap")); if (rp.GetTexture("_BumpMap")) { mm.SetTexture("_BumpMap", rp.GetTexture("_BumpMap")); mm.EnableKeyword("_NORMALMAP"); } muro = mm; } }
            if (palafito) { foreach (var sx in new[] { -1, 1 }) foreach (var sz in new[] { -1, 0, 1 }) Cil(g, new Vector3(sx * (ancho / 2 - 0.2f), -0.5f, sz * (fondo / 2 - 0.2f)), 0.12f, y0 + 0.5f, Real("madera", CMadera)); Caja(g, new Vector3(0, y0 - 0.1f, 0), new Vector3(ancho + 1.6f, 0.15f, fondo + 1.6f), Real("madera", CMadera)); for (int i = 0; i < 6; i++) Caja(g, new Vector3(0, i * 0.3f + 0.1f, fondo / 2 + 1.4f + (5 - i) * 0.25f), new Vector3(1, 0.06f, 0.3f), Real("madera", CMadera)); }
            // casa hueca: piso, cuatro muros con puerta y ventanas de verdad, y muebles adentro (se puede entrar)
            Interior(g, y0, ancho, fondo, alto, muro, R, quemada);
            if (!quemada) Techo(g, new Vector3(0, y0 + alto, 0), ancho, fondo, 1.3f, R.NextDouble() < 0.6 ? Real("zinc", CZinc, 0.5f) : Real("teja", CTeja));
            else { Caja(g, new Vector3(0.6f, y0 + alto + 0.2f, 0), new Vector3(ancho * 0.6f, 0.08f, fondo * 0.8f), Basico("zinc_quemado", new Color(0.18f, 0.15f, 0.13f), 0.2f, 0.4f), 0, false, 0, 12); var humo = new GameObject("humo"); humo.transform.SetParent(g, false); humo.transform.localPosition = new Vector3(0, y0 + alto, 0); humo.AddComponent<Fogata>(); }
            if (!palafito && !quemada) { Caja(g, new Vector3(0, 0.08f, fondo / 2 + 1.1f), new Vector3(ancho, 0.16f, 2.2f), Real("pared", CPared)); foreach (var sx in new[] { -1, 1 }) Cil(g, new Vector3(sx * (ancho / 2 - 0.3f), 0, fondo / 2 + 2f), 0.08f, alto, Real("madera", CMadera)); Caja(g, new Vector3(0, alto + 0.05f, fondo / 2 + 1.2f), new Vector3(ancho, 0.06f, 2.6f), Real("zinc", CZinc, 0.5f), 0, false, -8); }
            return g;
        }
        // ---- muros con huecos (puertas y ventanas): el muro va a lo largo del eje X local del grupo
        public struct Hueco { public float x, ancho, y0, y1; public Hueco(float x, float ancho, float y0, float y1) { this.x = x; this.ancho = ancho; this.y0 = y0; this.y1 = y1; } }
        public static void Muro(Transform p, Vector3 centro, float rotY, float largo, float alto, float grosor, Material m, params Hueco[] huecos)
        {
            var g = Grupo(p, "Muro", centro, rotY); var hs = new List<Hueco>(huecos); hs.Sort((a, b) => a.x.CompareTo(b.x));
            float x = -largo / 2;
            foreach (var h in hs)
            {
                float a0 = h.x - h.ancho / 2, a1 = h.x + h.ancho / 2;
                if (a0 > x + 0.01f) Caja(g, new Vector3((x + a0) / 2, alto / 2, 0), new Vector3(a0 - x, alto, grosor), m);
                if (h.y0 > 0.01f) Caja(g, new Vector3(h.x, h.y0 / 2, 0), new Vector3(h.ancho, h.y0, grosor), m);
                if (h.y1 < alto - 0.01f) Caja(g, new Vector3(h.x, (h.y1 + alto) / 2, 0), new Vector3(h.ancho, alto - h.y1, grosor), m);
                x = a1;
            }
            if (x < largo / 2 - 0.01f) Caja(g, new Vector3((x + largo / 2) / 2, alto / 2, 0), new Vector3(largo / 2 - x, alto, grosor), m);
        }
        static void Interior(Transform g, float y0, float ancho, float fondo, float alto, Material muro, System.Random R, bool quemada)
        {
            float e = 0.15f; var madera = Real("madera", CMadera);
            var piso = Obra.Real("pared", new Color(0.55f, 0.5f, 0.45f)); var baldosa = Basico("baldosa", new Color(0.62f, 0.38f, 0.28f), 0.4f);
            Caja(g, new Vector3(0, y0 + 0.05f, 0), new Vector3(ancho, 0.1f, fondo), R.NextDouble() < 0.5 ? baldosa : piso);
            var c = Grupo(g, "Muros", new Vector3(0, y0 + 0.1f, 0)); float h = alto - 0.1f;
            Muro(c, new Vector3(0, 0, fondo / 2 - e / 2), 0, ancho, h, e, muro, new Hueco(0, 1.2f, 0, 2.1f), new Hueco(-ancho * 0.3f, 0.9f, 0.9f, 1.8f), new Hueco(ancho * 0.3f, 0.9f, 0.9f, 1.8f));
            Muro(c, new Vector3(0, 0, -fondo / 2 + e / 2), 0, ancho, h, e, muro, new Hueco(ancho * 0.25f, 0.9f, 0.9f, 1.8f));
            Muro(c, new Vector3(ancho / 2 - e / 2, 0, 0), 90, fondo - e * 2, h, e, muro, new Hueco(0, 0.9f, 0.9f, 1.8f));
            Muro(c, new Vector3(-ancho / 2 + e / 2, 0, 0), 90, fondo - e * 2, h, e, muro, new Hueco(fondo * 0.2f, 0.9f, 0.9f, 1.8f));
            // puerta abierta y marcos
            var puerta = Grupo(g, "Puerta", new Vector3(-0.6f, y0 + 0.1f, fondo / 2 - 0.05f), -100); Caja(puerta, new Vector3(0.58f, 1.05f, 0), new Vector3(1.15f, 2.1f, 0.05f), Basico("puerta", new Color(0.3f, 0.19f, 0.11f), 0.3f), 0, true);
            if (quemada) return;
            // rejas en las ventanas del frente
            var reja = Basico("reja", new Color(0.12f, 0.12f, 0.12f), 0.4f, 0.8f);
            foreach (var sx in new[] { -1, 1 }) for (int b = 0; b < 4; b++) Caja(g, new Vector3(sx * ancho * 0.3f - 0.3f + b * 0.2f, y0 + 1.45f, fondo / 2 - e / 2), new Vector3(0.025f, 0.9f, 0.025f), reja, 0, false);
            // muebles: mesa con sillas, cama, fogón o estufa, repisa
            var mesa = Grupo(g, "Mesa", new Vector3(-ancho * 0.18f, y0 + 0.1f, -fondo * 0.1f)); Caja(mesa, new Vector3(0, 0.74f, 0), new Vector3(1.2f, 0.05f, 0.75f), madera);
            foreach (var sx in new[] { -0.52f, 0.52f }) foreach (var sz in new[] { -0.3f, 0.3f }) Caja(mesa, new Vector3(sx, 0.36f, sz), new Vector3(0.05f, 0.72f, 0.05f), madera, 0, false);
            for (int i = 0; i < 2; i++) { var silla = Grupo(mesa, "Silla", new Vector3(i == 0 ? -0.85f : 0.85f, 0, 0), i == 0 ? 90 : -90); Caja(silla, new Vector3(0, 0.45f, 0), new Vector3(0.42f, 0.05f, 0.42f), madera); Caja(silla, new Vector3(0, 0.75f, -0.2f), new Vector3(0.42f, 0.6f, 0.04f), madera); }
            var cama = Grupo(g, "Cama", new Vector3(ancho / 2 - 0.65f, y0 + 0.1f, -fondo / 2 + 1.15f)); Caja(cama, new Vector3(0, 0.25f, 0), new Vector3(1.0f, 0.3f, 1.95f), madera); Caja(cama, new Vector3(0, 0.47f, 0), new Vector3(0.95f, 0.14f, 1.9f), Basico("colchon", new Color(0.75f, 0.72f, 0.65f), 0.1f));
            Caja(cama, new Vector3(0, 0.55f, 0.15f), new Vector3(0.93f, 0.04f, 1.2f), Basico("cobija_" + R.Next(3), Color.HSVToRGB((float)R.NextDouble(), 0.6f, 0.6f), 0.1f), 0, false);
            var fogon = Grupo(g, "Cocina", new Vector3(-ancho / 2 + 0.55f, y0 + 0.1f, -fondo / 2 + 0.55f)); Caja(fogon, new Vector3(0, 0.45f, 0), new Vector3(0.9f, 0.9f, 0.8f), Real("ladrillo", CLadrillo)); Cil(fogon, new Vector3(0.1f, 0.9f, 0), 0.16f, 0.2f, Basico("olla", new Color(0.15f, 0.15f, 0.15f), 0.6f, 0.9f), false);
            Caja(g, new Vector3(-ancho / 2 + 0.2f, y0 + 1.5f, fondo * 0.15f), new Vector3(0.3f, 0.04f, 1.2f), madera); // repisa
            var luz = new GameObject("luz_interior").AddComponent<Light>(); luz.transform.SetParent(g, false); luz.transform.localPosition = new Vector3(0, y0 + alto - 0.3f, 0); luz.type = LightType.Point; luz.range = 6; luz.intensity = 1.2f; luz.color = new Color(1f, 0.8f, 0.55f); luz.shadows = LightShadows.None;
        }
        // Choza de palma: horcones, media pared de guadua, techo de paja, hamaca y fogón (rural y campamentos)
        public static Transform Choza(Transform p, Vector3 pos, float rotY, float ancho, float fondo, System.Random R, bool comedor = false)
        {
            var g = Grupo(p, comedor ? "Rancho" : "Choza", pos, rotY); var palo = Real("madera", CMadera); var guadua = Basico("guadua", new Color(0.55f, 0.6f, 0.3f), 0.45f); var paja = Basico("paja", new Color(0.62f, 0.52f, 0.32f), 0.05f);
            float alto = 2.4f;
            foreach (var sx in new[] { -1, 1 }) foreach (var sz in new[] { -1, 1 }) Cil(g, new Vector3(sx * ancho / 2, 0, sz * fondo / 2), 0.09f, alto, palo);
            Cil(g, new Vector3(0, 0, 0), 0.1f, alto + 1.4f, palo);
            Caja(g, new Vector3(0, 0.04f, 0), new Vector3(ancho, 0.08f, fondo), Basico("tierra_pisada", new Color(0.42f, 0.33f, 0.24f), 0.05f));
            if (!comedor) { Muro(g, new Vector3(0, 0, -fondo / 2), 0, ancho, 1.1f, 0.08f, guadua); Muro(g, new Vector3(ancho / 2, 0, 0), 90, fondo, 1.1f, 0.08f, guadua); Muro(g, new Vector3(-ancho / 2, 0, 0), 90, fondo, 1.1f, 0.08f, guadua); }
            Formas.TechoPalma(g, new Vector3(0, alto, 0), ancho, fondo, 1.5f, paja, 0.7f, R);
            if (comedor)
            {
                Caja(g, new Vector3(0, 0.75f, 0), new Vector3(ancho * 0.7f, 0.06f, 0.9f), palo); foreach (var sz in new[] { -0.75f, 0.75f }) Caja(g, new Vector3(0, 0.45f, sz), new Vector3(ancho * 0.7f, 0.06f, 0.3f), palo);
                for (int i = -1; i <= 1; i++) Caja(g, new Vector3(i * ancho * 0.3f, 0.37f, 0), new Vector3(0.08f, 0.74f, 0.6f), palo, 0, false);
            }
            else
            {
                var ham = Grupo(g, "Hamaca", new Vector3(0, 0, -fondo * 0.15f)); Caja(ham, new Vector3(0, 1.0f, 0), new Vector3(ancho * 0.85f, 0.04f, 0.8f), Basico("hamaca_" + R.Next(3), Color.HSVToRGB((float)R.NextDouble(), 0.7f, 0.6f), 0.1f));
                var fog = Grupo(g, "Fogon", new Vector3(ancho * 0.3f, 0, fondo * 0.25f)); for (int i = 0; i < 3; i++) Esfera(fog, new Vector3(Mathf.Cos(i * 2.1f) * 0.25f, 0.1f, Mathf.Sin(i * 2.1f) * 0.25f), Vector3.one * 0.22f, Real("roca", Color.gray), true);
                Cil(fog, new Vector3(0, 0.2f, 0), 0.18f, 0.25f, Basico("olla", new Color(0.15f, 0.15f, 0.15f), 0.6f, 0.9f), false);
            }
            return g;
        }
        // Cultivos en hileras: el tipo depende de la región (plátano, café, maíz, coca, papa)
        // carpa militar de lona a la que se entra: puerta abierta con las hojas enrolladas, catres, baúl, mesita y lámpara
        static void Carpa(Transform p, Material lona, Material palo, int cual, System.Random R)
        {
            const float A = 4.4f, F = 5.6f, al = 2.05f, cu = 3.1f, pu = 1.7f; Formas.CarpaLona(p, A, F, al, cu, pu, lona, R); var oscura = Basico("carpa_rollo", new Color(0.2f, 0.235f, 0.155f), 0.12f); var cuerda = Basico("cuerda", new Color(0.55f, 0.5f, 0.4f), 0.05f);
            foreach (var sx in new[] { -1, 1 })
            {
                Cil(p, new Vector3(sx * (pu / 2 + 0.05f), 0.02f, -F / 2 - 0.05f), 0.085f, al - 0.02f, oscura, false); foreach (var y in new[] { 0.6f, 1.35f }) Cil(p, new Vector3(sx * (pu / 2 + 0.05f), y, -F / 2 - 0.05f), 0.092f, 0.03f, cuerda, false);
                foreach (var sz in new[] { -1, 1 }) Cil(p, new Vector3(sx * (A / 2 - 0.08f), -0.3f, sz * (F / 2 - 0.1f)), 0.04f, al + 0.25f, palo, false);
                foreach (var z in new[] { -F / 2, 0, F / 2 }) { Vector3 a = new Vector3(sx * (A / 2 + 0.22f), al - 0.1f, z), b = new Vector3(sx * (A / 2 + 1.25f), -0.1f, z * 1.12f); Cil(p, b, 0.008f, Vector3.Distance(a, b), cuerda, false, Quaternion.FromToRotation(Vector3.up, a - b).eulerAngles); Cil(p, b + new Vector3(0, -0.15f, 0), 0.02f, 0.4f, palo, false); } // vientos y estacas
            }
            foreach (var z in new[] { -F / 2 + 0.05f, F / 2 - 0.05f }) if (z > 0) Cil(p, new Vector3(0, -0.3f, z), 0.045f, cu + 0.2f, palo, false); Cil(p, new Vector3(0, cu - 0.07f, -F / 2), 0.04f, F, palo, false, new Vector3(90, 0, 0));
            var catre = Basico("colchon_verde", new Color(0.33f, 0.36f, 0.24f), 0.1f); var cobija = Basico("cobija_gris", new Color(0.36f, 0.36f, 0.34f), 0.05f); var baul = Real("madera", CMadera);
            foreach (var sx in new[] { -1, 1 })
            {
                var c = Grupo(p, "Catre", new Vector3(sx * 1.55f, 0, 1.0f)); Caja(c, new Vector3(0, 0.42f, 0), new Vector3(0.8f, 0.06f, 1.95f), catre); Caja(c, new Vector3(0, 0.48f, 0.72f), new Vector3(0.5f, 0.1f, 0.32f), cobija, 0, false); Caja(c, new Vector3(0, 0.465f, -0.45f), new Vector3(0.82f, 0.05f, 0.75f), cobija, 0, false);
                foreach (var lx in new[] { -0.36f, 0.36f }) foreach (var lz in new[] { -0.85f, 0, 0.85f }) Cil(c, new Vector3(lx, -0.1f, lz), 0.018f, 0.52f, palo, false); Caja(p, new Vector3(sx * 1.6f, 0.17f, -0.55f), new Vector3(0.6f, 0.38f, 0.4f), baul);
            }
            var mesa = Grupo(p, "Mesita", new Vector3(0, 0, 2.2f)); Caja(mesa, new Vector3(0, 0.7f, 0), new Vector3(1.1f, 0.05f, 0.55f), baul); foreach (var sx in new[] { -0.48f, 0.48f }) foreach (var sz in new[] { -0.2f, 0.2f }) Cil(mesa, new Vector3(sx, -0.1f, sz), 0.025f, 0.8f, palo, false); Cil(mesa, new Vector3(0.3f, 0.725f, 0), 0.06f, 0.2f, Basico("lampara", new Color(0.95f, 0.8f, 0.5f), 0.6f), false); Caja(mesa, new Vector3(-0.2f, 0.73f, 0), new Vector3(0.42f, 0.01f, 0.3f), Basico("mapa_papel", new Color(0.8f, 0.76f, 0.62f), 0.05f), 8, false);
            if (cual < 2) { var luz = new GameObject("luz_interior").AddComponent<Light>(); luz.transform.SetParent(p, false); luz.transform.localPosition = new Vector3(0.2f, 1.5f, 1.8f); luz.type = LightType.Point; luz.range = 5.5f; luz.intensity = 1.3f; luz.color = new Color(1f, 0.78f, 0.5f); luz.shadows = LightShadows.None; }
            PuntoBotin(p, new Vector3(0, 0, 1.2f)); if (cual % 2 == 0) PuntoBotin(p, new Vector3(-0.3f, 0, -1.3f));
        }
        public static void Cerco(Transform p, Vector3 centro, float lado) { var a = centro + new Vector3(-lado, 0, -lado); var b = centro + new Vector3(lado, 0, -lado); var c2 = centro + new Vector3(lado, 0, lado); var d = centro + new Vector3(-lado, 0, lado); Cerca(p, a, b); Cerca(p, b, c2); Cerca(p, c2, d); }
        // Montaña lejana: malla de roca con ruido (cierra el horizonte); con nieve si es alta
        static readonly Dictionary<string, Mesh> montes = new Dictionary<string, Mesh>();
        public static GameObject Montana(Transform p, Vector3 pos, float radio, float alto, Material m, int semilla)
        {
            string k = "monte_" + semilla; Configuracion.Carpeta(BAS); string ruta = BAS + "/" + k + ".asset";
            if (!montes.TryGetValue(k, out var mesh) || !mesh) mesh = AssetDatabase.LoadAssetAtPath<Mesh>(ruta);
            if (!mesh)
            {
                int n = 48, anillos = 24; var v = new List<Vector3>(); var uv = new List<Vector2>(); var tr = new List<int>(); float off = semilla * 13.7f;
                for (int r = 0; r <= anillos; r++) for (int i = 0; i <= n; i++)
                {
                    float t = r / (float)anillos, a = i / (float)n * Mathf.PI * 2; float rr = t; float x = Mathf.Cos(a) * rr, z = Mathf.Sin(a) * rr;
                    float ruido = Mathf.PerlinNoise(x * 2.5f + off, z * 2.5f + off) * 0.35f + Mathf.PerlinNoise(x * 7 + off, z * 7 + off) * 0.12f;
                    float y = Mathf.Pow(Mathf.Max(0, 1 - t), 1.6f) * (0.75f + ruido); if (r == anillos) y = -0.05f;
                    v.Add(new Vector3(x, y, z)); uv.Add(new Vector2(x * 4, z * 4));
                }
                for (int r = 0; r < anillos; r++) for (int i = 0; i < n; i++) { int a0 = r * (n + 1) + i, b0 = a0 + n + 1; tr.AddRange(new[] { a0, a0 + 1, b0, a0 + 1, b0 + 1, b0 }); }
                mesh = new Mesh { name = k }; mesh.SetVertices(v); mesh.SetUVs(0, uv); mesh.SetTriangles(tr, 0); mesh.RecalculateNormals(); mesh.RecalculateTangents(); mesh.RecalculateBounds();
                AssetDatabase.CreateAsset(mesh, ruta);
            }
            montes[k] = mesh;
            var g = new GameObject("Montana"); g.transform.SetParent(p, false); g.transform.position = pos; g.transform.localScale = new Vector3(radio, alto, radio); g.transform.rotation = Quaternion.Euler(0, semilla * 37, 0);
            g.AddComponent<MeshFilter>().sharedMesh = mesh; var mr = g.AddComponent<MeshRenderer>(); mr.sharedMaterial = m; mr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            GameObjectUtility.SetStaticEditorFlags(g, StaticEditorFlags.ReflectionProbeStatic); return g;
        }

        public static Transform Maloca(Transform p, Vector3 pos, float radio)
        {
            var g = Grupo(p, "Maloca", pos); var paja = Basico("paja", new Color(0.62f, 0.52f, 0.32f), 0.05f);
            Cil(g, Vector3.zero, radio, 2.2f, Real("madera", CMadera));
            for (int i = 0; i < 6; i++) { float r = radio * (1.15f - i * 0.18f); Cil(g, new Vector3(0, 2.2f + i * 0.9f, 0), Mathf.Max(0.3f, r), 0.95f, paja, i == 0); }
            return g;
        }
        // Iglesia de pueblo en la que se puede entrar: puerta abierta bajo el campanario, nave con bancas, pasillo central,
        // presbiterio con altar, crucifijo, imágenes, velas, vitrales de colores, pila de agua bendita y confesionario
        public static Transform Iglesia(Transform p, Vector3 pos, float rotY)
        {
            var g = Grupo(p, "Iglesia", pos, rotY); var blanco = Basico("cal", new Color(0.93f, 0.92f, 0.88f), 0.12f); var teja = Real("teja", CTeja);
            var madera = Real("madera", CMadera); var oscura = Basico("madera_banca", new Color(0.28f, 0.17f, 0.1f), 0.35f); float e = 0.3f, alto = 7, ancho = 9, largo = 16;
            // piso de baldosa y techo
            Caja(g, new Vector3(0, 0.05f, 0), new Vector3(ancho, 0.1f, largo), Basico("baldosa_iglesia", new Color(0.62f, 0.36f, 0.26f), 0.45f));
            Techo(g, new Vector3(0, alto, 0), ancho, largo, 3, teja);
            Caja(g, new Vector3(0, alto - 0.05f, 0), new Vector3(ancho - 0.2f, 0.1f, largo - 0.2f), Basico("cielo_raso", new Color(0.85f, 0.8f, 0.7f), 0.1f), 0, false); // cielo raso
            // muros: frente con el arco de entrada, costados con ventanas de vitral, fondo macizo
            Muro(g, new Vector3(0, 0, largo / 2 - e / 2), 0, ancho, alto, e, blanco, new Hueco(0, 2.0f, 0, 3.3f));
            Muro(g, new Vector3(0, 0, -largo / 2 + e / 2), 0, ancho, alto, e, blanco);
            var vit = new[] { Basico("vitral_azul", new Color(0.2f, 0.35f, 0.85f, 0.55f), 0.9f), Basico("vitral_rojo", new Color(0.85f, 0.15f, 0.12f, 0.55f), 0.9f), Basico("vitral_amarillo", new Color(0.95f, 0.8f, 0.2f, 0.55f), 0.9f) };
            foreach (var sx in new[] { -1, 1 })
            {
                Muro(g, new Vector3(sx * (ancho / 2 - e / 2), 0, 0), 90, largo - e * 2, alto, e, blanco, new Hueco(-4.5f, 1.1f, 2.6f, 5.4f), new Hueco(0, 1.1f, 2.6f, 5.4f), new Hueco(4.5f, 1.1f, 2.6f, 5.4f));
                for (int k = -1; k <= 1; k++) Caja(g, new Vector3(sx * (ancho / 2 - e / 2), 4.0f, k * 4.5f), new Vector3(0.04f, 2.8f, 1.1f), vit[(k + 1 + (sx > 0 ? 1 : 0)) % 3], 0, false);
            }
            // campanario: abajo es el atrio (hueco), arriba macizo con la campana
            float tz = largo / 2 + 1.8f, ta = 3.6f;
            Muro(g, new Vector3(0, 0, tz + ta / 2 - e / 2), 0, ta, 3.5f, e, blanco, new Hueco(0, 1.9f, 0, 3.2f));
            foreach (var sx in new[] { -1, 1 }) Muro(g, new Vector3(sx * (ta / 2 - e / 2), 0, tz), 90, ta - e * 2, 3.5f, e, blanco);
            Caja(g, new Vector3(0, 0.05f, tz), new Vector3(ta, 0.1f, ta), Basico("baldosa_iglesia", new Color(0.62f, 0.36f, 0.26f), 0.45f));
            Caja(g, new Vector3(0, 3.5f + 4.25f, tz), new Vector3(ta, 8.5f, ta), blanco); Caja(g, new Vector3(0, 12.8f, tz), new Vector3(2.4f, 1.6f, 2.4f), teja);
            foreach (var sx in new[] { -1, 1 }) Caja(g, new Vector3(sx * (ta / 2 + 0.01f), 10.4f, tz), new Vector3(0.02f, 1.6f, 0.9f), Basico("hueco_campana", new Color(0.05f, 0.05f, 0.05f)), 0, false);
            Caja(g, new Vector3(0, 10.4f, tz + ta / 2 + 0.01f), new Vector3(0.9f, 1.6f, 0.02f), Basico("hueco_campana", new Color(0.05f, 0.05f, 0.05f)), 0, false);
            Caja(g, new Vector3(0, 14.4f, tz), new Vector3(0.15f, 1.6f, 0.15f), Basico("hierro", new Color(0.1f, 0.1f, 0.1f), 0.5f, 1), 0, false); Caja(g, new Vector3(0, 14.7f, tz), new Vector3(0.8f, 0.12f, 0.12f), Basico("hierro", Color.black), 0, false);
            // portones abiertos
            foreach (var sx in new[] { -1, 1 }) { var hoja = Grupo(g, "Porton", new Vector3(sx * 0.95f, 0.1f, tz + ta / 2 - 0.05f), sx * 100); Caja(hoja, new Vector3(-sx * 0.47f, 1.55f, 0), new Vector3(0.95f, 3.1f, 0.08f), oscura, 0, true); }
            // bancas a lado y lado del pasillo central
            for (int f = 0; f < 7; f++) foreach (var sx in new[] { -1, 1 })
            {
                var b = Grupo(g, "Banca", new Vector3(sx * 2.3f, 0.1f, 5.6f - f * 1.45f)); Caja(b, new Vector3(0, 0.45f, 0), new Vector3(3.0f, 0.06f, 0.42f), oscura);
                Caja(b, new Vector3(0, 0.8f, -0.2f), new Vector3(3.0f, 0.6f, 0.05f), oscura); foreach (var lx in new[] { -1.45f, 1.45f }) Caja(b, new Vector3(lx, 0.45f, -0.02f), new Vector3(0.06f, 0.9f, 0.5f), oscura, 0, false);
                Caja(b, new Vector3(0, 0.15f, 0.35f), new Vector3(3.0f, 0.06f, 0.2f), oscura, 0, false); // reclinatorio
            }
            // presbiterio: tarima, altar con mantel, velas, crucifijo e imágenes
            Caja(g, new Vector3(0, 0.3f, -largo / 2 + 2.2f), new Vector3(ancho - e * 2, 0.4f, 4.0f), Basico("marmol", new Color(0.85f, 0.83f, 0.8f), 0.6f));
            Caja(g, new Vector3(0, 0.15f, -largo / 2 + 4.35f), new Vector3(3.0f, 0.2f, 0.4f), Basico("marmol", new Color(0.85f, 0.83f, 0.8f), 0.6f)); // escalón
            var altar = Grupo(g, "Altar", new Vector3(0, 0.5f, -largo / 2 + 2.4f)); Caja(altar, new Vector3(0, 0.5f, 0), new Vector3(2.4f, 1.0f, 0.9f), madera);
            Caja(altar, new Vector3(0, 1.02f, 0), new Vector3(2.5f, 0.04f, 1.0f), Basico("mantel", new Color(0.97f, 0.97f, 0.95f), 0.1f), 0, false);
            Caja(altar, new Vector3(0, 0.75f, 0.47f), new Vector3(1.0f, 0.5f, 0.02f), Basico("mantel_rojo", new Color(0.6f, 0.08f, 0.08f), 0.2f), 0, false);
            var vela = Basico("vela", new Color(0.95f, 0.93f, 0.85f)); var llama = Basico("llama", new Color(1f, 0.75f, 0.3f)); llama.EnableKeyword("_EMISSION"); llama.SetColor("_EmissionColor", new Color(1f, 0.6f, 0.2f) * 2);
            foreach (var vx in new[] { -1.0f, -0.6f, 0.6f, 1.0f }) { Cil(altar, new Vector3(vx, 1.04f, -0.2f), 0.035f, 0.35f, vela, false); Esfera(altar, new Vector3(vx, 1.43f, -0.2f), new Vector3(0.03f, 0.06f, 0.03f), llama); }
            var cruz = Basico("cruz", new Color(0.32f, 0.2f, 0.12f), 0.4f); float zf = -largo / 2 + e + 0.08f;
            Caja(g, new Vector3(0, 4.2f, zf), new Vector3(0.18f, 3.0f, 0.1f), cruz, 0, false); Caja(g, new Vector3(0, 5.0f, zf), new Vector3(1.7f, 0.18f, 0.1f), cruz, 0, false);
            Caja(g, new Vector3(0, 4.6f, zf + 0.1f), new Vector3(0.22f, 1.1f, 0.1f), Basico("cristo", new Color(0.85f, 0.7f, 0.58f), 0.3f), 0, false);
            Caja(g, new Vector3(0, 3.8f, zf - 0.02f), new Vector3(3.4f, 4.6f, 0.04f), Basico("retablo", new Color(0.7f, 0.55f, 0.2f), 0.7f, 0.8f), 0, false); // retablo dorado
            foreach (var sx in new[] { -1, 1 })
            {
                // imágenes (la Virgen de manto azul y un santo de café) sobre pedestales
                var im = Grupo(g, "Imagen", new Vector3(sx * 3.0f, 0.5f, -largo / 2 + 1.0f)); Caja(im, new Vector3(0, 0.5f, 0), new Vector3(0.6f, 1.0f, 0.6f), Basico("marmol", new Color(0.85f, 0.83f, 0.8f), 0.6f));
                Cil(im, new Vector3(0, 1.0f, 0), 0.22f, 1.2f, sx < 0 ? Basico("manto_virgen", new Color(0.2f, 0.35f, 0.75f), 0.3f) : Basico("habito", new Color(0.35f, 0.22f, 0.12f), 0.2f));
                Esfera(im, new Vector3(0, 2.32f, 0), Vector3.one * 0.24f, Basico("cristo", new Color(0.85f, 0.7f, 0.58f), 0.3f));
                for (int k = 0; k < 6; k++) { Cil(im, new Vector3(-0.25f + k * 0.1f, 1.0f, 0.38f), 0.02f, 0.12f, vela, false); Esfera(im, new Vector3(-0.25f + k * 0.1f, 1.15f, 0.38f), new Vector3(0.02f, 0.04f, 0.02f), llama); }
            }
            // pila de agua bendita, confesionario y atril
            Cil(g, new Vector3(1.2f, 0.1f, largo / 2 - 1.0f), 0.12f, 0.9f, Basico("marmol", new Color(0.85f, 0.83f, 0.8f), 0.6f)); Esfera(g, new Vector3(1.2f, 1.0f, largo / 2 - 1.0f), new Vector3(0.5f, 0.2f, 0.5f), Basico("marmol", new Color(0.85f, 0.83f, 0.8f), 0.6f));
            var conf = Grupo(g, "Confesionario", new Vector3(-ancho / 2 + 0.75f, 0.1f, -1.5f)); Caja(conf, new Vector3(0, 1.2f, 0), new Vector3(1.0f, 2.4f, 1.6f), oscura); Caja(conf, new Vector3(0.51f, 1.3f, 0), new Vector3(0.02f, 1.6f, 0.6f), Basico("cortina", new Color(0.45f, 0.08f, 0.1f), 0.1f), 0, false);
            var atril = Grupo(g, "Atril", new Vector3(2.6f, 0.5f, -largo / 2 + 4.0f)); Cil(atril, Vector3.zero, 0.05f, 1.1f, madera); Caja(atril, new Vector3(0, 1.15f, 0), new Vector3(0.5f, 0.05f, 0.4f), madera, 0, true, -20);
            foreach (var lz in new[] { 3.0f, -4.0f }) { var luz = new GameObject("luz_iglesia").AddComponent<Light>(); luz.transform.SetParent(g, false); luz.transform.localPosition = new Vector3(0, alto - 1, lz); luz.type = LightType.Point; luz.range = 10; luz.intensity = 1.3f; luz.color = new Color(1f, 0.85f, 0.65f); luz.shadows = LightShadows.None; }
            return g;
        }
        public static Transform Escuela(Transform p, Vector3 pos, float rotY, string nombre)
        {
            var g = Grupo(p, "Escuela", pos, rotY); var pintura = Basico("escuela", new Color(0.95f, 0.85f, 0.45f), 0.1f);
            Caja(g, new Vector3(0, 1.6f, 0), new Vector3(16, 3.2f, 7), pintura); Techo(g, new Vector3(0, 3.2f, 0), 7, 16, 1.2f, Real("zinc", CZinc, 0.5f), 0.6f);
            var letrero = Caja(g, new Vector3(0, 2.6f, 3.55f), new Vector3(7, 0.6f, 0.05f), Basico("letrero", new Color(0.15f, 0.3f, 0.6f)), 0, false);
            Texto(g, new Vector3(0, 2.6f, 3.6f), 180, "ESCUELA " + nombre.ToUpper(), 0.06f, Color.white);
            for (int i = -3; i <= 3; i++) Caja(g, new Vector3(i * 2.2f, 1.7f, 3.52f), new Vector3(1.2f, 1, 0.05f), Basico("ventana", Color.black), 0, false);
            return g;
        }
        public static Transform Edificio(Transform p, Vector3 pos, float rotY, float ancho, float fondo, int pisos, System.Random R)
        {
            var g = Grupo(p, "Edificio", pos, rotY); float h = pisos * 3f; Material muro = R.NextDouble() < 0.5 ? Real("ladrillo", CLadrillo) : Real("pared", CPared);
            // primer piso: local abierto (tienda, droguería, panadería o miscelánea) en el que se puede entrar; pisos de arriba macizos
            float e = 0.2f, ap = 3f;
            Caja(g, new Vector3(0, ap + (h - ap) / 2, 0), new Vector3(ancho, h - ap, fondo), muro);
            Caja(g, new Vector3(0, ap - 0.1f, 0), new Vector3(ancho, 0.2f, fondo), Real("pared", CPared)); // placa
            var lc = Grupo(g, "Local", Vector3.zero);
            Muro(lc, new Vector3(0, 0, fondo / 2 - e / 2), 0, ancho, ap - 0.2f, e, muro, new Hueco(-ancho * 0.18f, 1.6f, 0, 2.4f), new Hueco(ancho * 0.22f, Mathf.Min(2.6f, ancho * 0.35f), 0.7f, 2.3f));
            Muro(lc, new Vector3(0, 0, -fondo / 2 + e / 2), 0, ancho, ap - 0.2f, e, muro);
            Muro(lc, new Vector3(ancho / 2 - e / 2, 0, 0), 90, fondo - e * 2, ap - 0.2f, e, muro); Muro(lc, new Vector3(-ancho / 2 + e / 2, 0, 0), 90, fondo - e * 2, ap - 0.2f, e, muro);
            Caja(lc, new Vector3(0, 0.05f, 0), new Vector3(ancho - 0.1f, 0.1f, fondo - 0.1f), Basico("baldosa_local", new Color(0.78f, 0.76f, 0.72f), 0.55f));
            Caja(lc, new Vector3(ancho * 0.22f, 1.5f, fondo / 2 - e / 2), new Vector3(Mathf.Min(2.6f, ancho * 0.35f), 1.6f, 0.03f), Basico("vitrina", new Color(0.55f, 0.7f, 0.75f, 0.35f), 0.95f)).name = "vidrio"; // vitrina: no se atraviesa caminando, las balas sí pasan
            Interior2(lc, ancho, fondo, ap, R);
            return Fachada(g, ancho, fondo, h, pisos, R);
        }
        static readonly string[] LOCALES = { "TIENDA", "DROGUERÍA", "PANADERÍA", "MISCELÁNEA", "MINIMERCADO", "FERRETERÍA" };
        static void Interior2(Transform g, float ancho, float fondo, float alto, System.Random R)
        {
            string tipo = LOCALES[R.Next(LOCALES.Length)]; var madera = Real("madera", CMadera); var metal = Basico("estante", new Color(0.55f, 0.57f, 0.6f), 0.4f, 0.7f);
            Material[] prod = { Basico("prod_rojo", new Color(0.8f, 0.12f, 0.1f), 0.5f), Basico("prod_amarillo", new Color(0.95f, 0.8f, 0.15f), 0.5f), Basico("prod_azul", new Color(0.15f, 0.3f, 0.75f), 0.5f), Basico("prod_blanco", new Color(0.92f, 0.92f, 0.9f), 0.5f), Basico("prod_verde", new Color(0.15f, 0.55f, 0.2f), 0.5f) };
            // mostrador con caja registradora
            var mo = Grupo(g, "Mostrador", new Vector3(ancho * 0.15f, 0.1f, -fondo * 0.1f)); Caja(mo, new Vector3(0, 0.5f, 0), new Vector3(ancho * 0.45f, 1.0f, 0.6f), madera); Caja(mo, new Vector3(0, 1.02f, 0), new Vector3(ancho * 0.47f, 0.05f, 0.65f), Basico("formica", new Color(0.85f, 0.83f, 0.78f), 0.6f), 0, false);
            Caja(mo, new Vector3(-ancho * 0.12f, 1.15f, 0), new Vector3(0.35f, 0.2f, 0.3f), Basico("caja_reg", new Color(0.15f, 0.15f, 0.15f), 0.4f), 0, false);
            // estantes con productos en la pared del fondo y en un lado
            for (int k = 0; k < 2; k++)
            {
                var es = Grupo(g, "Estante", k == 0 ? new Vector3(0, 0.1f, -fondo / 2 + 0.45f) : new Vector3(-ancho / 2 + 0.45f, 0.1f, 0), k == 0 ? 0 : 90); float largo = k == 0 ? ancho - 1.2f : fondo - 2f; Bloque(es, new Vector3(0, 1.0f, 0), new Vector3(largo, 2.0f, 0.45f));
                for (int n = 0; n < 4; n++)
                {
                    float y = 0.3f + n * 0.5f; Caja(es, new Vector3(0, y, 0), new Vector3(largo, 0.04f, 0.45f), metal, 0, false);
                    for (float x = -largo / 2 + 0.15f; x < largo / 2 - 0.1f; x += 0.22f) { float hh = 0.15f + (float)R.NextDouble() * 0.2f; if (R.NextDouble() < 0.15) continue; Caja(es, new Vector3(x, y + 0.02f + hh / 2, (float)R.NextDouble() * 0.1f), new Vector3(0.16f, hh, 0.14f), prod[R.Next(prod.Length)], 0, false); }
                }
                foreach (var sx in new[] { -1, 1 }) Caja(es, new Vector3(sx * largo / 2, 1.0f, 0), new Vector3(0.04f, 2.0f, 0.45f), metal, 0, false);
            }
            // nevera de gaseosas con puerta de vidrio y luz
            var nv = Grupo(g, "Nevera", new Vector3(ancho / 2 - 0.55f, 0.1f, -fondo * 0.25f), -90); Caja(nv, new Vector3(0, 0.95f, 0), new Vector3(0.75f, 1.9f, 0.7f), Basico("nevera", new Color(0.9f, 0.1f, 0.1f), 0.5f));
            Caja(nv, new Vector3(0, 1.0f, 0.36f), new Vector3(0.62f, 1.5f, 0.02f), Basico("nevera_luz", new Color(0.8f, 0.95f, 1f), 0.9f), 0, false);
            for (int n = 0; n < 4; n++) for (int i = 0; i < 4; i++) Cil(nv, new Vector3(-0.22f + i * 0.15f, 0.35f + n * 0.36f, 0.25f), 0.03f, 0.22f, prod[(i + n) % 3], false);
            if (tipo == "PANADERÍA") { var vit = Grupo(g, "Vitrina", new Vector3(-ancho * 0.15f, 0.1f, fondo * 0.1f)); Caja(vit, new Vector3(0, 0.45f, 0), new Vector3(1.4f, 0.9f, 0.6f), madera); for (int i = 0; i < 10; i++) Esfera(vit, new Vector3(-0.55f + i * 0.12f, 0.95f, (float)R.NextDouble() * 0.3f - 0.15f), new Vector3(0.12f, 0.07f, 0.09f), Basico("pan", new Color(0.78f, 0.55f, 0.28f), 0.3f), false); }
            // mesas plásticas y sillas (como en las tiendas de barrio)
            for (int i = 0; i < (ancho > 7 ? 2 : 1); i++) { var me = Grupo(g, "MesaPlastica", new Vector3(-ancho * 0.25f + i * 1.6f, 0.1f, fondo * 0.25f)); var pl = Basico("plastico_" + (i % 2), i % 2 == 0 ? new Color(0.9f, 0.9f, 0.88f) : new Color(0.85f, 0.15f, 0.1f), 0.5f); Caja(me, new Vector3(0, 0.72f, 0), new Vector3(0.8f, 0.04f, 0.8f), pl); Cil(me, new Vector3(0, 0, 0), 0.04f, 0.72f, pl, false); foreach (var sx in new[] { -0.6f, 0.6f }) { Caja(me, new Vector3(sx, 0.45f, 0), new Vector3(0.42f, 0.04f, 0.42f), pl); Caja(me, new Vector3(sx * 1.4f, 0.7f, 0), new Vector3(0.04f, 0.5f, 0.42f), pl); } }
            Texto(g, new Vector3(-ancho * 0.18f, alto - 0.05f, fondo / 2 + 0.06f), 180, tipo, 0.06f, new Color(0.95f, 0.85f, 0.2f));
            var luz = new GameObject("luz_local").AddComponent<Light>(); luz.transform.SetParent(g, false); luz.transform.localPosition = new Vector3(0, alto - 0.5f, 0); luz.type = LightType.Point; luz.range = 8; luz.intensity = 1.4f; luz.color = new Color(0.95f, 0.97f, 1f); luz.shadows = LightShadows.None;
        }
        static Transform Fachada(Transform g, float ancho, float fondo, float h, int pisos, System.Random R)
        {
            Caja(g, new Vector3(0, h + 0.3f, 0), new Vector3(ancho + 0.2f, 0.6f, fondo + 0.2f), Real("pared", CPared));
            var vidrio = Basico("ventana", Color.black, 0.85f); var reja = Basico("reja", new Color(0.12f, 0.12f, 0.12f), 0.4f, 0.8f);
            for (int piso = 1; piso < pisos; piso++) for (float x = -ancho / 2 + 1.5f; x < ancho / 2 - 1; x += 2.6f)
                { Caja(g, new Vector3(x, piso * 3 + 1.7f, fondo / 2 + 0.03f), new Vector3(1.3f, 1.3f, 0.05f), vidrio, 0, false); if (piso == 1) Caja(g, new Vector3(x, 3 + 1.7f, fondo / 2 + 0.08f), new Vector3(1.4f, 1.4f, 0.03f), reja, 0, false); }
            // alero/toldo sobre el local y reja enrollable recogida arriba
            Caja(g, new Vector3(0, 2.85f, fondo / 2 + 0.6f), new Vector3(ancho * 0.9f, 0.06f, 1.2f), Basico("toldo_" + R.Next(3), Color.HSVToRGB((float)R.NextDouble(), 0.6f, 0.65f), 0.2f), 0, false);
            Caja(g, new Vector3(-ancho * 0.18f, 2.6f, fondo / 2 + 0.12f), new Vector3(1.7f, 0.3f, 0.12f), reja, 0, false);
            return g;
        }
        public static void Letrero(Transform p, Vector3 pos, float rotY, string municipio, string departamento)
        {
            var g = Grupo(p, "Letrero_" + municipio, pos, rotY); var madera = Real("madera", CMadera);
            Cil(g, new Vector3(-1.6f, 0, 0), 0.08f, 2.6f, madera); Cil(g, new Vector3(1.6f, 0, 0), 0.08f, 2.6f, madera);
            Caja(g, new Vector3(0, 2.1f, 0), new Vector3(3.6f, 1.0f, 0.08f), Basico("letrero_verde", new Color(0.1f, 0.35f, 0.18f)));
            Texto(g, new Vector3(0, 2.25f, -0.06f), 0, municipio.ToUpper(), 0.055f, Color.white); Texto(g, new Vector3(0, 1.85f, -0.06f), 0, departamento, 0.03f, new Color(0.9f, 0.9f, 0.8f));
        }
        public static void Placa(Transform p, Vector3 pos, float rotY, string memoria)
        {
            if (string.IsNullOrEmpty(memoria)) return; var g = Grupo(p, "PlacaMemoria", pos, rotY); var piedra = Real("roca", new Color(0.45f, 0.45f, 0.43f));
            Caja(g, new Vector3(0, 0.15f, 0), new Vector3(2.2f, 0.3f, 1.4f), piedra); Caja(g, new Vector3(0, 1.0f, 0), new Vector3(1.6f, 1.5f, 0.35f), piedra);
            Caja(g, new Vector3(0, 1.05f, -0.18f), new Vector3(1.4f, 1.2f, 0.02f), Basico("bronce", new Color(0.45f, 0.33f, 0.18f), 0.6f, 0.9f), 0, false);
            Texto(g, new Vector3(0, 1.08f, -0.2f), 0, "EN MEMORIA\n" + Ajustar(memoria, 28), 0.017f, new Color(0.95f, 0.85f, 0.6f));
            for (int i = 0; i < 5; i++) Esfera(g, new Vector3(-0.6f + i * 0.3f, 0.33f, -0.55f), new Vector3(0.12f, 0.06f, 0.12f), Basico("vela", new Color(0.95f, 0.93f, 0.85f)));
        }
        // campamento guerrillero: cambuches con plástico negro, caletas, hamacas, fogón, trinchera y mesa de mando
        public static List<Vector3> Campamento(Transform p, Vector3 pos, System.Random R, bool guerrilla)
        {
            var g = Grupo(p, guerrilla ? "Campamento" : "BaseMilitar", pos, (float)R.NextDouble() * 360); var puntos = new List<Vector3>();
            var palo = Real("madera", CMadera); var plastico = Basico(guerrilla ? "plastico_negro" : "carpa_verde", guerrilla ? new Color(0.05f, 0.06f, 0.06f) : new Color(0.26f, 0.3f, 0.2f), guerrilla ? 0.7f : 0.15f);
            var costal = Basico("costal", new Color(0.55f, 0.5f, 0.38f), 0.05f);
            int n = 4 + R.Next(3);
            for (int i = 0; i < n; i++)
            {
                float a = i * Mathf.PI * 2 / n; var c = new Vector3(Mathf.Cos(a) * 9, 0, Mathf.Sin(a) * 9); if (guerrilla && (Vector3.Distance(c, new Vector3(-6, 0, -9)) < 5.6f || Vector3.Distance(c, new Vector3(8, 0, -7)) < 4.6f)) continue; var cg = Grupo(g, guerrilla ? "Cambuche" : "Carpa", c, -a * Mathf.Rad2Deg + 90);
                if (guerrilla)
                {
                    foreach (var sx in new[] { -1.2f, 1.2f }) foreach (var sz in new[] { -1.6f, 1.6f }) Cil(cg, new Vector3(sx, -0.3f, sz), 0.05f, 2.1f, palo); PuntoBotin(cg, new Vector3(0, 0, -2.3f));
                    Formas.Lona(cg, new Vector3(0, 2.02f, 0), 3.3f, 4.1f, 10, plastico, R);
                    Caja(cg, new Vector3(0, 0.45f, 0), new Vector3(2.2f, 0.12f, 3.2f), palo); // caleta (cama de palos)
                    Caja(cg, new Vector3(0, 0.6f, 0.2f), new Vector3(1.6f, 0.2f, 0.6f), Basico("morral", new Color(0.2f, 0.24f, 0.16f)), 0, false);
                }
                else Carpa(cg, plastico, palo, i, R);
                puntos.Add(g.TransformPoint(c * 0.6f));
            }
            // hamacas entre árboles/palos
            for (int i = 0; i < 2; i++) { var hc = Grupo(g, "Hamaca", new Vector3(-4 + i * 8, 0, -14), 0); Cil(hc, new Vector3(-1.6f, -0.5f, 0), 0.06f, 2.3f, palo); Cil(hc, new Vector3(1.6f, -0.5f, 0), 0.06f, 2.3f, palo); Caja(hc, new Vector3(0, 1.05f, 0), new Vector3(2.6f, 0.05f, 0.8f), Basico("hamaca", new Color(0.55f, 0.18f, 0.12f))); }
            // fogón con piedras y olla
            var fog = Grupo(g, "Fogon", Vector3.zero); for (int i = 0; i < 8; i++) { float a = i * Mathf.PI / 4; Esfera(fog, new Vector3(Mathf.Cos(a) * 0.55f, 0.12f, Mathf.Sin(a) * 0.55f), Vector3.one * 0.28f, Real("roca", Color.gray), true); }
            Cil(fog, new Vector3(0, 0.25f, 0), 0.25f, 0.35f, Basico("olla", new Color(0.15f, 0.15f, 0.15f), 0.6f, 0.9f)); fog.gameObject.AddComponent<Fogata>();
            // mesa de mando con radio (aquí van documentos)
            var mesa = Grupo(g, "Mesa", new Vector3(0, 0, 4)); Caja(mesa, new Vector3(0, 0.75f, 0), new Vector3(1.8f, 0.06f, 0.9f), palo); foreach (var sx in new[] { -0.8f, 0.8f }) foreach (var sz in new[] { -0.35f, 0.35f }) Cil(mesa, new Vector3(sx, 0, sz), 0.04f, 0.75f, palo);
            Caja(mesa, new Vector3(0.5f, 0.88f, 0), new Vector3(0.3f, 0.2f, 0.18f), Basico("radio", new Color(0.12f, 0.14f, 0.1f), 0.3f, 0.3f), 0, false);
            Cil(Grupo(g, "Antena", new Vector3(1.5f, 0, 5)), new Vector3(0, -0.3f, 0), 0.04f, 7.3f, Basico("hierro", Color.black, 0.5f, 1)); // antena
            // entrada del campamento: portal de madera con su letrero y la talanquera levantada
            {
                var en = Grupo(g, "Entrada", new Vector3(15, 0, 0), 90); foreach (var sx in new[] { -2.3f, 2.3f }) { Cil(en, new Vector3(sx, -0.6f, 0), 0.1f, 4, palo); Cil(en, new Vector3(sx * 1.32f, -0.4f, 0), 0.06f, 2.6f, palo, true, new Vector3(0, 0, sx > 0 ? 18 : -18)); }
                Cil(en, new Vector3(-2.6f, 3.25f, 0), 0.09f, 5.2f, palo, true, new Vector3(0, 0, -90)); Caja(en, new Vector3(0, 2.85f, 0), new Vector3(2.7f, 0.5f, 0.05f), palo); foreach (var ry in new[] { 0, 180 }) Texto(en, new Vector3(0, 2.85f, ry == 0 ? -0.04f : 0.04f), ry, guerrilla ? "CAMPAMENTO" : "BASE MILITAR", 0.045f, new Color(0.92f, 0.88f, 0.75f));
                Cil(en, new Vector3(1.95f, -0.3f, 0), 0.07f, 1.4f, palo); Cil(en, new Vector3(1.95f, 1.05f, 0.1f), 0.045f, 4.1f, Basico("talanquera", new Color(0.8f, 0.72f, 0.2f), 0.3f), false, new Vector3(0, 0, 14)); Formas.Costales(en, new Vector3(-3.9f, -0.03f, -0.2f), 0, costal, R); Formas.Costales(en, new Vector3(3.9f, -0.03f, -0.2f), 0, costal, R); PuntoBotin(en, new Vector3(3.6f, 0, -1.1f));
            }
            puntos.Add(g.TransformPoint(new Vector3(0, 0, 4)));
            // rancho (comedor techado) y una choza: se puede entrar
            if (guerrilla) { Choza(g, new Vector3(-6, 0, -9), 20, 6, 4, R, true); Choza(g, new Vector3(8, 0, -7), -30, 4, 3.5f, R); puntos.Add(g.TransformPoint(new Vector3(-6, 0, -9))); }
            // trinchera de costales hacia afuera
            for (int i = 0; i < 18; i++) { float a = i * Mathf.PI * 2 / 18; if (i % 6 == 0) continue; if (i % 5 == 2) PuntoBotin(g, new Vector3(Mathf.Cos(a) * 14, 0, Mathf.Sin(a) * 14)); Formas.Costales(g, new Vector3(Mathf.Cos(a) * 15, 0, Mathf.Sin(a) * 15), -a * Mathf.Rad2Deg + 90, costal, R); }
            if (!guerrilla)
            {
                var torre = Grupo(g, "Garita", new Vector3(9.8f, 0, 9.8f)); foreach (var sx in new[] { -1, 1 }) foreach (var sz in new[] { -1, 1 }) Cil(torre, new Vector3(sx, -1, sz), 0.1f, 6, palo);
                Caja(torre, new Vector3(0, 5, 0), new Vector3(2.6f, 0.12f, 2.6f), palo); Caja(torre, new Vector3(0, 5.6f, 0), new Vector3(2.6f, 1.1f, 2.6f), costal); Techo(torre, new Vector3(0, 6.6f, 0), 2.6f, 2.6f, 0.6f, Real("zinc", CZinc, 0.5f), 0.2f);
                // bandera
                var ban = Grupo(g, "Bandera", new Vector3(-3, 0, 0)); Cil(ban, new Vector3(0, -0.3f, 0), 0.05f, 8.3f, Basico("hierro", Color.black));
                Caja(ban, new Vector3(0.9f, 7.35f, 0), new Vector3(1.8f, 0.6f, 0.02f), Basico("bandera_am", new Color(0.98f, 0.82f, 0.1f)), 0, false); Caja(ban, new Vector3(0.9f, 6.9f, 0), new Vector3(1.8f, 0.3f, 0.02f), Basico("bandera_az", new Color(0.1f, 0.2f, 0.6f)), 0, false); Caja(ban, new Vector3(0.9f, 6.6f, 0), new Vector3(1.8f, 0.3f, 0.02f), Basico("bandera_ro", new Color(0.8f, 0.1f, 0.12f)), 0, false);
            }
            return puntos;
        }
        // cerca de alambre: poste cada 2,5 m y tres hilos de poste a poste. Acomodar() clava cada poste en su suelo y tiende los hilos entre ellos
        public static void Cerca(Transform p, Vector3 a, Vector3 b)
        {
            var g = Grupo(p, "Cerca", a); var palo = Real("madera", CMadera); float d = Vector3.Distance(a, b); int n = Mathf.Max(2, (int)(d / 2.5f)); var alambre = Basico("alambre", new Color(0.3f, 0.3f, 0.3f), 0.5f, 1); Vector3 dir = b - a;
            for (int i = 0; i <= n; i++) Cil(g, dir * i / n, 0.055f, 1.6f, palo).name = "poste_" + i;
            for (int i = 0; i < n; i++) for (int k = 0; k < 3; k++) { var h = Caja(g, dir * (i + 0.5f) / n + Vector3.up * (0.5f + k * 0.38f), new Vector3(0.02f, 0.02f, 1), alambre); h.name = "hilo_" + i + "_" + k; h.GetComponent<BoxCollider>().size = new Vector3(0.08f, 0.08f, 1); } // el alambre ataja a la gente; las balas pasan entre los hilos
        }
        // Pega al terreno lo que quedó en el aire o enterrado: cada cosa del campamento baja o sube a su propio suelo, las trincheras de
        // costales siguen la inclinación y las cercas van poste por poste. Se llama cuando el terreno ya está terminado.
        public static void Acomodar(Transform obras, System.Func<Vector3, float> alto)
        {
            foreach (var g in obras.GetComponentsInChildren<Transform>())
            {
                if (!g) continue; // hilo o poste ya quitado
                if (g.name == "Campamento" || g.name == "BaseMilitar")
                {
                    float y0 = g.position.y;
                    foreach (Transform c in g)
                    {
                        var q = c.position; if (c.name != "costales") { q.y += alto(q) - y0; c.position = q; continue; }
                        Vector3 r = c.right * 1.15f, f = c.forward * 0.2f; float ya = alto(q - r), yb = alto(q + r), ym = Mathf.Min(alto(q), (ya + yb) / 2), lado = Mathf.Abs(alto(q + f) - alto(q - f)); q.y = ym - 0.04f - lado * 0.5f; c.position = q;
                        c.rotation = Quaternion.FromToRotation(r * 2, r * 2 + Vector3.up * (yb - ya)) * c.rotation;
                    }
                }
                else if (g.name == "Cerca")
                {
                    var pie = new List<Vector3>(); var postes = new List<Transform>(); foreach (Transform c in g) if (c.name.StartsWith("poste_")) { var q = c.position; q.y = alto(q); pie.Add(q); postes.Add(c); c.position = q + Vector3.up * 0.65f; } // 15 cm enterrado
                    var quitar = new List<GameObject>(); bool Via(int i) => Vias.Cerca(pie[i], 0.6f);
                    foreach (Transform c in g)
                    {
                        if (!c.name.StartsWith("hilo_")) continue; var t = c.name.Split('_'); int i = int.Parse(t[1]), k = int.Parse(t[2]); if (Via(i) || Via(i + 1)) { quitar.Add(c.gameObject); continue; } // donde pasa el camino queda el portillo abierto
                        Vector3 h = Vector3.up * (0.5f + k * 0.38f), a = pie[i] + h, b = pie[i + 1] + h; c.position = (a + b) / 2; c.rotation = Quaternion.LookRotation(b - a); c.localScale = new Vector3(1, 1, Vector3.Distance(a, b));
                    }
                    for (int i = 0; i < postes.Count; i++) if (Via(i)) quitar.Add(postes[i].gameObject); foreach (var x in quitar) Object.DestroyImmediate(x);
                }
            }
        }
        // sitio donde el juego puede dejar armas, munición o botiquines
        public static void PuntoBotin(Transform p, Vector3 pos) => Grupo(p, "BotinPunto", pos);

        // ------------------------------------------------------------------ árboles y plantas propios (prefabs para el terreno)
        public static GameObject Arbol(string tipo)
        {
            var modelo = ArbolModelo(tipo); if (modelo) return modelo;
            Configuracion.Carpeta(PREF); string p = PREF + "/arbolv2_" + tipo + ".prefab"; var ya = AssetDatabase.LoadAssetAtPath<GameObject>(p); if (ya) return ya;
            var root = new GameObject("arbol_" + tipo); var t = root.transform; var R = new System.Random(tipo.GetHashCode());
            var corteza = Real("corteza", new Color(0.35f, 0.27f, 0.2f)); var hojas = Basico("hojas_" + tipo, ColorHoja(tipo), 0.25f, 0, true); var copa = Basico("copa_" + tipo, ColorHoja(tipo) * 0.75f, 0.1f);
            void Tarjetas(Vector3 c, float r, int n, float tam) { for (int i = 0; i < n; i++) { var q = GameObject.CreatePrimitive(PrimitiveType.Quad); Object.DestroyImmediate(q.GetComponent<Collider>()); q.transform.SetParent(t, false); q.transform.localPosition = c + new Vector3((float)R.NextDouble() - 0.5f, (float)R.NextDouble() - 0.5f, (float)R.NextDouble() - 0.5f) * r; q.transform.localRotation = Quaternion.Euler((float)R.NextDouble() * 360, (float)R.NextDouble() * 360, 0); q.transform.localScale = Vector3.one * tam; q.GetComponent<Renderer>().sharedMaterial = hojas; } }
            void Fronda(Vector3 c, float largo, float caida, int n) { for (int i = 0; i < n; i++) { var q = GameObject.CreatePrimitive(PrimitiveType.Quad); Object.DestroyImmediate(q.GetComponent<Collider>()); q.transform.SetParent(t, false); float a = i * 360f / n; q.transform.localRotation = Quaternion.Euler(0, a, 0) * Quaternion.Euler(90 - caida, 0, 0); q.transform.localPosition = c + q.transform.localRotation * new Vector3(0, largo / 2, 0); q.transform.localScale = new Vector3(largo * 0.35f, largo, 1); q.GetComponent<Renderer>().sharedMaterial = hojas; } }
            float alto;
            switch (tipo)
            {
                case "ceiba": alto = 16; Cil(t, Vector3.zero, 0.7f, alto, corteza); for (int i = 0; i < 5; i++) { var c = new Vector3((float)R.NextDouble() * 8 - 4, alto - 1 + (float)R.NextDouble() * 3, (float)R.NextDouble() * 8 - 4); Esfera(t, c, new Vector3(6, 3, 6), copa); Tarjetas(c, 6, 14, 3); } for (int i = 0; i < 4; i++) { var cb = GameObject.CreatePrimitive(PrimitiveType.Cube); cb.transform.SetParent(t, false); cb.transform.localPosition = new Vector3(0, 1, 0); cb.transform.localRotation = Quaternion.Euler(0, i * 45, 0); cb.transform.localScale = new Vector3(0.15f, 2, 2.4f); cb.GetComponent<Renderer>().sharedMaterial = corteza; } break;
                case "arbol_urbano": alto = 6; Cil(t, Vector3.zero, 0.22f, alto, corteza); Esfera(t, new Vector3(0, alto, 0), new Vector3(4.5f, 3.5f, 4.5f), copa); Tarjetas(new Vector3(0, alto, 0), 4, 16, 1.8f); break;
                case "pino": alto = 12; Cil(t, Vector3.zero, 0.3f, alto, corteza); for (int i = 0; i < 6; i++) { float y = 3 + i * 1.6f, r = 3.2f - i * 0.5f; Esfera(t, new Vector3(0, y, 0), new Vector3(r * 2, 1.4f, r * 2), copa); } break;
                case "trupillo": alto = 4; Cil(t, Vector3.zero, 0.15f, alto, corteza, true, new Vector3(0, 0, 8)); Esfera(t, new Vector3(0.5f, alto, 0), new Vector3(5, 1.5f, 5), copa); Tarjetas(new Vector3(0.5f, alto, 0), 4, 10, 1.4f); break;
                case "cafeto": case "arbusto": alto = tipo == "cafeto" ? 2.2f : 1.4f; Cil(t, Vector3.zero, 0.05f, alto * 0.5f, corteza, false); Esfera(t, new Vector3(0, alto * 0.65f, 0), new Vector3(alto, alto, alto), copa); Tarjetas(new Vector3(0, alto * 0.6f, 0), alto, 10, alto * 0.5f); if (tipo == "cafeto") for (int i = 0; i < 12; i++) Esfera(t, new Vector3((float)R.NextDouble() - 0.5f, alto * 0.4f + (float)R.NextDouble() * alto * 0.5f, (float)R.NextDouble() - 0.5f) * 1.1f, Vector3.one * 0.06f, Basico("cafe_rojo", new Color(0.7f, 0.08f, 0.06f), 0.6f)); break;
                case "palma_cera": alto = 26; Cil(t, Vector3.zero, 0.2f, alto, Basico("tronco_cera", new Color(0.78f, 0.76f, 0.7f), 0.2f)); Fronda(new Vector3(0, alto, 0), 4.5f, 35, 10); break;
                case "coco": alto = 9; for (int i = 0; i < 6; i++) Cil(t, new Vector3(i * 0.18f, i * 1.5f, 0), 0.18f, 1.6f, corteza, i == 0, new Vector3(0, 0, -6)); Fronda(new Vector3(1.1f, alto, 0), 4, 45, 9); for (int i = 0; i < 4; i++) Esfera(t, new Vector3(1.1f + Mathf.Cos(i) * 0.3f, alto - 0.4f, Mathf.Sin(i) * 0.3f), Vector3.one * 0.3f, Basico("coco", new Color(0.35f, 0.3f, 0.15f))); break;
                case "moriche": alto = 13; Cil(t, Vector3.zero, 0.3f, alto, corteza); Fronda(new Vector3(0, alto, 0), 3.5f, 15, 14); break;
                case "platano": alto = 4; Cil(t, Vector3.zero, 0.15f, alto, Basico("tallo_platano", new Color(0.4f, 0.5f, 0.25f)), true); Fronda(new Vector3(0, alto, 0), 2.6f, 30, 7); break;
                case "guadua": alto = 14; for (int i = 0; i < 9; i++) Cil(t, new Vector3((float)R.NextDouble() * 2 - 1, 0, (float)R.NextDouble() * 2 - 1), 0.07f, alto * (0.7f + (float)R.NextDouble() * 0.3f), Basico("guadua", new Color(0.55f, 0.6f, 0.3f), 0.45f), i < 3, new Vector3((float)R.NextDouble() * 10 - 5, 0, (float)R.NextDouble() * 10 - 5)); Tarjetas(new Vector3(0, alto * 0.8f, 0), 3, 18, 1.5f); break;
                case "frailejon": alto = 2.2f; Cil(t, Vector3.zero, 0.18f, alto, Basico("tronco_frailejon", new Color(0.3f, 0.26f, 0.2f)), true); Esfera(t, new Vector3(0, alto, 0), new Vector3(1.1f, 0.6f, 1.1f), Basico("frailejon", new Color(0.62f, 0.66f, 0.5f), 0.05f)); Fronda(new Vector3(0, alto, 0), 0.7f, 50, 12); break;
                case "cactus": alto = 3.5f; var verde = Basico("cactus", new Color(0.3f, 0.45f, 0.25f), 0.2f); Cil(t, Vector3.zero, 0.22f, alto, verde); Cil(t, new Vector3(0.35f, 1.4f, 0), 0.14f, 1.3f, verde, false); Cil(t, new Vector3(-0.35f, 1.0f, 0), 0.14f, 1.1f, verde, false); break;
                case "maiz": alto = 2.1f; for (int i = 0; i < 3; i++) { var x0 = new Vector3((float)R.NextDouble() * 0.3f - 0.15f, 0, (float)R.NextDouble() * 0.3f - 0.15f); Cil(t, x0, 0.025f, alto, Basico("tallo_maiz", new Color(0.45f, 0.55f, 0.25f)), false); Fronda(x0 + new Vector3(0, alto * 0.55f, 0), 0.9f, 55, 5); Esfera(t, x0 + new Vector3(0.05f, alto * 0.6f, 0), new Vector3(0.07f, 0.22f, 0.07f), Basico("mazorca", new Color(0.7f, 0.65f, 0.35f))); } break;
                case "coca": alto = 1.3f; Cil(t, Vector3.zero, 0.03f, alto * 0.5f, corteza, false); Esfera(t, new Vector3(0, alto * 0.7f, 0), new Vector3(1.1f, 0.9f, 1.1f), Basico("copa_coca", new Color(0.36f, 0.55f, 0.22f), 0.2f)); Tarjetas(new Vector3(0, alto * 0.7f, 0), 1.1f, 12, 0.45f); break;
                case "papa": alto = 0.6f; Esfera(t, new Vector3(0, 0.25f, 0), new Vector3(0.8f, 0.5f, 0.8f), Basico("copa_papa", new Color(0.3f, 0.45f, 0.22f), 0.15f)); Tarjetas(new Vector3(0, 0.3f, 0), 0.7f, 8, 0.35f); break;
                default: alto = 10; Cil(t, Vector3.zero, 0.25f, alto, corteza); Fronda(new Vector3(0, alto, 0), 3.8f, 30, 9); break; // palma
            }
            // los árboles del terreno no deben tener colisionadores en los hijos: uno solo en la raíz
            foreach (var c in root.GetComponentsInChildren<Collider>()) Object.DestroyImmediate(c);
            if (alto > 3) { var cap = root.AddComponent<CapsuleCollider>(); cap.radius = tipo == "ceiba" ? 0.8f : 0.3f; cap.height = alto; cap.center = Vector3.up * alto / 2; }
            Combinar(root, PREF + "/arbolv2_" + tipo + "_malla.asset");
            var pref = PrefabUtility.SaveAsPrefabAsset(root, p); Object.DestroyImmediate(root); return pref;
        }
        // Árboles modelados en Blender (tools/arboles): ramas reales, hojas con transparencia y dos niveles de detalle.
        public const string ARBOLES = "Assets/TEL/Arboles";
        // las hojas son tarjetas de dos caras: por detrás URP las iluminaba al revés y se veían manchas negras entre los árboles.
        // Se copia la malla con las normales de las hojas apuntando casi hacia arriba (luz pareja por los dos lados).
        static void NormalesHojas(Renderer r, string tipo)
        {
            var mf = r.GetComponent<MeshFilter>(); if (!mf || !mf.sharedMesh) return; var src = mf.sharedMesh; var ms = r.sharedMaterials;
            string ruta = PREF + "/mallas/" + tipo + "_" + r.name + "_v3.asset"; Configuracion.Carpeta(PREF + "/mallas"); var ya = AssetDatabase.LoadAssetAtPath<Mesh>(ruta); if (ya) { mf.sharedMesh = ya; return; }
            var m = Object.Instantiate(src); var n = m.normals; if (n == null || n.Length == 0) return; var hoja = new bool[n.Length];
            for (int s = 0; s < m.subMeshCount && s < ms.Length; s++)
            {
                string nm = ms[s] ? ms[s].name.ToLowerInvariant() : ""; if (nm.Contains("corteza") || nm.Contains("tronco") || nm.Contains("guadua") && !nm.Contains("hoja")) continue;
                foreach (var i in m.GetTriangles(s)) hoja[i] = true;
            }
            // la copa se ilumina como un volumen: cada hoja toma la normal de la bola de follaje a la que pertenece (el lado del sol
            // claro, el otro en sombra) y las de adentro van más oscuras (color del vértice). Antes toda la copa salía plana
            var pv = m.vertices; var bo = new Bounds(); bool hay = false; for (int i = 0; i < pv.Length; i++) if (hoja[i]) { if (!hay) { bo = new Bounds(pv[i], Vector3.zero); hay = true; } else bo.Encapsulate(pv[i]); }
            var luz = new Color[n.Length]; for (int i = 0; i < luz.Length; i++) luz[i] = Color.white;
            if (hay)
            {
                var ex = Vector3.Max(bo.extents, Vector3.one * 0.05f); var cen = bo.center - r.transform.InverseTransformDirection(Vector3.up) * 0.15f * bo.size.magnitude * 0.3f; var arriba = r.transform.InverseTransformDirection(Vector3.up).normalized;
                for (int i = 0; i < n.Length; i++)
                {
                    if (!hoja[i]) continue; var d = pv[i] - cen; var q = new Vector3(d.x / ex.x, d.y / ex.y, d.z / ex.z);
                    n[i] = (q.normalized * 0.7f + arriba * 0.35f + n[i] * 0.2f).normalized; float ao = Mathf.Lerp(0.5f, 1f, Mathf.SmoothStep(0, 1, Mathf.InverseLerp(0.25f, 0.95f, q.magnitude))) * Mathf.Lerp(0.8f, 1f, Mathf.InverseLerp(-1, 0.4f, Vector3.Dot(q, arriba)));
                    luz[i] = new Color(ao, ao, ao, 1);
                }
            }
            m.colors = luz; m.normals = n; AssetDatabase.CreateAsset(m, ruta); mf.sharedMesh = m;
        }
        static GameObject ArbolModelo(string tipo)
        {
            string fbx = ARBOLES + "/" + tipo + ".fbx"; var src = AssetDatabase.LoadAssetAtPath<GameObject>(fbx); if (!src) return null;
            Configuracion.Carpeta(PREF); bool bajo = tipo == "helecho" || tipo == "heliconia" || tipo == "bromelia" || tipo == "flores" || tipo == "arbusto";
            string p = PREF + "/arbolv7_" + tipo + ".prefab"; var ya = AssetDatabase.LoadAssetAtPath<GameObject>(p); if (ya) return ya;
            var g = (GameObject)PrefabUtility.InstantiatePrefab(src); PrefabUtility.UnpackPrefabInstance(g, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction); g.name = "arbol_" + tipo;
            Renderer lod0 = null, lod1 = null;
            foreach (var r in g.GetComponentsInChildren<Renderer>())
            {
                var ms = r.sharedMaterials; for (int i = 0; i < ms.Length; i++) ms[i] = MatArbol(ms[i] ? ms[i].name : "corteza", tipo); r.sharedMaterials = ms;
                NormalesHojas(r, tipo);
                r.shadowCastingMode = bajo ? UnityEngine.Rendering.ShadowCastingMode.Off : UnityEngine.Rendering.ShadowCastingMode.On; if (r.name.EndsWith("_LOD1")) { lod1 = r; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; } else lod0 = r;
            }
            var lg = g.GetComponent<LODGroup>(); if (!lg) lg = g.AddComponent<LODGroup>();
            var lods = new List<LOD>(); if (lod0) lods.Add(new LOD(bajo ? 0.25f : 0.16f, new[] { lod0 })); if (lod1) lods.Add(new LOD(bajo ? 0.045f : 0.012f, new[] { lod1 })); // las matas bajas desaparecen antes a lo lejos
            lg.SetLODs(lods.ToArray()); lg.fadeMode = LODFadeMode.None; lg.RecalculateBounds();
            foreach (var c in g.GetComponentsInChildren<Collider>()) Object.DestroyImmediate(c);
            float alto = lod0 ? lod0.bounds.size.y : 3;
            // todo lo que tiene tronco ataja (también las matas de plátano, los cafetos y los frailejones, que antes se atravesaban)
            bool blanda = bajo || tipo == "maiz" || tipo == "coca" || tipo == "papa";
            if (!blanda && tipo != "guadua") { var cap = g.AddComponent<CapsuleCollider>(); cap.radius = tipo == "ceiba" ? 0.9f : tipo == "cafeto" ? 0.12f : alto < 5 ? 0.18f : tipo.StartsWith("palma") || tipo == "coco" || tipo == "moriche" ? 0.25f : 0.3f; cap.height = alto; cap.center = Vector3.up * alto / 2; }
            else if (tipo == "guadua") { var cap = g.AddComponent<CapsuleCollider>(); cap.radius = 0.9f; cap.height = alto; cap.center = Vector3.up * alto / 2; }
            var pref = PrefabUtility.SaveAsPrefabAsset(g, p); Object.DestroyImmediate(g); return pref;
        }
        // el shader propio solo se usa si Unity lo compiló sin errores; si no, se queda el de URP y el juego se ve igual que antes
        public static Shader SombreadorBueno(string n) { var s = Shader.Find(n); return s && !ShaderUtil.ShaderHasError(s) ? s : null; }
        static Material MatArbol(string nombre, string tipo)
        {
            nombre = nombre.Split(' ')[0].Split('.')[0]; bool hoja = !(nombre.StartsWith("corteza") || nombre == "guadua" || nombre == "cactus" || nombre == "tronco_frailejon");
            string clave = hoja ? nombre + "_" + tipo : nombre; if (mats.TryGetValue("arb_" + clave, out var m) && m) return m;
            Configuracion.Carpeta(BAS); string p = BAS + "/arb_" + clave + ".mat"; m = AssetDatabase.LoadAssetAtPath<Material>(p);
            var sh = hoja && SombreadorBueno("TEL/Follaje") is Shader sf ? sf : Shader.Find("Universal Render Pipeline/Lit"); if (!m) { m = new Material(sh); AssetDatabase.CreateAsset(m, p); } else if (m.shader != sh) m.shader = sh;
            string tx = ARBOLES + "/Texturas/" + nombre; var t = AssetDatabase.LoadAssetAtPath<Texture2D>(tx + (hoja ? ".png" : ".jpg")); var n = AssetDatabase.LoadAssetAtPath<Texture2D>(tx + "_normal.png");
            m.SetTexture("_BaseMap", t); m.SetTextureScale("_BaseMap", Vector2.one);
            if (n) { m.SetTexture("_BumpMap", n); m.EnableKeyword("_NORMALMAP"); m.SetFloat("_BumpScale", 1); } else { m.SetTexture("_BumpMap", null); m.DisableKeyword("_NORMALMAP"); }
            m.SetFloat("_Metallic", 0); m.enableInstancing = true;
            if (hoja)
            {
                // tono de cada especie sobre la hoja verde neutra; recorte de transparencia, dos caras y sin brillo de plástico
                var tono = nombre == "flores" || nombre == "heliconia_flor" ? Color.white : Color.Lerp(Color.white, ColorHoja(tipo) * 1.9f, 0.45f); tono.a = 1; m.SetColor("_BaseColor", tono);
                m.SetFloat("_Traslucido", nombre.Contains("frailejon") || nombre.Contains("pino") ? 0.35f : 0.9f); m.SetFloat("_Viento", tipo == "guadua" || tipo.StartsWith("palma") || tipo == "coco" ? 0.55f : 0.35f); m.SetFloat("_Variacion", nombre == "flores" || nombre == "heliconia_flor" ? 0.1f : 0.38f);
                m.SetFloat("_AlphaClip", 1); m.EnableKeyword("_ALPHATEST_ON"); m.SetFloat("_Cutoff", 0.45f); m.SetFloat("_Cull", 0); m.doubleSidedGI = true;
                m.SetFloat("_Smoothness", 0.18f); m.SetFloat("_SpecularHighlights", 0); m.EnableKeyword("_SPECULARHIGHLIGHTS_OFF"); m.renderQueue = (int)UnityEngine.Rendering.RenderQueue.AlphaTest;
            }
            else { m.SetColor("_BaseColor", Color.white); m.SetFloat("_Smoothness", nombre == "cactus" ? 0.35f : 0.08f); }
            EditorUtility.SetDirty(m); mats["arb_" + clave] = m; return m;
        }
        // Junta todas las piezas del árbol en UNA malla con un submaterial por material: el terreno dibuja miles de
        // árboles, y con piezas separadas eran cientos de miles de llamadas de dibujo (el juego se congelaba).
        static void Combinar(GameObject root, string rutaMalla)
        {
            var grupos = new Dictionary<Material, List<CombineInstance>>(); var w2l = root.transform.worldToLocalMatrix;
            foreach (var mf in root.GetComponentsInChildren<MeshFilter>())
            {
                var r = mf.GetComponent<MeshRenderer>(); if (!r || !mf.sharedMesh) continue; var m = r.sharedMaterial;
                if (!grupos.TryGetValue(m, out var l)) grupos[m] = l = new List<CombineInstance>();
                l.Add(new CombineInstance { mesh = mf.sharedMesh, transform = w2l * mf.transform.localToWorldMatrix });
            }
            var partes = new List<CombineInstance>(); var materiales = new List<Material>();
            foreach (var kv in grupos) { var sub = new Mesh(); sub.indexFormat = UnityEngine.Rendering.IndexFormat.UInt32; sub.CombineMeshes(kv.Value.ToArray(), true, true); partes.Add(new CombineInstance { mesh = sub, transform = Matrix4x4.identity }); materiales.Add(kv.Key); }
            var malla = new Mesh { name = System.IO.Path.GetFileNameWithoutExtension(rutaMalla) }; malla.indexFormat = UnityEngine.Rendering.IndexFormat.UInt32;
            malla.CombineMeshes(partes.ToArray(), false, false); malla.RecalculateBounds(); malla.Optimize();
            AssetDatabase.DeleteAsset(rutaMalla); AssetDatabase.CreateAsset(malla, rutaMalla);
            for (int i = root.transform.childCount - 1; i >= 0; i--) Object.DestroyImmediate(root.transform.GetChild(i).gameObject);
            root.AddComponent<MeshFilter>().sharedMesh = malla; var mr = root.AddComponent<MeshRenderer>(); mr.sharedMaterials = materiales.ToArray(); mr.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
        }
        // el terreno dibuja los árboles por su LODGroup: así se ven todas las piezas y desaparecen de lejos
        static void ConLOD(GameObject g, float corte)
        {
            var lg = g.GetComponent<LODGroup>(); if (!lg) lg = g.AddComponent<LODGroup>();
            foreach (var r in g.GetComponentsInChildren<Renderer>()) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
            lg.SetLODs(new[] { new LOD(corte, g.GetComponentsInChildren<Renderer>()) }); lg.RecalculateBounds();
        }
        static Color ColorHoja(string t) => t == "frailejon" ? new Color(0.7f, 0.74f, 0.55f) : t == "cactus" || t == "trupillo" ? new Color(0.52f, 0.6f, 0.32f) : t == "pino" ? new Color(0.25f, 0.38f, 0.22f) : t == "palma_cera" ? new Color(0.45f, 0.6f, 0.35f) : new Color(0.38f, 0.58f, 0.26f);
        // modelos escaneados envueltos en un prefab con colisionador en la raíz (sirven como árboles del terreno)
        public static GameObject Envolver(GameObject modelo, string nombre)
        {
            Configuracion.Carpeta(PREF); string p = PREF + "/" + nombre + ".prefab"; var ya = AssetDatabase.LoadAssetAtPath<GameObject>(p); if (ya) return ya;
            var g = (GameObject)PrefabUtility.InstantiatePrefab(modelo); foreach (var c in g.GetComponentsInChildren<Collider>()) Object.DestroyImmediate(c);
            var b = new Bounds(g.transform.position, Vector3.zero); foreach (var r in g.GetComponentsInChildren<Renderer>()) b.Encapsulate(r.bounds);
            if (b.size.y > 3) { var cap = g.AddComponent<CapsuleCollider>(); cap.radius = Mathf.Clamp(Mathf.Min(b.size.x, b.size.z) * 0.08f, 0.15f, 0.8f); cap.height = b.size.y; cap.center = new Vector3(0, b.size.y / 2, 0); }
            foreach (var r in g.GetComponentsInChildren<Renderer>()) foreach (var m in r.sharedMaterials) if (m) m.enableInstancing = true;
            ConLOD(g, 0.02f);
            var pref = PrefabUtility.SaveAsPrefabAsset(g, p); Object.DestroyImmediate(g); return pref;
        }
    }
}
